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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at df243f52c8b81b770d8d8773eb0111e6bb2cf09d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at df243f52c8b81b770d8d8773eb0111e6bb2cf09d"
 }
]
```

## lk-d9eacadf-df53-4e65-b61e-03662c16d2c8

- inputSha256: `27b697abd2dce6b2100377826ac9ea311bb63683ac01bdcc61c994de3def643d`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-099f8d255a46c42b477cfa7e (cited), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), nar-cao-108-temporary-work-coordinated/p-9b42a833cb8b312d7942f7e3 (context), nar-cao-108-temporary-work-coordinated/p-681903adfa6167632bf3be74 (cited), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-91949b388b8d01fc6568e914 (context), nar-cao-108-temporary-work-coordinated/p-964cc172b2276c6afe8b0083 (cited), nar-cao-108-temporary-work-coordinated/p-f96d0b70f3bd9acd107471b3 (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (context), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9eacadf-df53-4e65-b61e-03662c16d2c8","kind":"obligation","title":"PC 124 agency work to replace an unfit permanent worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"Art. 4. Wanneer een vaste arbeider arbeidsongeschikt is, wegens ziekte of ongeval, zwangerschap, een arbeidsongeval of een beroepsziekte, kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"De werkgever dient deze vervanging mee te delen aan de syndicale afvaardiging van de onderneming."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"In dit geval neemt de overeenkomst met de uitzendkracht een einde."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-681903adfa6167632bf3be74","quote":"1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is ge-"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-964cc172b2276c6afe8b0083","quote":"1. De bepalingen van dit hoofdstuk wijzigen geenszins dat voor het motief vervanging van een vaste werknemer"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-964cc172b2276c6afe8b0083","quote":"wiens arbeidsovereenkomst geschorst is, noch een procedure, noch een termijn vereist is."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e12","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"PC 124 employer replacing a permanent worker who is unfit for work.","evidenceIds":["e1"]},"action":{"text":"Must notify the union delegation of the replacement, and of the permanent worker's return; the agency contract then ends.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Incapacity due to illness or accident, pregnancy, an occupational accident or an occupational disease.","evidenceIds":["e1"]},{"text":"National agreement no. 108 (art. 2, § 2, 1°) treats the temporary replacement of a worker whose contract is suspended as replacement of a permanent worker; its commentary to art. 24 says no procedure or time limit is required for that motive. The PC 124 agreement is stricter: replacement only within 12 months of the start of the incapacity and with notice to the union delegation. National art. 7 (replacement of a worker whose contract has ended) does not apply to PC 124 (art. 7, § 4).","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Replacement within 12 months after the start of the incapacity, for the duration of the incapacity.","evidenceIds":["e1"]},{"text":"When the permanent worker resumes work under the original contract, the agreement with the agency worker ends.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified (the FOD WASO agreement search noted in the source register for pc322-construction-agency-work-cao-2001-12-10 lists no later PC 124 agency-work agreement than 125614/CO/124; that is a register note, not a quoted text).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; a condition quotes art. 2, § 2, 1°, art. 7, § 4 and the commentary to art. 24, which show the national baseline for replacement and that the PC 124 rule recorded here is stricter. Replacement for suspension for economic reasons or bad weather is excluded by art. 2, § 2, 1° itself. The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e8","e9","e10","e11","e12"],"note":"Start date that art. 17 of the PC 124 agreement of 4 December 2014 sets for itself, before the day it was concluded. The royal decree of 26 October 2015 makes it generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015. The quoted parts of national agreement no. 108 are older: its art. 43 ties its start to the amended Temporary Work Act, whose amendments Justel dates 1 September 2013, and the coordinated text shows no 2018 amendment on the parts quoted here. An earlier PC 124 agreement may have held similar rules before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e50847e7-af5c-4a78-a322-36c3079f3d7c

- inputSha256: `595b1f2c3be8a488f7317080ed4acc0e7bea8d9b444a2163337e358258900c79`
- dependencyDigests: `{}`
- passages: pc124-barema-b-2026-02-01/p-41f9bc2b728af4408dbd4550 (cited), pc124-barema-b-2026-02-01/p-79957891e2a623ed46d076e8 (context), pc124-barema-b-2026-02-01/p-82bf36008540b385a5f796e3 (cited), pc124-barema-b-2026-02-01/p-9bcba660b8f3d47691ad240b (context), pc124-barema-b-2026-02-01/p-a9b4e5aecc6b478bdba86f78 (context), pc124-barema-b-2026-02-01/p-48f594680d0669478015a577 (cited), pc124-barema-b-2026-02-01/p-ba363d14391a0769709a6175 (context), pc124-barema-b-2026-02-01/p-f3e75c22e84083708091b13a (cited), pc124-barema-b-2026-02-01/p-954638b85775d01466dce50e (context), pc124-barema-b-2026-02-01/p-591cf406484acf078e008459 (context), pc124-barema-b-2026-02-01/p-673198e057bcd65bd5d3cbc9 (cited), pc124-barema-b-2026-02-01/p-6c8d051bd67bc89e2621d178 (context), pc124-barema-b-2026-02-01/p-793f29a23ca0b6beb7460cdb (cited), pc124-barema-b-2026-02-01/p-6574bb8cbbcff977c408477c (context), pc124-barema-b-2026-02-01/p-6edce93f855e1fdfea07fdec (context), pc124-barema-b-2026-02-01/p-a97418fae241b67ae94f16ab (cited), pc124-barema-b-2026-02-01/p-6c80dcf120b61694b61a7f09 (context), pc124-barema-b-2026-02-01/p-bf08a80364551377f3d64ce0 (context), pc124-barema-b-2026-02-01/p-97c45b44e5d9cad22459afb5 (cited), pc124-barema-b-2026-02-01/p-ec913d022a68deec6a3f4a41 (context), pc124-barema-b-2026-02-01/p-b021eeb544e287aacd4e1067 (cited), pc124-barema-b-2026-02-01/p-8916542a499a0ed487181ae2 (context), pc124-barema-b-2026-02-01/p-d73a53c72605d38cbb7a640e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e50847e7-af5c-4a78-a322-36c3079f3d7c","kind":"financial","title":"PC 124 travel-cost scale B (other means of transport) from 1 February 2026: weekly travel-cost refund by actual total daily distance","actor":{"text":"PC 124 employer of manual workers who travel by means other than train (scale B).","evidenceIds":["e2"]},"action":{"text":"Scale B column 2 gives the weekly travel-cost refund (terugbetaling reiskosten, bedrag per week) according to the actual total distance travelled per day in km (column 1).","evidenceIds":["e3","e4"]},"timing":[{"text":"Scale valid from 1 February 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Weekly refund examples: 1 km EUR 7.15; 2 km EUR 14.30; 30 km EUR 28.50; 80 km EUR 56.00; 110 km EUR 69.00; 160 km EUR 94.00; 190 km EUR 107.00; 230 km EUR 126.00; 280 km EUR 151.00; 310 km EUR 154.00; the last row, 350 km, is also EUR 154.00.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-fc08fc50331fdc1912458ccf324efcfe (9 passages, all read; evidence e15 is from the context passage p-d73a53c72605d38cbb7a640e, last page). The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output: columns are (1) actual total distance per day in km, (2) weekly travel-cost refund, (3) mobility allowance passenger, (4) driver alone, (5) driver of personnel, the last three per day. The column header in column 1 says total actual daily distance (\"totale afstand per dag\"), unlike scale A. The refund reaches EUR 154.00 at 284 km and stays at that amount up to the last row, 350 km (rows 284-350 checked, including context passage p-ec913d022a68deec6a3f4a41, which is not cited).","Amounts valid from 1 February 2026 in a secondary-source copy; later indexation not verified. Flie computes no pay. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Nieuw barema geldig vanaf 1 februari 2026"},{"id":"e2","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen"},{"id":"e3","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag"},{"id":"e4","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/"},{"id":"e5","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"1,0000 7,1500"},{"id":"e6","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"2,0000 14,3000"},{"id":"e7","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-82bf36008540b385a5f796e3","quote":"30,0000 28,5000"},{"id":"e8","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-48f594680d0669478015a577","quote":"80,0000 56,0000"},{"id":"e9","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-f3e75c22e84083708091b13a","quote":"110,0000 69,0000"},{"id":"e10","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-673198e057bcd65bd5d3cbc9","quote":"160,0000 94,0000"},{"id":"e11","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-793f29a23ca0b6beb7460cdb","quote":"190,0000 107,0000"},{"id":"e12","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-a97418fae241b67ae94f16ab","quote":"230,0000 126,0000"},{"id":"e13","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-97c45b44e5d9cad22459afb5","quote":"280,0000 151,0000"},{"id":"e14","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-b021eeb544e287aacd4e1067","quote":"310,0000 154,0000"},{"id":"e15","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-d73a53c72605d38cbb7a640e","quote":"350,00 154,0000"},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e1","e16"],"note":"The scale itself states that it is valid from 1 February 2026. The archived copy is published by a signatory union, not the deposited document; the PC 124 travel agreement of 30 September 2019 (art. 4) has the scales adapted at each change of the rail fares. Earlier scales applied other amounts before this date."},"applicationUntil":{"status":"UNKNOWN","note":"The scale shows no end date, but a new scale follows each change of the rail fares (art. 4 of the travel agreement of 30 September 2019); whether a later scale exists was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043

- inputSha256: `4389a719e1579945930d9e235e072a21d6e9aa414a7497870919de8d73838edd`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-wage-scales/p-4201cf4db5d745f8b6a5a51d (context), pc124-cao-2014-06-12-wage-scales/p-1a8d8c40e2c3d3fe193063c0 (cited), pc124-cao-2014-06-12-wage-scales/p-c849da16ffff2bbb9d632a5a (context), pc124-cao-2014-06-12-wage-scales/p-50d1d36c23e06542a67624c1 (cited), pc124-cao-2014-06-12-wage-scales/p-d14c4c85f2294f2cc4aa42de (cited), pc124-cao-2014-06-12-wage-scales/p-16d766f080b81116eb48f38d (cited), pc124-cao-2014-06-12-wage-scales/p-a880f9acbe212a7b0502709e (cited), pc124-cao-2014-06-12-wage-scales/p-80e995ec7a4cae6e572a3589 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2aaf21d0cc7af3ae0db99c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043","kind":"obligation","title":"PC 124 (from July 2014): travel between workshop and sites ordered by the employer is at the employer's cost and paid as working time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-1a8d8c40e2c3d3fe193063c0","quote":"zich van de werk- of bouwplaats naar een andere qu'il se rende de l'atelier ou du chantier à un autre"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-1a8d8c40e2c3d3fe193063c0","quote":"reiskosten voor zijn rekening nemen. de déplacement."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-1a8d8c40e2c3d3fe193063c0","quote":"ments est rémunéré comme temps de travail effectif."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-1a8d8c40e2c3d3fe193063c0","quote":"pour le premier déplacement du siège d'exploitation"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-1a8d8c40e2c3d3fe193063c0","quote":"pour autant que cette opération ne dure pas plus de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-1a8d8c40e2c3d3fe193063c0","quote":"dan 5 minuten. 5 minutes."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-d14c4c85f2294f2cc4aa42de","quote":"Artikel 12. In afwijking op artikel 11, tete lid heeft Article 12. Par dérogation à l'article 11, 1 er alinéa,"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-16d766f080b81116eb48f38d","quote":"artikel 8, 3 de lid van deze overeenkomst pas uit- l'article 8, 3 ème alinéa de la présente convention ne"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-a880f9acbe212a7b0502709e","quote":"artikel 19 van de Arbeidswet van 16 maart 1971 werd royal mettant à exécution l'article 19 de la Loi sur le"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-50d1d36c23e06542a67624c1","quote":"en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de l er juillet 2014 et remplace les chapitres 2, 5, 6, 7 et"},{"id":"e11","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e12","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-6926ea9932cf28451ca813cd","quote":"In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité."}],"actor":{"text":"PC 124 employers that require a blue-collar worker to go from the workshop or a site to another place of work.","evidenceIds":["e1"]},"action":{"text":"Bear the travel costs, and the extra time needed for such trips is paid as actual working time, without prejudice to the travel-cost agreement.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The paid-time rule does not apply to the first trip from the operating site to the site (or the last trip back) if it is preceded (followed) by loading (unloading) a van at the operating site with materials needed for the work lasting no more than 5 minutes; by derogation from the entry-into-force article, this exception only applies once a royal decree implementing Art. 19 of the Labour Act of 16 March 1971 has been adopted at the joint committee's request.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"From 1 July 2014 (replacing the 2011 provision).","evidenceIds":["e10"]}],"quantities":[{"text":"Loading or unloading of at most 5 minutes.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-948d8b94542356e7bafbdc9c51f4a8fd. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the CAO of 13 October 2011; it was made generally binding by the royal decree of 10 April 2015 archived as pc124-wage-scales-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read). Later PC 124 wage-scale agreements are archived and may restate or replace these provisions; not verified.","Same substance as the 2011 provision in existing proposition lk-aca396ce-45e2-4e06-8d12-16ab43cf9217 (which notes the royal-decree condition); this proposition records the 2014 text that replaced it. Whether the royal decree under Art. 19 of the Labour Act was adopted was not verified, so the loading exception's applicability is open. Passages p-16d766f080b81116eb48f38d and p-a880f9acbe212a7b0502709e are outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e11","e12","e13","e14"],"note":"Art. 11 of the PC 124 agreement of 12 June 2014: in force 1 July 2014. The royal decree making it generally binding was published on 6 May 2015 and takes effect from the same day (art. 32 of the Act of 5 December 1968). The date covers the main rule (travel costs and paid travel time). Art. 12 postpones the exception for loading or unloading a van of at most 5 minutes until a royal decree under art. 19 of the Labour Act has been made; no decree made for this exception was found in the archive (the royal decree of 12 July 2009 under art. 19 concerns waiting times of drivers and loaders and is older), so the start of that exception is not established. A similar rule applied earlier under the agreement of 13 October 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101

- inputSha256: `3965e2d2f0b1428d9bf83ca5ba6e3c31d75a9041ff0c36ecc54662e6b669e14f`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-wage-scales/p-80e995ec7a4cae6e572a3589 (context), pc124-cao-2014-06-12-wage-scales/p-50d1d36c23e06542a67624c1 (cited), pc124-cao-2014-06-12-wage-scales/p-d14c4c85f2294f2cc4aa42de (context), pc124-cao-2014-06-12-wage-scales/p-d115634e2d313f82fcc5d572 (context), pc124-cao-2014-06-12-wage-scales/p-46c606233bc1c5a34143a3b6 (cited), pc124-cao-2014-06-12-wage-scales/p-4201cf4db5d745f8b6a5a51d (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101","kind":"amendment","title":"PC 124 wage-scales CAO of 12 June 2014 replaced chapters 2, 5-8 of the 2011 conditions agreement from 1 July 2014, restating stamp cards and equal pay","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-50d1d36c23e06542a67624c1","quote":"Artikel 11. Deze CAO treedt in werking op 1 juli 2014 Article 11. La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-50d1d36c23e06542a67624c1","quote":"en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de l er juillet 2014 et remplace les chapitres 2, 5, 6, 7 et"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-50d1d36c23e06542a67624c1","quote":"maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-46c606233bc1c5a34143a3b6","quote":"letkaart\" en zijn \"getrouwheidskaart\" voorzien van de péries\" et sa carte \"fidélité\" munies des timbres né-"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-46c606233bc1c5a34143a3b6","quote":"maart 1957 tot oprichting van de Europese Gemeen- 1957 instituant la Communauté européenne, l'égalité"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-46c606233bc1c5a34143a3b6","quote":"b) dat de beloning voor arbeid in tijdloon dezelfde is b) que la rémunération accordée pour un travail payé"},{"id":"e7","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e8","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Chapters 2, 5, 6, 7 and 8 of the PC 124 CAO of 13 October 2011 on working conditions.","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on sectoral wage scales, concluded for an indefinite period and terminable with six months' notice by registered letter to the PC 124 chair; the new text restates, among others, that the worker must receive his bad-weather and fidelity cards with the necessary stamps within the set periods and that equal pay is ensured for men and women doing the same work (same measure for piecework, same pay for the same job for time work).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-948d8b94542356e7bafbdc9c51f4a8fd. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the CAO of 13 October 2011; it was made generally binding by the royal decree of 10 April 2015 archived as pc124-wage-scales-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read). Later PC 124 wage-scale agreements are archived and may restate or replace these provisions; not verified.","The restated card and equal-pay rules match existing propositions lk-c6ec76a3-1089-4218-ad4f-398493c09b68 and lk-e66b3a26-880c-4af4-9c13-94756f696d63 (2011 decree text); they are not duplicated as separate propositions. Passage p-50d1d36c23e06542a67624c1 is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e1","e2","e7","e8","e9"],"note":"Art. 11 of the PC 124 agreement of 12 June 2014: in force 1 July 2014. The royal decree making it generally binding was published on 6 May 2015 and takes effect from the same day (art. 32 of the Act of 5 December 1968). The restated rules on stamp cards and equal pay already stood in the replaced agreement of 13 October 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf

- inputSha256: `900fc746c8c5d233dfb93fa7554653c401d749a7965484c412f8620699d4e579`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-f249017e6f302403c854b228 (context), posting-act-2002/p-963fa7e66d09dced1b8bf5f7 (cited), posting-act-2002/p-732bbec2483bbe5e946367b6 (context), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (context), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (cited), programme-act-2006-12-27/p-326bd90601b4014878457d0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf","kind":"exception","title":"Posting Act 2002 art. 8 (as replaced by Programme Act 2006 art. 142, from 1 April 2007): a posting employer that made the Limosa declaration, or is exempt from it, need not draw up work rules or follow Programme Act 1989 part-time rules for a period set by the King","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven."},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"Het huidige artikel is niet van toepassing op de werkgever die een bestuurder tewerkstelt in Belgi"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"<W 2006-12-27/30, art. 142, 002; Inwerkingtreding : 01-04-2007>"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"(2)<W 2022-06-19/01, art. 16, 006; Inwerkingtreding : 11-07-2022>"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e7119f362778e61cd9ccc021","quote":"wordt vervangen als volgt :"}],"actor":{"text":"Employer posting workers to Belgium that made the Limosa prior declaration under art. 139 of the Programme Act (I) of 27 December 2006, or is exempt from it under art. 138, second paragraph.","evidenceIds":["e1","e2"]},"action":{"text":"Is not required, for a period set by the King, to draw up work rules under art. 4 of the Act of 8 April 1965, nor to comply with Title II, chapter IV, section 2 of the Programme Act of 22 December 1989.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The exemption depends on the Limosa declaration having been made (or a legal exemption from it).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Not applicable to an employer employing a driver in Belgium in road-transport sector activities (inserted 2022; such employers are exempted under art. 7/3 instead).","evidenceIds":["e5","e7"]}],"timing":[{"text":"Current text from Programme Act (I) of 27 December 2006, art. 142, in force 1 April 2007; third paragraph repealed by the Act of 11 December 2016; road-transport exclusion from 11 July 2022.","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-963fa7e66d09dced1b8bf5f7 (art. 8); the amending provision in the Programme Act (p-e7119f362778e61cd9ccc021, art. 142) is context. The content of the repealed third paragraph is not shown in the consolidated text.","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The royal decree of 1 April 2007, art. 1, sets the exemption period at twelve months (lk-68807b89-6824-4d1a-b598-95191d8e276a). The Limosa declaration itself (Programme Act 2006 arts. 137-139) is covered by existing propositions from the original Programme Act text (for example the art. 139 propositions); the consolidated current wording of art. 138-139 belongs to other packages and was not re-checked here.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, a foreign subcontractor's Limosa declaration (L1 receipt) is the trigger for these temporary exemptions; Flie may record that an L1 was shown but does not verify it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e7","e6"],"note":"Latest start among the parts of art. 8 of the Posting Act stated here: the road-transport exclusion, in force 11 July 2022 according to Justel (Act of 19 June 2022, art. 16). The exemption itself applies in this wording from 1 April 2007 (Programme Act (I) of 27 December 2006, art. 142); before 11 July 2022 it applied without that exclusion."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1785e33-870e-43ae-80d2-94b6a7e40ba7

- inputSha256: `e938da0059c1d09a05378924b24b9dbecef990baea3c0500152ce6faeba9db39`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-736657f412beaebc455f0103 (context), programme-act-2006-12-27/p-1a9152357ed0b70cc4e34ec4 (cited), programme-act-2006-12-27/p-3b853d853a8a4245f4c60a82 (cited), programme-act-2006-12-27/p-3f533448b4e01e8ec882d35f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1785e33-870e-43ae-80d2-94b6a7e40ba7","kind":"reference","title":"Programme Act (I) 2006 arts. 334-335 (Labour Relations Act): the King may add sector- or profession-specific criteria for authority, only after advice of the SIOD steering committee, the joint committees (or NAR) and the High Council for the Self-Employed within four months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"De Koning kan een lijst opstellen met specifieke criteria die eigen zijn aan"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"Deze lijst vult de criteria aan die in artikel 333 worden beoogd."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"Zij kunnen niet afwijken van de criteria bepaald in artikel 333"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"de mogelijkheid personeel in dienst te nemen of zich te laten vervangen;"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"in ruimtes en/of met materiaal werken die in eigen bezit zijn."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-3b853d853a8a4245f4c60a82","quote":"Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-3b853d853a8a4245f4c60a82","quote":"het Directiecomit"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-3b853d853a8a4245f4c60a82","quote":"de Hoge raad voor de zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-3b853d853a8a4245f4c60a82","quote":"specifieke criteria slechts bij een koninklijk besluit vastgesteld na overleg in de Ministerraad bepalen."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"Ingeval van samenloop tussen criteria per sector, criteria per beroep, en/of criteria per beroepscategorie hebben de laatstgenoemde voorrang op de vorige."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-1a9152357ed0b70cc4e34ec4","quote":"(1)<W 2012-08-25/07, art. 6, 015; Inwerkingtreding : 21-09-2012>"},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-3b853d853a8a4245f4c60a82","quote":"(1)<W 2012-08-25/07, art. 7, 015; Inwerkingtreding : 21-09-2012>"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-3b853d853a8a4245f4c60a82","quote":"(2)<W 2019-05-07/07, art. 34, 036; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"The King (federal government), when setting specific criteria for one or more sectors, professions, categories of professions or professional activities.","evidenceIds":["e1"]},"action":{"text":"May draw up a list of specific criteria completing the general criteria of art. 333; they may only consist of elements indicating whether authority exists and may not depart from the general criteria. Examples include the possibility of hiring staff or being replaced and working in own premises or with own equipment.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The King acts only after advice of the steering committee of the Social Intelligence and Investigation Service (SIOD), the competent joint committees or subcommittees (or the National Labour Council), and the High Council for the Self-Employed and SMEs; without a unanimous concurring advice within the period, only by royal decree deliberated in the Council of Ministers.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Where sector, profession and profession-category criteria overlap, the latter prevail over the former.","evidenceIds":["e10"]}],"timing":[{"text":"The advisory bodies give their advice within four months of the minister's request.","evidenceIds":["e6"]}],"limitations":["Research package rq-371ff573dd714cf19001db6c79edbbf5. Real articles: art. 334 and art. 335 of Title XIII, as replaced by the Act of 25 August 2012 (in force 21 September 2012).","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. Title XIII is the 'Labour Relations Act' (arbeidsrelatiewet); it is legislation, so no generally-binding royal decree is involved.","Specific construction criteria were adopted under art. 337/2 § 3, not under art. 334: the royal decree of 7 June 2013 replaces the nine presumption criteria for certain immovable works (proposition lk-109ac083-a305-425a-a366-743a8d0f4081, read in the Administrative Commission's 2023 annual report). Whether a royal decree under art. 334 exists for construction was not checked: the Commission's list of decrees is not in the archived excerpt (pages 45-46 only).","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: background for the subcontractor qualification indicators; no direct behaviour.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-09-21","evidenceIds":["e11","e12","e13"],"note":"Justel dates the replacement of art. 334, § 1 and of the whole of art. 335 by the Act of 25 August 2012 (arts. 6 and 7) 21 September 2012, the latest start of the wording stated here. Arts. 334, §§ 2 to 4 are older. A change of art. 335 dated 1 April 2019 only renames the policy field of one of the ministers who may ask for the advice, which this record does not state. Another wording applied before 21 September 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-85e730cb-2391-4fba-b812-63f2c58e0cab

- inputSha256: `ee02d1ecaeae43041f7aff94a4b2282c3039743d662ae107321cf6eec1c4e919`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), programme-act-2023-12-22/p-7e0263a4951bd59815820056 (context), programme-act-2023-12-22/p-211107564e0fbc6000025f15 (cited), programme-act-2023-12-22/p-f3417b297e75d58c3d33c75b (context), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85e730cb-2391-4fba-b812-63f2c58e0cab","kind":"deadline","title":"Title 5 chapter 1 (RSVZ withholding and partner/helper register) enters into force on a date set by the King, at the latest 1 July 2024","actor":{"text":"The King, by royal decree deliberated in the Council of Ministers, sets the commencement date; the chapter then applies to all parties under Title 5 chapter 1 of the Programme Act of 22 December 2023.","evidenceIds":["e1"]},"action":{"text":"The chapter enters into force on a date set by royal decree deliberated in the Council of Ministers, and at the latest on 1 July 2024.","evidenceIds":["e1"]},"timing":[{"text":"Latest entry into force 1 July 2024 (art. 77).","evidenceIds":["e1"]},{"text":"The Justel annotation of the consolidated royal decree no. 38 gives an entry into force of 1 July 2024 for art. 15/1, inserted by art. 65 of the Programme Act of 22 December 2023.","evidenceIds":["e2"]},{"text":"The act was published in the Belgian Official Gazette on 29 December 2023; the archived consolidated text lists several entry-into-force dates for the whole act.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. royal-decree-2024-07-17 (p-2dd29c1cbcebe8f1d9358d0a, p-f0991cc899676379ce52ffa8) also enters into force on 1 July 2024, the same day as Title 5 chapter 1. (corrected after the Fable review of 2026-12-08)","The header passage's list of entry-into-force dates covers the whole programme act, not only this chapter.","Cross-check 2026-12-08: economic-law-code-2013 arts. III.21 and III.29 notes (p-5d01162faee9e1c58b1d5b94, p-6721d40cf481df6f8967fce5) give the Programme Act of 22 December 2023 amendments (arts. 75, 76) an entry into force of 1 July 2024. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-7c1d5dff22339172a4742dfb) says the RSVZ withholding was originally planned for 1 January 2026, was postponed and 'treedt in werking' on 1 October 2026, whereas the archived royal-decree-38-1967 notes give art. 15/1 an entry into force of 1 July 2024 (p-d1fd1bc5f33efbce48d7361d). A deferring instrument is one possible reconciliation, but none is archived and its existence is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY); the archived texts can also be read together without one, because the § 6 duty arises only once the public database lists the debtor (royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c, p-128cadafd96d426933a3f9ca), so a later operational start need not conflict with the 1 July 2024 entry into force; no archived legal text records a 1 January 2026 date (correction 2026-12-08: liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4, also guidance, repeats the planned 1 January 2026 date and its postponement to 1 October 2026). DLPA is private commentary and does not settle the date. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) says the Programme Act of 22 December 2023 introduced the withholding (p-f90ddb39f1584f59a7917a9b), that RSVZ informs construction and cleaning enterprises from 1 October 2026 and sends warning letters from that date, monthly and preferably through the e-Box, to introduce the scheme gradually (p-faf683cd293ea16224aeec56, p-f3dcae0ec64cfe4ef12933db), and that the withholding 'treedt eind oktober in werking' (p-e4615daee3c18eaa21b435ab). It gives the end of October, not a day, and names no instrument that sets the start date or defers the 1 July 2024 entry into force in the royal-decree-38-1967 notes (p-d1fd1bc5f33efbce48d7361d). The day 30 October 2026 still comes only from other guidance (rsvz-withholding p-1240245f018e3618a0ddb72c), and whether any instrument sets it is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). A press release does not settle the date in law. (corrected after the Fable review of 2026-12-08)","Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Split from lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601 (art. 77 part). The header list of entry-into-force dates in the archived consolidated text (30 January 2023 ... 1 January 2025, 'onbepaald') covers the whole act and does not contain 1 July 2024; the 1 July 2024 date for this chapter comes from the Justel notes in the consolidated royal decree no. 38 (e2) and from the latest date in art. 77 (e1). No royal decree fixing an earlier date is in the archive, so on the archived texts the chapter applies by operation of art. 77 at the latest from 1 July 2024. The transitional registration duty of art. 78 is in lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1."],"jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-211107564e0fbc6000025f15","quote":"22 DECEMBER 2023. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-12-2023 en tekstbijwerking tot 02-07-2026)\nBron: Kanselarij van de Eerste Minister\nPublicatie: 29 december 2023"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601","evidenceIds":["e1","e3"],"note":"Art. 77 (commencement) part of the compound original; the art. 78 transitional duty is the other successor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e2","e4","e5"],"note":"Art. 77 of the Programme Act of 22 December 2023 brings the chapter into force on a date set by the King and at the latest on 1 July 2024. No royal decree with an earlier date was found in the archive, and Justel gives 1 July 2024 for art. 15/1 of royal decree no. 38, inserted by the same chapter. The implementing royal decree of 17 July 2024 starts on the same day as the chapter (art. 3), and Justel dates it 1 July 2024 too. This is the start of the legal text; guidance has the withholding applied in practice only from autumn 2026 (see limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b

- inputSha256: `2be3df7d093075174fc3845705112da58075f40f2dc9f7ade8989c112bc9f24a`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context), programme-act-2026/p-74d8ff1a3571aa807755d5f4 (context), programme-act-2026/p-5769e094b53bee7945bbdfe1 (cited), programme-act-2026/p-d216b62af9b6c4206b22a63f (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b","kind":"amendment","title":"Programme Act of 30 May 2026 art. 142: replaced art. 15/1 § 4 of royal decree no. 38 (notice by registered mail, fifteen calendar days, then listing in a public database with evidential value)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"Art. 142. In artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"paragraaf 4 wordt vervangen als volgt:"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in "},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het vorige lid."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"worden de woorden \"de gegevens bedoeld in paragraaf 2\" vervangen door de woorden \"de gegevens bedoeld in paragraaf 4\""},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"in paragraaf 6 worden de woorden \"voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2\" vervangen door de woorden \"voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4\"."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-5769e094b53bee7945bbdfe1","quote":"Publicatie: 1 juni 2026"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"actor":{"text":"The legislature, amending art. 15/1 of royal decree no. 38; under the new § 4, RSVZ (notifying and listing) and the contractor or subcontractor with social debts.","evidenceIds":["e1","e3"]},"action":{"text":"Replaces § 4: when RSVZ finds that a contractor or subcontractor has social debts, it notifies it by registered mail or any other means guaranteeing the date and assured delivery; if within fifteen calendar days the debts are neither settled nor covered by an instalment plan with the social insurance fund, the (sub)contractor is listed as a debtor in a publicly accessible database with evidential value for the § 6 withholding duty, and is no longer marked once it has no social debts. §§ 5 and 6 are made to refer to § 4 and to the § 6 duty.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Listing requires that RSVZ has established social debts and notified them, and that neither settlement nor an instalment plan followed within the period.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The listing ends as soon as the (sub)contractor has no more social debts.","evidenceIds":["e5"]}],"timing":[{"text":"Fifteen calendar days after the notice.","evidenceIds":["e4"]},{"text":"Published 1 June 2026; in force 11 June 2026 according to the Justel note in the consolidated royal decree no. 38, which already shows the new wording.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Fifteen calendar days.","evidenceIds":["e4"]}],"limitations":["Sources: programme-act-2026 (Justel page of the Programme Act of 30 May 2026, saved 4 December 2026) and royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026). Authentic Gazette text and the French version were not compared.","Compared with § 4 as enacted by the Programme Act of 22 December 2023 (programme-act-2023-12-22 p-79932ee0d71129741260fe12), the notice by registered or equivalent means, the fifteen calendar days, the settlement-or-instalment-plan test and the delisting are unchanged. What changes: the listing is in 'een' public database defined in § 4 itself with evidential value for the § 6 duty, instead of 'de' database of § 2 (the RSVZ database whose data are kept at most five years); and §§ 5 and 6 now point to § 4 and to the § 6 duty, correcting the 2023 reference to 'de in § 4 bedoelde verplichting'. The second paragraph of § 6 (contractor paying a subcontractor) still reads 'een voor het publiek toegankelijke gegevensbank'.","Title 8 chapter 1 of the Act has no entry-into-force article of its own (art. 141 closes the preceding chapter); the 11 June 2026 date is Justel's. The article sets no start date for the withholding; the text setting 30 October 2026 and any phasing (rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED.","Whether RSVZ's e-Box warning letters are the § 4 notice is not stated. Flie must not infer a debtor status or a listing date; only the official RSVZ check shows a status.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e10","e8"],"note":"Justel dates the new wording of art. 15/1 of royal decree no. 38 (Programme Act of 30 May 2026, art. 142) 11 June 2026. The Act was published on 1 June 2026, and the archive shows no start clause of its own for this article. From 1 July 2024 an earlier wording applied with the same notice and fifteen-day period. When RSVZ actually starts listing debtors is not set by this text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b37d436-5894-44bf-acd8-914b28fa1267

- inputSha256: `23968845c9f4b0476578635407a72b8a09b027a923497c1473dc3f6c505d9c6f`
- dependencyDigests: `{}`
- passages: recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (cited), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b37d436-5894-44bf-acd8-914b28fa1267","kind":"definition","title":"Recovery code article 53: principal, contractor and subcontractor for the tax joint liability scheme","actor":{"text":"Parties to agreements for 'works' within recovery code articles 54 to 59.","evidenceIds":["e1"]},"action":{"text":"'Principal' (opdrachtgever) is anyone who orders works to be carried out for a price. 'Contractor' (aannemer) is anyone who undertakes to carry out works for a principal for a price, and every subcontractor in relation to the subcontractors after it. 'Subcontractor' (onderaannemer) is anyone who undertakes, directly or indirectly and at any stage, for a price to carry out all or part of the work entrusted to the contractor, or to make workers available for it.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"For activities designated by the King under article 53, first paragraph, 1°, b, the King may, after unanimous advice of the competent joint committees, assimilate the contractor to the principal; that contractor then takes over all the principal's rights and obligations under articles 54 to 59.","evidenceIds":["e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","The 'contractor' definition makes a subcontractor that itself engages subcontractors a contractor towards them, so one company can hold both roles on the same project.","Cross-check 2026-12-08: the third paragraph of art. 53 (p-8bce7cf4f3abf43d13f95723) lets the King assimilate the contractor to the principal for point b) activities; royal-decree-2007-12-27 art. 3 (p-5e7b6fdc69fb80c7804dd495, restored by the royal decree of 16.12.2015, in force 22.12.2015) does so for the meat sector. No such assimilation for construction works was found in that decree."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-53","passageId":"p-d6e0acba46cb3ad2b05c47d9","quote":"2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e2","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;"},{"id":"e3","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;"},{"id":"e4","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e5","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever."},{"id":"e6","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over."},{"id":"e7","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e7"],"note":"Start of the archived wording of art. 53 of the Recovery Code, as amended by the Act of 20 December 2021. The archived page does not show which words that Act changed; art. 53 itself is in force since 1 January 2020, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-be187f8f-cd5d-44ff-a8e1-e9a592b3c68a

- inputSha256: `a690988e63f0cad674349fabc2f96c79fab66df25e1b427056ceb13bcadd87f9`
- dependencyDigests: `{}`
- passages: recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (cited), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be187f8f-cd5d-44ff-a8e1-e9a592b3c68a","kind":"definition","title":"Recovery code article 53: 'works' that trigger the tax joint liability and withholding scheme","actor":{"text":"Principals, contractors and subcontractors for the application of recovery code articles 54 to 59.","evidenceIds":["e1"]},"action":{"text":"'Works' means the activities listed in article 20, § 2, of VAT royal decree no. 1 of 29 December 1992, plus the delivery of ready-mixed concrete referred to in the royal decree of 4 March 1975 on the construction joint committee, and activities or works designated by the King.","evidenceIds":["e2","e4"]},"exceptions":[{"text":"A closed list of 33 agricultural, horticultural, forestry and landscape-maintenance activities (from cultivation of cereals to landscape care) is excluded from 'works' under point a).","evidenceIds":["e3","e5","e6"]}],"timing":[{"text":"The archived text notes article 53 was amended by the Act of 20 December 2021, in force on 7 January 2022.","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","Whether a given job is 'works' depends on article 20, § 2, of VAT royal decree no. 1 and on any royal decree issued under point b). Cross-check 2026-12-08: art. 20 § 2 is archived as vat-royal-decree-1-art-20 (current text from 01.01.2024, p-832fa2b5680f41fcc33433a2: all work in immovable property within the meaning of art. 19 § 2 of the VAT Code, plus listed operations); the point b) designations are royal-decree-2007-12-27 arts. 1 and 2 (p-e66fe06fdaeab2b70c6c0a6d, p-01d0268de2b5560e05ca3ee9), whose references to art. 53 were inserted by royal-decree-2019-12-20 arts. 16 and 17 (p-7eaf9c12a5d2b9d7ccc9f43f, p-4de17cb490e0127e42e9d742). The 33 excluded activities are spread over two passages and were not reproduced item by item here; read the full list in the original.","Royal decree of 27 December 2007 article 1 and 2 (in this archive) designate security-services and meat-sector activities under point b); no construction-specific designation was identified in that decree."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:"},{"id":"e2","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde; alsook de levering van stortklaar beton"},{"id":"e3","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"met uitzondering van de volgende werkzaamheden:"},{"id":"e4","sourceId":"recovery-code-art-53","passageId":"p-d6e0acba46cb3ad2b05c47d9","quote":"b) de door de Koning bepaalde activiteiten of werkzaamheden;"},{"id":"e5","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;"},{"id":"e6","sourceId":"recovery-code-art-53","passageId":"p-d6e0acba46cb3ad2b05c47d9","quote":"33) landschapsverzorging."},{"id":"e7","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e7"],"note":"Start of the archived wording of art. 53 of the Recovery Code, as amended by the Act of 20 December 2021. The archived page does not show which words that Act changed; art. 53 itself is in force since 1 January 2020, so an earlier wording may have applied before this date. The list in art. 20, § 2, of VAT royal decree no. 1, to which art. 53 refers, has its own dates and is not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf226084-6a40-4352-97fa-36af425ea03b

- inputSha256: `711f788d689a0a1286e0774ecef562b916faa8989e5b1fe6d1cd29c1ef89515c`
- dependencyDigests: `{}`
- passages: recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bf226084-6a40-4352-97fa-36af425ea03b","kind":"definition","title":"Recovery code article 53: 'fiscal and non-fiscal debts' and the payment-plan and reorganisation carve-outs","actor":{"text":"Contractor or subcontractor whose debts are assessed under recovery code articles 54 to 59.","evidenceIds":["e1"]},"action":{"text":"'Fiscal and non-fiscal debts' are sums owed under fiscal and non-fiscal claims, including unpaid amounts under the article 54 joint liability, and sums owed under foreign tax claims for which recovery assistance was requested under international and EU instruments.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Sums covered by a correctly observed payment plan, and debts in suspension during the suspension period of a judicial reorganisation (Code of economic law, book XX, title V), are not debts for articles 54 to 59.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","How the FPS Finance database (article 55, § 5) reflects payment plans and reorganisation suspensions was not verified; no archived source covers it (circular-2024-c-88, p-6e3d77bd0e34d342f6fbe6e4, only repeats the carve-outs)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;"},{"id":"e2","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten."},{"id":"e3","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e4","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e4"],"note":"Start of the archived wording of art. 53 of the Recovery Code, as amended by the Act of 20 December 2021. The archived page does not show which words that Act changed; art. 53 itself is in force since 1 January 2020, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8c62e17-d86d-4673-86d4-9ed69327d93c

- inputSha256: `40f3390e37e1fc4d4de32654974cb52fb8ba0e7359ec696ba795fb12f12f1087`
- dependencyDigests: `{}`
- passages: recovery-code-art-54/p-8b1b19126d574efa3707e54d (cited), recovery-code-art-54/p-5998899fe58a59894274c8f7 (cited), recovery-code-art-54/p-c321c4a3656fc2aa98f03ac8 (cited), recovery-code-art-54/p-1155ca601a8191ea7a48d4f6 (cited), recovery-code-art-54/p-f0ba965b5ddf336a82b0af03 (cited), recovery-code-art-54/p-d22328da3ac76e998785adc9 (cited), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (cited), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (context), various-fiscal-provisions-act-2026-02-10/p-7539e7e53cab928dfeafc9c6 (context), various-fiscal-provisions-act-2026-02-10/p-3a164d50b13e72f8ea9e37b1 (cited), various-fiscal-provisions-act-2026-02-10/p-d9d23e8a432e43a64d4dfe25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8c62e17-d86d-4673-86d4-9ed69327d93c","kind":"financial","title":"Recovery code article 54: joint liability for a (sub)contractor's tax debts, capped at 35% of the price","actor":{"text":"Principal engaging a contractor, or contractor engaging a subcontractor, for article 53 works.","evidenceIds":["e1","e2"]},"action":{"text":"Is jointly and severally liable for the fiscal and non-fiscal debts of its co-contractor, including debts of the partners of a company without legal personality acting as (sub)contractor; Civil Code articles 5.160 to 5.164 apply.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The co-contractor has fiscal and non-fiscal debts when the agreement is concluded; the liability also covers debts arising during performance of the agreement.","evidenceIds":["e1","e2","e6"]}],"exceptions":[{"text":"The liability is not applied where the 15% withholding of article 55 was correctly made at each payment to a (sub)contractor with debts, and amounts paid over reduce it where the withholding was not correctly made (article 55, § 4); it does not apply where the social security joint liability of article 30bis, § 3 or 30ter, § 2 of the Act of 27 June 1969 was already applied to the same principal or contractor (article 54, § 7).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Debts existing at conclusion of the agreement may be claimed whatever their date of establishment.","evidenceIds":["e5"]}],"quantities":[{"text":"Liability limited to 35 percent of the total price of the works entrusted to the contractor or subcontractor, excluding VAT.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","The archived page states article 54 was amended by article 35 of the Act of 10 February 2026 (Belgian Official Gazette 27 February 2026, Numac 2026001286), in force on 9 March 2026, and shows the text after that amendment. Correction and cross-check 2026-12-08: the amending act is now archived as various-fiscal-provisions-act-2026-02-10 (Justel; title p-3147883533a02d1112b5146c: published 27 February 2026, Numac 2026001286, in force 9 March 2026). Its art. 35 (p-3a164d50b13e72f8ea9e37b1), in Title 4 on the recovery code, only replaces in art. 54, § 3 the words 'De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek' by 'De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek'; art. 34 (p-7539e7e53cab928dfeafc9c6) makes a similar reference update in art. 1 of the code. The earlier statement that the act was not archived and that the Civil Code reference change was only an inference is superseded: the change is confirmed: art. 35 replaces the Civil Code reference in § 3 (old arts. 1200 to 1216 by Book 5 arts. 5.160 to 5.164) and leaves §§ 1, 2 and 4 to 8, including the 35 percent cap, untouched; whether the move to the Book 5 rules on joint and several debtors changes anything in substance is not shown by the archived text (corrected after the Fable review of 2026-12-08). vat-act-2026-02-10 is a different act of the same date (Numac 2026001291). § 3 (p-1155ca601a8191ea7a48d4f6) thus refers to arts. 5.160 to 5.164 of the Civil Code (joint and several debtors, archived in civil-code-book-5-obligations-2022), while the social counterpart art. 30bis § 3 (social-security-act-1969, p-2e81f493b150b2b7a3791242) still refers to old Civil Code arts. 1200 to 1216. Current force not certified.","Cross-references to article 55, § 4, article 54, § 7 and article 58 are recorded in separate propositions from this research package.","Correction (Opus review 2026-12-10): following the Fable correction line above, the exception now rests on its own quotes, art. 54, § 7 (e7) and art. 55, § 4 (e8, e9), instead of § 1; the reference to art. 58, which these quotes do not cover, was dropped from the claim and is left to its separate proposition.","Correction (Fable review 2026-12-08): the exception 'Article 55, § 4 … disapplies or reduces this liability …; article 54, § 7 and article 58 contain further exceptions' cites only e1 (recovery-code-art-54 § 1, p-5998899fe58a59894274c8f7), which states none of these exceptions; it is a cross-reference to the separate propositions on art. 55 § 4, art. 54 § 7 and art. 58, not evidence from § 1."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-54","passageId":"p-5998899fe58a59894274c8f7","quote":"§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e2","sourceId":"recovery-code-art-54","passageId":"p-c321c4a3656fc2aa98f03ac8","quote":"§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e3","sourceId":"recovery-code-art-54","passageId":"p-1155ca601a8191ea7a48d4f6","quote":"§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid."},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-d22328da3ac76e998785adc9","quote":"§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer."},{"id":"e5","sourceId":"recovery-code-art-54","passageId":"p-f0ba965b5ddf336a82b0af03","quote":"§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.\nZij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging."},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-ee3900eb7aca95b2eaf67fd9","quote":"§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis"},{"id":"e8","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-8b1b19126d574efa3707e54d","quote":"Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-3a164d50b13e72f8ea9e37b1","quote":"In artikel 54, § 3, van hetzelfde Wetboek, worden de woorden \"De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek\" vervangen door de woorden \"De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek\"."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-09","evidenceIds":["e10","e11"],"note":"Start of the reference in art. 54, § 3, of the Recovery Code to arts. 5.160 to 5.164 of the Civil Code, the latest quoted part (Act of 10 February 2026, art. 35). The archived page shows no other amendment of art. 54, which with art. 55 is in force since 1 January 2020; the liability and the 35 percent cap therefore applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7450113-cb4c-443b-9d7c-2c2876403ca5

- inputSha256: `8390b5ff75be1a94da33bad41277d3473b50da9945113f42feeb914ec7f7f078`
- dependencyDigests: `{}`
- passages: recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context), various-fiscal-provisions-act-2026-02-10/p-7539e7e53cab928dfeafc9c6 (context), various-fiscal-provisions-act-2026-02-10/p-3a164d50b13e72f8ea9e37b1 (cited), various-fiscal-provisions-act-2026-02-10/p-d9d23e8a432e43a64d4dfe25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7450113-cb4c-443b-9d7c-2c2876403ca5","kind":"exception","title":"Recovery code article 54, § 7: no tax joint liability where social security chain liability was already applied","actor":{"text":"Principal or contractor otherwise liable under recovery code article 54.","evidenceIds":["e1"]},"action":{"text":"The article 54 tax joint liability does not apply to that principal or contractor when the joint liability under article 30bis, § 3, or article 30ter, § 2, of the Act of 27 June 1969 (social security debts) has already been applied to the same principal or contractor.","evidenceIds":["e1"]},"conditions":[{"text":"The social security joint liability must already have been applied in respect of the same principal or contractor.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","The text does not say whether 'applied' means claimed, enforced or paid. Cross-check 2026-12-08: no archived text defines it: circular-2024-c-88 (p-6e3d77bd0e34d342f6fbe6e4) and fod-withholding-construction (p-6119e51a772330e0caabeabf) only repeat the statutory wording ('reeds is toegepast' / 'reeds wordt toegepast'). The reverse rule is in social-security-act-1969 art. 30bis § 3, last paragraph (p-2e81f493b150b2b7a3791242, Justel text updated to 02.07.2026): social joint liability is limited to 65 percent where the art. 54 § 4 WMGI liability 'is toegepast' against the same principal or contractor; rsz-withholding-overview (p-4510cd41d374c3d56a5f88c7) says the same, still citing former art. 402 § 4 WIB 92. Which liability is 'applied' first remains unresolved; case law was not checked."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e2","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-3a164d50b13e72f8ea9e37b1","quote":"In artikel 54, § 3, van hetzelfde Wetboek, worden de woorden"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e2","e3"],"note":"Entry into force of art. 54 of the Recovery Code. The only amendment that the archived page shows (Act of 10 February 2026, art. 35, 9 March 2026) changes § 3, not § 7. Art. 139, second paragraph, of the Act of 13 April 2019 let the King set an earlier date per category of claim; no such decree was checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72747e17-681b-444b-afae-a33dd8e23edc

- inputSha256: `59200026d80521e9874fadb88cfeebcd8a401549426e5ddb06d08f23326cb52d`
- dependencyDigests: `{}`
- passages: recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-55/p-1674d3dee3407de61808d70b (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (cited), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72747e17-681b-444b-afae-a33dd8e23edc","kind":"threshold","title":"Recovery code article 55, § 5: FPS Finance debt database and the debt certificate for invoices of 7,143 euro or more","actor":{"text":"Principal or contractor that finds through the FPS Finance database that it must withhold under article 55, §§ 1 and 2.","evidenceIds":["e1","e2"]},"action":{"text":"Where the invoice presented is 7,143 euro or more, invites its co-contractor to provide a certificate showing the amount of the debt; it must withhold and pay over 15 percent of the amount owed, excluding VAT, if the co-contractor confirms that its debts exceed the withholdings to be made or does not provide the certificate within one month of the request.","evidenceIds":["e2"]},"conditions":[{"text":"FPS Finance makes a public database available that has evidential value for articles 54 and 55 to establish whether the co-contractor has fiscal and non-fiscal debts.","evidenceIds":["e1"]},{"text":"The certificate reflects the debt on the day it is drawn up; its validity period is set by the King.","evidenceIds":["e2"]}],"timing":[{"text":"Co-contractor has one month from the request to provide the certificate.","evidenceIds":["e2"]}],"quantities":[{"text":"Invoice amount threshold: 7,143 euro or more.","evidenceIds":["e2"]},{"text":"Withholding rate: 15 percent of the amount owed, excluding VAT.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","The text does not say on which VAT basis the 7,143 euro invoice amount is measured ('het bedrag van de factuur'). Cross-check 2026-12-08: only guidance reads it as excluding VAT: circular-2024-c-88 (p-08230f7577f315106dd1df5a) and rsz-withholding-faq-invoice (p-15bee4ef2a912785b70b9baa). Where the certificate shows debts lower than the withholding, § 3 (p-ca666b97bb201a4a20e8cb9b) limits withholding to the debt, and the circular says the withholding is then limited to the debt on the certificate.","Cross-check 2026-12-08: royal-decree-2019-12-20 art. 5 (p-dbdfa269947dca0a504f4077) sets the certificate validity at twenty days following its issue by the competent receiver (decree in force 1 January 2020 under art. 22). Current force not certified.","Public database consultation is an official FPS Finance service; Flie must not infer debt status from any other source or claim a check succeeded without the authoritative result.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), an archived copy of the FOD Financiën and RSZ online service page (not law, undated), describes 'Check Inhoudingsplicht': entering the contractor's enterprise number shows in one click whether withholding on the invoice applies and whether an amount must be paid over to FOD Financiën and/or RSZ, for works in immovable property, guarding and surveillance services and certain meat-sector activities. The page does not name the service's web address, its statuses or a start date for the RSVZ part.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-234261845802ecc2b5a7d0f5) describes the combined check before each invoice payment: enter the enterprise number (or a foreign contractor's identification data); green means no withholding and a control certificate can be downloaded and kept as proof if the invoice is paid before its validity ends; red gives the percentage, the account number and the payment reference. It does not mention the EUR 7,143 threshold or the art. 55, § 5 debt certificate and states no validity period, so it settles no point of art. 55, § 5."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55."},{"id":"e2","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."},{"id":"e3","sourceId":"recovery-code-art-55","passageId":"p-09cd636441a49a7fcd17daae","quote":"Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e3"],"note":"Entry into force of art. 55 of the Recovery Code; the archived page shows no later amendment of art. 55. Art. 139, second paragraph, of the Act of 13 April 2019 let the King set an earlier date per category of claim; no such decree was checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-abd95904-7ee4-47cf-905d-4169aba39be0

- inputSha256: `c945fe77c77f153447649fb6c2e05cdb546786f9a70f844415e2295ea5a41cc4`
- dependencyDigests: `{}`
- passages: recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-abd95904-7ee4-47cf-905d-4169aba39be0","kind":"exception","title":"Recovery code article 58: private natural-person principals excluded from joint liability and withholding","actor":{"text":"Principal who is a natural person.","evidenceIds":["e1"]},"action":{"text":"Articles 54 (joint liability) and 55 (withholding) do not apply to that principal to the extent that it has article 53 works carried out for purely private purposes.","evidenceIds":["e1"]},"conditions":[{"text":"Natural person; purely private purposes; only to that extent.","evidenceIds":["e1"]}],"timing":[{"text":"Archived note: article 58 in force on 1 January 2020.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","Mixed private and professional use is not resolved by this text ('in de mate dat'); a contractor's own obligations towards its subcontractors are unaffected by this exception for the private principal.","Cross-check 2026-12-08: for the parallel social-security scheme, rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-d82cab9b44277444b636d4dc) says works ordered by a natural person for private purposes must still be declared by the contractor, who marks the principal as such, and that the private principal itself is outside arts. 30bis and 30ter and applies no withholding; social-security-act-1969 art. 30bis, § 10 (p-424476065e5497d5fae724d0) contains the corresponding exclusion. This guidance does not interpret article 58 of the recovery code."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e2","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"Art. 58 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e2"],"note":"Entry into force of art. 58 of the Recovery Code; the archived page shows no later amendment of art. 58. The definition of works in art. 53, to which it refers, has its archived wording since 7 January 2022. Art. 139, second paragraph, of the Act of 13 April 2019 let the King set an earlier date per category of claim; no such decree was checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-65e66af8-a945-4c58-936c-c090480c630d

- inputSha256: `bdf7e324213a5a671d6c46349ca5145222f02729f9a1dd4a15d3c3e95e97b655`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (cited), royal-decree-2007-12-27-gazette/p-c27f516f8ba061fe80fedcee (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65e66af8-a945-4c58-936c-c090480c630d","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §3: components of an employer's own social debts","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de socialezekerheidsbijdragen;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de eventuele gerechtelijke kosten."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e9","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"}],"actor":{"text":"Employer.","evidenceIds":["e1"]},"action":{"text":"Own social debts consist of social security contributions, contribution surcharges and late interest (art. 28 of the Act of 27 June 1969), fixed indemnities (arts. 28, 29, 29bis and 30 of that Act and art. 38 §3quater of the Act of 29 June 1981) and any court costs.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Used to delimit joint liability under art. 30bis; verify current wording and how it combines with the Act. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: the same art. 26, § 3, from the consolidated text royal-decree-2007-12-27 is stated in lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61; the wording is unchanged.","Opus review 2026-12-10: the action named the fixed indemnity of art. 38, § 3quater of the Act of 29 June 1981 without a quote; it was added. The consolidated text royal-decree-2007-12-27 (amendments published to 12 February 2026) carries § 3 with the same six items, while §§ 1, 2 and 2/1 are repealed from 1 April 2019. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8","e9"],"note":"Art. 43 of the royal decree of 27 December 2007: in force on 1 January 2008; the exclusions listed there do not concern art. 26. The archived consolidation (amendments published up to 12 February 2026) prints art. 26, § 3, with the same six items and no amendment marker; the amendments of 2010, 2013 and 2018 noted under the article are not marked in § 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9

- inputSha256: `38b0a73ef74e25cb3196ec97621632830a49d5720a97d68ba602ee816e7d2199`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-61861b5da819039e74010f41 (context), royal-decree-2007-12-27-gazette/p-12b6669db38da66f7694134d (cited), royal-decree-2007-12-27-gazette/p-1b47df2dcaa3b614d76a4cdb (context), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9","kind":"deadline","title":"Royal decree 27 December 2007 art. 23, second paragraph: validity of the RSZ certificate under art. 30bis §4","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"Het in artikel 30bis, § 4, zesde lid, bedoelde attest is geldig gedurende"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"twintig dagen volgend op de uitreiking ervan door de Rijksdienst voor"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"RSZ issuing the certificate referred to in art. 30bis §4, sixth paragraph, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"The certificate is valid for a limited period after issue.","evidenceIds":["e1","e2"]},"timing":[{"text":"Twenty days following its issue by RSZ.","evidenceIds":["e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The consolidated text is archived as royal-decree-2007-12-27 and was compared on 9 December 2026 (see the follow-up below); later amendments, effective dates and current applicability were not otherwise verified.","What the certificate attests is defined in art. 30bis §4 of the Act (archived as social-security-act-1969, read on 9 December 2026). Current RSZ practice relies on an online consultation of the withholding obligation; that was not verified in this archive. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: the current art. 23, second paragraph (twenty days, now also for art. 30ter, § 4, sixth paragraph) is stated in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, citing the consolidated text royal-decree-2007-12-27.","Follow-up 2026-12-09: the consolidated decree (`royal-decree-2007-12-27`) and art. 30bis, § 4, of the Act (`social-security-act-1969`) were read now. Consolidated art. 23, second paragraph (amended with effect from 1 September 2013), makes the certificate of arts. 30bis, § 4, sixth paragraph, and 30ter, § 4, sixth paragraph, valid for twenty days following its issue by RSZ: the twenty days are unchanged and now also cover art. 30ter. Art. 30bis, § 4, sixth paragraph: where the public RSZ database shows that withholding is needed and the invoice is EUR 7,143.00 or more, the principal or contractor invites the co-contractor to provide a certificate showing the debt as contributions, surcharges, civil sanction, interest and court costs on the day it is drawn up; the King sets its validity; if the debts exceed the withholding or no certificate is provided within a month, 35% of the invoice amount is withheld. Consistent with the claim; claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e3","e4"],"note":"Start of the current wording of art. 23, second paragraph, of the royal decree of 27 December 2007, which names both art. 30bis and art. 30ter (royal decree of 17 July 2013, art. 4). This date is later than strictly necessary: the wording first published, quoted in this record and naming only art. 30bis, already set the same twenty days, and the decree is in force since 1 January 2008 (art. 43)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0c189256-cd1e-469b-989d-e667ebd481ed

- inputSha256: `cb215c50b9d844ed8b6d5b045e9c6375ab8fb41450b3a844efdd49fc2f24ca20`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-b17d1eb01de7807d48c45c01 (context), royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (cited), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (context), royal-decree-2014-02-11/p-2130576541cb7e05585bb59a (context), royal-decree-2014-02-11/p-0aafb2282a5138a52bd43987 (cited), royal-decree-2014-02-11/p-30da703a363dee6b2ef88c77 (context), social-security-act-1969/p-548fef620c4b5292c4208408 (context), social-security-act-1969/p-f1486ab62c6bdf8d735ea882 (cited), social-security-act-1969/p-4f04ea002f640e3448bd1e1f (context), programme-act-2022-12-26/p-f59134d98dec5d3bc03ee646 (context), programme-act-2022-12-26/p-59316c77483e80d51645d05e (cited), programme-act-2022-12-26/p-2751d491bbf7b924a6bd4afb (cited), programme-act-2022-12-26/p-d259e16e615a1422b00fd75e (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c189256-cd1e-469b-989d-e667ebd481ed","kind":"deadline","title":"Royal decree 11 February 2014 art. 6: RSZ retains presence-registration data for seven years","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-63490c14082e0a2dd21008eb","quote":"Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-0aafb2282a5138a52bd43987","quote":"is de termijn van 7 jaar, de verjaringstermijn waarnaar artikel 42, vierde lid, van de wet van 27 juni 1969"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-f1486ab62c6bdf8d735ea882","quote":"In afwijking van deze regel wordt de verjaringstermijn verlengd tot [9 tien]9 jaar"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-59316c77483e80d51645d05e","quote":"wordt in het eerste en in het vierde lid het woord \"zeven\" vervangen door het woord \"tien\""},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-2751d491bbf7b924a6bd4afb","quote":"De artikelen 50 en 51 treden in werking op 1 januari 2023."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"dit besluit treden in werking op 1 april 2014."}],"actor":{"text":"RSZ.","evidenceIds":["e1"]},"action":{"text":"Guarantees retention and stability of the presence-registration data.","evidenceIds":["e1"]},"timing":[{"text":"Seven years (art. 6 of the royal decree, not amended by the royal decree of 16 September 2026). The report to the King ties this to the limitation period of art. 42, fourth paragraph, of the Act of 27 June 1969 applicable in case of fraud, which was seven years when the decree was made.","evidenceIds":["e1","e2"]},{"text":"Programme Act of 26 December 2022 art. 51 replaced 'zeven' by 'tien' in the first and fourth paragraphs of art. 42, in force 1 January 2023 (art. 52), and the archived consolidated art. 42 reads ten years; the seven years of art. 6 therefore no longer equal the fraud limitation period of art. 42, and art. 6 still says seven years.","evidenceIds":["e3","e4","e5"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Retention by RSZ of the official database, not a retention duty for a company's own records; the rationale comes from the non-normative report to the King. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5","e6"],"note":"Latest start among the parts of this record: the ten-year period of art. 42 of the Act of 27 June 1969 with which the record compares art. 6 (Programme Act of 26 December 2022, arts. 51 and 52). The seven-year retention itself (royal decree of 11 February 2014, art. 6) applies since 1 April 2014 (art. 18) and shows no later amendment; the royal decree of 16 September 2026, in force on 1 January 2027, does not amend art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550

- inputSha256: `a44c9212019ffb81116c6d497c79426fbe08797820ffe67e80df592c32efc430`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550","kind":"reference","title":"Royal decree 11 February 2014 on electronic presence registration: identity, publication and entry into force","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Publicatie: 21 februari 2014"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"tekstbijwerking tot 19-12-2022"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"dit besluit treden in werking op 1 april 2014."}],"actor":{"text":"Royal decree of 11 February 2014 executing arts. 31ter, 31quinquies, 31sexies and 31septies of the Welfare Act of 4 August 1996 and art. 13 of the Act of 27 December 2012 on electronic presence registration on temporary or mobile construction sites.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the conditions and detailed rules for electronic presence registration on temporary or mobile construction sites.","evidenceIds":["e2"]},"timing":[{"text":"Published 21 February 2014; entry into force 1 April 2014; archived text updated to 19 December 2022.","evidenceIds":["e3","e4","e5"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e4","e6"],"note":"Art. 18 of the royal decree of 11 February 2014: in force on 1 April 2014. This date is for the decree as a whole, not for every article in its current wording: arts. 1 and 12 were amended from 29 December 2022, and the royal decree of 16 September 2026 changes several articles and repeals art. 10 from 1 January 2027 without ending the decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-099f8d255a46c42b477cfa7e (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 4. Wanneer een vaste arbeider arbeidsongeschikt is, wegens ziekte of ongeval, zwangerschap, een arbeidsongeval of een beroepsziekte, kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht.
De werkgever dient deze vervanging mee te delen aan de syndicale afvaardiging van de onderneming.
Wanneer de arbeidsongeschiktheid van de vaste arbeider een einde heeft genomen en de betrokkene het werk hervat op basis van de oorspronkelijke arbeidsovereenkomst, deelt de werkgever dit mede aan de syndicale afvaardiging. In dit geval neemt de overeenkomst met de uitzendkracht een einde.
```

