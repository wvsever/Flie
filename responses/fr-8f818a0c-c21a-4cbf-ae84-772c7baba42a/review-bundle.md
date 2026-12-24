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
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 }
]
```

## lk-e5258927-66b3-4b7f-942d-c765c6683d7a

- inputSha256: `b4267a04d483e2e5f6ce3fc986704765eac19487a7ce21c4cae06cd4d766000d`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-dbdc65da98e08760d0f47616 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-b8a3eb8ebfedafa01f601243 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-786e805b009e4fdab2fc40f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-799243b4fad5c01f519fb8ee (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-230a09cf5286a360dd30e414 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-281f185e4acb9a6f71a21801 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-96bee57af2769aa29afad7d3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a9b4f0f18d5ffd8ea7c57d2e (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-978ae49e5d7864012357cd6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5258927-66b3-4b7f-942d-c765c6683d7a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 §§ 1-4 and annexes; expired): employer contribution to commuting costs by train scale A or own-means scale B by actual kilometres, with a mobility allowance, no contribution below 10 km a day except for train travel and, under § 5, for workers driving colleagues in an employer vehicle","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1f818e33ccb88efcb4e78851","quote":"dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A)"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-dbdc65da98e08760d0f47616","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 juli 2009)"},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-96bee57af2769aa29afad7d3","quote":"vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer."},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder"}],"actor":{"text":"PC 124 employer of blue-collar workers travelling between home and the registered office or workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Contributes to the commuting costs: reimbursement of travel costs on the basis of railway tariffs (scale A for train, scale B weekly amounts for own means) plus a mobility allowance; where the employer provides a vehicle, reimbursement for the trip between home and the agreed pick-up point and a mobility allowance for the whole journey.","evidenceIds":["e2","e3","e4","e5","e10","e11"]},"conditions":[{"text":"Workers travel on their own unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"Amounts depend on the kilometres actually travelled; the calculation method is agreed at company level; for train travel the distance on the train ticket counts; without a company method or in a dispute, the Mappy route planner decides.","evidenceIds":["e6","e7"]},{"text":"Real total daily distance means the round trip (for example 10 km = 5 km out and 5 km back).","evidenceIds":["e18"]},{"text":"When several means of transport are used, scale A applies to the train section and scale B to the other section, and the amounts are added. Where the scales do not contain all the data needed to calculate the corresponding amount, missing distances below 10 km are valued at a uniform rate of EUR 0.25 per weekly kilometre.","evidenceIds":["e12","e21","e13"]}],"exceptions":[{"text":"No contribution is due if the real total daily distance is less than 10 km, except the reimbursement of train travel.","evidenceIds":["e8","e9"]},{"text":"Drivers: art. 30 § 5 gives a worker who drives colleagues to and from the workplace, outside working hours and in a vehicle provided by the employer, a corrected mobility allowance per kilometre actually travelled 'from the first kilometre' (EUR 0.1076, from 1 July 2009 EUR 0.1237). Annexes 2 and 4 list driver amounts from 1 km, while the weekly amount and the passenger column are blank below 10 km. The exemption below 10 km therefore does not remove this driver's allowance on the wording of § 5 and the annexes (see lk-2a2135ab-95dd-433b-9218-856ea3d5789a).","evidenceIds":["e30","e31","e32"]}],"timing":[{"text":"Annexed scales A and B valid from 1 February 2009 and replaced by new scales from 1 July 2009 (annexes 1-4).","evidenceIds":["e14","e15","e16","e17"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e19","e20"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"]},{"text":"Scales A and B are adjusted at every change of the railway tariffs (§ 4). The new scales are laid down in a document deposited at the registry of the collective labour relations service. The annexes contain only the scales valid from 1 February and 1 July 2009; whether later scales applied before 31 December 2010 is not known from the archived text.","evidenceIds":["e29"]}],"quantities":[{"text":"Threshold 10 km real total distance per day; EUR 0.25 per weekly kilometre for missing distances below 10 km, only where the scales lack the data needed.","evidenceIds":["e8","e21","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-1f818e33ccb88efcb4e78851, p-ebbbbf60f47739c35d6b29ac, p-12d5efe218a700c3a7f6f7d9 and p-84cc046cd1651c18646e7a28 (art. 30 §§ 1-4).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). Assigned annex passages p-dbdc65da98e08760d0f47616 (end of art. 37 and heading of annex 1), p-1faa9c33028c2e0ef7d9d32d (heading of annex 2), p-799243b4fad5c01f519fb8ee (footnote of annex 2 and heading of annex 3) and p-96bee57af2769aa29afad7d3 (heading of annex 4) are cited here for the validity dates of the scales and the round-trip definition; the scale rows themselves were not quoted.","Art. 37 (social peace obligations of the signatory organisations, in p-dbdc65da98e08760d0f47616) is institutional and not proposed. The 2011 equivalents are lk-23236fa4, lk-238ccbaf and lk-8b66ad3e; the current regime is the travel CAO of 30 September 2019 as amended in 2023 and 2026.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the EUR 0.25 per weekly kilometre rate is now stated with its prerequisite from § 4, last paragraph (quoted in e21): it applies only where the scales do not contain all the data needed for the calculation.","LR5 improvement 2026-12-11: added the binding-status timing entry (e22, e23, e24, e25, e26, e27, e28) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e20"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-17197679-8367-4b7a-9547-7dd4b539ba72

- inputSha256: `db3c49c178f095ba9217891db3897c0709ffabc08ea6397a89f8471690b6657b`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-e227b65353987df4125534cd (context), pc124-training-employment-cao-2021-12-16/p-3402db1ee9ff81d19e6cb4bf (cited), pc124-training-employment-cao-2021-12-16/p-487f8fecee715df57b1bdb26 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), work-transparency-directive-transposition-act-2022-10-07/p-0ce63d34d81bea3502263cf9 (context), work-transparency-directive-transposition-act-2022-10-07/p-f0c47c85993cca91ca12cc36 (cited), work-transparency-directive-transposition-act-2022-10-07/p-c6e2909bca0ed78178c0a625 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17197679-8367-4b7a-9547-7dd4b539ba72","kind":"obligation","title":"PC 124 training CAO 2021 art. 52 (historical, 2021-2022): worker repays employer-paid competence certificate or VCA attestation cost on leaving voluntarily or being dismissed for serious cause within one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e25","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e26","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e27","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f0c47c85993cca91ca12cc36","quote":"Inwerkingtreding : 10 november 2022"}],"actor":{"text":"PC 124 worker whose certificate of acquired competences or VCA attestation was paid for by the employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Under art. 52 of the agreement the worker must repay those costs to the employer. Whether the full repayment was enforceable against mandatory statute is unknown (see exceptions).","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker leaves the company voluntarily, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period. On pain of nullity it requires an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped at 80/50/20 % of the cost and never above 30 % of annual pay. Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral agreement (art. 51 of the Act of 5 December 1968). Art. 52 requires repayment of the whole cost without those conditions. Whether art. 52 is a training clause within art. 22bis, and so whether the repayment was enforceable in full, limited or not at all, is unknown.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"From 10 November 2022, within the term of this agreement, art. 21 of the Act of 7 October 2022 requires the employer to offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement; art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. Whether the cost of a certificate or VCA attestation falls under it is not settled by the archived texts.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Within one year after obtaining the certificate or attestation; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e8"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e9","e10","e11","e12","e14","e15","e16"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-3402db1ee9ff81d19e6cb4bf (art. 52, Title III chapter 6 common provisions). Art. 53 (a training clause may be added under art. 22bis of the Employment Contracts Act of 3 July 1978) follows; it was read but is outside the package.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Successor 2023 rule: existing proposition lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07 (art. 59 of the CAO of 26 June 2023). Whether a full or partial repayment is due, and how it interacts with the Wage Protection Act limits on deductions, is not stated in the text and was not checked.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the certificate date and the employer-paid cost are the facts needed to show a possible repayment; Flie should not deduct anything automatically.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e13"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-conditions-cao-2011-binding-2012-09-20-b p-2a779b891fc0aace5e1de871 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters aile gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ebbbbf60f47739c35d6b29ac (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12d5efe218a700c3a7f6f7d9 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84cc046cd1651c18646e7a28 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een éénvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-027d85355172236bd79669ab (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2009 Bedrag vanaf 1 juli 2009 Montant au
1er janvier 2009 Montant à partir
du 1er juillet 2009
0 tot 59 km 0,0441 EUR 0,0485 EUR 0 à 59 km 0,0441 EUR 0,0485 EUR
60 tot 77 km 0,0481 EUR 0,0529 EUR 60 à 77 km 0,0481 EUR 0,0529 EUR
78 tot 103 km 0,0498 EUR 0,0548 EUR 78 à 103 km 0,0498 EUR 0,0548 EUR
104 tot 129 km 0,0515 EUR 0,0567 EUR 104 à 129 km 0,0515 EUR 0,0567 EUR
130 tot 155 km 0,0550 EUR 0,0605 EUR 130 à 155 km 0,0550 EUR 0,0605 EUR
156 tot 207 km 0,0583 EUR 0,0641 EUR 156 à 207 km 0,0583 EUR 0,0641 EUR
208 tot 259 km 0,0601 EUR 0,0661 EUR 208 à 259 km 0,0601 EUR 0,0661 EUR
260 km en meer 0,0618 EUR 0,0680 EUR 260 km et plus 0,0618 EUR 0,0680 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-dbdc65da98e08760d0f47616 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2010, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)
Afstand in km Dagelijkse
verplaatsing Mobiliteits-
vergoeding Afstand in km Dagelijkse
verplaatsing Mobiliteits-
vergoeding
Treinkaart per week Dagbedrag Treinkaart per week Dagbedrag
Distance en km Déplacement
quotidien Indemnité
de mobilité Distance en km Déplacement
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-b8a3eb8ebfedafa01f601243 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
quotidien Indemnité
de mobilité
Carte train
hebdomadaire Montant journalier Carte train
hebdomadaire Montant journalier
1 5,50 77 52,00 5,7288
2 6,10 78 52,00 5,8032
3 6,70 79 52,00 5,8776
4 7,30 80 52,00 5,9520
5 11,00 0,3720 81 54,00 6,0264
6 11,70 0,4464 82 54,00 6,1008
7 12,40 0,5208 83 54,00 6,1752
8 13,10 0,5952 84 54,00 6,2496
9 13,80 0,6696 85 54,00 6,3240
10 14,50 0,7440 86 56,00 6,3984
11 15,20 0,8184 87 56,00 6,4728
12 15,90 0,8928 88 56,00 6,5472
13 16,60 0,9672 89 56,00 6,6216
14 17,30 1,0416 90 56,00 6,6960
15 18,00 1,1160 91 58,00 6,7704
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-17d8709ab9f8c7cc0a4eb835 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
56 42,50 4,1664 132 74,00 9,8208
57 42,50 4,2408 133 74,00 9,8952
58 44,00 4,3152 134 74,00 9,9696
59 44,00 4,3896 135 74,00 10,0440
60 44,00 4,4640 136 76,00 10,1184
61 45,50 4,5384 137 76,00 10,1928
62 45,50 4,6128 138 76,00 10,2672
63 45,50 4,6872 139 76,00 10,3416
64 45,50 4,7616 140 76,00 10,4160
65 45,50 4,8360 141 78,00 10,4904
66 47,50 4,9104 142 78,00 10,5648
67 47,50 4,9848 143 78,00 10,6392
68 47,50 5,0592 144 78,00 10,7136
69 47,50 5,1336 145 78,00 10,7880
70 47,50 5,2080 146 81,00 10,8624
71 49,50 5,2824 147 81,00 10,9368
72 49,50 5,3568 148 81,00 11,0112
73 49,50 5,4312 149 81,00 11,0856
74 49,50 5,5056 150 81,00 11,1600
75 49,50 5,5800
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1faa9c33028c2e0ef7d9d32d (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
76 52,00 5,6544
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder
Distance en km Déplacement quotidien Indemnité de mobilité
Montant par jour
Distance totale réelle par jour* Montant par semaine Passager Chauffeur
1 0,1076
2 0,2152
3 0,3228
4 0,4304
5 0,5380
6 0,6456
7 0,7532
8 0,8608
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c5eb559f06afd76bed146dd6 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
9 0,9684
10 11,00 0,4410 1,0760
11 11,35 0,4851 1,1836
12 11,70 0,5292 1,2912
13 12,05 0,5733 1,3988
14 12,40 0,6174 1,5064
15 12,75 0,6615 1,6140
16 13,10 0,7056 1,7216
17 13,80 0,7497 1,8292
18 14,50 0,7938 1,9368
19 14,85 0,8379 2,0444
20 15,20 0,8820 2,1520
21 15,55 0,9281 2,2596
22 15,90 0,9702 2,3672
23 16,25 1,0143 2,4748
24 16,60 1,0584 2,5824
25 16,95 1,1025 2,6900
26 17,30 1,1466 2,7976
27 17,65 1,1907 2,9052
28 18,00 1,2348 3,0128
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-786e805b009e4fdab2fc40f9 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
329 101,00 20,3322 35,4004
330 101,00 20,3940 35,5080
331 101,00 20,4558 35,6156
332 101,00 20,5176 35,7232
333 101,00 20,5794 35,8308
334 101,00 20,6412 35,9384
335 101,00 20,7030 36,0460
337 101,00 20,8266 36,2612
338 101,00 20,8884 36,3688
339 101,00 20,9502 36,4764
340 101,00 21,0120 36,5840
341 101,00 21,0738 36,6916
342 101,00 21,1356 36,7992
343 101,00 21,1974 36,9068
344 101,00 21,2592 37,0144
345 101,00 21,3210 37,1220
346 101,00 21,3828 37,2296
347 101,00 21,4446 37,3372
348 101,00 21,5064 37,4448
349 101,00 21,5682 37,5524
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-799243b4fad5c01f519fb8ee (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
350 101,00 21,6300 37,6600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 3 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 juli 2009)
Afstand in km Treinkaart per week Dagbedrag
Dagelijkse verplaatsing Mobiliteitsvergoeding
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
5 11,00 0,4090
6 11,70 0,4908
7 12,40 0,5726
8 13,10 0,6544
9 13,80 0,7362
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-230a09cf5286a360dd30e414 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
10 14,50 0,8180
11 15,20 0,8998
12 15,90 0,9816
13 16,60 1,0634
14 17,30 1,1452
15 18,00 1,2270
16 18,70 1,3088
17 19,40 1,3906
18 20,10 1,4724
19 20,90 1,5542
20 21,60 1,6360
21 22,30 1,7178
22 23,00 1,7996
23 23,70 1,8814
24 24,40 1,9632
25 25,00 2,0450
26 26,00 2,1268
27 26,50 2,2086
28 27,00 2,2904
29 28,00 2,3722
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-281f185e4acb9a6f71a21801 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
130 72,00 10,6340
131 74,00 10,7158
132 74,00 10,7976
133 74,00 10,8794
134 74,00 10,9612
135 74,00 11,0430
136 76,00 11,1248
137 76,00 11,2066
138 76,00 11,2884
139 76,00 11,3702
140 76,00 11,4520
141 78,00 11,5338
142 78,00 11,6156
143 78,00 11,6974
144 78,00 11,7792
145 78,00 11,8610
146 81,00 11,9428
147 81,00 12,0246
148 81,00 12,1064
149 81,00 12,1882
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-96bee57af2769aa29afad7d3 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
150 81,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema B. Arbeiders die zich met andere
vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder
Distance en km Déplacement quotidien Indemnité de mobilité
Montant par jour
Distance totale réelle par jour* Montant par semaine Passager Chauffeur
1 0,1237
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-a9b4f0f18d5ffd8ea7c57d2e (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
8 0,9896
9 1,1133
10 11,00 0,4850 1,2370
11 11,35 0,5335 1,3607
12 11,70 0,5820 1,4844
13 12,05 0,6305 1,6081
14 12,40 0,6790 1,7318
15 12,75 0,7275 1,8555
16 13,10 0,7760 1,9792
17 13,80 0,8245 2,1029
18 14,50 0,8730 2,2266
19 14,85 0,9215 2,3503
20 15,20 0,9700 2,4740
21 15,55 1,0185 2,5977
22 15,90 1,0670 2,7214
23 16,25 1,1155 2,8451
24 16,60 1,1640 2,9688
25 16,95 1,2125 3,0925
26 17,30 1,2610 3,2162
27 17,65 1,3095 3,3399
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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
Inhoudstafel van 16 oktober 2012
Numac : 2012012039
2012012039
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010 (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-978ae49e5d7864012357cd6b (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 6. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-training-employment-cao-2021-12-16 p-e227b65353987df4125534cd (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 51. Het Beheerscomité bedoeld in artikel 23 Article 51. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivan es:
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 18
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
```