### pc124-agency-work-binding-2015-10-26 p-15bd395b4ba12898092f47ff (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 2. Uitzendarbeid bij een tijdelijke vermeerdering van het werkvolume
```

### nar-cao-108-temporary-work-coordinated p-9b42a833cb8b312d7942f7e3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 1. Tijdelijke arbeid in de zin van deze overeenkomst is de activiteit die op grond van een arbeidsovereen-
komst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te be-
antwoorden aan een tijdelijke vermeerdering van werk of te zorgen voor de uitvoering van een uitzonder-
lijk werk.
```

### nar-cao-108-temporary-work-coordinated p-681903adfa6167632bf3be74 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 2. Onder vervanging van een vaste werknemer wordt verstaan:
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is ge-
schorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandig-
heden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd:
- door ontslag met een opzeggingstermijn;
- door ontslag om dringende reden;
3° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan
door ontslag met een opzeggingstermijn of door ontslag om dringende reden.
cao 108/2. 24.07.2018
Afdeling II - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-91949b388b8d01fc6568e914 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 3. Verder kan de Commissie van goede diensten, ingesteld door de op 8 juli 1993 in het Paritair comité voor
de uitzendarbeid gesloten collectieve arbeidsovereenkomst tot oprichting en organisatie van een Commis-
sie van goede diensten voor de uitzendkrachten, aan het uitzendbureau aanvullende informatie vragen
binnen de grenzen van haar bevoegdheden zoals deze zijn vastgesteld door de genoemde collectieve ar-
beidsovereenkomst. Die informatie zal worden bezorgd binnen een maand na ontvangst van het verzoek,
met het oog op het onderzoek naar de naleving van deze overeenkomst.
HOOFDSTUK V - INSTROOM
Afdeling I - Definitie van "instroom"
```

### nar-cao-108-temporary-work-coordinated p-964cc172b2276c6afe8b0083 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 24
Overeenkomstig artikel 1, § 1 bis van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid
en het ter beschikking stellen van werknemers ten behoeve van gebruikers is tijdelijke arbeid tevens de activiteit
die op grond van een overeenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht
ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om
na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ge-
bruiker voor diezelfde betrekking.
Commentaar
1. De bepalingen van dit hoofdstuk wijzigen geenszins dat voor het motief vervanging van een vaste werknemer
wiens arbeidsovereenkomst geschorst is, noch een procedure, noch een termijn vereist is.
2. Bij de terbeschikkingstelling van een uitzendkracht aan een gebruiker in de zin van artikel 24 is het de bedoe-
ling een vacante betrekking in te vullen waarbij een uitzendkracht de kans gegeven wordt om kennis te ma-
ken met een bepaalde werkomgeving en de gebruiker de kans gegeven wordt om kennis te maken met de
competenties en de attitudes van een bepaalde uitzendkracht.
Het is de bedoeling van de terbeschikkingstelling van een uitzendkracht aan een gebruiker in de zin van arti-
kel 24 om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen
door de gebruiker voor diezelfde betrekking. Met “vaste” indienstneming wordt een indienstneming met een
arbeidsovereenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bedoeld.
cao 108/13. 24.07.2018
Afdeling II - Voorafgaande informatieverstrekking en raadpleging
```

### nar-cao-108-temporary-work-coordinated p-f96d0b70f3bd9acd107471b3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 25
De gebruiker moet de vakbondsafvaardiging informeren en raadplegen vooraleer een beroep wordt gedaan op
het motief instroom. Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een
beroep te doen op dat motief, de betrokken werkpost of werkposten, de betrokken functie of functies, die duide-
lijk moeten worden beschreven.
Commentaar
1. Onverminderd de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de
Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de
ondernemingsraden hebben de in dit artikel vastgestelde informatieverstrekking en raadpleging tot doel de
vakbondsafvaardiging te informeren en te raadplegen over het gebruik dat wordt gemaakt van het motief in-
stroom en over de betrokken werkpost(en) en functie(s), om een eventueel carrouseleffect te vermijden, dat
wil zeggen dat steeds weer een beroep wordt gedaan op het motief instroom voor dezelfde werkpost en de-
zelfde functie.
2. Dit artikel organiseert een voorafgaande informatieverstrekking en raadpleging, en geen voorafgaande in-
stemming van de vakbondsafvaardiging.
Afdeling III - Maximale aantal pogingen en maximumduur van de tewerkstelling in de instroom
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 8
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987 p-808c90888fb96b2b1e5b75f3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 1.� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987 p-c29996c6903bb427b9276670 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987 p-bb07aad8446456c000b6324d (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### pc124-barema-b-2026-02-01 p-41f9bc2b728af4408dbd4550 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-79957891e2a623ed46d076e8 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-82bf36008540b385a5f796e3 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-9bcba660b8f3d47691ad240b (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-a9b4e5aecc6b478bdba86f78 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-48f594680d0669478015a577 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-ba363d14391a0769709a6175 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-f3e75c22e84083708091b13a (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-954638b85775d01466dce50e (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-591cf406484acf078e008459 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-673198e057bcd65bd5d3cbc9 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-6c8d051bd67bc89e2621d178 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-793f29a23ca0b6beb7460cdb (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-6574bb8cbbcff977c408477c (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-6edce93f855e1fdfea07fdec (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-a97418fae241b67ae94f16ab (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-6c80dcf120b61694b61a7f09 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-bf08a80364551377f3d64ce0 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-97c45b44e5d9cad22459afb5 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-ec913d022a68deec6a3f4a41 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-b021eeb544e287aacd4e1067 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-8916542a499a0ed487181ae2 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-barema-b-2026-02-01 p-d73a53c72605d38cbb7a640e (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
333,0000 154,0000 28,9044 41,9913 52,5807
334,0000 154,0000 28,9912 42,1174 52,7386
335,0000 154,0000 29,0780 42,2435 52,8965
336,0000 154,0000 29,1648 42,3696 53,0544
337,0000 154,0000 29,2516 42,4957 53,2123
338,0000 154,0000 29,3384 42,6218 53,3702
339,0000 154,0000 29,4252 42,7479 53,5281
340,0000 154,0000 29,5120 42,8740 53,6860
341,0000 154,0000 29,5988 43,0001 53,8439
342,0000 154,0000 29,6856 43,1262 54,0018
343,0000 154,0000 29,7724 43,2523 54,1597
344,0000 154,0000 29,8592 43,3784 54,3176
345,0000 154,0000 29,9460 43,5045 54,4755
346,0000 154,0000 30,0328 43,6306 54,6334
347,0000 154,0000 30,1196 43,7567 54,7913
348,0000 154,0000 30,2064 43,8828 54,9492
349,0000 154,0000 30,2932 44,0089 55,1071
350,00 154,0000 30,3800 44,1350 55,2650
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (context by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-cao-2014-06-12-wage-scales p-4201cf4db5d745f8b6a5a51d (context by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Artikel 7. De lonen worden bepaald naar gelang van: Article 7. Les salaires sont fixés suivant:
a) de beroepsbekwaamheid van de arbeiders (zie a) la qualification professionnelle des ouvriers (voir la
cao van 12 juni 2014 betreffende de arbeiders- CCT du 12 juin 2014 relative aux catégoires
categorieèn); d'ouvriers);
b) de leeftijd van de jonge arbeiders (zie artikel 9). b) l'âge des jeunes ouvriers (voir article 9).
```

### pc124-cao-2014-06-12-wage-scales p-1a8d8c40e2c3d3fe193063c0 (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043)

```text
Artikel 8. Onverminderd de bepalingen van de cao Article 8. Sans préjudice des dispositions de la CCT
betreffende de tegemoetkoming in de reiskosten, relative à l'intervention dans les frais de
moet, wanneer de werkgever de arbeider opdraagt déplacement, lorsque l'employeur exige de l'ouvrier
zich van de werk- of bouwplaats naar een andere qu'il se rende de l'atelier ou du chantier à un autre
dergelijke plaats te begeven, eerstgenoemde de lieu de travail, le premier nommé supporte les frais
reiskosten voor zijn rekening nemen. de déplacement.
De bijkomende tijd voor deze verplaatsingen vereist, Le supplément de temps requis pour ces déplace-
wordt vergoed als werkelijke arbeidstijd. ments est rémunéré comme temps de travail effectif.
Sectorale loobarema's — CAO — 12/06/2014 — CCT — Barèmes des salaires sectoriels — 4
Het voorgaande lid is echter niet van toepassing op L'alinéa précédent n'est toutefois pas d'application
de eerste verplaatsing van de exploitatiezetel naar de pour le premier déplacement du siège d'exploitation
bouwplaats (of de laatste verplaatsing van de bouw- vers le chantier (ou le dernier déplacement du chan-
plaats naar de exploitatiezetel) indien deze verplaat- tier vers le siège d'exploitation) si ce déplacement est
sing voorafgegaan (gevolgd) wordt door het laden (of précédé (suivi) du chargement (déchargement), dans
lossen) van een bestelwagen op de exploitatiezetel une camionnette au siège d'exploitation, du matériel
van materiaal en/of materieel nodig voor de uitvoe- et/ou matériaux nécessaires à l'exécution du travail,
ring van het werk, indien deze tijd niet langer duurt pour autant que cette opération ne dure pas plus de
dan 5 minuten. 5 minutes.
Hoofdstuk 6 — Beloning van jonge arbeiders Chapitre 6 — Rémunération des jeunes
ouvriers
```

### pc124-cao-2014-06-12-wage-scales p-c849da16ffff2bbb9d632a5a (context by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043)

```text
Artikel 9. Het loon van de arbeiders onderworpen Article 9. Le salaire des ouvriers soumis à
aan de deeltijdse leerplicht wordt vastgesteld bij een l'obligation scolaire partielle est fixé par une
afzonderlijke collectieve arbeidsovereenkomst. convention collective de travail distincte.
```

### pc124-cao-2014-06-12-wage-scales p-50d1d36c23e06542a67624c1 (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli 2014 Article 11. La présente CCT entre en vigueur le
en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de l er juillet 2014 et remplace les chapitres 2, 5, 6, 7 et
CAO van 13 oktober 2011 betreffende de 8 de la CCT du 13 octobre 2011 relative aux
arbeidsvoorwaarden (registratienummer: 106851 /CO/ conditions de travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Sectorale loobarema's — CAO — 12/06/2014 — CCT — Barèmes des salaires sectoriels — 5
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-wage-scales p-d14c4c85f2294f2cc4aa42de (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Artikel 12. In afwijking op artikel 11, tete lid heeft Article 12. Par dérogation à l'article 11, 1 er alinéa,
```

### pc124-cao-2014-06-12-wage-scales p-16d766f080b81116eb48f38d (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043)

```text
artikel 8, 3 de lid van deze overeenkomst pas uit- l'article 8, 3 ème alinéa de la présente convention ne
werking nadat een koninklijk besluit in uitvoering van sera d'application qu'après promulgation d'un arrêté
```

### pc124-cao-2014-06-12-wage-scales p-a880f9acbe212a7b0502709e (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043)

```text
artikel 19 van de Arbeidswet van 16 maart 1971 werd royal mettant à exécution l'article 19 de la Loi sur le
genomen op verzoek van het Paritair Comité. travail du 16 mars 1971, à la demande de la Com-
mission Paritaire.
Sectorale loobarema's — CAO — 12/06/2014 — CCT — Barèmes des salaires sectoriels — 6
```

### pc124-cao-2014-06-12-wage-scales p-80e995ec7a4cae6e572a3589 (context by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
gebeurt;
- het aanvangsindexcijfer: 100,61. l'indice de départ: 100,61.
Hoofdstuk 7 — Geldigheidsduur Chapitre 7 — Durée de validité
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043, lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-e2aaf21d0cc7af3ae0db99c9 (context by lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-05-06&lg_txt=n&numac_search=2015012048 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 6 mei 2015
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

### pc124-cao-2014-06-12-wage-scales p-d115634e2d313f82fcc5d572 (context by lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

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

### pc124-cao-2014-06-12-wage-scales p-46c606233bc1c5a34143a3b6 (cited by lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101)

```text
Binnen de termijnen bepaald bij de desbetreffende Il faut également lui remettre dans les délais prévus
overeenkomst, moet hem eveneens zijn "weerver- par la convention sur la matière, sa carte "intem-
letkaart" en zijn "getrouwheidskaart" voorzien van de péries" et sa carte "fidélité" munies des timbres né-
nodige zegels, overhandigd worden. cessaires.
Overeenkomstig artikel 141 van het Verdrag van 25 Conformément à l'article 141 du Traité du 25 mars
maart 1957 tot oprichting van de Europese Gemeen- 1957 instituant la Communauté européenne, l'égalité
schap wordt de gelijke beloning verzekerd aan de ar- de rémunération est assurée aux ouvriers et ouvriè-
beiders en arbeidsters die hetzelfde werk verrichten. res effectuant un même travail.
Gelijkheid van beloning in de zin van vorig lid houdt L'égalité de rémunération au sens de l'alinéa précé-
in: dent implique:
a) dat de beloning voor gelijke arbeid in stukloon a) que la rémunération accordée pour un même tra-
wordt vastgesteld op basis van eenzelfde maatstaf; vail payé à la tâche soit établie sur la base d'une mê-
me unité de mesure;
b) dat de beloning voor arbeid in tijdloon dezelfde is b) que la rémunération accordée pour un travail payé
voor eenzelfde functie. au temps soit la même pour un même poste de
travail.
Hoofdstuk 5 — Vaststelling van de lonen Chapitre 5 — Fixation des salaires
```

### posting-act-2002 p-f249017e6f302403c854b228 (context by lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf)

```text
Art. 7/3. [1 De werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, is vrijgesteld van het opstellen van een arbeidsreglement zoals bedoeld in artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, en van het naleven van de bepalingen onder titel II, hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 15, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-963fa7e66d09dced1b8bf5f7 (cited by lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf)

```text
Art. 8.<W 2006-12-27/30, art. 142, 002; Inwerkingtreding : 01-04-2007> De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven.
[1 ...]1
[2 Het huidige artikel is niet van toepassing op de werkgever die een bestuurder tewerkstelt in België in het kader van activiteiten in de sector van het wegvervoer.]2
----------
(1)<W 2016-12-11/03, art. 10, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 16, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-732bbec2483bbe5e946367b6 (context by lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf)

```text
Art. 8bis.<Ingevoegd bij W 2007-06-03/81, art. 2; Inwerkingtreding : 02-08-2007> De werknemers die zijn of werden [1 gedetacheerd]1 in België kunnen in België een rechtsvordering instellen om de rechten die Hoofdstuk II van deze wet hen toekent te doen gelden, onverminderd, in voorkomend geval, de mogelijkheid om, conform de geldende internationale overeenkomsten inzake rechterlijke bevoegdheid, een rechtsvordering in te stellen in een andere Staat.
----------
(1)<W 2020-06-12/05, art. 8, 005; Inwerkingtreding : 30-07-2020>
```

### programme-act-2006-12-27 p-53f4d577d01610752fb647a8 (context by lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf)

```text
Art. 141.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>
Onderafdeling 3. - Wijzigende en schorsende bepalingen.
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen.
```

### programme-act-2006-12-27 p-e7119f362778e61cd9ccc021 (cited by lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen, wordt vervangen als volgt :
" Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ".
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### programme-act-2006-12-27 p-326bd90601b4014878457d0e (context by lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf)

```text
Art. 143. Artikel 6ter van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, wordt vervangen als volgt :
" Art. 6ter. - Voor de toepassing van dit hoofdstuk wordt onder werkgevers verstaan de werkgevers, in de zin van artikel 1 van dit besluit, die op het Belgisch grondgebied ��n of meer werknemers in de zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het grondgebied van ��n of meer andere landen dan Belgi�, hetzij zijn aangeworven in een ander land dan Belgi�. ".
```

### programme-act-2006-12-27 p-736657f412beaebc455f0103 (context by lk-f1785e33-870e-43ae-80d2-94b6a7e40ba7)

```text
Art. 333. � 1. De algemene criteria waarvan sprake in vorig artikel en die het mogelijk maken het bestaan of de afwezigheid van een gezagsband te beoordelen zijn :
- de wil der partijen zoals die in hun overeenkomst werd uitgedrukt, voor zover deze laatste overeenkomstig de bepalingen van artikel 331 wordt uitgevoerd;
- de vrijheid van organisatie van de werktijd;
- de vrijheid van organisatie van het werk;
- de mogelijkheid een hi�rarchische controle uit te oefenen.
� 2. Onverminderd de in artikel 332 beoogde bepalingen, kunnen de verplichtingen die inherent zijn aan de uitoefening van een beroep en die door of krachtens een wet zijn opgelegd niet in overweging genomen worden om de aard van een arbeidsrelatie te beoordelen.
� 3. De volgende elementen zijn, op zichzelf genomen, niet bij machte om de arbeidsrelatie adequaat te kwalificeren :
- de titel van de overeenkomst;
- de inschrijving bij een instelling van sociale zekerheid;
- de inschrijving bij de Kruispuntbank voor Ondernemingen;
- de inschrijving bij de administratie van de BTW;
- de wijze waarop de inkomsten bij de fiscale administratie worden aangegeven.
HOOFDSTUK V. - De specifieke criteria.
Afdeling 1.
<Opgeheven bij W 2012-08-25/07, art. 5, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-1a9152357ed0b70cc4e34ec4 (cited by lk-f1785e33-870e-43ae-80d2-94b6a7e40ba7)

```text
Art. 334.� 1. [1 � 1. De Koning kan een lijst opstellen met specifieke criteria die eigen zijn aan ��n of meerdere sectoren, ��n of meerdere beroepen, ��n of meerdere categorie�n van beroepen of ��n of meerdere beroepsactiviteiten die Hij bepaalt. Deze lijst vult de criteria aan die in artikel 333 worden beoogd.]1
� 2. Deze specifieke criteria kunnen enkel bestaan uit elementen die al dan niet op het bestaan van een gezag wijzen. Zij kunnen niet afwijken van de criteria bepaald in artikel 333 en moeten niet noodzakelijk bestaan uit een van de elementen van � 3.
� 3. Deze lijst met specifieke criteria kan onder meer volgende elementen van socio-economische en juridische aard bevatten :
- verantwoordelijkheid en beslissingsmacht over de financi�le middelen om de onderneming rendabel te houden;
- de vaste en/of gewaarborgde bezoldiging;
- persoonlijke en substanti�le investering in de onderneming met eigen middelen en persoonlijke en substanti�le deelname in de winsten en verliezen van de onderneming;
- de mogelijkheid personeel in dienst te nemen of zich te laten vervangen;
- zich manifesteren als onderneming ten overstaan van de medecontractant of van derden;
- in ruimtes en/of met materiaal werken die in eigen bezit zijn.
� 4. Ingeval van samenloop tussen criteria per sector, criteria per beroep, en/of criteria per beroepscategorie hebben de laatstgenoemde voorrang op de vorige.
----------
(1)<W 2012-08-25/07, art. 6, 015; Inwerkingtreding : 21-09-2012>
Afdeling 2.
<Opgeheven bij W 2012-08-25/07, art. 5, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-3b853d853a8a4245f4c60a82 (cited by lk-f1785e33-870e-43ae-80d2-94b6a7e40ba7)

```text
Art. 335.[1 De Koning kan de Hem door artikel 334 toegekende bevoegdheid slechts uitoefenen na advies van :
1) het Directiecomit� van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst, zoals bepaald in artikel 6 van het Sociaal Strafwetboek,
2) de bevoegde paritaire comit�s of subcomit�s. Dit advies wordt gegeven door de Nationale Arbeidsraad wanneer verschillende paritaire comit�s bevoegd zijn. Bij ontstentenis van bevoegd of werkend paritair comit� of subcomit� wordt dit advies gegeven door de Nationale Arbeidsraad,
3) de Hoge raad voor de zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld.
Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan door de Minister bevoegd voor Werk, de Minister bevoegd voor Sociale Zaken of de Minister bevoegd voor [2 het sociaal statuut der zelfstandigen]2.
Indien binnen de gestelde termijn geen eensluidend en eenparig advies werd verstrekt, kan de Koning voor de betrokken sector(en), beroep(en), categorie(�n) van beroepenof beroepsactiviteit(en), specifieke criteria slechts bij een koninklijk besluit vastgesteld na overleg in de Ministerraad bepalen. ".
De in het tweede lid bedoelde ministers kunnen de in het eerste lid vermelde organen hetzij op hun eigen initiatief hetzij op vraag van het bevoegde paritaire comit� of subcomit�, de Nationale Arbeidsraad,de Hoge Raad voor de Zelfstandigen en de K.M.O. of van de organisaties die erin vertegenwoordigd zijn,verzoeken hun adviezen te verstrekken.
Indien de bevoegde ministers gelijktijdig meerdere verzoeken ontvangen om een advies te vragen aan de in het eerste lid vermelde organen, bepalen ze een kalender voor de indiening van de desbetreffende adviesaanvragen.]1
----------
(1)<W 2012-08-25/07, art. 7, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2019-05-07/07, art. 34, 036; Inwerkingtreding : 01-04-2019>
Afdeling 3.
<Opgeheven bij W 2012-08-25/07, art. 5, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-3f533448b4e01e8ec882d35f (context by lk-f1785e33-870e-43ae-80d2-94b6a7e40ba7)

```text
Art. 336.
<Opgeheven bij W 2012-08-25/07, art. 16, 015; Inwerkingtreding : 21-09-2012>
Afdeling 4. <Opgeheven bij W 2012-08-25/07, art. 5, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab, lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-85e730cb-2391-4fba-b812-63f2c58e0cab, lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab, lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### programme-act-2023-12-22 p-7e0263a4951bd59815820056 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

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
Dossiernummer : 2023122206
Naar boven
Naar boven
```

### programme-act-2023-12-22 p-211107564e0fbc6000025f15 (cited by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Titel
2023048600
22 DECEMBER 2023. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-12-2023 en tekstbijwerking tot 02-07-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 29 december 2023
Nummer: 2023048600
bladzijde: 123984
Dossiernummer: 2023-12-22/06
Inwerkingtreding :
30 januari 2023
1 juli 2023
1 januari 2024
8 januari 2024
6 februari 2024
1 januari 2025
onbepaald
Erratum :Publicatie van 9 januari 2024, nummer 2024200040, bladzijde 3335 beeld van de officiële publicatie
Erratum: Publicatie van 9 januari 2024, nummer 2024002829, bladzijde 39883 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2015003277 2015003508 2020044541 2021043403 2005022392 2013204390 2022032171 2019206087 1948092002 1997003241 1970072012 1939113002 1981001048 2000022052 1927030201 2004022376 2006022888 1978070303 1969062710 2015205102 2017202167 1953040302 2010A09589 2017012146 2002021488 1967072702 2004021170
```

### programme-act-2023-12-22 p-f3417b297e75d58c3d33c75b (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-85e730cb-2391-4fba-b812-63f2c58e0cab)

```text
Inhoudstafel
```

### programme-act-2026 p-6d3df61857b34ccc5971cbf7 (context by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
Art. 141. Dit hoofdstuk treedt in werking op 1 juli 2026.
TITEL 8. - Zelfstandigen
HOOFDSTUK 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2026 p-dc87e38539ba4a87762e31f5 (cited by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
Art. 142. In artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt vervangen als volgt:
" § 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het vorige lid.";
2° in paragraaf 5 worden de woorden "de in § 4 bedoelde verplichting" vervangen door de woorden "de in § 6 bedoelde verplichting" en worden de woorden "de gegevens bedoeld in paragraaf 2" vervangen door de woorden "de gegevens bedoeld in paragraaf 4";
3° in paragraaf 6 worden de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2" vervangen door de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4".
```

### programme-act-2026 p-68630e150f3dac5bd771768c (context by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
Art. 143. In artikel 17ter van hetzelfde koninklijk besluit, laatst gewijzigd bij de programmawet van 22 december 2023, wordt tussen het vierde en het vijfde lid een lid ingevoegd, luidende:
"Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt, meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid, artikel 17bis, § 1bis of artikel 17bis, § 1ter.".
```

### programme-act-2026 p-74d8ff1a3571aa807755d5f4 (context by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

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
Dossiernummer : 2026053001
Naar boven
Naar boven
```

### programme-act-2026 p-5769e094b53bee7945bbdfe1 (cited by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
Titel
2026003986
30 MEI 2026. - Programmawet
Bron: Kanselarij van de Eerste Minister
Publicatie: 1 juni 2026
Nummer: 2026003986
bladzijde: 29687
Dossiernummer: 2026-05-30/01
Inwerkingtreding : 1 juni 2026
Erratum :Publicatie van 19 juni 2026, nummer 2026201633, bladzijde 32763 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1981001048 1991003014 1996012650 2000022052 2008202687 2011009491 1927030201 2018040362 2006022888 1969062710 2010A09589 2002021488 1967072702 2004021170 2025005578 2003012302
3 uitvoeringbesluiten
```

### programme-act-2026 p-d216b62af9b6c4206b22a63f (context by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### recovery-code-art-53 p-8e32324d6420a081a27645cc (cited by lk-4b37d436-5894-44bf-acd8-914b28fa1267, lk-be187f8f-cd5d-44ff-a8e1-e9a592b3c68a, lk-bf226084-6a40-4352-97fa-36af425ea03b)

```text
Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022.
Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:
1° ‘werken’:
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde; alsook de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden:
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (cited by lk-4b37d436-5894-44bf-acd8-914b28fa1267, lk-be187f8f-cd5d-44ff-a8e1-e9a592b3c68a, lk-bf226084-6a40-4352-97fa-36af425ea03b)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-4b37d436-5894-44bf-acd8-914b28fa1267, lk-be187f8f-cd5d-44ff-a8e1-e9a592b3c68a, lk-bf226084-6a40-4352-97fa-36af425ea03b)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### recovery-code-art-53 p-efde5a5d86f4272bc982dfee (context by lk-4b37d436-5894-44bf-acd8-914b28fa1267, lk-be187f8f-cd5d-44ff-a8e1-e9a592b3c68a, lk-bf226084-6a40-4352-97fa-36af425ea03b)

```text
Art. 53 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-c321c4a3656fc2aa98f03ac8 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-1155ca601a8191ea7a48d4f6 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid.
```

### recovery-code-art-54 p-f0ba965b5ddf336a82b0af03 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
Zij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging.
```

### recovery-code-art-54 p-d22328da3ac76e998785adc9 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-72747e17-681b-444b-afae-a33dd8e23edc)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-72747e17-681b-444b-afae-a33dd8e23edc)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### various-fiscal-provisions-act-2026-02-10 p-7539e7e53cab928dfeafc9c6 (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
Art. 34. In artikel 1, vijfde lid, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, gewijzigd bij de wet van 12 maart 2023, worden de woorden "Boek III, Titel III, Hoofdstuk V, Afdeling IV" vervangen door de woorden "boek 5, titel 3, ondertitel 8, hoofdstuk 4".
```

### various-fiscal-provisions-act-2026-02-10 p-3a164d50b13e72f8ea9e37b1 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
Art. 35. In artikel 54, § 3, van hetzelfde Wetboek, worden de woorden "De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek" vervangen door de woorden "De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek".
TITEL 5. - WIJZIGING VAN DE WET VAN 5 MEI 1865 BETREFFENDE DE LENING TEGEN INTREST
```

### various-fiscal-provisions-act-2026-02-10 p-d9d23e8a432e43a64d4dfe25 (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c, lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
Art. 36. In artikel 2, § 2/2, van de wet van 5 mei 1865 betreffende de lening tegen intrest, ingevoegd bij de wet van 20 november 2022, worden de woorden "artikel 1154" vervangen door de woorden "artikel 5.207".
TITEL 6. - WIJZIGINGEN VAN HET WETBOEK VAN DE BELASTING OVER DE TOEGEVOEGDE WAARDE
```

### recovery-code-art-54 p-1f5aee173bfe0139abf7b3ce (context by lk-f7450113-cb4c-443b-9d7c-2c2876403ca5)

```text
Artikel 54, Wetboek Invordering
```

### recovery-code-art-55 p-1674d3dee3407de61808d70b (context by lk-72747e17-681b-444b-afae-a33dd8e23edc)

```text
Artikel 55, Wetboek Invordering
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (cited by lk-72747e17-681b-444b-afae-a33dd8e23edc)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (context by lk-72747e17-681b-444b-afae-a33dd8e23edc)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-abd95904-7ee4-47cf-905d-4169aba39be0)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-abd95904-7ee4-47cf-905d-4169aba39be0)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd
n’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-
l’employeur : zekerheid, de werkgever :
- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het
bouwbedrijf (PC 124);
- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de
des travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking
à disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de
régimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter
données sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze
sociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de
via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat
que l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste
transmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;
- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde
dans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-
zegels.
```

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
§ 3. Les dettes sociales propres d’un employeur se constituent : § 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- des cotisations de sécurité sociale; - de socialezekerheidsbijdragen;
- des majorations de cotisations visées à l’article 28 de la loi précitée - de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van
du 27 juin 1969; 27 juni 1969;
- des indemnités forfaitaires visées aux articles 28, 29, 29bis et 30 de - de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de
la loi précitée du 27 juin 1969; voornoemde wet van 27 juni 1969;
- de l’indemnité forfaitaire visée à l’article 38, § 3quater de la loi du - de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van
29 juin 1981 établissant les principes généraux de la sécurité sociale des 29 juni 1981 houdende de algemene beginselen van de sociale
travailleurs salariés; zekerheid voor werknemers;
- des intérêts de retard visés à l’article 28 de la loi précitée du - de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van
27 juin 1969; 27 juni 1969;
- des éventuels frais judiciaires. - de eventuele gerechtelijke kosten.
CHAPITRE IV. — Réduction de l’amende HOOFDSTUK IV. — Vermindering van de boete
re
Section 1 . — Impôts Afdeling 1. — Belastingen
```

### royal-decree-2007-12-27-gazette p-c27f516f8ba061fe80fedcee (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 27. L’article 210, AR/CIR 92, remplacé par l’arrêté royal du Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk
26 décembre 1998, est remplacé comme suit : besluit van 26 december 1998, wordt vervangen als volgt :
« Art. 210. Lorsque le versement imposé par l’article 403 du même « Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek
Code n’a pas été effectué, l’amende visée à l’article 404 dudit Code, opgelegde storting niet is verricht, wordt de in artikel 404 van dat
est réduite, pour trois infractions au maximum, au huitième, au quart Wetboek bedoelde administratieve boete, voor ten hoogste drie over-
ou à la moitié de l’amende selon qu’il s’agit respectivement d’une tredingen, verminderd tot een achtste, een vierde of de helft van die
première, d’une deuxième ou d’une troisième infraction à condition boete naargelang het respectievelijk een eerste, een tweede of een derde
que celui qui n’a pas effectué le versement ait conclu un contrat avec un overtreding betreft, op voorwaarde dat de degene die de storting niet
entrepreneur qui, au moment de la conclusion du contrat, n’avait pas heeft verricht, een overeenkomst had afgesloten met een aannemer die
de dettes fiscales, et qu’au moment de la constatation de l’infraction, op het ogenblik van het afsluiten ervan geen fiscale schulden had, en
cet entrepreneur : dat die aannemer op het ogenblik van de vaststelling van de
overtreding :
1° soit, n’avait plus de dettes fiscales; 1° ofwel, geen fiscale schulden meer heeft;
66288 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
2° soit, ait encore des dettes fiscales et que celui qui n’a pas effectué 2° ofwel, nog steeds fiscale schulden heeft en degene die de storting
le versement, ait effectué celui-ci à la demande de l’administration dans niet heeft verricht, op verzoek van de administratie alsnog de vereiste
le délai fixé par elle, et que la preuve de ce versement soit produite. » storting heeft uitgevoerd binnen de door haar opgelegde termijn en het
. bewijs van storting wordt overgelegd. » .
Section 2. — Sécurité sociale Afdeling 2. — Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### royal-decree-2007-12-27 p-6f651bd6c8bdf5b4baa2fc55 (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
§ 2. [3 ...]3
[2 § 2/1. [3 ...]3]2
```

### royal-decree-2007-12-27 p-145561728582102427be2593 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- de socialezekerheidsbijdragen;
- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;
- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene
beginselen van de sociale zekerheid voor werknemers;
- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de eventuele gerechtelijke kosten.
----------
(1)<KB 2010-01-22/02, art. 4, 002; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-07-17/22, art. 6, 005; Inwerkingtreding : 01-09-2013>
(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>
HOOFDSTUK IV. - Vermindering van de boete.
Afdeling 1. - Belastingen.
```

### royal-decree-2007-12-27 p-efce68638d8b2517ee5cf7e4 (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek opgelegde storting niet is verricht, wordt de in
```

### royal-decree-2007-12-27-gazette p-61861b5da819039e74010f41 (context by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
§ 3. Lorsque le montant versé est entièrement ou partiellement affecté § 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend
conformément au susdit article 406, §§ 1er et 2, le receveur en avise le overeenkomstig het voornoemde artikel 406, §§ 1 en 2, geeft de
demandeur dans le délai visé au § 2 en mentionnant toutes les données ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de
relatives aux dettes apurées. » . aanvrager met vermelding van alle gegevens omtrent de aangezuiverde
schulden. » .
Section 2. — Sécurité sociale Afdeling 2. — Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-12b6669db38da66f7694134d (cited by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
Art. 23. Les sommes retenues conformément à l’article 30bis, § 4, de Art. 23. De overeenkomstig artikel 30bis, § 4, van de in artikel 1
la loi du 27 juin 1969 précitée à l’article 1er, doivent être versées, en vermelde wet van 27 juni 1969 ingehouden sommen moeten, gelijktij-
même temps que le paiement fait à l’entrepreneur ou au sous-traitant, dig met de betaling gedaan aan de aannemer of de onderaannemer, op
à un compte courant postal spécial de l’Office national de sécurité een bijzondere postrekening van de Rijksdienst voor Sociale Zekerheid
sociale. Le bulletin de versement ou de virement doit mentionner, outre gestort worden. Op het stortings- of overschrijvingsformulier moeten,
le nom, le numéro d’entreprise et le cas échéant l’adresse de l’entrepre- naast de naam, het ondernemingsnummer en in voorkomend geval het
neur ou du sous-traitant, les mots ″Art. 30bis″, et la date, le numéro et adres van de aannemer of onderaannemer ook de woorden ″Art. 30bis″,
le montant, non compris la taxe sur la valeur ajoutée, de la facture à alsmede de datum, het nummer en het bedrag, exclusief belasting over
laquelle se rapporte le versement. de toegevoegde waarde, van de factuur worden vermeld waarop de
storting betrekking heeft.
L’attestation visée à l’article 30bis, § 4, alinéa 6, est valable pendant les Het in artikel 30bis, § 4, zesde lid, bedoelde attest is geldig gedurende
20 jours qui suivent sa délivrance par l’Office national de Sécurité twintig dagen volgend op de uitreiking ervan door de Rijksdienst voor
sociale. Sociale Zekerheid.
Simultanément au versement visé à l’alinéa premier, le commettant, Gelijktijdig met de in het eerste lid bedoelde storting bezorgt de
l’entrepreneur ou le sous-traitant fait parvenir, par lettre séparée, les opdrachtgever, de aannemer of de onderaannemer bij afzonderlijke
renseignements nécessaires à l’Office national au moyen d’un formu- brief aan de Rijksdienst de nodige inlichtingen door middel van een
laire, dûment signé et complété, qui est mis à sa disposition par l’Office door die dienst ter beschikking gesteld formulier dat hij naar behoren
national. Sans préjudice des autres renseignements qui peuvent être invult en ondertekent. Onverminderd de andere inlichtingen welke
demandés par l’Office national, il mentionne sur le formulaire le door de Rijksdienst kunnen worden gevraagd, vermeldt hij op het
numéro d’identification du travail, octroyé conformément à l’article 30 formulier het, overeenkomstig artikel 30 van dit besluit, toegekende
```

### royal-decree-2007-12-27-gazette p-1b47df2dcaa3b614d76a4cdb (context by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
du présent arrêté, le montant versé ainsi que l’entrepreneur ou le identificatienummer van het werk, het gestorte bedrag evenals welke
sous-traitant et le stade du travail auxquels se rapporte le montant. Il aannemer of onderaannemer en welk stadium van het werk dit bedrag
joint à ce formulaire une copie de la facture dont le paiement fait l’objet betreft. Bij dit formulier voegt hij een kopie van de factuur waarvan de
de la retenue. betaling het voorwerp van de inhouding uitmaakt.
Lorsque le versement est effectué par un établissement de crédit ou Wanneer de storting wordt gedaan door een kredietinstelling of een
un autre tiers, il y a lieu, en outre, de faire état du nom et de l’adresse andere derde moet bovendien melding worden gemaakt van de naam
de la personne tenue au versement et le cas échéant du numéro en het adres van de persoon die gehouden is de storting te doen en in
d’entreprise de l’entreprise de cette personne. voorkomend geval het ondernemingsnummer van diens onderneming.
L’Office national peut, le cas échéant, demander des renseignements De Rijksdienst kan desgevallend bijkomende inlichtingen of de
supplémentaires ou la production de documents dont il apparaît que voorlegging van documenten vragen waaruit moet blijken dat het
les dispositions de l’article 30bis, § 4, précité, ont été appliquées bepaalde in voormeld artikel 30bis, § 4, correct werd toegepast.
correctement.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
Art. 23.De overeenkomstig [1 de artikelen 30bis, § 4, en 30ter, § 4,]1 van de in artikel 1 vermelde wet van 27 juni
1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,
op [2 de Staatsrekening ]2van de Rijksdienst voor Sociale Zekerheid gestort worden. Op het stortings- of
overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres
van de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de
datum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden
vermeld waarop de storting betrekking heeft.
Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig
dagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid.
[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het
Pagina 5 van 9 Copyright Belgisch S taatsblad 18-02-2026
eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en
dit onverminderd de inlichtingen waarover de Rijksdienst moet kunnen beschikken om de betalingen van
inhoudingen toe te wijzen.]1
Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding
worden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen en in
voorkomend geval het ondernemingsnummer van diens onderneming.
De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit
moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast.
----------
```

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (cited by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (context by lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9)

```text
Art. 24.De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding, bedoeld in[1 de
voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 op basis van de inlichtingen verstrekt door de opdrachtgever,
aannemer of onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt op de schulden tot en met
het kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort.
De aanrekening bedoeld bij het eerste lid wordt, binnen de tien werkdagen volgend op de ontvangst door de
Rijksdienst [1 van de inlichtingen bedoeld bij artikel 23, derde lid]1, uitgevoerd en aan de betrokken aannemer of
onderaannemer medegedeeld.
De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de
Staatsrekening]2 van de Rijksdienst gecrediteerd is.
----------
(1)<KB 2013-07-17/22, art. 5, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2014-02-11 p-b17d1eb01de7807d48c45c01 (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 5. Bij ontvangst van de in de artikelen 7 en 8 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt voornoemde Rijksdienst een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, of naar de andere registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
```

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (cited by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :
1° het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie. Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
Voornoemde Rijksdienst behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### royal-decree-2014-02-11 p-2130576541cb7e05585bb59a (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het ontwerp van koninklijk besluit dat wij ter ondertekening aan Uwe Majesteit voorleggen strekt ertoe uitvoering te geven aan sommige bepalingen van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, met betrekking tot de registratie van de aanwezigheden op bouwplaatsen.
```

### royal-decree-2014-02-11 p-0aafb2282a5138a52bd43987 (cited by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Artikel 31ter van de wet bepaalt hoe de registratie moet gebeuren, ofwel op de bouwplaats door middel van een elektronisch aanwezigheidsregistratiesysteem, ofwel via een andere automatische registratiewijze die met name een registratie op afstand of een voorafgaande registratie mogelijk maakt.
Het bepaalt wat moet worden verstaan onder elektronisch aanwezigheidsregistratiesysteem en omschrijft de gegevens die in de gegevensbank moeten worden opgenomen.
U wordt gemachtigd de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden, vast te stellen, met name :
De kenmerken van het registratiesysteem die worden bepaald in artikel 1 tot 3 van dit besluit.
Wat de in artikel 1 bedoelde veiligheidsstandaarden betreft, wijst de Commissie voor de bescherming van de persoonlijke levenssfeer ter zake op door haar uitgebrachte "referentiemaatregelen voor de beveiliging van elke verwerking van persoonsgegevens". Zij wijst eveneens op de "minimale beveiligingsnormen", vastgelegd door het Algemeen Coördinatiecomité van de Kruispuntbank voor de Sociale Zekerheid en goedgekeurd door het Sectoraal comité van de Sociale Zekerheid en van de Gezondheid. Deze minimale beveiligingsnormen zijn in casu eveneens van toepassing, aangezien het hier sociale gegevens van persoonlijke aard betreft zoals bedoeld in artikel 2, eerste lid, 6°, van de KSZ-wet (zie artikel 31ter, § 2, tweede lid welzijnswet).
Gezien de Rijksdienst voor Sociale Zekerheid, de verwerker van de aanwezigheidsgegevens, een instelling van sociale zekerheid is, is in haar schoot trouwens een veiligheidsconsulent werkzaam die instaat voor de veiligheid van de persoonsgegevens die door de Rijksdienst worden verwerkt of uitgewisseld en wiens identiteit bekend is bij de Kruispuntbank van de Sociale Zekerheid en het Sectoraal Comité van de Sociale Zekerheid en van de Gezondheid (artikel 24 KSZ-wet).
De nadere regels voor het bijhouden van het systeem die worden bepaald in artikel 4 tot 6 van dit besluit.
Om te antwoorden op de vraag van de privacycommissie in punt 36 van haar advies van 2 oktober 2013, is de termijn van 7 jaar, de verjaringstermijn waarnaar artikel 42, vierde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, verwijst, namelijk de ingeval van fraude toepasselijke termijn.
De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk. Die inlichtingen worden omschreven in artikel 7 van dit besluit.
Hetzelfde artikel 31ter van de wet van 4 augustus 1996 verzoekt U de gelijkwaardige waarborgen vast te stellen waaraan de registratie buiten de bouwplaats ten minste moet beantwoorden. Die waarborgen worden bepaald in artikel 9 tot 11 van dit besluit.
```

### royal-decree-2014-02-11 p-30da703a363dee6b2ef88c77 (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Artikel 31quinquies machtigt U ook tot het bepalen van de maatregelen die elke aannemer of onderaannemer die een beroep doet op een onderaannemer moet nemen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert et ze naar de gegevensbank doorstuurt. Dit is het voorwerp van artikel 12 tot 14 van dit besluit.
```

### social-security-act-1969 p-548fef620c4b5292c4208408 (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
1° dat alle op naam van de overledene en alle op naam van deze erfgenaam, legataris of begunstigde van een contractuele erfstelling bestaande schulden waarvan bij toepassing van paragraaf 5 in voorkomend geval kennis werd gegeven, werden betaald;
2° dat de tegoeden kunnen worden vrijgegeven aan de erfgenaam, de legataris of de begunstigde van een contractuele erfstelling na de betaling, door middel van de door de schuldenaar vastgehouden fondsen, van zijn schulden waarvan werd kennisgegeven.
De in het eerste lid bedoelde aansprakelijkheid is beperkt tot de waarde van de tegoeden die zijn vrijgegeven aan de schuldenaars die zijn vermeld in de kennisgeving waarvan sprake is in paragraaf 5.
§ 8. De informatie in het bericht en de kennisgeving is dezelfde, ongeacht of ze worden medegedeeld door middel van een procedure waarbij informaticatechnieken worden gebruikt of door elk ander middel voor verzending met vaste dagtekening en waardoor ze kunnen worden ondertekend.
§ 9. Wanneer het wordt verzonden met elk ander middel dat een vaste dagtekening verleent aan de verzending ervan en dat toelaat het te ondertekenen, moet het bericht worden opgemaakt overeenkomstig het model vastgesteld door de Minister van Sociale Zaken of zijn afgevaardigde.
§ 10. Wanneer het in paragraaf 1 bedoeld bericht niet wordt medegedeeld door middel van een procedure waarbij informaticatechnieken worden gebruikt, mag de kennisgeving naar aanleiding van dit bericht en bedoeld in paragraaf 5 niet door middel van deze procedure worden verzonden, maar uitsluitend door elk ander middel voor verzending met vaste dagtekening en waardoor ze kan worden ondertekend.
§ 11. Wanneer een ander middel wordt gebruikt, is het bericht of de kennisgeving verzonden met dit ander middel doorslaggevend ten opzichte van de eventuele verzending van hetzelfde bericht of dezelfde kennisgeving door middel van een procedure waarbij informaticatechnieken worden gebruikt, wanneer de datum van de informaticaverzending verschilt ten opzichte van de datum van de verzending door elk ander middel.
§ 12. De oorsprong en de integriteit van de inhoud van de in paragrafen 1 en 5 bedoelde berichten en kennisgevingen dienen, in geval van verzending door middel van een procedure waarbij informaticatechnieken worden gebruikt, verzekerd te worden door aangepaste beveiligingstechnieken.
§ 13. Opdat de in paragraaf 5 bedoelde kennisgeving geldig zou zijn wanneer ze wordt verzonden door middel van een procedure waarbij informaticatechnieken worden gebruikt, moet ze een electronische handtekening dragen, die met één der technieken wordt aangebracht dewelke vermeld worden in het artikel 41quater, § 12, van deze wet.
Ongeacht de toegepaste techniek, wordt er gegarandeerd dat enkel de gerechtigde personen toegang hebben tot de middelen waarmee de handtekening wordt gecreëerd.
De gevolgde procedures moeten bovendien toelaten dat de natuurlijke persoon die verantwoordelijk is voor de verzending correct kan worden geïdentificeerd en dat het tijdstip van de verzending correct kan worden vastgesteld.
Deze gegevens moeten gedurende een periode van 10 jaar door de afzender worden bewaard en in geval van betwisting binnen een redelijke termijn worden voorgelegd.
§ 14. De paragrafen 1 tot en met 13 zijn van toepassing op elke persoon of dienst die bevoegd is om een in artikel [3 4.59, § 4, derde lid,]3 van het Burgerlijk Wetboek [3 bedoelde akte of]3 attest van erfopvolging op te maken.]1
----------
(1)<Ingevoegd bij W 2012-06-22/02, art. 35, 045; Inwerkingtreding : 01-07-2012>
(2)<W 2022-01-19/18, art. 45, 085; Inwerkingtreding : 01-07-2022>
(3)<W 2022-07-30/03, art. 61, 086; Inwerkingtreding : 01-11-2022>
Afdeling 7. - Verjaring.
```

### social-security-act-1969 p-f1486ab62c6bdf8d735ea882 (cited by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 42.(De schuldvorderingen van de Rijksdienst voor sociale zekerheid op de werkgevers die onder deze wet vallen en de personen bedoeld bij [2 artikelen 30bis en 30ter]2 verjaren na drie jaar vanaf de dag van de opeisbaarheid van de bedoelde schuldvorderingen. In afwijking van deze regel wordt de verjaringstermijn verlengd tot [9 tien]9 jaar indien de schuldvorderingen van voormelde Rijksdienst het gevolg zijn van ambtshalve regularisaties na de vaststelling, bij de werkgever, van bedrieglijke handelingen of valse of opzettelijk onvolledige aangiften.
De vorderingen ingesteld tegen de Rijksdienst voor sociale zekerheid tot terugvordering van niet-verschuldigde bijdragen verjaren na drie jaar, vanaf de dag van de betaling.) <W 2008-12-22/32, art. 74, 1°, 038; Inwerkingtreding : 01-01-2009>
(De vorderingen van de inningsinstellingen van de socialezekerheidsbijdragen ten laste van de werkgevers die werknemers tewerkstellen [3 betaald]3 door [8 de Federale Overheidsdienst Beleid en Ondersteuning, voor wat betreft haar opdrachten bepaald in artikel 2, eerste lid, 10°, van het koninklijk besluit van 22 februari 2017 houdende de oprichting van de Federale Overheidsdienst Beleid en Ondersteuning]8 [3 of door P&O Shared Service Center, ingesteld bij het koninklijk besluit van 25 april 2014 houdende de oprichting van het directoraat-generaal P&O Shared Service Center bij de Federale Overheidsdienst Personeel en Organisatie]3, verjaren na 7 jaar.) <W 2005-12-27/30, art. 93, 1°, 026; Inwerkingtreding : 09-01-2006>
(In geval van bedrieglijke onderwerping aan de sociale zekerheid voor werknemers, beschikt de voormelde Rijksdienst over een termijn van [9 tien]9 jaar vanaf de eerste dag van het trimester dat volgt op het trimester waarin de inbreuk zich heeft voorgedaan, om over te gaan tot de annulering van deze bedrieglijke onderwerpingen of tot de ambtshalve onderwerping bij de werkelijke werkgever. Overeenkomstig het tweede lid geldt de eventuele terugbetaling van bijdragen voor een periode van maximum drie jaar.) <W 2008-12-22/32, art. 74, 2°, 038; Inwerkingtreding : 01-01-2009>
(De door een werknemer ingestelde vordering tegen de Rijksdienst voor Sociale Zekerheid voor de erkenning van zijn subjectief recht ten opzichte van voormelde Rijksdienst moet, op straffe van verval, ingediend worden binnen de drie maanden na de kennisgeving door voormelde Rijksdienst van de beslissing inzake onderwerping of weigering van onderwerping. De bijdragen gekoppeld aan de erkenning van dit subjectief recht moeten worden aangegeven en betaald uiterlijk op de laatste dag van de maand volgend op het kwartaal tijdens hetwelk deze bijdragen verschuldigd zijn indien ze betrekking hebben op een komende periode, of binnen de maand die volgt op die tijdens dewelke het subjectief recht van de werknemer erkend werd bij een in kracht van gewijsde getreden beslissing, indien ze betrekking hebben op een volledig of gedeeltelijk afgelopen periode.) <L 2008-06-08/30, art. 32, 035; Inwerkingtreding : 01-07-2008>
[6 De schuldvorderingen van de Rijksdienst voor Sociale Zekerheid met betrekking tot de onrechtmatig uitgekeerde tegemoetkomingen bedoeld in artikel 8/2 verjaren na vijf jaar te rekenen vanaf de dag van de betaling. De tegen de Rijksdienst ingestelde vorderingen tot betaling van bovenvermelde verschuldigde tegemoetkomingen verjaren na vijf jaar te rekenen vanaf de dag dat zij opeisbaar zijn.]6
(De verjaring van de vorderingen, bedoeld in het (eerste tot derde lid), worden gestuit : <W 2005-12-27/30, art. 93, 3°, 026; Inwerkingtreding : 09-01-2006>
1° op de wijze bepaald in de artikelen 2244 en volgende van het Burgerlijk Wetboek;
2° [1 door een aangetekende brief van de Rijksdienst voor sociale zekerheid aan de werkgever of aan de personen bedoeld [7 in de artikelen 30bis en 30ter]7 en door een aangetekende brief van de werkgever of de personen bedoeld [7 in de artikelen 30bis en 30ter]7 aan de genoemde Rijksdienst;]1
3° door de betekening van het in artikel 40 bedoelde dwangbevel.) <W 1999-01-25/32, art. 36, 016; Inwerkingtreding : 16-02-1999>
[2 4° door de instelling of de uitoefening van de strafvordering, alsook door daden van onderzoek of daden van vervolging.]2
----------
(1)<W 2009-12-30/01, art. 56, 040; Inwerkingtreding : 10-01-2010>
(2)<W 2012-03-29/08, art. 83, 044; Inwerkingtreding : 06-04-2012>
(3)<W 2015-07-20/13, art. 10, 058; Inwerkingtreding : onbepaald ; treedt in werking op de dag van inwerkingtreding van het koninklijk besluit van 25 april 2014 houdende de oprichting van het directoraat-generaal P&O Shared Service Center bij de Federale Overheidsdienst Personeel en Organisatie.>
(4)<W 2016-05-16/01, art. 8, 061; Inwerkingtreding : 01-01-2016>
(5)<W 2016-07-10/03, art. 22, 062; Inwerkingtreding : 01-01-2017>
(6)<W 2016-12-25/48, art. 9, 063; Inwerkingtreding : 01-01-2016>
(7)<W 2016-12-25/48, art. 9, 063; Inwerkingtreding : 01-01-2017>
(8)<W 2017-09-30/01, art. 39, 066; Inwerkingtreding : 01-03-2017>
```

### social-security-act-1969 p-4f04ea002f640e3448bd1e1f (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
(9)<W 2022-12-26/01, art. 51, 088; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. - ALGEMENE BEPALINGEN.
```

### programme-act-2022-12-26 p-f59134d98dec5d3bc03ee646 (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 50. In artikel 2/4 van dezelfde wet, ingevoegd bij de wet van 21 december 2018, wordt het tweede lid aangevuld als volgt:
"- rouwdrukwerk klaarmaken voor verzending: plooien, in omslagen steken;
- kleine werkzaamheden op de begraafplaats uitvoeren, zoals accessoires plaatsen of wegnemen;
- kleine, niet-regelmatige onderhoudswerkzaamheden in en aan gebouwen in functie van bezoeken en ceremonies uitvoeren.".
Afdeling 3. - Verlenging verjaringstermijn fraude
```

### programme-act-2022-12-26 p-59316c77483e80d51645d05e (cited by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 51. In artikel 42 van dezelfde wet, laatst gewijzigd bij de wet van 30 september 2017, wordt in het eerste en in het vierde lid het woord "zeven" vervangen door het woord "tien".
Afdeling 4. - Inwerkingtreding
```

### programme-act-2022-12-26 p-2751d491bbf7b924a6bd4afb (cited by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 52. Artikel 49 treedt in werking op de datum die de Koning bepaalt.
De artikelen 50 en 51 treden in werking op 1 januari 2023.
HOOFDSTUK 3. - Onrechtmatig betaalde uitkeringen in geval van tijdelijke werkloosheid
```

### programme-act-2022-12-26 p-d259e16e615a1422b00fd75e (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed)

```text
Art. 53. Indien de werkgever zich steunt op artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, om zijn werknemer geen arbeid te verschaffen terwijl er, al naar gelang het geval, geen sprake is van overmacht, technische stoornis, slecht weer of gebrek aan werk wegens economische oorzaken, is de werkgever ertoe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke er geen sprake is van een schorsing van de uitvoering van de arbeidsovereenkomst op grond van een van voormelde artikelen.
De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon.
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed, lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### royal-decree-2014-02-11 p-9fb7cf3eb66de4358913f285 (cited by lk-0c189256-cd1e-469b-989d-e667ebd481ed, lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550)

```text
Art. 18. Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014.
De artikelen 11 en 12 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaats treden in werking op 1 oktober 2014.
```

### royal-decree-2014-02-11 p-9342c090af67c0d91705f7d1 (context by lk-0c189256-cd1e-469b-989d-e667ebd481ed, lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550)

```text
Art. 19. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-59078b8f-b92b-4cb5-9a19-69b68d3c0550)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