### pc124-training-employment-cao-2021-12-16 p-3402db1ee9ff81d19e6cb4bf (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 52. Indien de werkgever de kosten heeft Article 52. Si, à l'occasion de l'obtention d'un eer-
betaald voor het behalen van een certificaat van tificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
```

### pc124-training-employment-cao-2021-12-16 p-487f8fecee715df57b1bdb26 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 53. Op het ogenblik dat de arbeider een Article 53. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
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

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-445f55e2ce3e3b5f034c665d (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 5bis. <Ingevoegd bij W 1993-06-10/32, art. 13, 029; Inwerkingtreding : 10-07-1993> Bijkomende dienstprestaties die in uitvoering van een aannemingsovereenkomst worden uitgevoerd, worden geacht te zijn uitgevoerd op basis van een arbeidsovereenkomst zonder dat het bewijs van het tegendeel kan worden geleverd, wanneer diegene die de diensten uitvoert en diegene voor wie hij die uitvoert, verbonden zijn door een arbeidsovereenkomst voor het uitvoeren van gelijkaardige prestaties.
```

### employment-contracts-act-1978 p-46aa00c0ca055ed8df1ce0d9 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 6. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren.
```

### employment-contracts-act-1978 p-ce2dd41a05b3df89c035d6bb (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 7. De arbeidsovereenkomst wordt gesloten hetzij voor een bepaalde tijd of voor een duidelijk omschreven werk, hetzij voor onbepaalde tijd.
Zij kan nooit voor het leven worden gesloten.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### work-transparency-directive-transposition-act-2022-10-07 p-79b24d63b2aa0329459d6b05 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 23. De werknemer met tenminste zes maanden anciënniteit bij dezelfde werkgever kan op schriftelijke of elektronische wijze verzoeken om een vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden. In zijn verzoek verduidelijkt de werknemer op precieze wijze de vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden die hij beoogt.
Onder anciënniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
In geval van opeenvolgende arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten bij dezelfde werkgever, worden de periodes van onderbreking tussen twee arbeidsovereenkomsten, die niet toe te schrijven zijn aan de werknemer, geneutraliseerd voor de berekening van de termijn van zes maanden bedoeld in het eerste lid.
De werkgever kan de opeenvolging van de arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten niet wederrechtelijk onderbreken met het oog op het vertragen van de verwerving van de anciënniteit van zes maanden. Voor de toepassing van deze bepaling wordt onder het wederrechtelijk onderbreken verstaan, de onderbreking die de werkgever tussen de arbeidsovereenkomsten bedoeld in het derde lid inlast met als enige doel om de opbouw van de anciënniteit van zes maanden te vertragen.
Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht gelijkgesteld met de werkgever.
Bij zijn aanvraag moet de werknemer vermelden dat hij zich steunt op dit artikel.
De werkgever moet het verzoek, bedoeld in het eerste lid, gemotiveerd beantwoorden op schriftelijke of elektronische wijze binnen een termijn van een maand te rekenen vanaf de datum van ontvangst van het verzoek.
In afwijking van het zevende lid beschikken de werkgevers die minder dan twintig werknemers tewerkstellen over een termijn van twee maanden vanaf de datum van ontvangst van het verzoek om de werknemer te antwoorden.
Het verzoek bedoeld in het eerste lid kan slechts eenmaal per periode van twaalf maanden door de werknemer worden verricht.
De werknemer kan slechts gebruik maken van het recht bedoeld in het eerste lid voor het doel waarvoor het is ingesteld. Hij moet zich onthouden van elk wederrechtelijk gebruik ervan.
Afdeling 5. - Maximale duur van de proeftijden
```

### work-transparency-directive-transposition-act-2022-10-07 p-0ce63d34d81bea3502263cf9 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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
Dossiernummer : 2022100709
Naar boven
Naar boven
```

### work-transparency-directive-transposition-act-2022-10-07 p-f0c47c85993cca91ca12cc36 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Titel
2022206298
7 OKTOBER 2022. - Wet houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 oktober 2022
Nummer: 2022206298
bladzijde: 79155
Dossiernummer: 2022-10-07/09
Inwerkingtreding : 10 november 2022
Deze tekst heeft de volgende teksten gewijzigd:
1989021231 1965040816 1987012597 1978070303 2015205102 2010A09589
```

### work-transparency-directive-transposition-act-2022-10-07 p-c6e2909bca0ed78178c0a625 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Inhoudstafel
Hoofdstuk I. - Inleidende bepalingen
```

