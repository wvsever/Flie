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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-17197679-8367-4b7a-9547-7dd4b539ba72

- inputSha256: `bb646e1c7910cda847235f8f81d5747e918af9f5ea0bd42444212b3e2c5a37e8`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-e227b65353987df4125534cd (context), pc124-training-employment-cao-2021-12-16/p-3402db1ee9ff81d19e6cb4bf (cited), pc124-training-employment-cao-2021-12-16/p-487f8fecee715df57b1bdb26 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), work-transparency-directive-transposition-act-2022-10-07/p-0ce63d34d81bea3502263cf9 (context), work-transparency-directive-transposition-act-2022-10-07/p-f0c47c85993cca91ca12cc36 (cited), work-transparency-directive-transposition-act-2022-10-07/p-c6e2909bca0ed78178c0a625 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-e64f2b303cd1218bcf6c32ec (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (cited), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17197679-8367-4b7a-9547-7dd4b539ba72","kind":"obligation","title":"PC 124 training CAO 2021 art. 52 (historical, 2021-2022): worker repays employer-paid competence certificate or VCA attestation cost on leaving voluntarily or being dismissed for serious cause within one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e25","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e26","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e27","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f0c47c85993cca91ca12cc36","quote":"Inwerkingtreding : 10 november 2022"},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e30","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.\nDeze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-03e4b22bcc9d54648c854b1d","quote":"De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf."}],"actor":{"text":"PC 124 worker whose certificate of acquired competences or VCA attestation was paid for by the employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Under art. 52 of the agreement the worker must repay those costs to the employer. Whether the full repayment was enforceable against mandatory statute is unknown (see exceptions).","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker leaves the company voluntarily, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period. On pain of nullity it requires an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped at 80/50/20 % of the cost and never above 30 % of annual pay. Under § 4 the clause is deemed not to exist where annual pay does not exceed an indexed threshold, where the training does not give new professional skills that can also be used outside the company, where the training follows from a legal or regulatory rule for the occupation the worker was hired for, and where the training is shorter than 80 hours or below a value threshold; under § 8 the first and third of these do not apply to training for an occupation or function on the regional lists of shortage occupations. Under § 6 the clause has no effect when the contract ends in its first six months, when the employer ends it later without serious cause, when the worker ends it for serious cause, or when it ends in a restructuring. Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral agreement (art. 51 of the Act of 5 December 1968). Art. 52 requires repayment of the whole cost without those conditions. Whether art. 52 is a training clause within art. 22bis, and so whether the repayment was enforceable in full, limited or not at all, is unknown.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e28","e29","e30","e31"]},{"text":"From 10 November 2022, within the term of this agreement, art. 21 of the Act of 7 October 2022 requires the employer to offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement; art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. Whether the cost of a certificate or VCA attestation falls under it is not settled by the archived texts.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Within one year after obtaining the certificate or attestation; agreement in force 1 September 2021 to 31 December 2022. For a worker who leaves from 1 January 2023, art. 59 of the successor agreement (lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07) must be read. Art. 23 of the Act of 5 December 1968 also keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise. These texts do not expressly settle certificates obtained before 1 January 2023.","evidenceIds":["e5","e8","e34"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations, their member employers and all workers of a bound employer (art. 19). Under art. 26 its clauses on individual relations between employer and worker also bind other employers and workers in its scope, unless the individual contract contains a written clause to the contrary, from fifteen days after the Gazette notice of art. 25. That notice is not archived, so from which date art. 26 applied is unknown.","evidenceIds":["e9","e10","e11","e12","e14","e15","e16","e32","e33"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-3402db1ee9ff81d19e6cb4bf (art. 52, Title III chapter 6 common provisions). Art. 53 (a training clause may be added under art. 22bis of the Employment Contracts Act of 3 July 1978) follows; it was read but is outside the package.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (training and employment of young people, and the master-mentor track). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the continued effect for agreements concluded in that period under Title II and Chapter 5 of Title III).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Successor 2023 rule: existing proposition lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07 (art. 59 of the CAO of 26 June 2023). Whether a full or partial repayment is due, and how it interacts with the Wage Protection Act limits on deductions, is not stated in the text and was not checked.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the certificate date and the employer-paid cost are the facts needed to show a possible repayment; Flie should not deduct anything automatically.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e13"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for the duration of agreements concluded in that period under Title II (training and employment of young people) and Chapter 5 of Title III (master-mentor track)."},"verifiedOn":"2026-12-24"}}
```

## lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c

- inputSha256: `6a687377386578b95502244f5bae4b2827bc12ac21cb21ca8f0012a41f9172f1`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-ff7b03ef762392d0bfadf8bd (cited), procurement-execution-rules-2013/p-bf355b96ce2626d94c21c835 (context), procurement-execution-rules-2013/p-84b1b80d1cd073f4fea26768 (context), procurement-execution-rules-2013/p-e8b814296844fb34ae2afa31 (cited), procurement-execution-rules-2013/p-617aa6e13c99e283e161c09d (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c","kind":"financial","title":"Public works, delay penalties (royal decree of 14 January 2013, art. 86, with the Report to the King): unless the execution period was an award criterion (then the contract documents set the method), penalties are R = 0.45 x (M x n squared) / N squared, with M the original contract amount, N the working days fixed for execution and n the days of delay; if M is at most EUR 75,000 and N at most 150 days the denominator becomes 150 x N; a period not in working days is converted by multiplying by 0.7; total penalties are capped at five percent of M (up to ten percent if the period was an award criterion) and penalties totalling under EUR 75 per contract are not charged","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"De vertragingsboetes worden berekend op grond van de formule :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"R = 0,45 x ((M x n2) / N2)"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"M = het oorspronkelijke opdrachtbedrag;\nN = het aantal werkdagen vastgesteld voor de uitvoering bij de aanvang van de opdracht;\nn = het aantal dagen vertraging."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"Indien de factor M evenwel niet meer bedraagt dan vijfenzeventig duizend euro terwijl N niet groter is dan honderd en vijftig dagen, wordt de noemer N2 door 150 x N vervangen."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"Indien de uitvoeringstermijn een gunningscriterium van de opdracht vormt, wordt de berekeningswijze van de vertragingsboetes vastgesteld in de opdrachtdocumenten. Zo niet is de formule van paragraaf 1 van toepassing."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"Wanneer de uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt het getal N in de formule conventioneel verkregen door het aantal dagen van de uitvoeringstermijn te vermenigvuldigen met 0,7. In het verkregen product wordt naar beneden afgerond."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"wordt voor de toepassing van de boeten elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"moeten deze termijnen als louter indicatief worden beschouwd voor de uitvoering van de opdracht en wordt voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"(M / 20) x (P / N)"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"Het totaalbedrag van de vertragingsboetes dat op een opdracht wordt toegepast, mag niet hoger zijn dan vijf procent van het bedrag M, zoals bepaald in paragraaf 1. Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, kunnen de opdrachtdocumenten het bovengenoemde percentage verhogen tot maximum tien procent."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"De boetes waarvan het totaal geen vijfenzeventig euro per opdracht bereikt, worden niet aangerekend."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-e8b814296844fb34ae2afa31","quote":"Zo werd het bedrag van vierenvijftig duizend euro dat vermeld is in de huidige Algemene aannemingsvoorwaarden, verhoogd tot vijfenzeventig duizend euro, rekening houdend met de inflatie. Bovendien werd de waarde van term N teruggebracht van twee honderd naar honderdvijftig dagen om de berekening nauwer te doen aansluiten bij de realiteit."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-e8b814296844fb34ae2afa31","quote":"Deze verhoging zal de inschrijvers bestraffen die gespeculeerd hebben op de termijn en de opdracht in de wacht hebben kunnen slepen"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"dan wordt het niet in acht nemen ervan bestraft door speciale in die documenten daartoe voorziene boetes of indien geen dergelijke bepaling voorkomt, door boetes die volgens de in de paragrafen 1 en 2 bedoelde formule zijn berekend en waarin de factoren M en N op de gehele opdracht betrekking hebben."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-ff7b03ef762392d0bfadf8bd","quote":"Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn."},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"The contracting authority, applying delay penalties to the contractor of a public works contract.","evidenceIds":["e1"]},"action":{"text":"Calculates delay penalties with the formula R = 0.45 x (M x n squared) / N squared unless the execution period was an award criterion, in which case the contract documents set the method.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"For contracts with separate parts or phases, each with its own period and amount, each part counts as a separate contract; non-binding partial periods are indicative only and only the final period counts; binding partial periods are penalised by the special penalties set in the documents or, failing that, by the formula with M and N of the whole contract, capped per partial period of P working days at (M / 20) x (P / N).","evidenceIds":["e7","e8","e14","e9"]}],"exceptions":[{"text":"If M is at most EUR 75,000 and N at most 150 days, the denominator N squared is replaced by 150 x N (the Report: raised from EUR 54,000 and 200 days for inflation and realism).","evidenceIds":["e4","e12"]}],"quantities":[{"text":"A period not expressed in working days is converted: N = the number of days of the execution period x 0.7, rounded down.","evidenceIds":["e6"]},{"text":"Total penalties at most five percent of M; up to ten percent if the documents so provide where the execution period is an award criterion, set in proportion to the relative weight of that criterion (the Report: to penalise tenderers who speculated on an unrealistic period).","evidenceIds":["e10","e15","e13"]},{"text":"Penalties totalling less than EUR 75 per contract are not charged.","evidenceIds":["e11"]}],"limitations":["Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075; assigned passages p-e8b814296844fb34ae2afa31, Report to the King) and rq-5e8bf43e356d79506820e3bdcf9e2e23 (P1-074; operative article p-ff7b03ef762392d0bfadf8bd). P1-074 proposed arts. 81, 82, 86, 87 and 90 together in lk-eb8c6773-e076-444c-ab7a-d7c5725f5732; on 2026-12-09 its art. 86 part was merged into this proposition so that the article is stated once.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions). Under art. 9 § 4 the contract documents may derogate from art. 86 only in duly justified cases where the special requirements of the contract make it necessary, and the derogation must be expressly reasoned in the specifications or it counts as unwritten. Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules. Historical exclusion: the Report to the King on art. 96 (p-496b6325311adb36538eb9cc) says that art. 86 did not apply to works promotion contracts; art. 96 was repealed by the royal decree of 22 June 2017, art. 46, from 30 June 2017 (p-b26a2f329443e2173adfe552), so the archived text no longer contains that exclusion.","In the extracted text the squares appear as 'n2' and 'N2'; read here as n squared and N squared (as in the general contract conditions this rule comes from); the typeset Official Gazette text was not checked.","For Flie: Flie does not compute delay penalties as rules. An office-side preview could show the theoretical maximum penalty for a public-works project from its amount and execution period as a planning warning; it must be labelled as an estimate and never as a penalty that applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e16"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 86. The scope and derogation wording described in the limitations (Art. 5, Art. 6 and Art. 9 § 4) applies in that form since 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-577ae462-a20c-410c-817e-be20f4f4774e

- inputSha256: `f17b4461d3e307cb654af9254fce1ebd397a9c4e25df0cc5a2eeb2013cfa2305`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (cited), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (cited), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (context), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (cited), pc124-cao-2026-07-02-rest-days/p-1b77037521bf22e20af40105 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (context), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (context), pc124-cao-2026-07-02-rest-days/p-cc21ec9d2c481c6a4295132d (cited), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-577ae462-a20c-410c-817e-be20f4f4774e","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 §§ 1-3): rest days suspend the contract and give a daily flat allowance (unemployment benefit plus Constructiv supplement) paid by Constructiv; workers dismissed within 60 days before the main period keep it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"op datum van de rustdag door een arbeids­ employeur visé à l'article 1er."},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"werkloos is bij het begin van de hoofdperiode. principale."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"2027 en op 27 december 2028 in 2028. décembre 2028 en 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-810de7150d9e4e2934dbbe79","quote":"rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de\ngedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage\nwerkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant\nwegens economische oorzaken;"},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant\nde rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au\nvolgende formule"}],"actor":{"text":"PC 124 blue-collar worker who, on the date of a collective rest day, is bound by an employment contract to a PC 124 employer; by derogation also a worker dismissed (other than for serious cause) by such an employer within 60 days before the start of the main period and still fully unemployed at its start.","evidenceIds":["e5","e6","e8","e9","e10"]},"action":{"text":"Receives for each rest day a daily flat allowance equal to the unemployment benefit plus Constructiv's supplementary unemployment allowance; the rest day suspends performance of the contract. The allowance is borne by Constructiv and paid through the signatory organisations and the employers' office (Patronale Dienst) of Constructiv, not by the employer.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For a dismissed worker the allowance covers the rest days from the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended.","evidenceIds":["e6","e7","e11"]}],"exceptions":[{"text":"No § 3 entitlement after dismissal for serious cause (dringende redenen).","evidenceIds":["e8"]},{"text":"By derogation from art. 9, a worker with at least 75 days of temporary unemployment for economic reasons in the reference period receives a daily amount calculated pro rata instead of the normal flat allowance (arts. 13 and 15; see lk-e503c5de-074e-4fa2-ba5c-3e01308b232d for the formula and the minimum).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"The main period begins on 24 December 2027 for 2027 and on 27 December 2028 for 2028.","evidenceIds":["e12","e13"]},{"text":"For 2027 rest days that differ between regimes A and B, Constructiv's management committee sets the rules for special cases such as a change of employer and for agency workers (art. 9 § 5).","evidenceIds":["e14"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"60 days before the start of the main period (dismissal window).","evidenceIds":["e9"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-7bf155de1d511babb4a9e538 (art. 9 § 3). Art. 9 §§ 1, 2 and 5 (p-4ac674d93e127c7d50961746, p-e2a944e169d37944f68e92c7, p-810de7150d9e4e2934dbbe79) are context passages.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Workers with at least 75 days of economic unemployment in the reference period receive a pro rata amount instead (arts. 13-15, separate proposition). The amounts of the unemployment benefit and of Constructiv's supplement are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: collective rest days are not paid by the employer as wages; payroll exports should record them as rest days (DmfA code 12 per art. 14, 2°) rather than worked or paid-leave days. Flie should not compute the allowance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e17"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e17"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07

- inputSha256: `44ea12c1f75e271721620b0c8a6a93d090ede3a3f1f141737bd78432bfd4d3c3`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-4896ce0289f032161d25194e (cited), pc124-cao-2023-06-26-training-employment/p-ce8d444012dc6704ab7a7acd (cited), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), pc124-cao-2022-05-12-basic-safety/p-0fa0685116ca1e8053f0f133 (context), pc124-cao-2022-05-12-basic-safety/p-ad9afc4f96ab8250a964f87c (cited), pc124-cao-2022-05-12-basic-safety/p-a6fae2eced797018dbc5cbf3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07","kind":"obligation","title":"PC 124: worker repays employer-paid competence certificate or VCA attestation cost on leaving within one year (CAO 26 June 2023 art. 59; limit by art. 22bis Employment Contracts Act unresolved)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"Artikel59. Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ce8d444012dc6704ab7a7acd","quote":"Artikel 60. Op het ogenblik dat de arbeider een"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e21","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e22","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e23","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e24","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"bouwplaatsen waar een veiligheidscoördinator"},{"id":"e25","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"arbeidsovereenkomst een basisopleiding VCA of"},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."}],"actor":{"text":"PC 124 worker for whom the employer paid the cost of obtaining a certificate of acquired competences or a VCA attestation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must, under art. 59 of the generally binding CAO, repay that cost to the employer. Whether this full repayment can be enforced where the mandatory training-clause rules of art. 22bis of the Employment Contracts Act are not met is unknown (see exceptions); it is a possible claim for the company to check with its advisor, not a computed amount owed or a deduction.","evidenceIds":["e4","e10","e11"]},"conditions":[{"text":"The worker voluntarily leaves the company, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period, and requires, on pain of nullity, an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped degressively at 80/50/20 % of the cost and never above 30 % of annual pay (§ 4 also deems the clause non-existent below an indexed pay threshold, for training required by law and for training under 80 hours or below a value threshold; under § 8 the pay threshold and the exclusion of training required by law do not apply to training for an occupation or function on the regional lists of shortage occupations). Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral CAO (art. 51 of the Act of 5 December 1968). Art. 59 requires repayment of the whole cost without those conditions. Whether art. 59 is a training clause within art. 22bis, and so whether the repayment is enforceable in full, limited or not at all, is unknown. Art. 60 of the same CAO separately allows a training clause under art. 22bis to be added to the contract when the worker follows training.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e8","e26"]},{"text":"Mandatory training must be free for the worker. Under art. 21 of the Act of 7 October 2022 the employer must offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement. Art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. The basic safety agreement of 12 May 2022 (art. 4) requires basic VCA training or an equivalent on sites where a safety coordinator is mandatory. Where the training behind the certificate or attestation falls under art. 21, art. 59 may therefore not support repayment of its cost. Whether the cost of the VCA examination or attestation itself counts as part of that training is not settled by the archived texts.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"Repayment window: the year following the date the certificate or attestation was obtained; agreement period from 1 January 2023, originally to 31 December 2024 and extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e5","e9"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 2\" is mechanical; the passage contains the end of art. 58 (Constructiv evaluation report, institutional) and art. 59.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 (181689/CO/124); it is not legislation. The CAO of 26 June 2023 was declared generally binding by royal decree of 12 August 2024 (archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, Gazette 27 August 2024, art. 1), whose annexed text reproduces art. 59 unchanged; the three extension agreements are also generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Whether the employer may set off this amount against final pay is governed by the Wage Protection Act of 12 April 1965 (art. 23 limits on deductions), which was not checked; Flie should at most flag the repayment, not deduct automatically.","LR5 improvement 2026-12-15: corrected the CURRENCY note: the royal decree of 12 August 2024 declaring the CAO generally binding is archived and was read (art. 1 and annexed art. 59); evidence e10-e11 added.","LR5 improvement 2026-12-15: replaced the art. 60 'exception' (not an exception) with the unresolved relation between art. 59 and the mandatory conditions of art. 22bis of the Employment Contracts Act (with arts. 6 of that Act and 51 of the Act of 5 December 1968), qualified the action and title accordingly; evidence e12-e19 added. The relation was not analysed against case law or doctrine, which were not archived. This possible conflict between sources is not yet recorded in the open-question register; it should be recorded there with both readings (art. 59 enforceable in full; art. 59 limited or void under art. 22bis) and the company decides the reading it applies with its advisor. Flie should at most flag a possible repayment, never compute an amount owed or deduct it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For a certificate or attestation obtained in 2026 the one-year window runs into 2027, after the agreement ends on 31 December 2026. The archived texts do not settle the effect on windows still open then. Art. 23 of the Act of 5 December 1968 keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise (p-03e4b22bcc9d54648c854b1d); its effect here was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e20"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-e5258927-66b3-4b7f-942d-c765c6683d7a

- inputSha256: `6d6d322da12b7fdeefac52099c7cd0724edd86c9c5996327a19948b542116e50`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-dbdc65da98e08760d0f47616 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-b8a3eb8ebfedafa01f601243 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-786e805b009e4fdab2fc40f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-799243b4fad5c01f519fb8ee (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-230a09cf5286a360dd30e414 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-281f185e4acb9a6f71a21801 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-96bee57af2769aa29afad7d3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a9b4f0f18d5ffd8ea7c57d2e (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-978ae49e5d7864012357cd6b (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7571f4d3e98706fedd675689 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5258927-66b3-4b7f-942d-c765c6683d7a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 §§ 1-4 and annexes; expired): employer contribution to commuting costs by train scale A or own-means scale B by actual kilometres, with a mobility allowance, no contribution below 10 km a day except for train travel; whether workers driving colleagues in an employer vehicle keep their allowance below 10 km is not settled by the text","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1f818e33ccb88efcb4e78851","quote":"dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A)"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-dbdc65da98e08760d0f47616","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 februari 2009)"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"Barema A. Arbeiders die met de trein reizen (geldig vanaf 1 juli 2009)"},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-96bee57af2769aa29afad7d3","quote":"vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-799243b4fad5c01f519fb8ee","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-84cc046cd1651c18646e7a28","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer."},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder"},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-978ae49e5d7864012357cd6b","quote":"De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf."}],"actor":{"text":"PC 124 employer of blue-collar workers travelling between home and the registered office or workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Contributes to the commuting costs: reimbursement of travel costs on the basis of railway tariffs (scale A for train, scale B weekly amounts for own means) plus a mobility allowance; where the employer provides a vehicle, reimbursement for the trip between home and the agreed pick-up point and a mobility allowance for the whole journey.","evidenceIds":["e2","e3","e4","e5","e10","e11"]},"conditions":[{"text":"Workers travel on their own unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"Amounts depend on the kilometres actually travelled; the calculation method is agreed at company level; for train travel the distance on the train ticket counts; without a company method or in a dispute, the Mappy route planner decides.","evidenceIds":["e6","e7"]},{"text":"Real total daily distance means the round trip (for example 10 km = 5 km out and 5 km back).","evidenceIds":["e18"]},{"text":"When several means of transport are used, scale A applies to the train section and scale B to the other section, and the amounts are added. Where the scales do not contain all the data needed to calculate the corresponding amount, missing distances below 10 km are valued at a uniform rate of EUR 0.25 per weekly kilometre.","evidenceIds":["e12","e21","e13"]},{"text":"Under § 6 the calculation of the employer's contribution is split in two parts: the normal journey between home and the registered office or the pick-up point, and the further journey to the site.","evidenceIds":["e34"]}],"exceptions":[{"text":"No contribution is due if the real total daily distance is less than 10 km, except the reimbursement of train travel.","evidenceIds":["e8","e9"]},{"text":"Drivers: art. 30 § 5 gives a worker who drives colleagues to and from the workplace, outside working hours and in a vehicle provided by the employer, a corrected mobility allowance per kilometre actually travelled 'from the first kilometre' (EUR 0.1076, from 1 July 2009 EUR 0.1237). Annexes 2 and 4 list driver amounts from 1 km, while the weekly amount and the passenger column are blank below 10 km. This supports the reading that the exemption below 10 km does not remove this driver's allowance. Against it, § 3 exempts the employer below 10 km without an exception for drivers, and § 5, first paragraph, ties the mobility allowance to that minimum distance. The text does not settle this (see lk-2a2135ab-95dd-433b-9218-856ea3d5789a).","evidenceIds":["e30","e31","e32","e8","e33"]}],"timing":[{"text":"Annexed scales A and B valid from 1 February 2009 and replaced by new scales from 1 July 2009 (annexes 1-4). The archived text contains no scales for January 2009, although the agreement applies from 1 January 2009.","evidenceIds":["e14","e15","e16","e17","e20"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e19","e20"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"]},{"text":"Scales A and B are adjusted at every change of the railway tariffs (§ 4). The new scales are laid down in a document deposited at the registry of the collective labour relations service. The annexes contain only the scales valid from 1 February and 1 July 2009; whether later scales applied before 31 December 2010 is not known from the archived text.","evidenceIds":["e29"]}],"quantities":[{"text":"Threshold 10 km real total distance per day; EUR 0.25 per weekly kilometre for missing distances below 10 km, only where the scales lack the data needed.","evidenceIds":["e8","e21","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-1f818e33ccb88efcb4e78851, p-ebbbbf60f47739c35d6b29ac, p-12d5efe218a700c3a7f6f7d9 and p-84cc046cd1651c18646e7a28 (art. 30 §§ 1-4).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). Assigned annex passages p-dbdc65da98e08760d0f47616 (end of art. 37 and heading of annex 1), p-1faa9c33028c2e0ef7d9d32d (heading of annex 2), p-799243b4fad5c01f519fb8ee (footnote of annex 2 and heading of annex 3) and p-96bee57af2769aa29afad7d3 (heading of annex 4) are cited here for the validity dates of the scales and the round-trip definition; the scale rows themselves were not quoted.","Art. 37 (social peace obligations of the signatory organisations, in p-dbdc65da98e08760d0f47616) is institutional and not proposed. The 2011 equivalents are lk-23236fa4, lk-238ccbaf and lk-8b66ad3e; the current regime is the travel CAO of 30 September 2019 as amended in 2023 and 2026.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the EUR 0.25 per weekly kilometre rate is now stated with its prerequisite from § 4, last paragraph (quoted in e21): it applies only where the scales do not contain all the data needed for the calculation.","LR5 improvement 2026-12-11: added the binding-status timing entry (e22, e23, e24, e25, e26, e27, e28) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e20"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-f32cc4e9-5fef-489f-9931-1da7e29b12db

- inputSha256: `51c5b25e596190491a2213209e0a517b100506d9cee3e27f176f2ca98c864594`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0ee397963296cfa96de9154a (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ad80bbaaa8d9f9541bf86455 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f32cc4e9-5fef-489f-9931-1da7e29b12db","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): wage increases from the set dates, index adjustments from the next pay period where pay periods do not start on the first of the month, increases added to higher actual wages, no duty to match a previous employer's wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ad80bbaaa8d9f9541bf86455","quote":"Gegeven te Trapani, 20 september 2012."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ad80bbaaa8d9f9541bf86455","quote":"Collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."}],"actor":{"text":"PC 124 employer paying blue-collar workers under the 2009-2010 agreement.","evidenceIds":["e3"]},"action":{"text":"Applies wage increases from the dates in art. 4; where it pays wages above the minimums, adds the agreed increases, including quarterly health-index adjustments, to all wages actually paid when the change takes effect.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Paying the art. 4 minimum wages fulfils the employer's obligations; granting higher wages is for the employer alone, subject to the add-on rule.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"A new employer need not pay the higher wage a worker earned with a previous employer and may hire at the art. 4 amounts.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Where pay periods do not start on the first day of the month, index-linked adjustments take effect from the first pay period after the change.","evidenceIds":["e2"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e8","e9"]},{"text":"Binding decree and its time limits: the royal decree of 20 September 2012 declaring the agreement of 13 October 2011 (working conditions 2009-2010) generally binding appears in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, and under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires; the agreement is fixed-term and ended on 31 December 2010 (art. 35). On that wording the decree could not reach back before 16 October 2011, after the term had ended, so it gave the agreement no general binding effect for 2009-2010.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, paragraphs 1-6); the payment-timing and equal-pay paragraphs of the same passage have separate propositions.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-decree timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-350a901b. The 2009 minimum wages of art. 4 (for example category I EUR 12.197/h from 1 January 2009, p-84c5a5a3a45687a4ec160e66) and the index mechanism of art. 14 are context, not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: on the reading of arts. 32 and 33 of the Act of 5 December 1968, the binding decree published on 16 October 2012 could not take effect before 16 October 2011, after the agreement's term (1 January 2009 to 31 December 2010) had ended, so on that wording the decree gave no general binding effect for 2009-2010. Whether and on what basis the agreement bound employers in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e9"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-fafd84eb-d939-435e-84af-d1551e2fb517

- inputSha256: `96ca87e6a01308d4b6ccaf9f994c069325f7e46a5a3c8963e6932c5f138c2ce2`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fafd84eb-d939-435e-84af-d1551e2fb517","kind":"deadline","title":"PC 124 students employed on Saturday must complete basic safety training within 5 working days (art. 8bis CAO 12 May 2022, inserted 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"\"Artikel 8bis. Voor de studenten die op zaterdag"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"worden tewerkgesteld conform de regels bepaald"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"door artikel 53bis van de CAO van 22 december"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"basisveiligheidsopleiding gevolgd worden binnen"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"arbeidsregime van deze student, onverminderd"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de bepalingen van het 1<8 van 7 april 2023"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"}],"actor":{"text":"Student employed on Saturday in a PC 124 undertaking under art. 53bis of the working-time CAO of 22 December 2005.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Must follow the basic safety training (CAO of 12 May 2022 on basic safety training, chapter 3 on sector entrants).","evidenceIds":["e1","e5"]},"conditions":[{"text":"Without prejudice to the royal decree of 7 April 2023 on basic safety training for temporary or mobile construction sites.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Within 5 working days as determined by the student's work schedule.","evidenceIds":["e5","e6","e7"]},{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e6"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-e7ddbc5d0e4d0221750d8750). \"1<8\" is the OCR rendering of \"KB\" (royal decree).","Interplay with the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001) and with the general sector-entrant deadline (within the month after starting site work, CAO of 14 September 2023) was not resolved; the royal decree prevails as higher-ranking law.","For Flie, a Saturday student assignment could trigger a training-deadline reminder counted in the student's working days.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The royal decree of 25 December 2023 (Official Gazette table of contents of 23 January 2024, archived as pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) declares the agreement of 26 June 2023 (registered under 181723/CO/124) generally binding (art. 1, p-9afaa515fc4c689bd0e3cc7a) and reproduces art. 7 with the new art. 8bis (p-5564e5bcf0aaf1a7edf03b8c). The date from which the binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67ef0a0d-0a3b-4915-ab03-220f6da84763

- inputSha256: `267262bb05be15aa5599a11491079ae9aaaf781fb8301d7ea8184e285858e739`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-af86fce8790174f8a89b647a (context), procurement-execution-rules-2013/p-9656dc660c20914187b804f8 (cited), procurement-execution-rules-2013/p-1b2002b20fb1dea971c759f1 (cited), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-f9ccf6a71aa8d888c875406b (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67ef0a0d-0a3b-4915-ab03-220f6da84763","kind":"deadline","title":"Public works, start date set by the contracting authority (royal decree of 14 January 2013, art. 76 § 2, first to third paragraphs): the authority sets the start date, which (except for winter-awarded contracts postponed to the favourable season) lies between the 15th and 60th day after conclusion for ordinary works up to recognition class 5, and between the 30th and 75th day for works of class 6 or more or works of class 5 or lower needing special techniques or materials; at least fifteen days must pass between sending the start letter and the start date, except in urgency, for later phases or parts (unless the documents say otherwise) and for later contracts under a framework agreement with the same contractor","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"bepaalt de aanvangsdatum van de werken. Behalve voor de opdrachten die gedurende de winterperiode worden gegund en waarvan de uitvoering tot het gunstige seizoen moet worden uitgesteld, moet de aanvangsdatum van de werken gelegen zijn :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"voor gewone werken waarvan de aannemingssom overeenstemt met of lager ligt dan klasse 5 van de reglementering houdende regeling van de erkenning van aannemers van werken : tussen de vijftiende en zestigste dag volgend op de dag van de sluiting van de opdracht;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"voor de werken waarvan de aannemingssom overeenstemt met of hoger ligt dan klasse 6 van dezelfde reglementering : tussen de dertigste en de vijfenzeventigste dag volgend op de dag van de sluiting van de opdracht;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"doch waarvoor bijzondere technieken of materialen moeten worden aangewend, zijn de modaliteiten van 2"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"Er moeten minstens vijftien dagen verlopen tussen de verzending van de brief waarin de aanvang van de werken wordt vastgesteld en de hiervoor bepaalde datum. Deze bepaling geldt echter niet :"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"in geval van dringendheid;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"behoudens andersluidende bepaling in de opdrachtdocumenten, voor elke andere dan de eerste fase of het eerste deel van eenzelfde opdracht;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"voor de opdrachten die volgen op een eerste opdracht, gesloten met dezelfde aannemer op basis van een raamovereenkomst."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"De opdrachtdocumenten vermelden of dat geval op de opdracht toepasselijk is."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-1b2002b20fb1dea971c759f1","quote":"<KB 2017-06-22/01, art. 37, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority of a public works contract.","evidenceIds":["e1"]},"action":{"text":"Set the start date of the works within the applicable window and send the letter fixing it at least fifteen days before that date.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The window depends on the contract amount expressed as a contractor recognition class: class 5 or less; class 6 or more; class 5 or less with special techniques or materials, which the contract documents must state.","evidenceIds":["e2","e3","e4","e9"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e11","e10"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary.","evidenceIds":["e15"]}],"exceptions":[{"text":"Contracts awarded during the winter period whose execution must be postponed to the favourable season are outside the start windows.","evidenceIds":["e1"]},{"text":"The fifteen-day notice does not apply in case of urgency, (unless the documents say otherwise) to phases or parts after the first, or to later contracts with the same contractor under a framework agreement.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Start between day 15 and day 60 (class 5 or less) or between day 30 and day 75 (class 6 or more, or class 5 or less with special techniques or materials) after the day the contract is concluded.","evidenceIds":["e2","e3","e4"]},{"text":"At least fifteen days between sending the start letter and the start date.","evidenceIds":["e5"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 76 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Explanatory only (Report to the King, p-4ad888300261b8e484c3f437): the Report says the start date can also be agreed between the authority and the contractor, and that the notion concerns only the initial order to start building, not preceding study phases. Operative § 2 says the authority sets the date.","The recognition classes are those of the royal decree of 26 September 1991 on the recognition of works contractors (archived as contractor-recognition-royal-decree-1991, art. 3; class amounts as amended in 2024), proposed in P1-074 (lk-0825683e-1d02-4eb3-a2b6-fff9a9ebe0b0); which class a contract amount corresponds to was not checked for any specific contract.","Related successors of the same split: start date set by the authority lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, contractor starts and continues lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, contractor's termination right lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a. The working-day rules of §§ 4-5 are in lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a.","For Flie: a public-works project could hold the contract conclusion date and the notified start date for planning; it must not compute legal deadlines as fact.","LR5 improvement 2026-12-16: split from the compound record lk-d40665f3-a040-437d-a65b-93d4e8a15f80, which bundled separate rules with different actors, triggers or consequences; this record states the authority's duty to set the start date within the window with fifteen days' notice (art. 76 § 2, first to third paragraphs). The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d40665f3-a040-437d-a65b-93d4e8a15f80","evidenceIds":["e1"],"note":"Atomic successor: start date set by the authority (art. 76 § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e20","e21","e16","e17","e18","e19"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 76. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341

- inputSha256: `6cc9e5ac87dbe5be44370ba4e9262de71bb00fc235ba3bd0999b47699ce83419`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-206f22d354fc22546e70a91f (context), procurement-execution-rules-2013/p-e13312f274a00db87afcd463 (cited), procurement-execution-rules-2013/p-6ce7a2f510eb164c3afd3bdd (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-595fd861f69752e3d9d379a7 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (cited), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341","kind":"definition","title":"Public contracts, substantial modification defined (royal decree of 14 January 2013, art. 38/6, in force 30 June 2017): a modification of a contract or framework agreement during its term is substantial where it makes the contract materially different from the original; it is substantial in any case where at least one of these applies: it introduces conditions which, had they been part of the initial award procedure, would have allowed other candidates than those initially selected or the award to another tenderer, or would have attracted additional participants; it shifts the economic balance in the contractor's favour in a way not provided for in the original contract; it considerably extends the scope; or a new contractor replaces the one to whom the contract was initially awarded in cases other than those of art. 38/3","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"Een wijziging van een opdracht of een raamovereenkomst tijdens de looptijd moet als wezenlijk worden beschouwd wanneer de opdracht of raamovereenkomst hierdoor materieel verschilt van de oorspronkelijke opdracht of raamovereenkomst."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"Een wijziging moet als wezenlijk worden beschouwd wanneer tenminste aan "},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"de wijziging voorziet in voorwaarden die, als zij deel van de aanvankelijke plaatsingsprocedure hadden uitgemaakt, de toelating van andere dan de aanvankelijk geselecteerde kandidaten of de gunning van de opdracht aan een andere inschrijver mogelijk zouden hebben gemaakt dan wel bijkomende deelnemers aan de plaatsingsprocedure zouden hebben aangetrokken;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"de wijziging verandert het economisch evenwicht van de opdracht of de raamovereenkomst ten gunste van de opdrachtnemer op een wijze die niet is voorzien in de oorspronkelijke opdracht of raamovereenkomst;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"de wijziging leidt tot een aanzienlijke verruiming van het toepassingsgebied van de opdracht of raamovereenkomst;"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"een nieuwe opdrachtnemer in de plaats is gekomen van de opdrachtnemer aan wie de aanbesteder de opdracht aanvankelijk had gegund in andere dan onder artikel 38/3 bedoelde gevallen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"No duty-bearer: a definition applied by the contracting authority or entity (aanbesteder) when it assesses a modification of a contract or framework agreement during its term.","evidenceIds":["e1"]},"action":{"text":"Treat a modification as substantial when the contract becomes materially different from the original, and in any case when one of the four listed situations applies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Listed situation 1°: the modification introduces conditions which, had they been part of the initial award procedure, would have allowed the admission of other candidates than those initially selected or the award to another tenderer, or would have attracted additional participants.","evidenceIds":["e3"]},{"text":"Listed situation 2°: the modification changes the economic balance of the contract or framework agreement in the contractor's favour in a way not provided for in the original contract.","evidenceIds":["e4"]},{"text":"Listed situation 3°: the modification considerably extends the scope of the contract or framework agreement.","evidenceIds":["e5"]},{"text":"Listed situation 4°: a new contractor replaces the contractor to whom the aanbesteder initially awarded the contract in cases other than those of art. 38/3.","evidenceIds":["e6"]},{"text":"Scope: a public contract whose performance the decree governs, i.e. a contract within titles 2 and 3 of the Public Procurement Act of 17 June 2016 or title 2 of the Defence and Security Act (art. 5, first paragraph), estimated at EUR 30,000 or more (art. 5, second paragraph, without prejudice to art. 6 § 5), and not one of the contracts art. 6 § 1 excludes whatever their value (for example certain negotiated supply contracts, insurance and banking services, social and other specific services of annex III of the Act, contracts for a company auditor); art. 6 § 2 applies arts. 37 to 38/6 also to the contracts of art. 6 § 1, 1° to 8°.","evidenceIds":["e8","e9","e10","e11"]}],"exceptions":[{"text":"Art. 9 § 1, 2° lists arts. 37 to 38/6 among the provisions the contract documents may not derogate from (as far as they apply under arts. 5 to 7).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Art. 38/6 was inserted by the royal decree of 22 June 2017, art. 21, in force 30 June 2017 according to the Justel annotation.","evidenceIds":["e7"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Passages: p-e13312f274a00db87afcd463 (art. 38/6), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-5c2d4a798845aba6825096cd (art. 9).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). An earlier extraction rendered legacy-encoded characters (§, °, é, ë) as U+FFFD, so some quotes stop before them. Amendments after 16 September 2024 and force on 16 December 2026 were not verified.","Art. 37 (p-f3f26daa404897aa8ffbfea2): contracts and framework agreements may be modified without a new award procedure only in the cases of that section (arts. 38/1 to 38/6). The definition is used by art. 38/5 (lk-8cc32bb2-753d-44f0-b2e8-a7ade2707772); arts. 38/1 (lk-469e8901-9157-4d1e-be1e-309e46b094c0) and 38/2 (lk-eb8077f2-9de2-4eb0-89d2-f3b3c7a497ae) are separate grounds with their own conditions. Art. 38/3 (replacement of the contractor) was not proposed here.","Private works for private clients are outside the decree; the contract documents of a specific contract must be read.","For Flie: Flie does not manage public tenders; this rule matters only where a company performs a public contract and keeps its own records in Flie. Flie stores no contract terms as rules and never claims a contract obligation is met.","LR5 improvement 2026-12-16: split from the compound record lk-00a6cbea-3f45-4702-9a08-c0b27bfcbb57, which joined separate rules; this record states only the art. 38/6 definition of a substantial modification, with the complete wording of 1° (additional participants). It adds the decree's scope (arts. 5 and 6) and the derogation rule of art. 9. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-00a6cbea-3f45-4702-9a08-c0b27bfcbb57","evidenceIds":["e1"],"note":"Atomic successor: art. 38/6 (definition of a substantial modification)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12","e13","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 38/6, Art. 5, Art. 6, Art. 9 § 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76

- inputSha256: `5ce4ab2ef606048b80fcedb99fef7368acd722f87a474d69bc2dec2b87d66516`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5f65a08f489b19f3849912c0 (context), procurement-execution-rules-2013/p-496ab2e056ce6ee00eb8d4e1 (cited), procurement-execution-rules-2013/p-af86fce8790174f8a89b647a (context), procurement-execution-rules-2013/p-be2cd1e1bed9a6e00dca43a1 (context), procurement-execution-rules-2013/p-11ca35a52895962138c55994 (cited), procurement-execution-rules-2013/p-00f5172e3ae390226685ef6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76","kind":"obligation","title":"Public works, permits (royal decree of 14 January 2013, art. 74, with the Report to the King): the contracting authority supplies only the permissions in principle needed for the contract itself (the Report names a building permit and impact studies); obtaining the permits needed to carry out the works, such as using the public road, installing equipment or storing materials, and all related operations and obligations are the contractor's responsibility","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-496ab2e056ce6ee00eb8d4e1","quote":"die voor de uitvoering van de opdracht zelf nodig zijn, worden door de [1 aanbesteder]1 bezorgd."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-496ab2e056ce6ee00eb8d4e1","quote":"Het verkrijgen van de vergunningen nodig voor de uitvoering van de werken en alle andere verrichtingen en verplichtingen die eraan onderworpen zijn, vallen ten laste van de aannemer."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-11ca35a52895962138c55994","quote":"die nodig zijn voor de uitvoering van de opdracht, zoals een bouwvergunning of de realisatie van effectenstudies. Deze moeten door de aanbestedende overheid worden bezorgd."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-11ca35a52895962138c55994","quote":"De nodige vergunningen voor de uitvoering van de opdracht, zoals de toelating om de openbare weg te gebruiken, om uitrustingen te installeren of materiaal op te slaan, moeten daarentegen door de aannemer worden gevraagd."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-496ab2e056ce6ee00eb8d4e1","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor of a public works contract (for execution permits); the contracting authority (for permissions in principle).","evidenceIds":["e1","e2"]},"action":{"text":"The contractor obtains the permits needed to carry out the works, for example to use the public road, install equipment or store materials, and bears the related operations and obligations; the authority supplies the permissions in principle such as the building permit.","evidenceIds":["e2","e3","e4"]},"limitations":["Research package rq-9a2ca00b7895b89951498d702edf3df4. Assigned passages p-11ca35a52895962138c55994. Context passages outside the batch: p-496ab2e056ce6ee00eb8d4e1.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions). Under art. 9 § 4 the contract documents may derogate from art. 74 only in duly justified cases where the special requirements of the contract make it necessary. Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules. Historical only, not an exception in force: the Report to the King on art. 96 (p-496b6325311adb36538eb9cc) said that art. 74 did not apply to a works promotion contract where the promoter owned the land. Art. 96 was repealed by the royal decree of 22 June 2017, art. 46, in force 30 June 2017 (p-b26a2f329443e2173adfe552). Whether a contract published before that date keeps the old text is unknown, because that amending decree is not archived.","Which execution permits are needed (road occupation, signage, crane or container permits) depends on regional and municipal rules outside this source.","For Flie: a public-works site could list the execution permits the office has requested or received (road occupation, storage) with their validity dates; Flie does not apply for permits.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 74. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0499b346-2525-4783-ae2a-4d04875c6385

- inputSha256: `83f2a8ea3272403dbc21c0174f60d21c308acd30ef96636c7bce63cad219f404`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-5ec848d7ab797b6a719cd3fc (context), social-penal-code-2010/p-3e3e325e04964bd41b4c885f (cited), social-penal-code-2010/p-0c62e0e260c501edf0148dd4 (cited), social-penal-code-2010/p-5a545146ec549bf21584f589 (cited), social-penal-code-2010/p-3c4f6adfe5819ce0e4f2fa7d (context), social-penal-code-2010/p-e70205fe247a97fd48f6f5ce (cited), social-penal-code-2010/p-ffee88d255a6d55f8f7113ac (context), social-penal-code-2010/p-8ee2ab23a2726cfe9afaa036 (cited), social-penal-code-2010/p-ce786cd48f2f790a090c1543 (context), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (context), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context), subcontracting-act-2024-05-15/p-5f7599824fc469197fb45073 (context), subcontracting-act-2024-05-15/p-6c679dc4a303e4a78f81cd0c (cited), subcontracting-act-2024-05-15/p-510cf4d6b38e53c0bd590111 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0499b346-2525-4783-ae2a-4d04875c6385","kind":"obligation","title":"Social Penal Code, article 31: electronic access, copying and use of data, including data stored abroad or in systems not managed by the employer","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"§ 1. Wanneer de gegevens bedoeld in artikel 28 toegankelijk zijn via een informaticasysteem of via elk ander"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"inspecteurs is onderworpen, moeten de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"aan de sociaal inspecteurs een recht van toegang langs elektronische weg tot het informaticasysteem of tot elk"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"van de kast van het informaticasysteem of van elk ander elektronisch apparaat, evenals een recht tot"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"downloading en tot gebruik langs elektronische weg van deze gegevens."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-0c62e0e260c501edf0148dd4","quote":"§ 2. De in § 1 bedoelde rechten gelden eveneens wanneer de plaats van bewaring van deze gegevens zich in"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-0c62e0e260c501edf0148dd4","quote":"een ander land bevindt en deze gegevens in België langs elektronische weg toegankelijk zijn vanuit de"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-e70205fe247a97fd48f6f5ce","quote":"Wanneer dit nodig is voor het toezicht kunnen de sociaal inspecteurs een vertaling eisen in één van de nationale"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"§ 3. De in § 1 bedoelde rechten gelden eveneens wanneer deze gegevens zich bevinden in een"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"informaticasysteem of in elk ander elektronisch apparaat, in België of in het buitenland, dat niet beheerd wordt"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"door de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1, en deze gegevens langs"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"elektronische weg toegankelijk zijn in België vanuit de arbeidsplaats of vanuit een andere plaats die aan het"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-8ee2ab23a2726cfe9afaa036","quote":"(1)<W 2024-05-15/19, art. 18, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-8ee2ab23a2726cfe9afaa036","quote":"<W 2024-05-15/19, art. 18, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-6c679dc4a303e4a78f81cd0c","quote":"worden de woorden \"of lasthebbers\" vervangen door de woorden \", zijn lasthebbers of de zelfstandige\""}],"actor":{"text":"The employer, its appointees, agents or the self-employed person.","evidenceIds":["e2"]},"action":{"text":"Where article 28 data are accessible through a computer system or other electronic device from a supervised place, must give social inspectors electronic access to the system, a right of physical access to the hardware, and a right to download and use the data electronically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Extension of scope (§ 2): these rights also apply when the data are stored in another country but accessible electronically in Belgium from the workplace or another supervised place.","evidenceIds":["e6","e7"]},{"text":"Extension of scope (§ 3): these rights also apply when the data are in a computer system or other electronic device, in Belgium or abroad, that is not managed by the employer, its appointees, agents or the self-employed person, where the data are electronically accessible in Belgium from the workplace or another supervised place.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Related inspector power, not a prerequisite of the access duty: under art. 36, where necessary for supervision, inspectors may require a translation into one of the national languages of art. 28 data drawn up in another language.","evidenceIds":["e8"]}],"exceptions":[{"text":"Under art. 24 § 4, during a visitation of inhabited rooms the inspectors have the powers of Book 1, Title 2, Chapter 2, sections 1 to 3 except, among others, the powers of articles 30, 31, 32, 33 and 34, second paragraph; art. 31 access therefore does not apply in that setting (see lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71 for when inhabited rooms may be entered).","evidenceIds":["e14","e15"]}],"timing":[{"text":"The words 'zijn lasthebbers of de zelfstandige' in §§ 1 and 3 come from the Act of 15 May 2024 (art. 18), in force 1 July 2024 according to the Justel footnote. They replaced the words 'of lasthebbers': the employer's agents were already named before that date, and the self-employed person was added.","evidenceIds":["e2","e11","e13","e18"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-3e3e325e04964bd41b4c885f). Context passages outside the package: p-0c62e0e260c501edf0148dd4, p-5a545146ec549bf21584f589, p-8ee2ab23a2726cfe9afaa036, p-e70205fe247a97fd48f6f5ce, p-505b2baa3a161f6dea333327 (art. 24 § 4).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: Flie is hosted in a company's own cloud account, possibly outside Belgium and managed by a cloud provider rather than the employer; under §§ 2 and 3 data reachable electronically in Belgium from the company's premises or another supervised place remain subject to inspector access. Flie may need a read-only export or account for inspections; that is a design option, not a stated requirement.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Art. 31 § 4 (passage p-8ee2ab23a2726cfe9afaa036) requires the inspectors themselves to ensure the integrity of the data collected and of the equipment they access; it is context, not a duty of the employer.","LR5 improvement 2026-12-12: added the § 3 extension to systems not managed by the employer (in Belgium or abroad), the art. 24 § 4 exclusion during visitation of inhabited rooms and the 1 July 2024 date of the actor wording; labelled the art. 36 translation power as a related power rather than a prerequisite and added § 4 as context; title and Flie note adjusted.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31, Art. 36, Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-644cebcc-c752-4eec-85fc-0829830115bf

- inputSha256: `0d717771a91a087a5795a82db5ad331d1f18a52fc16e9bc5a052672433c34643`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-8e340f117f31188450091c88 (context), vat-royal-decree-1-1992/p-e01e5c7df24997a8d99795fe (cited), vat-royal-decree-1-1992/p-399ff3d2e901e953c78d07f0 (cited), vat-royal-decree-1-1992/p-14927676543e80804e3e7051 (cited), vat-royal-decree-1-1992/p-6737430bf320608acbe5bc5b (context), vat-royal-decree-2025-12-17/p-6c510f4c04550cba373b9b51 (context), vat-royal-decree-2025-12-17/p-da5c6d5516a64edb8065d836 (cited), vat-royal-decree-2025-12-17/p-c47ed7a6ab82fd96c92b251e (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-644cebcc-c752-4eec-85fc-0829830115bf","kind":"obligation","title":"Royal decree no. 1 on VAT art. 14: taxable persons keep accounts suited to their activity, including an incoming-invoice book, an outgoing-invoice book (invoices, art. 2, 3, 6 and 11 documents and correcting documents) and, for receipts without an invoice, a daily receipts book per business seat, which an electronic cash register that produces daily financial reports and gives the customer a ticket can replace; the receipts book and its supporting documents stay at the seat until the end of the third month after it is closed; taxable persons of VAT Code art. 56ter may keep numbered files instead of the two invoice books","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"De belastingplichtigen moeten een aan de omvang van hun activiteiten aangepaste boekhouding voeren om de belasting over de toegevoegde waarde te kunnen toepassen en controleren."},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een boek voor inkomende facturen waarin zij aangaande de volgende verrichtingen de facturen en de stukken inschrijven met betrekking tot hun economische activiteit"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een boek voor uitgaande facturen waarin zij de facturen, de stukken bedoeld in de artikelen 2, 3, 6 en 11"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"evenals de ermee verband houdende verbeterende stukken;"},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een dagboek per bedrijfszetel waarin zij de ontvangsten inschrijven met betrekking tot de handelingen waarvoor zij niet verplicht zijn een factuur"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"wordt gelijkgesteld met het voor hun bedrijfszetel digitaal gehouden dagboek van ontvangsten."},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"dienen zich op die bedrijfszetel te bevinden tot het verstrijken van de derde maand volgend op die waarin het genoemd dagboek van ontvangsten werd afgesloten."},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"bedoelde boeken te houden, wanneer zij de facturen en de stukken of, in voorkomend geval, de dubbels van de door deze bepalingen beoogde facturen en stukken, bewaren volgens een ononderbroken reeks volgnummers die zij eraan toekennen bij hun ontvangst, hun uitreiking of het opmaken ervan"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"van het Wetboek ervan ontheven het bedoelde dagboek te houden."},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-14927676543e80804e3e7051","quote":"<KB 2024-12-15/05, art. 4, 052; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-da5c6d5516a64edb8065d836","quote":"De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend in artikel 8 en 8bis van het Wetboek bedoelde handelingen verrichten, bevat ten minste de volgende registers:"},{"id":"e12","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"behalve van degenen die uitsluitend handelingen verrichten bedoeld in artikel 8bis van het Wetboek"}],"actor":{"text":"Taxable persons. The books of § 2 are not required of persons who only perform operations referred to in VAT Code art. 8 or art. 8bis.","evidenceIds":["e1","e11"]},"action":{"text":"Keep accounts adapted to the size of their activities, including the incoming-invoice book, the outgoing-invoice book and, where applicable, the daily receipts book.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The daily receipts book per business seat records receipts for operations for which no invoice is required and none was issued; using an electronic cash register that generates financial reports at the end of each daily opening period and systematically gives the customer a ticket is treated as keeping it digitally.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Taxable persons of VAT Code art. 56ter are exempted from the two invoice books if they keep the invoices and documents in an uninterrupted series of numbers assigned on receipt or issue and keep the book of § 5.","evidenceIds":["e8"]},{"text":"Taxable persons under the flat-rate scheme of VAT Code art. 56 are exempted from the daily receipts book.","evidenceIds":["e9"]}],"timing":[{"text":"The receipts book and its supporting documents must be at the business seat until the end of the third month after the month in which the receipts book was closed.","evidenceIds":["e7"]},{"text":"The exclusion of persons who only perform operations of VAT Code art. 8 applies from 10 January 2026 (royal decree of 17 December 2025, art. 17). Before that date the exclusion covered only persons whose sole operations were those of art. 8bis.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-e01e5c7df24997a8d99795fe, p-399ff3d2e901e953c78d07f0.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","The cash-register ticket and financial-report data (art. 14, § 2, 3°) and §§ 5-6 (exempt taxable persons and non-taxable legal persons) are not summarised. Art. 17 of the royal decree of 17 December 2025 replaced the opening sentence of § 2 from 10 January 2026 (report passage p-7ae077d8565f985aa4d811b4). It also calls the books 'registers'; this record keeps the word 'book', which the rest of art. 14 still uses in the archived copy. The archived Justel text of art. 14 does not yet carry that change. Which persons VAT Code arts. 56 and 56ter cover was not read here.","For Flie: invoices Flie produces would be entries for the company's outgoing-invoice book kept by its accounting; Flie is not that book and must not claim to be.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10","e12"],"note":"Start of the newest wording stated in this record: the opening sentence of Art. 14, § 2, as replaced by the royal decree of 17 December 2025 (art. 17). The other quoted parts of Art. 14 applied earlier; the latest of their footnotes gives 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d25856ea-aafe-4793-b74a-045c15555e4f

- inputSha256: `552171aa2c3b36910de49ace9b1b309af1dfde6b0ac280dcfe9509c03ba9a52f`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-56f34c380db94de0900b76be (context), social-penal-code-2010/p-35681305c467e604f8daf11a (cited), social-penal-code-2010/p-fa2ff485519b63ef78f00539 (cited), social-penal-code-2010/p-3779ff0b0847d8ce87adb444 (cited), social-penal-code-2010/p-1d1a832ef249da3df31e7731 (cited), social-penal-code-2010/p-8f0ba0a56afcc8555a90cec9 (context), subcontracting-act-2024-05-15/p-5afe8efd1354d4f0cc632de4 (context), subcontracting-act-2024-05-15/p-5f7599824fc469197fb45073 (cited), subcontracting-act-2024-05-15/p-6c679dc4a303e4a78f81cd0c (context), social-penal-code-2010/p-ba0b7898575514c197f7dc8e (context), social-penal-code-2010/p-1b0d2753c387d0fa13b3534c (cited), social-penal-code-2010/p-732e04b3119f7e952ca80e64 (context), social-penal-code-2010/p-ec24e2a6ade2ff4ff998d7c1 (cited), social-penal-code-2010/p-47da993715110fd101d16746 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d25856ea-aafe-4793-b74a-045c15555e4f","kind":"obligation","title":"Social Penal Code, article 28 (current version): inspectors may require production of information carriers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"§ 1. De sociaal inspecteurs mogen zich alle informatiedragers doen overleggen die zich bevinden op de"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"1° hetzij sociale gegevens, bedoeld in artikel 16, 5°, bevatten;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"2° hetzij gelijk welke andere gegevens bevatten die ingevolge de wetgeving dienen te worden opgemaakt,"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"De sociaal inspecteurs mogen zich eveneens de toegang doen verschaffen tot de in het eerste lid bedoelde"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via elk ander"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fa2ff485519b63ef78f00539","quote":"§ 2. Wanneer de werkgever, zijn aangestelde of zijn lasthebber afwezig is op het ogenblik van de controle"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-3779ff0b0847d8ce87adb444","quote":"Wanneer de werkgever, zijn aangestelde of zijn lasthebber zich verzet tegen deze opsporing of dit onderzoek"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-1d1a832ef249da3df31e7731","quote":"§ 4. [1 De Koning kan, ten informatieve titel, een lijst opstellen met de in § 1, eerste lid, 2°, bedoelde gegevens"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-1d1a832ef249da3df31e7731","quote":"(1)<W 2012-02-15/14, art. 3, 004; Inwerkingtreding : 18-03-2012>"},{"id":"e11","sourceId":"subcontracting-act-2024-05-15","passageId":"p-5f7599824fc469197fb45073","quote":"In artikel 28, § 1/1, § 2 en § 3, van hetzelfde Wetboek worden de woorden \"of zijn lasthebber\" en de woorden \"of lasthebber\" telkens vervangen door de woorden \", zijn lasthebber of de zelfstandige\"."},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-1b0d2753c387d0fa13b3534c","quote":"§ 2. Wanneer de werkgever, zijn aangestelde [4 , zijn lasthebber of de zelfstandige]4 afwezig is op het ogenblik"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-ec24e2a6ade2ff4ff998d7c1","quote":"(4)<W 2024-05-15/19, art. 17, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors, towards the employer and others holding information carriers at the places subject to their supervision.","evidenceIds":["e1"]},"action":{"text":"May require the production of all information carriers found at those places that contain social data (article 16, 5°) or other data that must be drawn up, kept or retained under the law, and may obtain access to such carriers that are accessible from those places through a computer system or other electronic device.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Paragraphs 2 and 3 regulate the case where the employer or its representative is absent or objects to the search. Since 1 July 2024 these paragraphs also name the self-employed person (Act of 15 May 2024, art. 17).","evidenceIds":["e6","e7","e11","e12","e13"]},{"text":"The King may draw up, for information, a list of the data referred to in § 1, first paragraph, 2° (paragraph added with effect from 18 March 2012).","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-1d1a832ef249da3df31e7731, p-35681305c467e604f8daf11a). Context passages outside the package: p-3779ff0b0847d8ce87adb444, p-fa2ff485519b63ef78f00539.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Paragraphs 2 and 3 are only cited as context. Flie relevance: Flie data that a company must keep (for example registration data) are reachable from the company's premises through Flie's web interface; the company must be able to give an inspector access. A future § 1/1 is a separate proposition.","Justel prints the wording with the self-employed person only in its version 'Art. 28 TOEKOMSTIG RECHT' (future law), in which § 1/1 still has no start date; note (4) to that version gives 1 July 2024 for that wording. The quotes from §§ 2 and 3 in e6 and e7 come from the other version, which still shows the older wording.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e13","e9"],"note":"Start of the newest wording stated in this record: §§ 2 and 3 of Art. 28 name the self-employed person from this date. Art. 28, § 1 and § 4 as quoted applied earlier; the archived copy shows 18 March 2012 for § 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0bbbee60-3d35-464b-b883-64106c39d2f8

- inputSha256: `d8bd521f4a8635a317475988ae17775e2bf40faac6b0256b20eca3a343e6e89c`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (context), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context), brussels-air-climate-energy-code-2013-fr/p-265199e5891336f119908fbb (context), brussels-air-climate-energy-code-2013-fr/p-b9624af50e97b094757a5d41 (cited), brussels-air-climate-energy-code-2013-fr/p-440a7abdd1dc5ac721240cee (cited), brussels-air-climate-energy-code-2013-fr/p-0d34d72a15d66319d23b62ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bbbee60-3d35-464b-b883-64106c39d2f8","kind":"exception","title":"Brussels environmental permits, art. 13ter, §§ 2 to 4 (inserted by CoBrACE): excess parking spaces may be kept through an extension, or through a new permit after expiry (Dutch and French texts differ on the moment), against payment of the yearly charge of art. 2.3.55","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1° van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°,"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen."},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon"},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."},{"id":"e20","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-b9624af50e97b094757a5d41","quote":"l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés"},{"id":"e21","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon."},{"id":"e22","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4"},{"id":"e23","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon."},{"id":"e24","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet."},{"id":"e25","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation"},{"id":"e26","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat"},{"id":"e27","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, § 2."}],"actor":{"text":"The holder of an environmental permit that was running on the day arts. 2.3.53 and 2.3.54 of the Code entered into force and that allows excess parking spaces, and the authority that decides on the permit.","evidenceIds":["e26","e7","e8"]},"action":{"text":"As long as the holder has not given up the excess spaces, the holder may ask for an extension that keeps all allowed or excess spaces. After expiry, at the moment described under timing, the authority may, at the operator's request, issue a new permit for existing excess spaces that were granted before.","evidenceIds":["e7","e8","e20"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Both routes require payment of the charge of art. 2.3.55 of the Code.","evidenceIds":["e7","e8"]},{"text":"Without prejudice to art. 13ter, § 2, the authority partly refuses the extension for the part of the permit that concerns excess spaces (art. 62, § 6). For the part of the permit that concerns spaces above the norms of arts. 2.3.53 and 2.3.54, §§ 1 to 3, the permit is extended on the conditions stated in the extension application, also without prejudice to art. 13ter, § 2.","evidenceIds":["e17","e27"]},{"text":"With the extension or new-permit application the holder may ask for the derogation of art. 2.3.54, § 4, and then states how many spaces will be used again for the functions of art. 2.3.52, § 3, 3°. The derogation needs sufficient justification.","evidenceIds":["e10","e11","e14"]},{"text":"Impact assessment in the permit file, without a minimum number of spaces: under the inserted art. 48, § 1, second paragraph, an application that includes a derogation under art. 2.3.54, § 4, also contains an impact report by a recognised or registered person; under the inserted art. 62, § 3, first paragraph, 4°, an extension application contains, where applicable, an evaluation by such a person that describes the reasons for the derogation.","evidenceIds":["e21","e22","e24","e25"]},{"text":"More than ten additional spaces compared with art. 2.3.54, §§ 1 to 3: under art. 2.3.54, § 4, the applicant adds an assessment of the environmental impact, drawn up independently by a registered or recognised person; art. 62, § 3, 4°, repeats that such a person draws up the evaluation.","evidenceIds":["e15","e16","e23"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Spaces allowed by the derogation of art. 2.3.54, § 4, are not excess spaces, and the duration of the new permit is not limited under § 3 for them.","evidenceIds":["e13","e12"]}],"timing":[{"text":"New permit, moment (art. 13ter, § 3): the Dutch text says when the permit expires (\"bij het verstrijken van de vergunning\"); the French text says on expiry of the permit and of its extension (\"à l'expiration du permis et de sa prolongation\"). The difference is unresolved and no reading is chosen. For excess spaces the Government may limit the duration of the new permit from its issue.","evidenceIds":["e8","e20","e9"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e18"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e19"]}],"quantities":[{"text":"More than ten additional spaces: art. 2.3.54, § 4, expressly requires an independent impact assessment. The inserted arts. 48, § 1, and 62, § 3, 4°, ask for a report or evaluation with a derogation request without stating this threshold for the duty itself.","evidenceIds":["e15","e16","e21","e22"]}],"limitations":["Archived Justel consolidations of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch and French text, the Dutch text updated to 28 March 2025. Later amendments were not checked. Justel's list of amendments names a Brussels ordinance of 6 July 2022 (published 8 September 2022) that amends arts. 2.3.51 and 2.3.52, but the archived articles show no footnote for it. That ordinance is not archived: whether it changed the definitions or exclusions quoted here is unknown.","Art. 13ter is quoted from the provision of the Code (art. 4.1.1) that inserts it into the ordinance of 5 June 1997 on environmental permits. The consolidated ordinance is not archived, so whether the inserted text still stands unchanged was not verified.","The Dutch and French texts of art. 13ter, § 3, differ on the moment from which a new permit is possible. Both are quoted; which one prevails is not settled by a text read here.","How the general duty of the inserted arts. 48, § 1, and 62, § 3, 4°, relates to the threshold of more than ten spaces is not explained in the texts read here: both provisions name a recognised or registered person in the general sentence and again above ten spaces. Whether a lighter form or another author is accepted up to ten spaces is not established.","The grounds that can justify a derogation are listed in art. 2.3.54, § 4, and are not repeated here.","Giving up the spaces: lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6. The yearly charge: lk-478cb13e-325a-4d0c-8934-898d5b272530.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e18","e19","e26"],"note":"Start of arts. 2.3.51 to 2.3.61 of the Code, as shown by Justel. That note does not name art. 4.1.1, § 4, which inserts art. 13ter. The link is in the texts: art. 13ter, § 1, concerns permits running on the day arts. 2.3.53 and 2.3.54 entered into force, and art. 4.3.1, § 3, applies art. 4.1.1, §§ 4 to 9, only to applications whose filing certificate is dated after their entry into force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4)."}]}
```

## lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a

- inputSha256: `9a90e01034c8acdeb40db22569be572db29893794996cd549c0e13491f689876`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-391f553c98ca2eb8f841d157 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c761ede7bd4616f2e73087bc (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-11ce53f04c9226d4540ca20d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ce6793b8698d91cad06208b5 (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a","kind":"deadline","title":"Omgevingshandhavingsbesluit art. 14 § 1: the offender may appeal to the Flemish minister for environment against an administrative restoration decision imposing a public restoration measure or restricting measure, within a time bar of twenty days from notification, via the measures register or by secured dispatch to the minister at the department's address; on pain of inadmissibility the appeal states the appellant's name and domicile (or company name and seat), is signed by the appellant or counsel (with a written mandate unless counsel is a registered lawyer or trainee lawyer), states its subject and arguments and, unless lodged via the measures register, includes a copy of the contested decision; an appeal that does not meet these conditions can be regularised within seven days after a regularisation request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"De overtreder kan tegen een bestuurlijke herstelbeslissing waarin een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de Vlaamse minister, bevoegd voor omgeving, conform artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de Vlaamse minister, bevoegd voor omgeving, op het adres van het departement."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;\n4° het bevat een kopie van de bestreden beslissing."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het derde lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"De beroepsindiener kan met een beveiligde zending gevraagd worden om het beroepschrift dat niet voldoet aan de voorwaarden uit het derde lid, te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-391f553c98ca2eb8f841d157","versionStart":"2026-04-01","quote":"ART 14. (vanaf 2026-04-01)"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e14","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."},{"id":"e15","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e16","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"}],"actor":{"text":"The offender (overtreder) on whom an administrative restoration decision imposing a public restoration measure or restricting measure was imposed.","evidenceIds":["e1"]},"action":{"text":"May lodge an administrative appeal with the Flemish minister for environment, via the measures register or by secured dispatch addressed to the minister at the department's address, and states in the appeal if the appellant wants to be heard.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"On pain of inadmissibility the appeal: (1°) states the first and last name and domicile of the appellant, or its company name and registered seat, and any election of domicile with counsel; (2°) is signed by the appellant or counsel, with a written mandate attached unless counsel is registered as a lawyer or trainee lawyer; (3°) states the subject of the appeal with a description of the arguments; (4°) contains a copy of the contested decision.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Condition 4° does not apply to an appeal lodged via the measures register; exhibits already in the restoration file need not be attached, and the appeal contains an inventory of exhibits where applicable.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"An appeal that does not meet the admissibility conditions can be regularised, via the measures register or by secured dispatch, within seven days after notification of a regularisation request sent by secured dispatch.","evidenceIds":["e10"]},{"text":"Transition: procedures aimed at imposing administrative restoration measures, including enforcement requests, that were formally started before the Kaderdecreet Vlaamse Handhaving became applicable to the regulation concerned are completed under the procedural rules then in force, by the authorities then competent (Kaderdecreet art. 105, § 2). For such a procedure the time bar and the formal conditions of art. 14, § 1, may therefore not be the ones that apply. The chapters of the decree of 26 April 2024 that implement the Kaderdecreet, listed in art. 25, 1°, entered into force on 1 April 2026.","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"Time bar (vervaltermijn) of twenty days from notification of the administrative restoration decision.","evidenceIds":["e2"]},{"text":"Regularisation within seven days after notification of the regularisation request.","evidenceIds":["e10"]},{"text":"The decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e11"]}],"quantities":[{"text":"Twenty days; seven days.","evidenceIds":["e2","e10"]}],"limitations":["Successor of lk-58110c8a-7e2a-4691-9e5c-4619a233c91c (split in LR5 improvement 2026-12-17): covers only the lodging of the appeal under art. 14, § 1 (first, third to seventh paragraphs).. Suspensive effect: lk-5bd187c3-d457-493c-9284-b54608f4481e; departmental admissibility notice: lk-9090318c-e648-4634-a430-6ebf86735c4c; ministerial decision term and lapse: lk-c4234dd9-f4ea-4016-b0cd-da46ead3c490.","Art. 14 is based on Kaderdecreet art. 98 (administrative appeal against administrative restoration decisions to the competent minister; the Government sets the procedure). Kaderdecreet art. 102/2 (Codex version from 25 January 2026) provides that the person concerned appeals to the Handhavingscollege against the final administrative decision on administrative restoration ('administratieve eindbeslissing over het bestuurlijk herstel') within a time bar of forty-five days from notification (see lk-9f9d1348-0fc6-42ad-85f4-7b93dc691fd6); that appeal is not part of this record and how it follows on the minister's decision in a given case was not analysed.","Deadlines are in calendar days; for how time limits run under the Kaderdecreet see lk-f3272746. Flie could show the twenty-day appeal deadline for a recorded restoration decision as a reminder, without claiming that an appeal is admissible or advisable.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Whether a given procedure counts as formally started before the Kaderdecreet became applicable to the regulation concerned must be checked case by case. The former procedural rules were not read, so their terms are unknown here. Transitional rule: lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58110c8a-7e2a-4691-9e5c-4619a233c91c","evidenceIds":["e1","e2","e4"],"note":"Atomic successor: art. 14, § 1 appeal by the offender, twenty-day time bar and admissibility conditions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e12","e13"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 14, Art. 25. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-445f55e2ce3e3b5f034c665d (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5bis. <Ingevoegd bij W 1993-06-10/32, art. 13, 029; Inwerkingtreding : 10-07-1993> Bijkomende dienstprestaties die in uitvoering van een aannemingsovereenkomst worden uitgevoerd, worden geacht te zijn uitgevoerd op basis van een arbeidsovereenkomst zonder dat het bewijs van het tegendeel kan worden geleverd, wanneer diegene die de diensten uitvoert en diegene voor wie hij die uitvoert, verbonden zijn door een arbeidsovereenkomst voor het uitvoeren van gelijkaardige prestaties.
```

### employment-contracts-act-1978 p-46aa00c0ca055ed8df1ce0d9 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 6. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren.
```

### employment-contracts-act-1978 p-ce2dd41a05b3df89c035d6bb (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 7. De arbeidsovereenkomst wordt gesloten hetzij voor een bepaalde tijd of voor een duidelijk omschreven werk, hetzij voor onbepaalde tijd.
Zij kan nooit voor het leven worden gesloten.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### work-transparency-directive-transposition-act-2022-10-07 p-79b24d63b2aa0329459d6b05 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-e64f2b303cd1218bcf6c32ec (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 22. Wanneer een door een overeenkomst gebonden organisatie ontbonden wordt, blijven de ingevolge die overeenkomst geregelde individuele betrekkingen tussen werkgever en werknemer van toepassing op de leden van die organisatie, totdat een wijziging in de overeenkomst wordt aangebracht die een aanmerkelijke verandering in die betrekkingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-ff7b03ef762392d0bfadf8bd (cited by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Art. 86. § 1. De vertragingsboetes worden berekend op grond van de formule :
R = 0,45 x ((M x n2) / N2)
waarin :
R = het bedrag van de toe te passen boete;
M = het oorspronkelijke opdrachtbedrag;
N = het aantal werkdagen vastgesteld voor de uitvoering bij de aanvang van de opdracht;
n = het aantal dagen vertraging.
Indien de factor M evenwel niet meer bedraagt dan vijfenzeventig duizend euro terwijl N niet groter is dan honderd en vijftig dagen, wordt de noemer N2 door 150 x N vervangen.
§ 2. Indien de uitvoeringstermijn een gunningscriterium van de opdracht vormt, wordt de berekeningswijze van de vertragingsboetes vastgesteld in de opdrachtdocumenten. Zo niet is de formule van paragraaf 1 van toepassing.
§ 3. Wanneer de uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt het getal N in de formule conventioneel verkregen door het aantal dagen van de uitvoeringstermijn te vermenigvuldigen met 0,7. In het verkregen product wordt naar beneden afgerond.
§ 4. Wanneer de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn N en een eigen bedrag M, wordt voor de toepassing van de boeten elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
§ 5. Indien de opdracht niet uit delen of fasen in de zin van paragraaf 4 bestaat, doch de opdrachtdocumenten gedeeltelijke uitvoeringstermijnen bepalen zonder dat deze daarom ook bindend zijn, moeten deze termijnen als louter indicatief worden beschouwd voor de uitvoering van de opdracht en wordt voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in die documenten daartoe voorziene boetes of indien geen dergelijke bepaling voorkomt, door boetes die volgens de in de paragrafen 1 en 2 bedoelde formule zijn berekend en waarin de factoren M en N op de gehele opdracht betrekking hebben. De hoogste boete voor elke gedeeltelijke uitvoeringstermijn van P werkdagen bedraagt evenwel :
(M / 20) x (P / N)
Indien een gedeeltelijke uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt paragraaf 3 toegepast.
§ 6. Het totaalbedrag van de vertragingsboetes dat op een opdracht wordt toegepast, mag niet hoger zijn dan vijf procent van het bedrag M, zoals bepaald in paragraaf 1. Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, kunnen de opdrachtdocumenten het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn.
De boetes waarvan het totaal geen vijfenzeventig euro per opdracht bereikt, worden niet aangerekend.
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-bf355b96ce2626d94c21c835 (context by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Art. 87.§ 1. Wanneer wordt vastgesteld dat de aannemer in gebreke is gebleven vóór het aanvangsbevel van de werken is afgeleverd, staat het uitblijven van dit bevel de toepassing van ambtshalve maatregelen niet in de weg.
Ingeval de werken reeds aangevat zijn, legt de in gebreke gebleven aannemer zijn werken stil vanaf de dag die hem wordt aangeduid. Alle werken die daarna wordt uitgevoerd, blijven kosteloos verworven door de aanbestedende overheid.
Nadat de aannemer hiervoor wordt opgeroepen, wordt de staat van de werken, het materieel en de materialen die op de bouwplaats zijn aangevoerd, opgemaakt.
De [2 aanbesteder]2 kan overgaan tot elke bouw of sloping of tot het nemen van elke andere maatregel die zij voor het behoud en de goede uitvoering van de werken nodig acht.
Behalve bij verbreking van de opdracht, is de [2 aanbesteder]2 gerechtigd, tegen vergoeding, van het materieel en de materialen van de aannemer waarvan zij hem de lijst bezorgt, gebruik te maken om de opdracht voort te zetten of te doen voortzetten.
De aannemer is verplicht binnen de kortst mogelijke tijd zijn materieel en materialen welke de [2 aanbesteder]2 niet wenst te behouden, van de bouwplaats te verwijderen.
De aannemer mag de voor zijn rekening verrichte werken volgen, evenwel zonder de uitvoering van de bevelen van de [2 aanbesteder]2 te hinderen.
De berichten betreffende de plaats en datum voor de oplevering van het voor zijn rekening uitgevoerde bouwwerk, worden aan de in gebreke gebleven aannemer betekend, hetzij bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. Ingeval de maatregelen bedoeld in artikel 47, § 2, eerste lid, 2° en 3°, worden toegepast, worden de vertragingsboetes voor hun maximum bedrag opgelegd, overeenkomstig artikel 86, § 6.
Buiten het bedrag van de straffen, de boetes wegens laattijdige uitvoering en de slopingskosten, vallen de extra kosten ingevolge de nieuwe wijze van uitvoering ten laste van de in gebreke gebleven aannemer.
De voornoemde extra kosten maken het positief verschil uit tussen, enerzijds, het bedrag van de van ambtswege uitgevoerde werken desgevallend verhoogd met de belasting op de toegevoegde waarde en, anderzijds, het bedrag desgevallend verhoogd met de belasting op de toegevoegde waarde dat door de in gebreke gebleven aannemer voor die werken zou zijn aangerekend. Indien dat verschil negatief uitvalt, blijft het verworven door de [2 aanbesteder]2.
Komen niet in aanmerking voor de berekening van de extra kosten voor de werken voor rekening van de in gebreke gebleven aannemer :
1° binnen de perken van artikel 80, § 1, de werken in meer of in min die van ambtswege door de [2 aanbesteder]2 werden bevolen na kennisgeving van de beslissing tot het nemen van maatregelen van ambtswege;
2° [4 de prijsherzieningen bedoeld in artikel 38/7, § 1;]4
3° de nieuwe eenheidsprijzen overeengekomen met de aannemer belast met de uitvoering van de opdracht voor rekening, bij toepassing van artikel 80, § 2, en 81.
Vallen eveneens voor rekening van de in gebreke gebleven aannemer, de kosten van het voor rekening aangaan van de nieuwe opdracht of opdrachten. Ongeacht de voor de opdracht of opdrachten gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht of opdrachten aangerekend, zonder vijftien duizend euro te overschrijden.
§ 3. Wanneer de aannemer gedurende de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 1, niet nakomt, kan de [2 aanbesteder]2, na ingebrekestelling bij proces-verbaal overeenkomstig artikel 44, § 2, de herstellings- en verbouwingswerken voor rekening van de in gebreke gestelde aannemer uitvoeren of doen uitvoeren.
Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-84b1b80d1cd073f4fea26768 (context by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Art. 85. Dit artikel neemt in een gewijzigde vorm de inhoud over van artikel 45 van de Algemene aannemingsvoorwaarden.
Vertragingsboetes
```

### procurement-execution-rules-2013 p-e8b814296844fb34ae2afa31 (cited by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Art. 86. Dit artikel neemt de inhoud over van artikel 48, § 2, van de Algemene aannemingsvoorwaarden, betreffende de berekening van de vertragingsboetes. De aandacht moet worden gevestigd op drie wijzigingen.
In het laatste lid van paragraaf 1 van de nieuwe bepaling werden de basisgegevens van de berekening aangepast. Zo werd het bedrag van vierenvijftig duizend euro dat vermeld is in de huidige Algemene aannemingsvoorwaarden, verhoogd tot vijfenzeventig duizend euro, rekening houdend met de inflatie. Bovendien werd de waarde van term N teruggebracht van twee honderd naar honderdvijftig dagen om de berekening nauwer te doen aansluiten bij de realiteit.
De bepalingen van de Algemene aannemingsvoorwaarden worden ook aangevuld in het ontwerp met twee preciseringen die vermeld zijn in de paragrafen 2 en 6 van artikel 86, rekening houdend met het geval waarin de uitvoeringstermijn een gunningscriterium van de opdracht was.
De tweede paragraaf bepaalt immers dat in dat geval de berekeningswijze van de boetes wordt vastgesteld in de opdrachtdocumenten en dat de formule van de eerste paragraaf alleen buiten dat geval van toepassing is.
Het is de bedoeling om de aanbestedende overheid toe te laten om hogere boetes op te leggen zonder een afwijking van de algemene uitvoeringsregels te moeten rechtvaardigen.
Hetzelfde geldt voor de zesde paragraaf volgens dewelke de opdrachtdocumenten het totaalbedrag van de boetes kunnen verhogen van vijf naar tien procent van het oorspronkelijke opdrachtbedrag wanneer de uitvoeringstermijn een gunningscriterium vormt. Deze nieuwe bepaling is noodzakelijk geacht om een eerlijke mededinging te waarborgen. Indien de aanbestedende overheid een gunningscriterium bepaalt dat verband houdt met de uitvoeringstermijn van de opdracht en de inschrijvers vraagt in hun offerte een termijn voor te stellen, is het normaal dat het maximumbedrag van de eventuele vertragingsboetes wordt verhoogd. Deze verhoging zal de inschrijvers bestraffen die gespeculeerd hebben op de termijn en de opdracht in de wacht hebben kunnen slepen, met name dankzij het voorstel van een kortere termijn, terwijl ze weten dat deze termijn niet zal worden gerespecteerd en het bedrag van de toekomstige boetes in de ingediende prijs hebben ingecalculeerd.
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-617aa6e13c99e283e161c09d (context by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Art. 87. Dit artikel neemt, in een gewijzigd vorm, de inhoud over van artikel 48, § 3, 2° tot 4°, van de Algemene aannemingsvoorwaarden, betreffende de toepassing van de ambtshalve maatregelen binnen het specifieke kader van de werken.
Het eerste lid van paragraaf 1 is een nieuwe bepaling volgens dewelke het uitblijven van een bevel om de werken aan te vatten, de toepassing van artikel 87 niet in de weg staat. Dit kan bijvoorbeeld het geval zijn bij faillissement van de aannemer.
Verder is op het einde van de eerste paragraaf een nieuwe bepaling toegevoegd die de vormvereisten bevat voor de betekening aan de in gebreke gebleven aannemer, van de plaats en datum voor de oplevering van het voor zijn rekening uitgevoerde werk.
Inhoudingen voor niet betaalde lonen, sociale lasten en belastingen die zijn verschuldigd
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-e2a944e169d37944f68e92c7 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv
Constructiv en wordt betaald door de et est payée par les organisations signataires de
organisaties die deze collectieve arbeids­ cette convention collective de travail et par
overeenkomst ondertekenen en door de l'Office patronal visé à l'article 12 des statuts de
Patronale Dienst bedoeld bij artikel 12 van de Constructiv, aux ouvriers qui, à la date du jour de
statuten van Constructiv, aan de arbeiders die repos, sont liés par un contrat de travail à un
op datum van de rustdag door een arbeids­ employeur visé à l'article 1er.
overeenkomst gebonden zijn aan een bij artikel 1
bedoelde werkgever.
```

### pc124-cao-2026-07-02-rest-days p-7bf155de1d511babb4a9e538 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une
op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se
zich situeren buiten de duurtijd van zijn situent en dehors de la durée de son contrat de
arbeidsovereenkomst, op voorwaarde dat hij travail, à condition qu'il ait été licencié, sauf
ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à
redenen, door een werkgever bedoeld bij l'article 1er dans les 60 jours précédant le début
artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en
begin van de hoofdperiode en dat hij nogvolledig chômage complet au début de la période
werkloos is bij het begin van de hoofdperiode. principale.
Het recht op een vergoeding in toepassing van Le droit à une indemnité en application de
vorig lid geldt vanaf de eerste rustdag van de l'alinéa précédent vaut à partir du premier jour
hoofdperiode tot en met de laatste rustdag de repos de la période principale jusqu'au
toegekend voor het kalenderjaar waarin de dernier jour de repos, inclus, octroyé pour
arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris
fin.
De hoofdperiode bedoeld in deze paragraaf La période principale visée par ce paragraphe
neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27
2027 en op 27 december 2028 in 2028. décembre 2028 en 2028.
```

### pc124-cao-2026-07-02-rest-days p-540370a5781371c6cb256050 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata
toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un
geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins
maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 5
werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de
rustdagen. repos.
```

### pc124-cao-2026-07-02-rest-days p-810de7150d9e4e2934dbbe79 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 5. Voordetoekenning van de vergoeding van de § 5. Pour l'octroi de l'indemnité des jours de
rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires.
werkgever, en voor de uitzendkrachten.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2026-07-02-rest-days p-1b77037521bf22e20af40105 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 10. De Patronale Dienst bedoeld bij Article 10. L'Office patronal visé à l'article 12
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2026-07-02-rest-days p-be7941f28631eaec1b8d4ceb (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 12. De opzeggingstermijn betekend door Article 12. Le préavis notifié par l'employeur est
de werkgever wordt geschorst tijdens de suspendu pendant les jours de repos octroyés
rustdagen die krachtens deze collectieve en vertu de cette convention collective de travail
arbeidsovereenkomst en het voormeld et de l'arrêté royal n° 213 précité :
koninklijk besluit nr. 213 worden toegekend:
In de periode van 24 december 2027 tot en Dans la période allant du 24 décembre 2027
met 7 januari 2028; jusqu'au 7 janvier 2028 ;
In de periode van 27 december 2028 tot en Dans la période allant du 27 décembre 2028
met 29 december 2028. jusqu'au 29 décembre 2028.
Hoofdstuk 4 — Strijd tegen de sociale Chapitre 4 — Lutte contre la fraude sociale
fraude
```

### pc124-cao-2026-07-02-rest-days p-5d019273b4502c41c5e01d68 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce
hoofdstuk: chapitre fixe :
1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de
dagelijkse forfaitaire vergoeding voor de l'indemnité forfaitaire quotidienne pour les
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 6
arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de
gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage
werkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant
wegens economische oorzaken; des causes économiques pendant au moins
75 jours ;
2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode ouvriers, pendant la période de référence,
gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour
werkloos werden gesteld bij gebrek aan werk manque de travail résultant des causes
wegens economische oorzaken. économiques pendant au moins 50 jours.
Afdeling 1 — Definities Section 1 - Définitions
```

### pc124-cao-2026-07-02-rest-days p-4d0dd4d632b9d618a503e4f4 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 14. Voor de toepassing van dit hoofdstuk Article 14. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au
van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de
periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui
het kwartaal waarin de hoofdperiode van de précède le trimestre au cours duquel la
rustdagen een aanvang neemt. Voor de période principale des jours de repos
terugvordering bij de werkgever is de débute. Pour la récupération auprès de
referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est
rustdagen zijn toegekend; l'année calendrier pour laquelle les jours de
repos sont octroyés ;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours
aangegeven zijn via de DmfA-aangifte déclarés via la déclaration DmfA diminué
verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de
vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de
economische werkloosheid (code 71); chômage économique (code 71);
3° Dagen economische werkloosheid: de 3° Jours de chômage économique: les jours
dagen die zijn aangegeven via de DmfA- qui sont déclarés via la déclaration DmfA
aangifte onder code 71; sous le code 71 ;
4° Baremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique : le montant
```

### pc124-cao-2026-07-02-rest-days p-28ca13532709006a4eee1ff3 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
volgens de barema's van Constructiv wordt journalier octroyé conformément aux
toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a
75 dagen economische werkloosheid kende connu moins de 75 jours de chômage
in de referteperiode; économique au cours de la période de
référence ;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé
bepaald bij artikel l+l). selon la formule prévue par l'article 1+.
IG
Afdeling 2 — Berekeningsformule van de Section 2 — Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
```

### pc124-cao-2026-07-02-rest-days p-cc21ec9d2c481c6a4295132d (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage
referteperiode minstens 75 dagen economisch économique pendant au moins 75 jours au
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 7
werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant
de rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au
volgende formule: prorata selon la formule suivante :
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas
bedrag van de werkloosheidsvergoeding die être inférieur au montant de l'indemnité de
wordt toegekend aan een werknemer met chômage qui est octroyée à un travailleur avec
gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er
van het jaar waarin de hoofdperiode van de octobre de l'année au cours de laquelle débute
rustdagen een aanvang neemt. Indien het la période principale des jours de repos. Si le
resultaat van de voormelde berekening kleiner is résultat du calcul précité est inférieur à ce
dan dit minimumbedrag, wordt een pro rata montant minimum, un montant journalier au
dagbedrag toegekend gelijk aan dit prorata égal à ce montant minimum est octroyé.
minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
```

### pc124-cao-2026-07-02-rest-days p-3bd71be70e2db8797a71390b (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
een forfaitair bedrag bij de werkgevers montant forfaitaire auprès des employeurs
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-4896ce0289f032161d25194e (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
Artikel59. Indien de werkgever de kosten heeft Article 59. Si, à l'occasion de l'obtention d'un
betaald voor het behalen van een certificaat van certificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 21
```

### pc124-cao-2023-06-26-training-employment p-ce8d444012dc6704ab7a7acd (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 60. Op het ogenblik dat de arbeider een Article 60. Au moment où l'ouvrier suit une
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

### pc124-cao-2023-06-26-training-employment p-1674c477262a19cf2ed8a9d4 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 61. Constructiv stelt specifieke Article 61. Constructiv établit des modules
opleidingsmodules op die afgestemd zijn op de spécifiques de formation adaptés aux ouvriers des
arbeiders van de in artikel 1 bedoelde entreprises visées à l'article 1er qui ne disposent
ondernemingen die geen enkele d'aucune qualification professionnelle.
beroepsbekwaamheid hebben.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv spreekt zich uit over de statuts de Constructiv se prononce sur la nature et
aard en de duur van deze bij lid 1 bedoelde la durée des modules spécifiques visées à
specifieke modules. l'alinéa 1er.
Afdeling 2. De tewerkstellings- of opleidings- Section 2. Les primes à l'emploi ou à la forma-
premies tion
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2022-05-12-basic-safety p-0fa0685116ca1e8053f0f133 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
veiligheidscoördinator verplicht is sécurité est obligatoire
```

### pc124-cao-2022-05-12-basic-safety p-ad9afc4f96ab8250a964f87c (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 4. Overeenkomstig de bepalingen die staan Article 4. Conformément aux dispositions prévues
in de Codex Welzijn op het werk en het koninklijk par le Code du bien-être au travail et l'arrêté royal
besluit van 25 januari 2001 betreffende de tijdelijke du 25 janvier 2001 sur les chantiers temporaires et
en mobiele bouwplaatsen moeten op mobile, sur les chantiers où un coordinateur de
bouwplaatsen waar een veiligheidscoördinator sécurité est obligatoire, les ouvriers des
verplicht is alle arbeiders van de bedrijven bedoeld entreprises visées à l'article 1er de cette convention
bij artikel 1 van deze collectieve collective doivent avoir suivi une formation de base
arbeidsovereenkomst een basisopleiding VCA of VCA ou une formation équivalente répondant aux
een gelijkwaardige opleiding gevolgd hebben die conditions fixées par l'article 3 de cette convention
voldoet aan de voorwaarden gesteld bij artikel 3 dans un centre de formation agréé par le Comité
van deze overeenkomst in een opleidingscentrum de gestion visé à l'article 23 des statuts de
dat erkend is door het Beheerscomité bedoeld bij Constructiv.
```

### pc124-cao-2022-05-12-basic-safety p-a6fae2eced797018dbc5cbf3 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 23 van de statuten van Constructiv.
Afdeling 3. Andere bouwplaatsen waarvoor een Section 3. Autres chantiers pour lesquels un
veiligheidscoördinator nÎet verplicht is coordinateur de sécurité n'est pas obligatoire
```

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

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

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a, lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-978ae49e5d7864012357cd6b (cited by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 6. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7571f4d3e98706fedd675689 (context by lk-e5258927-66b3-4b7f-942d-c765c6683d7a)

```text
§ 7. Het betalen van de mobiliteitsvergoeding gebeurt tezelfder tijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-27500b15bb47e5557b584b78 (context by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 14. De in artikel 4 opgenomen nninimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers van juli en augustus gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met liet feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK VI. - Verschillende modaliteiten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0b9219f38e369a079b7d443f (cited by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 15. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de Europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK VII. - Vaststelling van de lonen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7fcfddc7158fbbb91009d65b (context by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 16. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie artikelen 5 tot 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18).
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0ee397963296cfa96de9154a (context by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ad80bbaaa8d9f9541bf86455 (cited by lk-f32cc4e9-5fef-489f-9931-1da7e29b12db)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 oktober 2011
Arbeidsvoorwaarden 2009-2010
(Overeenkomst geregistreerd op 14 november 2011 onder het nummer 106850/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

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

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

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

### procurement-execution-rules-2013 p-af86fce8790174f8a89b647a (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76)

```text
Art. 75.§ 1. Onverminderd de bepalingen van artikel 83 met betrekking tot het dagboek van de werken, oefent de [2 aanbesteder]2 de controle uit op de werken met name door het afleveren van dienstbevelen of het opstellen van processen-verbaal. De dienstbevelen, de processen-verbaal en alle andere akten of documenten betreffende de opdracht worden aan de aannemer betekend, hetzij bij een [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. De aannemer neemt persoonlijk de leiding van en het toezicht op de werken op zich of wijst hiervoor een gemachtigde aan.
De draagwijdte van het mandaat van de gemachtigde wordt schriftelijk door de aannemer aan de [2 aanbesteder]2 medegedeeld, die hiervoor een ontvangstbewijs aflevert.
De [2 aanbesteder]2 is gerechtigd te allen tijde de gemachtigde te doen vervangen.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Uitvoeringstermijnen
```

### procurement-execution-rules-2013 p-9656dc660c20914187b804f8 (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
Art. 76.§ 1. De uitvoeringstermijn kan betrekking hebben op de volledige opdracht. De opdracht kan ook uit verschillende delen of fasen bestaan, ieder met een eigen uitvoeringstermijn en een eigen bedrag. Indien de opdracht niet uit delen of fasen bestaat kunnen de opdrachtdocumenten bovendien gedeeltelijke uitvoeringstermijnen bepalen die al dan niet bindend zijn.
§ 2. De [2 aanbesteder]2 bepaalt de aanvangsdatum van de werken. Behalve voor de opdrachten die gedurende de winterperiode worden gegund en waarvan de uitvoering tot het gunstige seizoen moet worden uitgesteld, moet de aanvangsdatum van de werken gelegen zijn :
1° voor gewone werken waarvan de aannemingssom overeenstemt met of lager ligt dan klasse 5 van de reglementering houdende regeling van de erkenning van aannemers van werken : tussen de vijftiende en zestigste dag volgend op de dag van de sluiting van de opdracht;
2° voor de werken waarvan de aannemingssom overeenstemt met of hoger ligt dan klasse 6 van dezelfde reglementering : tussen de dertigste en de vijfenzeventigste dag volgend op de dag van de sluiting van de opdracht;
3° voor de werken waarvan de aannemingsom overeenstemt met of lager ligt dan klasse 5 van dezelfde reglementering doch waarvoor bijzondere technieken of materialen moeten worden aangewend, zijn de modaliteiten van 2° van toepassing. De opdrachtdocumenten vermelden of dat geval op de opdracht toepasselijk is.
Er moeten minstens vijftien dagen verlopen tussen de verzending van de brief waarin de aanvang van de werken wordt vastgesteld en de hiervoor bepaalde datum. Deze bepaling geldt echter niet :
1° in geval van dringendheid;
2°[4 behoudens andersluidende bepaling in de opdrachtdocumenten, voor elke andere dan de eerste fase of het eerste deel van eenzelfde opdracht;]4
3° voor de opdrachten die volgen op een eerste opdracht, gesloten met dezelfde aannemer op basis van een raamovereenkomst.
De aannemer is verplicht de werken aan te vangen op de dag die hem werd medegedeeld en deze regelmatig voort te zetten zodat zij volledig binnen de contractueel bedongen uitvoeringstermijn zullen voltooid zijn.
§ 3. De aannemer heeft het recht de verbreking van de opdracht te eisen wanneer de [2 aanbesteder]2 de aanvangsdatum van de werken niet heeft vastgesteld na het verstrijken van de honderdtwintigste of honderdvijftigste dag na het sluiten van de opdracht, naargelang de bovengenoemde respectieve termijnen van zestig of vijfenzeventig dagen op de opdracht van toepassing zijn. De aannemer kan de verbreking van de opdracht bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aanvragen binnen een termijn van maximum dertig dagen na de betekening van het bevel om de werken aan te vatten.
§ 4. Wanneer de uitvoeringstermijn in werkdagen is bepaald, worden als zodanig niet beschouwd :
1° de zaterdagen behalve deze waarop de aannemer heeft of had moeten werken omwille van de verdeling van de arbeidsduur op de bouwplaats;
2° de zondagen en wettelijke feestdagen;
3° de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald bij koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst;
4° de dagen waarop, zoals aanvaard door de [2 aanbesteder]2, het werken wegens ongunstige weersomstandigheden of de gevolgen ervan gedurende ten minste vier uren onmogelijk was of zou zijn geweest.
Indien de uitvoeringstermijn van de opdracht evenwel om economische redenen niet in werkdagen is uitgedrukt maar in dagen, weken, maanden of jaren, of van de ene datum tot de andere of tegen een bepaalde einddatum, worden alle dagen zonder onderscheid in deze termijn gerekend. Zo de oorspronkelijke uitvoeringstermijn in dit geval de tachtig dagen niet overschrijdt, is de verplichte vakantieperiode verondersteld niet in deze uitvoeringstermijn te zijn begrepen, voor zover deze vakantieperiode tijdens de uitvoeringstermijn plaatsvindt.
§ 5. Indien de aannemer buiten de bij wet gestelde perken moet werken, laat hij de [2 aanbesteder]2 over de werkelijkheid van deze toestand oordelen en vraagt hij daarvoor bij de bevoegde overheden de nodige toelatingen aan.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-1b2002b20fb1dea971c759f1 (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 37, 004; Inwerkingtreding : 30-06-2017>
Ter beschikking stellen van gronden en lokalen
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-f9ccf6a71aa8d888c875406b (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
Art. 77.Het terrein dat door de werken of het bouwwerk wordt ingenomen, wordt door de [1 aanbesteder]1 gratis ter beschikking gesteld van de aannemer. Buiten dat terrein zorgt de aannemer er zelf voor dat hij de beschikking krijgt over de gronden, die hij voor de uitvoering van de opdracht nodig acht. Wil de [1 aanbesteder]1 de aannemer deze gronden geheel of ten dele verschaffen, dan wordt dit aangeduid in de opdrachtdocumenten.
Wanneer lokalen ter beschikking van de aannemer gesteld worden voor om het even welk gebruik, moet hij die lokalen in goede staat houden zolang hij ze in gebruik heeft, en moet hij ze desgevraagd op het einde van de opdracht in hun oorspronkelijke staat herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Voorwaarden betreffende het personeel
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-67ef0a0d-0a3b-4915-ab03-220f6da84763)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-206f22d354fc22546e70a91f (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 38/5. [1 Een wijziging mag zonder nieuwe plaatsingsprocedure voor een opdracht worden doorgevoerd, indien de wijziging, ongeacht de waarde ervan, als niet-wezenlijk moet worden beschouwd.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-e13312f274a00db87afcd463 (cited by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 38/6. [1 Een wijziging van een opdracht of een raamovereenkomst tijdens de looptijd moet als wezenlijk worden beschouwd wanneer de opdracht of raamovereenkomst hierdoor materieel verschilt van de oorspronkelijke opdracht of raamovereenkomst.
Een wijziging moet als wezenlijk worden beschouwd wanneer tenminste aan één van de volgende voorwaarden is voldaan:
1° de wijziging voorziet in voorwaarden die, als zij deel van de aanvankelijke plaatsingsprocedure hadden uitgemaakt, de toelating van andere dan de aanvankelijk geselecteerde kandidaten of de gunning van de opdracht aan een andere inschrijver mogelijk zouden hebben gemaakt dan wel bijkomende deelnemers aan de plaatsingsprocedure zouden hebben aangetrokken;
2° de wijziging verandert het economisch evenwicht van de opdracht of de raamovereenkomst ten gunste van de opdrachtnemer op een wijze die niet is voorzien in de oorspronkelijke opdracht of raamovereenkomst;
3° de wijziging leidt tot een aanzienlijke verruiming van het toepassingsgebied van de opdracht of raamovereenkomst;
4° een nieuwe opdrachtnemer in de plaats is gekomen van de opdrachtnemer aan wie de aanbesteder de opdracht aanvankelijk had gegund in andere dan onder artikel 38/3 bedoelde gevallen.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Prijsherziening
```

### procurement-execution-rules-2013 p-6ce7a2f510eb164c3afd3bdd (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 38/7. [1 § 1. In toepassing van artikel 10 van de wet of van artikel 7, § 1, tweede tot vierde lid, van de wet defensie en veiligheid en behalve voor de gevallen bedoeld in het vierde lid van deze paragraaf, voorzien de opdrachtdocumenten bij een opdracht voor werken of een opdracht voor de in bijlage 1 bij dit besluit bedoelde diensten een herzieningsclausule, zoals bepaald in artikel 38, waarbij wordt voorzien in de herziening van de prijzen op grond van de prijsevolutie van volgende hoofdcomponenten:
1° de uurlonen van het personeel en de sociale lasten;
2° in functie van de aard van de opdracht, één of meer relevante elementen zoals de materiaalprijzen, de grondstofprijzen, wisselkoersen.
De prijsherziening steunt op objectieve en controleerbare parameters en maakt gebruik van passende wegingscoëfficiënten en weerspiegelt aldus de werkelijke kostprijsstructuur.
De prijsherziening kan een vaste, niet-herzienbare factor bevatten, die de aanbesteder bepaalt in functie van de specificiteiten van de opdracht.
Een prijsherziening is niet verplicht voor de opdrachten beneden een geraamd bedrag van 120.000 euro en wanneer de initiële uitvoeringstermijn minder dan honderdtwintig werkdagen of honderdtachtig kalenderdagen beslaat.
§ 2. In toepassing van artikel 10 van de wet kunnen de opdrachtdocumenten, voor de opdrachten voor leveringen en diensten die niet in bijlage 1 van dit besluit werden opgenomen, voorzien in een herzieningsclausule, zoals bepaald in artikel 38, waarin de modaliteiten voor een prijsherziening worden bepaald aan de hand van één of meer verschillende elementen zoals met name de lonen, de sociale lasten, de prijzen van de grondstoffen of de wisselkoersen.
De prijsherziening steunt op objectieve en controleerbare parameters en maakt gebruik van passende wegingscoëfficiënten en weerspiegelt aldus de werkelijke kostprijsstructuur. In geval van moeilijkheden om een prijsherzieningsformule samen te stellen, kan de aanbesteder de gezondheidsindex, de index van consumptieprijzen of een andere passende index hanteren.
De prijsherziening kan een vaste, niet-herzienbare factor bevatten, die de aanbesteder bepaalt in functie van de specificiteiten van de opdracht.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Heffingen die een weerslag hebben op het opdrachtbedrag
```

### procurement-execution-rules-2013 p-595fd861f69752e3d9d379a7 (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 8.Wanneer [1 ...]1 door het in aanmerking nemen van een [1 variante of optie]1 een opdracht voor leveringen een opdracht voor diensten is geworden of omgekeerd, blijven de volgens de opdrachtdocumenten geldende uitvoeringsbepalingen in principe toepasselijk op de opdracht. Evenwel, in de mate dat de toepassing van één of meer van die bepalingen hierdoor onmogelijk zou worden, kan dit aanleiding geven tot wijzigingen die desgevallend in een bijakte worden opgenomen.
----------
(1)<KB 2017-06-22/01, art. 8, 004; Inwerkingtreding : 30-06-2017>
Afwijkingen en onbillijke bedingen
```

### procurement-execution-rules-2013 p-5f65a08f489b19f3849912c0 (context by lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76)

```text
Art. 73.§ 1. [2 Elke rechtsvordering van de opdrachtnemer die steunt op de in de artikelen 38/9, 38/11 en 38/12 bedoelde feiten of omstandigheden, moet op straffe van rechtsverval, binnen de termijnen bepaald in de artikelen 50, 38/15 of 38/16 voorafgaandelijk schriftelijk worden bekendgemaakt en het voorwerp uitmaken van een schriftelijke aanvraag.]2
§ 2. Iedere dagvaarding voor de rechter op verzoek van de opdrachtnemer en met betrekking tot een opdracht wordt, op straffe van rechtsverval en onverminderd paragraaf 1, aan de [1 aanbesteder]1 betekend uiterlijk dertig maanden volgend op de datum van betekening van het proces-verbaal van de voorlopige oplevering. Wanneer de dagvaarding evenwel zijn oorsprong vindt in feiten of omstandigheden die zijn opgedoken tijdens de waarborgperiode, moet deze op straffe van rechtsverval worden betekend uiterlijk dertig maanden na het verstrijken van de waarborgperiode. Indien het opstellen van een proces-verbaal niet is opgelegd, neemt de termijn een aanvang vanaf de definitieve oplevering.
§ 3. Wanneer het geschil het voorwerp heeft uitgemaakt van besprekingen tussen de partijen en de beslissing van de [1 aanbesteder]1 minder dan drie maanden vóór het verstrijken of helemaal niet binnen deze termijnen werd betekend, worden deze verlengd tot op het einde van de derde maand die volgt op deze van de betekening van de beslissing.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 36, 004; Inwerkingtreding : 30-06-2017>
HOOFDSTUK 3. - Specifieke bepalingen opdrachten voor werken
Afdeling 1. - Bepalingen toepasselijk op alle opdrachten voor werken
Toelatingen
```

### procurement-execution-rules-2013 p-496ab2e056ce6ee00eb8d4e1 (cited by lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76)

```text
Art. 74.Alleen de principiële toelatingen die voor de uitvoering van de opdracht zelf nodig zijn, worden door de [1 aanbesteder]1 bezorgd. Het verkrijgen van de vergunningen nodig voor de uitvoering van de werken en alle andere verrichtingen en verplichtingen die eraan onderworpen zijn, vallen ten laste van de aannemer.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Leiding en controle
```

### procurement-execution-rules-2013 p-be2cd1e1bed9a6e00dca43a1 (context by lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76)

```text
Art. 73. Dit artikel neemt de inhoud over van artikel 18, § § 1, 2 en 3, tweede lid, van de Algemene aannemingsvoorwaarden. Het is gewijd aan de vervaltermijnen van de rechtsvorderingen.
Tot het werd gewijzigd bij artikel 2 van het ministerieel besluit van 8 oktober 1985, voorzag artikel 18, § 2, van de vroegere Algemene aannemingsvoorwaarden in een tweeledige regeling voor het instellen van rechtsvorderingen door de opdrachtnemer.
Doorgaans diende elke rechtsvordering betreffende een opdracht, op straffe van rechtsverval, door de opdrachtnemer te worden ingesteld uiterlijk één jaar na de volledige voorlopige oplevering van alle leveringen.
Elke rechtsvordering die haar oorsprong vindt in feiten of omstandigheden die zijn opgedoken tijdens de waarborgperiode, diende evenwel uiterlijk één jaar na het verstrijken van de waarborgperiode te worden ingesteld.
Deze termijnen werden in voormeld ministerieel besluit vervangen door één enkele termijn die op twee jaar werd gebracht vanaf het proces-verbaal van definitieve oplevering van de volledige opdracht.
Vanuit de ervaring werd het noodzakelijk geacht om de huidige regeling aan te passen rekening houdend met de volgende overwegingen.
Enerzijds wordt artikel 18, § 2, van de Algemene aannemingsvoorwaarden nagenoeg niet meer toegepast gezien de zeer lange termijnen die het oplegt, rekening houdend met de algemene vijfjarige verjaringstermijn vastgesteld bij artikel 100 van de gecoördineerde wetten op de Rijkscomptabiliteit, althans wanneer het om overheidsopdrachten gaat waarvoor een aanbestedende overheid bevoegd is die onder deze wet valt. Deze uiteenlopende regelingen voor de aanbestedende overheden leiden ook tot rechtsonzekerheid.
Anderzijds verhindert de verlenging van de termijnen voor het instellen van de rechtsvorderingen en voor de geschillenbeslechting die daaruit voortvloeit, een correct beheer van het uitstaande begrotingsbedrag ten laste van de aanbestedende overheden.
Om die redenen zal de algemene vervaltermijn van de rechtsvorderingen dertig maanden zijn en niet meer ingaan vanaf het proces-verbaal van definitieve oplevering, maar wel vanaf dat van voorlopige oplevering. Wat evenwel de rechtsvorderingen betreft die hun oorsprong vinden in feiten of omstandigheden die zijn opgedoken tijdens de waarborgperiode, zal de termijn voor het instellen ervan voortaan dertig maanden bedragen vanaf het proces-verbaal van definitieve oplevering.
HOOFDSTUK 3. - Specifieke bepalingen opdrachten voor werken
Afdeling 1. - Bepalingen toepasselijk op alle opdrachten voor werken
Toelatingen
```

### procurement-execution-rules-2013 p-11ca35a52895962138c55994 (cited by lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76)

```text
Art. 74. Dit artikel neemt de inhoud over van artikel 25, § 2, van de Algemene aannemingsvoorwaarden betreffende de principiële toelatingen die nodig zijn voor de uitvoering van de opdracht, zoals een bouwvergunning of de realisatie van effectenstudies. Deze moeten door de aanbestedende overheid worden bezorgd.
De nodige vergunningen voor de uitvoering van de opdracht, zoals de toelating om de openbare weg te gebruiken, om uitrustingen te installeren of materiaal op te slaan, moeten daarentegen door de aannemer worden gevraagd.
Leiding en controle
```

### procurement-execution-rules-2013 p-00f5172e3ae390226685ef6b (context by lk-fd49b6e1-0f9a-433a-87cc-2c16d5ff9b76)

```text
Art. 75. Dit artikel bevat een vereenvoudigde versie van de inhoud van artikel 26 van de Algemene aannemingsvoorwaarden, betreffende de leiding en controle van de werken.
De eerste paragraaf ervan stemt overeen met de tweede paragraaf van voormeld artikel 26 en bevat de regel dat de aanbestedende overheid de controle uitoefent op de werken. Daartoe maakt ze gebruik van dienstbevelen, processen-verbaal en andere akten of documenten die aan de aannemer worden betekend, onverminderd het bijhouden van het in artikel 83 bedoelde dagboek van de werken. Deze betekening gebeurt bij aangetekende brief of via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt op datzelfde document of via een afzonderlijk document. De formaliteit van de betekening bij deurwaardersexploot is daarentegen afgeschaft.
De tweede paragraaf van artikel 75 bevat de eerste paragraaf van artikel 26 van de Algemene aannemingsvoorwaarden en verduidelijkt dat de aannemer of zijn gemachtigde de leiding van en het toezicht op de werken op zich neemt.
Ten slotte blijkt uit de bepaling dat de aanbestedende overheid gerechtigd is de gemachtigde te doen vervangen, om redenen die vanzelfsprekend gegrond moeten zijn.
De herinnering dat de aannemer in elk geval verantwoordelijk is voor de goede uitvoering van de opdracht, wordt daarentegen niet overgenomen uit voormeld artikel 26 omdat die hier overbodig is. Hetzelfde geldt voor de bepaling volgens dewelke de gemachtigde van de aannemer door de aanbestedende overheid moet worden erkend en voor die waaruit blijkt dat de woonplaats van die gemachtigde ambtshalve de werkelijke of de gekozen woonplaats van de aannemer is.
Uitvoeringstermijnen
```

### social-penal-code-2010 p-5ec848d7ab797b6a719cd3fc (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 31.Recht van toegang
```

### social-penal-code-2010 p-3e3e325e04964bd41b4c885f (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 1. Wanneer de gegevens bedoeld in artikel 28 toegankelijk zijn via een informaticasysteem of via elk ander
elektronisch apparaat vanuit de arbeidsplaats of vanuit een andere plaats die aan het toezicht van de sociaal
inspecteurs is onderworpen, moeten de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1
aan de sociaal inspecteurs een recht van toegang langs elektronische weg tot het informaticasysteem of tot elk
ander elektronisch apparaat en tot deze gegevens waarborgen, een recht van fysieke toegang tot de binnenkant
van de kast van het informaticasysteem of van elk ander elektronisch apparaat, evenals een recht tot
downloading en tot gebruik langs elektronische weg van deze gegevens.
```

### social-penal-code-2010 p-0c62e0e260c501edf0148dd4 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 2. De in § 1 bedoelde rechten gelden eveneens wanneer de plaats van bewaring van deze gegevens zich in
een ander land bevindt en deze gegevens in België langs elektronische weg toegankelijk zijn vanuit de
arbeidsplaats of vanuit een andere plaats die aan het toezicht van de sociaal inspecteurs is onderworpen.
```

### social-penal-code-2010 p-5a545146ec549bf21584f589 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 3. De in § 1 bedoelde rechten gelden eveneens wanneer deze gegevens zich bevinden in een
informaticasysteem of in elk ander elektronisch apparaat, in België of in het buitenland, dat niet beheerd wordt
door de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1, en deze gegevens langs
elektronische weg toegankelijk zijn in België vanuit de arbeidsplaats of vanuit een andere plaats die aan het
toezicht van de sociaal inspecteurs is onderworpen.
```

### social-penal-code-2010 p-3c4f6adfe5819ce0e4f2fa7d (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 35.Beslag en verzegeling
De sociaal inspecteurs kunnen de informatiedragers bedoeld in artikel 28 in beslag nemen of verzegelen,
ongeacht of de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1 al dan niet eigenaar zijn van
deze informatiedragers.
Zij beschikken over deze bevoegdheden wanneer dit noodzakelijk is voor de opsporing, voor het onderzoek of
voor het leveren van het bewijs van de inbreuken of wanneer het gevaar bestaat dat met deze informatiedragers
de inbreuken worden voortgezet of nieuwe inbreuken zullen worden gepleegd.
Wanneer de inbeslagneming materieel onmogelijk is, worden deze gegevens, evenals de gegevens noodzakelijk
om deze te kunnen verstaan, gekopieerd op dragers, die toebehoren aan de overheid. In geval van noodgeval of
om technische redenen, kan gebruik gemaakt worden van dragers, die ter beschikking staan van personen die
gerechtigd zijn om het informaticasysteem te gebruiken.
----------
(1)<W 2024-05-15/19, art. 22, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-e70205fe247a97fd48f6f5ce (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 36. Vertaling
Wanneer dit nodig is voor het toezicht kunnen de sociaal inspecteurs een vertaling eisen in één van de nationale
talen van de gegevens bedoeld in artikel 28 wanneer deze zijn opgesteld in een andere taal dan één van de
nationale talen.
```

### social-penal-code-2010 p-ffee88d255a6d55f8f7113ac (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 37. Staalname
De sociaal inspecteurs mogen van alle bewerkte of afgewerkte goederen, van producten en stoffen die
bewaard, gebruikt of behandeld worden, stalen nemen en meenemen voor ontleding of voor het leveren van het
bewijs van de inbreuk, mits de houders van deze goederen, producten en stoffen, de werkgever, zijn
aangestelden of lasthebbers, daarvan op de hoogte te brengen. In voorkomend geval moeten de houders van
deze goederen, producten en stoffen, de werkgever, zijn aangestelden of lasthebbers de verpakkingen leveren
die nodig zijn voor het vervoer en het behoud van die stalen. De Koning bepaalt de voorwaarden en de nadere
regelen voor het nemen, meenemen en ontleden van deze stalen alsook de voorwaarden en de nadere regelen
voor de erkenning van natuurlijke of rechtspersonen bevoegd om de ontledingen uit te voeren.
```

### social-penal-code-2010 p-8ee2ab23a2726cfe9afaa036 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 4. De sociaal inspecteurs zien erop toe dat de integriteit van de verzamelde gegevens en van het materieel
waartoe zij toegang hebben gewaarborgd is.
----------
(1)<W 2024-05-15/19, art. 18, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ce786cd48f2f790a090c1543 (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 32.Informatie over het beheer van het informaticasysteem
De werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1 die een beroep doen op een
informaticasysteem of op elk ander elektronisch apparaat om de in artikel 28 bedoelde gegevens op te maken, bij
te houden of te bewaren, zijn ertoe gehouden, op verzoek van de sociaal inspecteurs, ter plaatse, de dossiers
met betrekking tot de analyses, de programma's, het beheer en de exploitatie van het gebruikte systeem ter
inzage over te leggen.
----------
(1)<W 2024-05-15/19, art. 19, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek.
De beslissing van de onderzoeksrechter is met redenen omkleed.
De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd.
Tegen deze beslissing is geen beroep mogelijk.
Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan
worden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot
het bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het
dossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd.
```

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden
bedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van
informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,
tweede lid.
[1 § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot
visitatie uit te voeren.]1
----------
(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### subcontracting-act-2024-05-15 p-5f7599824fc469197fb45073 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385, lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 17. In artikel 28, § 1/1, § 2 en § 3, van hetzelfde Wetboek worden de woorden "of zijn lasthebber" en de woorden "of lasthebber" telkens vervangen door de woorden ", zijn lasthebber of de zelfstandige".
```

### subcontracting-act-2024-05-15 p-6c679dc4a303e4a78f81cd0c (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385, lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 18. In artikel 31, § 1 en § 3, van hetzelfde Wetboek worden de woorden "of lasthebbers" vervangen door de woorden ", zijn lasthebbers of de zelfstandige".
```

### subcontracting-act-2024-05-15 p-510cf4d6b38e53c0bd590111 (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 19. In artikel 32 van hetzelfde Wetboek worden de woorden "of lasthebbers" vervangen door de woorden ", zijn lasthebbers of de zelfstandige".
```

### vat-royal-decree-1-1992 p-8e340f117f31188450091c88 (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 13quater. [1 De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid.]1
----------
(1)<Ingevoegd bij KB 2025-07-08/02, art. 3, 054; Inwerkingtreding : 01-01-2026>
Hoofdstuk II. - De boekhouding.
```

### vat-royal-decree-1-1992 p-e01e5c7df24997a8d99795fe (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 14.§ 1. De belastingplichtigen moeten een aan de omvang van hun activiteiten aangepaste boekhouding voeren om de belasting over de toegevoegde waarde te kunnen toepassen en controleren.
(Voor de BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek, dient ieder lid een dergelijke boekhouding te voeren wat zijn eigen activiteiten betreft.) <KB 2007-05-17/35, art. 10, 025; Inwerkingtreding : 01-04-2007>
§ 2. De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend handelingen verrichten bedoeld in artikel 8bis van het Wetboek, bevat inzonderheid de volgende boeken :
1° een boek voor inkomende facturen waarin zij aangaande de volgende verrichtingen de facturen en de stukken inschrijven met betrekking tot hun economische activiteit :
- de leveringen van goederen en de diensten;
- de invoeren;
- de intracommunautaire verwervingen van goederen;
- de handelingen bedoeld in de [1 artikelen 12, § 1, eerste lid, 3° en 4°, 19, §§ 2, eerste lid, 1° en 3, [4 ...]4 en 25quater]1 van het Wetboek;
- de te hunnen behoeve verrichte overdrachten bedoeld in artikel 11 van het Wetboek en de handelingen bedoeld in artikel 18, § 3, van het Wetboek;
- de handelingen bedoeld in artikel 10;
2° [1 een boek voor uitgaande facturen waarin zij de facturen, de stukken bedoeld in de artikelen 2, 3, 6 en 11 en die bedoeld in artikel 53, § 3, eerste lid, van het Wetboek inschrijven, evenals de ermee verband houdende verbeterende stukken;]1
3° ([2 een dagboek per bedrijfszetel waarin zij de ontvangsten inschrijven met betrekking tot de handelingen waarvoor zij niet verplicht zijn een factuur of het in artikel 53, § 3, eerste lid van het Wetboek bedoeld stuk uit te reiken en waarvoor zij geen factuur of niet dat stuk hebben uitgereikt.]2
Dit dagboek kan op papier worden gehouden in overeenstemming met de bepalingen van artikel 15, § 1, tweede en derde lid, of op elektronische wijze overeenkomstig de modaliteiten bepaald door [5 ...]5 de Minister van Financiën.
[5 Het gebruik door de belastingplichtigen van een elektronisch kasregister, dat op het einde van elke dagelijkse openingsperiode van elke verkoopinrichting een of meerdere financiële rapporten genereert, met systematische levering aan de klant van een kasticket, voor de digitale registratie van de handelingen uitgevoerd in de bedrijfszetel waarvoor geen factuur moet worden uitgereikt, wordt gelijkgesteld met het voor hun bedrijfszetel digitaal gehouden dagboek van ontvangsten. Het kasticket kan worden geleverd in elektronische of papieren vorm met uitzondering voor de handelingen waarvoor een kasticket door middel van een geregistreerd kassasysteem overeenkomstig artikel 21bis, § 1, eerste lid of een rekening of een ontvangstbewijs bij toepassing van artikel 22 aan de klant moeten worden afgeleverd. Voor deze handelingen moet het kasticket verplicht in papieren vorm worden afgeleverd.
De gegevens van de handelingen uitgevoerd in de bedrijfszetel die in het elektronische kasregister geregistreerd zullen worden, zijn enerzijds deze bedoeld in artikel 15, § 4 en anderzijds de volgende gegevens die in het kasticket opgenomen zijn:
a) de datum van de uitgave;
b) het volgnummer van minimum 4 en maximum 8 posities, genomen in een ononderbroken volgorde van nummers. Deze volgorde kan, volgens de administratieve en technische organisatie van de belastingplichtige gedefinieerd worden bij afzonderlijke kassa, bij een reeks van kassa's in dezelfde vestiging of voor al de kassa's bijeen in dezelfde vestiging;
c) de identificatie van de kassa en van de vestiging indien er meerdere zijn;
d) de referentie van het artikel, het aantal stuks per artikel en het totaalbedrag voor dit aantal stuks, rekening houdend met de geafficheerde prijs (inclusief btw);
e) de kortingen en de terugbetalingen;
```

### vat-royal-decree-1-1992 p-399ff3d2e901e953c78d07f0 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
f) het verschuldigde totaalbedrag, inclusief btw, door de klant of, bij een terugbetaling, het saldo dat aan de klant moet worden betaald;
g) de laatste acht tekens van de digitale handtekening van de registratie gegenereerd door het beveiligingssysteem.
Een financieel rapport moet door het elektronische kasregister worden gegenereerd op het einde van elke dagelijkse openingsperiode van de verkoopinrichting per toegekende reeks volgnummers als bepaald in paragraaf 2, 3°, vierde lid, b), en minstens de volgende vermeldingen bevatten:
a) de identificatie van de op dit rapport betrekking hebbende kassa('s) en, als er verschillende verkoopinrichtingen zijn, de identificatie van de verkoopinrichting;
b) het precieze tijdstip (datum, uur, minuut) waarop het rapport wordt gegenereerd;
c) het volgnummer van het rapport, genomen uit een ononderbroken reeks;
d) de periode waarop het rapport betrekking heeft;
e) de som van de in paragraaf 2, 3°, vierde lid, d), bedoelde totaalbedragen;
f) het totaalbedrag van de kortingen en teruggegeven bedragen;
g) het totaalbedrag van de netto-omzet, btw inclusief;
h) in het geval de belastingplichtige geen gebruik maakt van de mogelijkheid die hem geboden wordt door artikel 15, § 4, vierde lid, en indien al de vereiste gegevens daartoe reeds berekend werden, een verdeling van het onder g) bedoelde totale bedrag, per afzonderlijk btw-tarief;
i) de laatste acht karakters van de digitale handtekening van de registratie van de laatste uitgevoerde handeling waarop dit verslag betrekking heeft.
De minister van Financiën bepaalt de modaliteiten met betrekking tot de bewaring, de integriteit van de inhoud van de kastickets bedoeld in paragraaf 2, 3°, vierde lid, alsook de modaliteiten van de bewaring van de financiële rapporten bedoeld in paragraaf 2, 3°, vijfde lid.]5
[5 Het dagboek van ontvangsten met betrekking tot de in de bedrijfszetel verrichte handelingen, alsook de verantwoordingsstukken bedoeld in artikel 15, § 2, die erop betrekking hebben met inbegrip van, in voorkomend geval, de in artikel 22 bedoelde dubbels van de rekeningen of van de ontvangstbewijzen of het kasregister bedoeld in paragraaf 2, 3°, derde lid, dienen zich op die bedrijfszetel te bevinden tot het verstrijken van de derde maand volgend op die waarin het genoemd dagboek van ontvangsten werd afgesloten. Indien het dagboek van ontvangsten op elektronische wijze wordt gehouden, dient het binnen voornoemde periode elektronisch toegankelijk te zijn op de bedrijfszetel. Indien een elektronisch kasregister wordt gebruikt, moet dit gedurende bovengenoemde periode op de bedrijfszetel elektronisch toegankelijk zijn.]5
De belastingplichtigen die over meerdere bedrijfszetels beschikken moeten bovendien een centralisatiedagboek bijhouden waarin zij op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de ontvangsten inschrijven van dat tijdvak, ingeschreven in de verschillende dagboeken van ontvangsten. Dit centralisatiedagboek kan op papier worden gehouden in overeenstemming met de bepalingen van artikel 15, § 1, tweede en derde lid, of door middel van geïnformatiseerde systemen overeenkomstig de modaliteiten bepaald door [5 ...]5 de Minister van Financiën.) <KB 2007-01-31/31, art. 1, 023; Inwerkingtreding : 07-02-2007>
§ 3. [3 In afwijking van paragraaf 2, 3°, zijn de belastingplichtigen die genieten van de forfaitaire regeling van artikel 56 van het Wetboek ervan ontheven het bedoelde dagboek te houden.]3
§ 4. [6 De in artikel 56ter van het Wetboek bedoelde belastingplichtigen zijn ervan ontheven de in paragraaf 2, 1° en 2°, bedoelde boeken te houden, wanneer zij de facturen en de stukken of, in voorkomend geval, de dubbels van de door deze bepalingen beoogde facturen en stukken, bewaren volgens een ononderbroken reeks volgnummers die zij eraan toekennen bij hun ontvangst, hun uitreiking of het opmaken ervan, en wanneer zij het in paragraaf 5 bedoelde boek houden.]6
§ 5. [1 In afwijking van § 2 moeten de belastingplichtigen die uitsluitend handelingen verrichten vrijgesteld van de belasting krachtens artikel 44 van het Wetboek waarvoor zij geen recht op aftrek hebben en de belastingplichtigen die van de in artikel 57 van het Wetboek beoogde landbouwregeling genieten, een boek houden waarin zij de facturen en de stukken met betrekking tot hun activiteit inschrijven die de handelingen vaststellen waarvoor zij overeenkomstig artikel 51, §§ 1, 2°, en 2, eerste lid, 1° en 2°, van het Wetboek de belasting verschuldigd zijn, alsook de facturen en de stukken bedoeld in artikel 5, § 2, van het koninklijk besluit nr. 31 met betrekking tot de toepassingsmodaliteiten van de belasting over de toegevoegde waarde ten aanzien van de handelingen verricht door in het buitenland gevestigde belastingplichtigen.]1
§ 6. De niet-belastingplichtige rechtspersonen moeten het boek bedoeld in § 5 houden.
----------
```

### vat-royal-decree-1-1992 p-14927676543e80804e3e7051 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
(1)<KB 2009-12-09/10, art. 5, 027; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-12-19/03, art. 19, 033; Inwerkingtreding : 01-01-2013>
(3)<KB 2014-11-27/03, art. 1, 038; Inwerkingtreding : 01-04-2014>
(4)<KB 2015-12-18/13, art. 8, 042; Inwerkingtreding : 07-01-2016>
(5)<KB 2022-12-13/02, art. 1, 050; Inwerkingtreding : 01-01-2023>
(6)<KB 2024-12-15/05, art. 4, 052; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-6737430bf320608acbe5bc5b (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 15.§ 1. [1 De boeken gehouden in papieren vorm die deel uitmaken van de boekhouding vormen, ieder naargelang zijn oogmerk, een doorlopende reeks; uiterlijk op het tijdstip van gebruik worden zij geïdentificeerd door de precisering van dit oogmerk, hun plaats in deze reeks, de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer. De boeken gehouden door middel van een elektronisch systeem worden geïdentificeerd door de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer.]1
[1 De boeken bedoeld in artikel 14, gehouden in papieren vorm, mogen worden bijgehouden op losse bladen, met uitzondering van het dagboek van ontvangsten en het centralisatieboek bedoeld in paragraaf 2, 3°, van dit artikel. De losse bladen moeten genummerd worden uiterlijk op het tijdstip waarop deze bladen in gebruik worden genomen.]1
(De bladen van het dagboek van ontvangsten en van het centralisatieboek bedoeld in artikel 14, § 2, 3°, [1 gehouden in papieren vorm,]1 moeten genummerd worden uiterlijk op het tijdstip waarop die boeken in gebruik worden genomen.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
(Het dagboek van ontvangsten dient de handelingen op te nemen verricht tijdens een periode van twaalf maanden.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
§ 2. De inschrijvingen met betrekking tot de boekhouding moeten zijn gesteund op verantwoording en die gedateerd zijn en waarvan, naargelang het geval, een origineel exemplaar of een dubbel dient te worden bewaard.
[1 In geval van de toepassing van artikel 14, § 2, 3°, derde lid, zullen de kastickets geregistreerd in het elektronisch kasregister deze verantwoordingsstukken vormen.]1
De inschrijvingen in de boeken [1 gehouden in papieren vorm]1 worden zonder uitstel, in volgorde van de data, zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven; de totalen van elk blad worden overgedragen bovenaan op het volgend blad.
§ 3. De inschrijvingen in de [1 in het artikel 14, § 2, 1° en 2° en §§ 5 en 6]1, bedoelde boeken moeten inzonderheid bestaan uit :
a) het volgnummer toegekend aan de factuur of aan het stuk;
b) de datum van de factuur of van het stuk;
c) de naam of de maatschappelijke benaming van de medecontractant;
d) per factuur of per stuk en, indien nodig per tarief, de maatstaf van heffing en het bedrag van de overeenkomstige belasting;
e) de prijs van de handeling wanneer deze niet belastbaar is;
(f) een uitsplitsing met het oog op het invullen van de (in de artikelen 53, § 1, eerste lid, 2°), en 53ter, 1°, van het Wetboek bedoelde aangiften, evenals op het einde van elke aangifteperiode, per rooster van de aangifte, het totaalbedrag van de periode(;) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2004-02-16/31, art. 12, 021; Inwerkingtreding : 01-01-2004>
(g) (...)) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> ( Opgeheven) <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002>
§ 4. (Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten [1 of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, § 2, 3°, derde lid]1.) <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan ([2 500 euro]2), belasting over de toegevoegde waarde inbegrepen. <KB 2000-07-20/63, art. 3, 011; Inwerkingtreding : 01-01-2002>
De in het [1 tweede]1 lid bedoelde afzonderlijke inschrijving mag worden vervangen door een dagelijkse globale inschrijving wanneer de verantwoordingsstukken die moeten worden opgesteld, benevens de ontvangst, de aard van de verkochte goederen nauwkeurig vermelden.
Wanneer de ontvangsten onderworpen zijn aan verschillende tarieven, worden ze per tarief ingeschreven. In de gevallen en onder de voorwaarden die zij bepalen, kan door [1 ...]1 de Minister van Financiën nochtans van dit voorschrift worden afgeweken door toe te staan dat de ontvangsten worden ingeschreven zonder onderscheid te maken naargelang het belastingtarief en dat aangepaste methodes worden aangewend voor het uitsplitsen van deze ontvangsten per tarief.
(Bovendien worden op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de maatstaf van heffing en van de overeenkomstige belasting met betrekking tot de periode, (...) (naargelang het geval in het enige dagboek van ontvangsten of in het centralisatieboek) ingeschreven.) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
```

### vat-royal-decree-2025-12-17 p-6c510f4c04550cba373b9b51 (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 16. In artikel 9, § 1, eerste lid, van hetzelfde besluit, wordt de bepaling onder 5° vervangen als volgt:
"5° een vermelding dat de om niet verstrekte goederen beantwoorden aan één van de in artikel 7, 2°, bedoelde voorwaarden;".
HOOFDSTUK 7. - Technische wijzigingen in de nationale regelgeving
```

### vat-royal-decree-2025-12-17 p-da5c6d5516a64edb8065d836 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 17. In artikel 14, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 13 december 2022, wordt de inleidende zin vervangen als volgt:
"De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend in artikel 8 en 8bis van het Wetboek bedoelde handelingen verrichten, bevat ten minste de volgende registers:".
```

### vat-royal-decree-2025-12-17 p-c47ed7a6ab82fd96c92b251e (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 18. In artikel 17, § 3, van hetzelfde besluit, hersteld bij het koninklijk besluit van 29 september 2024, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" telkens vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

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
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### social-penal-code-2010 p-56f34c380db94de0900b76be (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 28.Informatiedragers met hetzij sociale gegevens, hetzij andere door de wet voorgeschreven gegevens
```

### social-penal-code-2010 p-35681305c467e604f8daf11a (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 1. De sociaal inspecteurs mogen zich alle informatiedragers doen overleggen die zich bevinden op de
Pagina 21 van 130 Copyright Belgisch S taatsblad 10-09-2026
arbeidsplaatsen of op de andere plaatsen die aan hun toezicht zijn onderworpen, op voorwaarde dat deze
informatiedragers :
1° hetzij sociale gegevens, bedoeld in artikel 16, 5°, bevatten;
2° hetzij gelijk welke andere gegevens bevatten die ingevolge de wetgeving dienen te worden opgemaakt,
bijgehouden of bewaard, zelfs wanneer de sociaal inspecteurs niet zijn belast met het toezicht op deze
wetgeving, [1 ...]1.
De sociaal inspecteurs mogen zich eveneens de toegang doen verschaffen tot de in het eerste lid bedoelde
informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via elk ander
elektronisch apparaat.
```

### social-penal-code-2010 p-fa2ff485519b63ef78f00539 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 2. Wanneer de werkgever, zijn aangestelde of zijn lasthebber afwezig is op het ogenblik van de controle
nemen de sociaal inspecteurs de nodige maatregelen om de werkgever, zijn aangestelde of zijn lasthebber te
contacteren om voormelde informatiedragers te doen voorleggen of om zich toegang te doen verschaffen tot de
in § 1, eerste lid, bedoelde informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem
of via elk ander elektronisch apparaat.
```

### social-penal-code-2010 p-3779ff0b0847d8ce87adb444 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 3. De sociaal inspecteurs kunnen overgaan tot het opsporen en onderzoeken van de in § 1 bedoelde
informatiedragers in de volgende gevallen :
1° wanneer de werkgever, zijn aangestelde of zijn lasthebber voormelde informatiedragers niet vrijwillig
voorlegt, zonder zich evenwel te verzetten tegen deze opsporing of dit onderzoek;
2° wanneer de werkgever, zijn aangestelde of lasthebber op het ogenblik van de controle niet bereikbaar is.
De sociaal inspecteurs kunnen slechts overgaan tot de opsporing of het onderzoek van deze informatiedragers
op voorwaarde dat de aard van de opsporing of het onderzoek dit vereist wanneer het gevaar bestaat dat deze
informatiedragers of de gegevens die zij bevatten naar aanleiding van de controle verdwijnen of worden gewijzigd
of wanneer de gezondheid of de veiligheid van de werknemers dit vereist.
Wanneer de werkgever, zijn aangestelde of zijn lasthebber zich verzet tegen deze opsporing of dit onderzoek
wordt een proces-verbaal opgesteld wegens [2 belemmering]2 van toezicht.
```

### social-penal-code-2010 p-1d1a832ef249da3df31e7731 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 4. [1 De Koning kan, ten informatieve titel, een lijst opstellen met de in § 1, eerste lid, 2°, bedoelde gegevens
die ingevolge de wetgeving dienen te worden opgemaakt, bijgehouden of bewaard, en die zich op
informatiedragers bevinden op de arbeidsplaatsen of op de andere plaatsen die onderworpen zijn aan het
toezicht van de sociaal inspecteurs of die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via
elk ander elektronisch apparaat en waartoe de sociaal inspecteurs toegang hebben.]1
----------
(1)<W 2012-02-15/14, art. 3, 004; Inwerkingtreding : 18-03-2012>
(2)<W 2016-02-29/09, art. 55, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-8f0ba0a56afcc8555a90cec9 (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 28 TOEKOMSTIG RECHT.
Informatiedragers met hetzij sociale gegevens, hetzij andere door de wet voorgeschreven gegevens
```

### subcontracting-act-2024-05-15 p-5afe8efd1354d4f0cc632de4 (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 16. Artikel 24 van hetzelfde Wetboek wordt aangevuld met een paragraaf 5, luidende:
" § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot visitatie uit te voeren.".
```

### social-penal-code-2010 p-ba0b7898575514c197f7dc8e (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 1. De sociaal inspecteurs mogen zich alle informatiedragers doen overleggen die zich bevinden op de
arbeidsplaatsen of op de andere plaatsen die aan hun toezicht zijn onderworpen, op voorwaarde dat deze
informatiedragers :
1° hetzij sociale gegevens, bedoeld in artikel 16, 5°, bevatten;
2° hetzij gelijk welke andere gegevens bevatten die ingevolge de wetgeving dienen te worden opgemaakt,
bijgehouden of bewaard, zelfs wanneer de sociaal inspecteurs niet zijn belast met het toezicht op deze
wetgeving, [1 ...]1.
De sociaal inspecteurs mogen zich eveneens de toegang doen verschaffen tot de in het eerste lid bedoelde
informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via elk ander
elektronisch apparaat.
[3 § 1/1. Wanneer de in paragraaf 1 bedoelde informatiedragers zich niet op de arbeidsplaatsen of op andere
plaatsen die aan hun toezicht zijn onderworpen, bevinden en deze informatiedragers vanuit deze plaatsen niet
toegankelijk zijn via een informaticasysteem of via elk ander elektronisch apparaat, dient de werkgever, zijn
aangestelde [4 , zijn lasthebber of de zelfstandige]4 de nodige maatregelen te treffen om aan de sociaal
inspecteurs op hun vraag toegang te verschaffen tot deze informatiedragers.]3
```

### social-penal-code-2010 p-1b0d2753c387d0fa13b3534c (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 2. Wanneer de werkgever, zijn aangestelde [4 , zijn lasthebber of de zelfstandige]4 afwezig is op het ogenblik
van de controle nemen de sociaal inspecteurs de nodige maatregelen om de werkgever, zijn aangestelde [4 , zijn
lasthebber of de zelfstandige]4 te contacteren om voormelde informatiedragers te doen voorleggen of om zich
toegang te doen verschaffen tot de in § 1, eerste lid, bedoelde informatiedragers die vanuit deze plaatsen
toegankelijk zijn via een informaticasysteem of via elk ander elektronisch apparaat [3 of tot de in paragraaf 1/1
bedoelde informatiedragers die vanuit deze plaatsen niet toegankelijk zijn via een informaticasysteem of via elk
ander elektronisch apparaat]3.
```

### social-penal-code-2010 p-732e04b3119f7e952ca80e64 (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 3. De sociaal inspecteurs kunnen overgaan tot het opsporen en onderzoeken van de in § 1 bedoelde
informatiedragers in de volgende gevallen :
1° wanneer de werkgever, zijn aangestelde of zijn lasthebber voormelde informatiedragers niet vrijwillig
voorlegt, zonder zich evenwel te verzetten tegen deze opsporing of dit onderzoek;
2° wanneer de werkgever, zijn aangestelde [4 , zijn lasthebber of de zelfstandige]4 op het ogenblik van de
controle niet bereikbaar is.
Pagina 22 van 130 Copyright Belgisch S taatsblad 10-09-2026
De sociaal inspecteurs kunnen slechts overgaan tot de opsporing of het onderzoek van deze informatiedragers
op voorwaarde dat de aard van de opsporing of het onderzoek dit vereist wanneer het gevaar bestaat dat deze
informatiedragers of de gegevens die zij bevatten naar aanleiding van de controle verdwijnen of worden gewijzigd
of wanneer de gezondheid of de veiligheid van de werknemers dit vereist.
Wanneer de werkgever, zijn aangestelde of zijn lasthebber zich verzet tegen deze opsporing of dit onderzoek
wordt een proces-verbaal opgesteld wegens [2 belemmering]2 van toezicht.
```

### social-penal-code-2010 p-ec24e2a6ade2ff4ff998d7c1 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 4. [1 De Koning kan, ten informatieve titel, een lijst opstellen met de in § 1, eerste lid, 2°, bedoelde gegevens
die ingevolge de wetgeving dienen te worden opgemaakt, bijgehouden of bewaard, en die zich op
informatiedragers bevinden op de arbeidsplaatsen of op de andere plaatsen die onderworpen zijn aan het
toezicht van de sociaal inspecteurs of die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via
elk ander elektronisch apparaat en waartoe de sociaal inspecteurs toegang hebben.]1
----------
(1)<W 2012-02-15/14, art. 3, 004; Inwerkingtreding : 18-03-2012>
(2)<W 2016-02-29/09, art. 55, 017; Inwerkingtreding : 01-05-2016>
(3)<W 2018-01-15/02, art. 22, 026; Inwerkingtreding : onbepaald>
(4)<W 2024-05-15/19, art. 17, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-47da993715110fd101d16746 (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 29. Informatiedragers met andere gegevens
De sociaal inspecteurs mogen zich eveneens, zonder verplaatsing, alle informatiedragers die gelijk welke andere
gegevens bevatten ter inzage doen overleggen wanneer zij dit nodig achten voor het volbrengen van hun
opdracht en overgaan tot het onderzoek ervan.
Zij beschikken eveneens over deze bevoegdheid voor de gegevens die toegankelijk zijn via een
informaticasysteem of via elk ander elektronisch apparaat.
```

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.51. Met het oog op de toepassing van dit hoofdstuk, verstaat men onder :
1° " Aanvraag " : een aanvraag om milieuvergunning in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, een aanvraag om milieucertificaat in de zin van artikel 8 van dezelfde ordonnantie of een aanvraag tot verlenging van een milieuvergunning in de zin van artikel 62 van dezelfde ordonnantie;
2° " Aanvrager " : elke publieke of privépersoon die een aanvraag indient;
3° " Parkeerplaats " : een plaats buiten de openbare weg voor het stationeren van een autovoertuig op twee tot vier wielen en waarvan de toegang voorbehouden is aan sommige gebruikers, in tegenstelling tot de openbare parking;
4° " Overtollige parkeerplaats " : een parkeerplaats zoals gedefinieerd in punt 3° die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;
5° " Woning " : geheel van lokalen bestemd voor bewoning, die samen een wooneenheid vormen;
6° " Parking " : elke ingedeelde inrichting in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen die parkeerplaatsen of overtollige parkeerplaatsen behelst in de zin van punten 3° en 4° van onderhavig artikel;
7° " Openbare parking " : elke parking die, gratis of tegen betaling, toegankelijk is voor het publiek en die voldoet aan de voorwaarden van de ordonnantie van 22 januari 2009 houdende de organisatie van het parkeerbeleid en de oprichting van het Brussels Hoofdstedelijk Parkeeragentschap, of als dusdanig erkend is in de milieuvergunning waaraan ze onderworpen is, met inbegrip van die welke aan het Gewest of elke andere publiekrechtelijke rechtspersoon toebehoren, met inbegrip van de transitparkings;
8° " Milieuvergunning " of " milieucertificaat " : de vergunning of het certificaat uitgereikt met toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
9° " Vloeroppervlakte " : som van de overdekte vloeren met een vrije hoogte van minstens 2,20 meter in alle lokalen, met uitsluiting van de lokalen gelegen onder het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn;
10° " Dienstvoertuig " : voertuig bestemd voor leveringen of diensten of een ander voertuig nodig voor de technische activiteiten van een onderneming, met uitsluiting van dienstwagens met chauffeur en van de ter beschikking van het personeel gestelde wagens, zoals de bedrijfswagens.
Afdeling 2. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.52.§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°.
§ 2. Het aantal toegestane parkeerplaatsen in een parking wordt bepaald volgens de regels waarin voorzien in de artikelen 2.3.53 en 2.3.54 rekening houdend met :
- enerzijds, de bereikbaarheidszone gedefinieerd in artikel 2.3.53 waarin het gebouw of deel van het gebouw gelegen is dat de inrichting moet bedienen waarvoor een milieuvergunning, een milieucertificaat of een verlenging van milieuvergunning wordt aangevraagd;
- en anderzijds, de vloeroppervlakte van dat gebouw of deel van gebouw.
§ 3. Die bepalingen zijn echter niet van toepassing :
1° op de parkeerplaatsen bestemd voor een woonfunctie;
2° op de parkeerplaatsen die fungeren als publieke parking;
3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen. Al deze begrippen moeten worden verstaan in de zin van het Gewestelijk Bestemmingsplan;
4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1° van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst. In voorkomend geval, zal de aanvrager, in zijn aanvraag, het aantal parkeerplaatsen vermelden die voor deze functies gebruikt moeten worden.
De Regering kan een begeleidingsdienst aanstellen voor aanvragers die al hun parkeerplaatsen of een deel daarvan wensen te herbestemmen als parkeerplaatsen bestemd voor een woonfunctie, openbare parking in de zin van artikel 2.3.51, 7° of andere bestemmingen dan parkeerplaatsen voor voertuigen.
Om de vergunningsaanvrager te garanderen dat hij zich slechts tot één instantie moet richten tijdens de aanvraagprocedure van de milieuvergunning, zal [1 Leefmilieu Brussel]1 de contactinstantie voor de aanvrager zijn voor alles wat die milieuvergunning betreft (van de aanvraag van de vergunning tot de aflevering ervan). Deze opdracht zal worden uitgevoerd met de steun van het Parkeeragentschap voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parking ".
Na de aflevering van de vergunning zal het Parkeeragentschap de taak hebben om voor de milieuvergunningshouder de instantie te worden voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parkings " (eventuele bijstand, controle van de naleving van de voorwaarden verbonden aan de toekenning van het label " openbaar gebouw ", bijwerking van het kadaster, eventuele exploitatie van plaatsen enz.).
Op verzoek van de milieuvergunningshouder zal het Parkeeragentschap het beheer van de overtollige parkeerplaatsen in de zin van artikel 2.3.51,4° met een herbestemming als openbare parking in de zin van artikel 2.3.51, 7° op zich kunnen nemen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
Afdeling 3. - Aantal toegestane parkeerplaatsen
```

### brussels-air-climate-energy-code-2013 p-96c25bc039f1a61bd5adcbd2 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.53. § 1. Met het oog op de toepassing van de bepalingen van onderhavig hoofdstuk, wordt het gewestelijk grondgebied opgedeeld in drie zones op grond van de bereikbaarheid met het openbaar vervoer :
1° zone A, met een zeer goede bediening door het openbaar vervoer;
2° zone B, met een goede bediening door het openbaar vervoer;
3° zone C, met een matige bediening door het openbaar vervoer.
§ 2. Zone A omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 500 meter van een IC/IR-spoorwegstation waar, op weekdagen, beide richtingen samengeteld, minstens tien reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand van minder dan 400 meter :
- van een metrostation waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig metrostellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een premetrostation, vanaf het Zuidstation tot en met het Noordstation, waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig tramstellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag.
§ 3. Zone B omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 400 meter :
- van een spoorwegstation of -halte die niet bedoeld is in § 2 en waar, op weekdagen, beide richtingen samengeteld, minstens zes reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een metrostation dat niet wordt bedoeld in § 2;
- of van een premetrostation dat niet wordt bedoeld in § 2;
- of van een tramhalte voor zover deze op weekdagen bediend wordt, beide richtingen samengeteld, door minstens vijftien tramstellen per uur, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand tussen 500 meter en 800 meter van een spoorwegstation dat wordt bedoeld in § 2, 1° ;
3° op een wandelafstand tussen 400 meter en 700 meter van een metro- of een premetrostation dat wordt bedoeld in § 2, 2°.
§ 4. Zone C omvat de terreinen grenzend aan de wegen of delen van wegen die niet vallen onder de zones bepaald in § 2 en § 3.
§ 5. De volgende regels zijn van toepassing op de bereikbaarheidszones bedoeld in § 1 tot 4 :
1° de afstanden worden berekend vanaf de as van de weg;
```

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.50. § 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest één of meer van de volgende activiteiten uitoefenen :
1° een taxidienst;
2° een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3° een toeristische busdienst.
§ 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens § 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5° " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
§ 2. In artikel 18, § 2, 3° van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
§ 3. In artikel 37, 4° worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
§ 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.
Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, § 3, punt 4°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
De gevolgen van die verzaking zijn definitief en onherroepbaar.
De verzaking wordt betekend overeenkomstig artikel 7bis.
§ 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt.
§ 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in § 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan.
§ 4. De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.
In voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
In zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel. ".
§ 5. Aan artikel 18, § 2, van dezelfde ordonnantie, zoals gewijzigd door de ordonnantie van 7 juni 2007, wordt het volgende punt toegevoegd :
" 5° in voorkomend geval, de vermelding van een afwijkingsaanvraag krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en energiebeheersing alsook van de redenen die tot staving ervan worden ingeroepen; ".
Punten 5°, 6° en 7° van deze bepaling worden respectievelijk punten 6°, 7° en 8°.
§ 6. Aan artikel 26, eerste lid van dezelfde ordonnantie, wordt het volgende punt toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
§ 7. Artikel 37 van dezelfde ordonnantie wordt als volgt gewijzigd.
a) Aan het tweede lid wordt de volgende bepaling toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
b) Er wordt een nieuw derde lid toegevoegd dat als volgt luidt : " Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het in het vorige lid bedoelde effectenrapport worden opgemaakt door een daartoe erkende persoon. ".
```

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Het huidige derde lid wordt het vierde lid.
§ 8. Aan artikel 48, § 1, van dezelfde ordonnantie wordt een nieuw tweede lid toegevoegd dat als volgt luidt :
" Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon. Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het effectenrapport worden opgesteld door een te dien einde geregistreerd of erkend persoon. Dat effectenrapport bevat een gedetailleerde en nauwkeurige beschrijving van de redenen die deze afwijking rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. ".
Het huidige tweede lid wordt het derde lid.
§ 9. Artikel 62 van dezelfde ordonnantie wordt als volgt gewijzigd.
§ 3, eerste lid, wordt als volgt aangevuld :
" 4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon. ".
De tweede zin van § 6, eerste lid, wordt als volgt aangevuld : " en zich, in voorkomend geval, uitspreken over de rechtvaardiging van het aantal parkeerplaatsen toegestaan in toepassing van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing in afwijking van artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van datzelfde Wetboek. ".
§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : " Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. ".
De tweede zin van § 6, tweede lid (nieuw derde lid) wordt als volgt aangevuld :
" In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, § 2. ".
HOOFDSTUK 2. - Wijzigingen van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu
```

### brussels-air-climate-energy-code-2013 p-5ec4ac65c5f1e8d077a3f5cf (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
2° in het bijzondere geval van een ingesloten terrein geldt de regeling van het terrein dat dit ingesloten terrein de voornaamste voetgangerstoegang verschaft tot de openbare weg;
3° de afstanden worden berekend vanaf de as van de weg die het dichtst ligt bij elke toegang tot een spoorweghalte of -station, tot een metro-, premetro- of tramstation zoals bedoeld in § 2 en § 3;
§ 6. In het geval van gebouwen met meerdere ingangen die uitgeven op verschillende wegen, wordt de regeling van de meest restrictieve zone toegepast.
§ 7. De Regering maakt en publiceert om de twee jaar een kaart die door het Ministerie van het Brussels Hoofdstedelijk Gewest wordt bijgewerkt.
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.54. § 1. Onverminderd § 4 van onderhavig artikel, laat een milieucertificaat, een milieuvergunning of een verlenging van milieuvergunning maximum het volgend aantal parkeerplaatsen bij gebouwen of delen van gebouwen toe :
1° voor de gebouwen gelegen in zone A : 2 parkeerplaatsen voor de eerste schijf van 250 m2 vloeroppervlakte plus 1 parkeerplaats per bijkomende schijf van 200 m2 vloeroppervlakte;
2° voor de gebouwen gelegen in zone B : 1 parkeerplaats per schijf van 100 m2 vloeroppervlakte;
3° voor de gebouwen gelegen in zone C : 1 parkeerplaats per schijf van 60 m2 vloeroppervlakte.
§ 2. Het aantal toegestane parkeerplaatsen dat overeenkomstig de vorige paragraaf wordt bepaald, wordt naar de hogere eenheid afgerond.
§ 3. Het aantal toegestane parkeerplaatsen wordt bepaald rekening houdend met het gebied waarin het gebouw of deel van het gebouw zich bevindt op het ogenblik dat de vergunningsaanvraag wordt ingediend. De wijziging van de gebieden in de loop van de daaropvolgende jaren doet geen afbreuk aan de geldigheid van de lopende milieuvergunning.
§ 4. In afwijking van §§ 1 tot 3 van onderhavig artikel, mag de bevoegde overheid, op verzoek van de aanvrager, een milieucertificaat of een milieuvergunning of een verlenging van milieuvergunning uitreiken die een hoger aantal parkeerplaatsen toestaat dan dat wat voortvloeit uit de toepassing van §§ 1 en 3. In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen.
Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is door de noodzaak om over bijkomende plaatsen te beschikken voor de dienstvoertuigen, de bezoekers of de klanten, door de economische of sociale noodwendigheden eigen aan de beoogde activiteit in het gebouw of deel van het gebouw dat door de parking bediend wordt of door zijn beperkte bereikbaarheid gelet op de algemene kenmerken van de zone, gedefinieerd in toepassing van artikel 2.3.53 van onderhavig Wetboek, waarin dat gebouw of deel van gebouw gelegen is.
Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu.
Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon, in overeenstemming met titel 5.
De houders van de erkenning die vereist is om een effectenbeoordeling uit te voeren, worden geacht erkend of geregistreerd te zijn met toepassing van deze bepaling.
De kosten van de effectenbeoordeling vallen ten laste van de aanvrager.
Afdeling 4. - Milieubelasting
```

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.55. § 1. Er bestaat een jaarlijkse belasting, " milieubelasting " genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, § 2 of § 3 van dezelfde ordonnantie, ervoor gekozen hebben één of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben.
§ 2. Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning waarbij de schuldenaar heeft gekozen voor de toepassing van artikel 13ter, § 2 of § 3, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning die aanleiding gaf tot de belasting die in het vorige lid vermeld wordt.
```

### brussels-air-climate-energy-code-2013 p-c0d15aa179e2104c5b1ce900 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1. In artikel 2 van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu worden de volgende wijzigingen aangebracht :
1° punt 4° wordt als volgt vervangen : " 4° het Brussels Wetboek van lucht, klimaat en energiebeheersing ";
2° punt 19° wordt opgeheven;
3° punt 20° wordt opgeheven;
4° punten 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° en 29° worden respectievelijk punten 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° en 27°.
§ 2. In artikel 4 van dezelfde ordonnantie worden de woorden " en van hoofdstuk 1 van titel 2 van boek 2 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing " toegevoegd na de woorden " de wet van 26 maart 1971 op de bescherming van de grondwateren ".
§ 3. In artikel 32, 1°, van dezelfde ordonnantie worden de woorden " de ordonnantie van 25 maart 1999 betreffende de beoordeling en de verbetering van de luchtkwaliteit " vervangen door de woorden " het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing ".
§ 4. Artikel 32, 13°, van dezelfde ordonnantie wordt vervangen als volgt :
" 13° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat de wijziging te betekenen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9 § 2;
b) als architect de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
c) als aangever de verplichtingen opgelegd door artikel 2.2.9, § 4 en artikel 2.2.10, § 6 niet nakomt. ".
§ 5. Artikel 33, 14°, van dezelfde ordonnantie wordt als volgt vervangen :
" 14° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, § 1;
b) als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
c) als architect of aangever respectievelijk het rekenbestand of de EPB-aangifte niet bezorgt in de vormen en binnen de termijnen voorzien in artikel 2.2.11;
d) als de persoon die de verplichtingen volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft;
e) zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
f) zijnde onderworpen aan de verplichting opgelegd in artikel 2.2.14, § 1, 1° deze niet naleeft;
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.3.1.§ 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, § 1 zijn niet van toepassing op de aanvragen ingediend vóór de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
§ 2. Artikel 2.2.13, § 2 is van toepassing :
1° op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2° op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
§ 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 § 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
§ 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15° en ingediend vóór de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
§ 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
§ 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, § 1, 2°, § 2, § 4, § 5, § 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, § 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, § 1, 2°, 4.1.2, § 2, 4.1.2, § 4, 4.1.2, § 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1° artikelen 18, §§ 2 tem 5, 25 en 26;
2° artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, § 2 en § 4; 2.2.14, § 1 en § 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, § 3 en 2.2.14, § 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, §§ 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1°)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2°)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene coördinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### brussels-air-climate-energy-code-2013-fr p-265199e5891336f119908fbb (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1er. A l'article 10 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement, le point 5° " en cas de projet soumis aux dispositions de l'ordonnance relative à la performance énergétique et au climat intérieur des bâtiments, un exemplaire de la proposition PEB " est abrogé.
§ 2. A l'article 18, § 2, 3°, de la même ordonnance, les mots " et les éléments de la proposition PEB " sont abrogés.
§ 3. A l'article 37, 4°, de la même ordonnance, les mots " et la proposition PEB, en ce compris l'étude de faisabilité, si elle est requise " sont abrogés.
§ 4. Dans la même ordonnance, il est inséré un article 13bis, ainsi qu'un article 13ter rédigés comme suit :
" Article 13bis. - Emplacements de parcage
Un permis ou un certificat d'environnement portant sur des emplacements de parcage accessoires à un immeuble ou à une partie d'immeuble ne pourra être délivré que dans la limite du nombre d'emplacements résultant de l'application des articles 2.3.53 et 2.3.54 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie.
```

### brussels-air-climate-energy-code-2013-fr p-b9624af50e97b094757a5d41 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1er. Le titulaire d'un permis d'environnement en cours au jour de l'entrée en vigueur des articles 2.3.53 et 2.3.54 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie autorisant des emplacements de parcage excédentaires au sens de ce Code, peut, à tout moment, renoncer en tout ou en partie au maintien de ces emplacements de parcage excédentaires.
Cette renonciation prend la forme soit d'une suppression totale ou partielle de ces emplacements, soit d'une conversion de tout ou partie de ces emplacements en places de parkings mises à disposition exclusive des riverains, par voie de location, de vente ou de tout autre mécanisme conférant à ceux-ci un droit d'utilisation exclusive, soit d'une combinaison de ces deux procédés, soit de leur réaffectation aux autres fins décrites à l'article 2.3.52, § 3, point 4°, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie.
Les effets de cette renonciation sont définitifs et irrévocables.
La renonciation est notifiée conformément à l'article 7bis.
§ 2. Tant qu'il n'a pas renoncé aux emplacements de parcage excédentaires, le titulaire d'un permis d'environnement visé au paragraphe 1er peut cependant en demander la prolongation en conservant l'ensemble de ces emplacements de parcage, même excédentaires, moyennant le paiement de la charge visée à l'article 2.3.55 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie.
§ 3. Pour les installations couvertes par un permis d'environnement visé au § 1er, l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés, moyennant le paiement de la charge visée à l'article 2.3.55 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie. Le Gouvernement peut limiter la durée de ce permis à dater de sa délivrance en tant qu'il vise des emplacements de parcage excédentaires au sens de ce Code.
§ 4. Les titulaires de permis visés aux paragraphes 2 et 3 sont admis, à l'occasion de leur demande de prolongation ou de demande d'un nouveau permis d'environnement, à invoquer les dispositions de l'article 2.3.54, § 4 du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie.
Le cas échéant, la personne qui sollicite la prolongation ou le nouveau permis d'environnement déterminera, dans sa demande, le nombre d'emplacements de parcage devant être réaffectés aux fonctions déterminées à l'article 2.3.52, § 3, point 3°, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie.
En tant qu'il porte sur des emplacements de parcage autorisés par application des alinéas qui précèdent, la durée du nouveau permis n'est pas limitée en application du paragraphe 3 du présent article. ".
§ 5. A l'article 18, § 2, de la même ordonnance, tel que modifié par l'ordonnance du 7 juin 2007, est inséré le point suivant :
" 5° le cas échéant, la mention d'une demande de dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie, ainsi que des raisons invoquées à l'appui de celle-ci; ".
Les points 5°, 6° et 7° de cette disposition deviennent respectivement les points 6°, 7° et 8°.
§ 6. A l'article 26, alinéa 1er, de la même ordonnance, est inséré le point suivant :
" 7° le cas échéant, la description et l'évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie; ".
Les points 7° et 8° de cette disposition deviennent respectivement les points 8° et 9°.
§ 7. L'article 37 de la même ordonnance est modifié comme suit :
a) A l'alinéa 2 est insérée la disposition suivante :
" 7° le cas échéant, la description et l'évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie; ".
Les points 7° et 8° de cette disposition deviennent respectivement les points 8° et 9°.
b) Il est inséré un nouvel alinéa 3, rédigé comme suit : " Conformément à l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, le rapport d'incidences visé à l'alinéa précédent doit être établi par une personne agréée à cet effet. ".
```

### brussels-air-climate-energy-code-2013-fr p-440a7abdd1dc5ac721240cee (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
L'actuel alinéa 3 devient l'alinéa 4.
§ 8. Dans l'article 48, § 1er, de la même ordonnance est inséré un nouvel alinéa 2 rédigé comme suit :
" Si la demande implique une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet. Conformément à l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, le rapport d'incidences doit être établi par une personne enregistrée ou agréée à cet effet. Ce rapport d'incidences comporte une description et une évaluation détaillées et précises des raisons justifiant cette dérogation, de ses incidences sur l'environnement et la mobilité et ainsi que des mesures visant à éviter, supprimer ou réduire celles-ci. ".
L'actuel alinéa 2 devient l'alinéa 3.
§ 9. L'article 62 de la même ordonnance est modifié comme suit.
Le paragraphe 3, alinéa 1er, est complété comme suit :
" 4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, de ses incidences sur l'environnement et la mobilité ainsi que des mesures visant à éviter, supprimer ou réduire celles-ci. Si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, l'évaluation des incidences est établie par une personne enregistrée ou agréée à cet effet. ".
La seconde phrase du paragraphe 6, alinéa 1er, est complétée comme suit : ", et statue le cas échéant sur la justification du nombre d'emplacements de parcage autorisé en application de l'article 2.3.54, § 4 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, en dérogation aux articles 2.3.53 et 2.3.54, §§ 1er à 3 du même Code. ".
Un nouvel alinéa 2, rédigé comme suit, est ajouté au paragraphe 6 : " Sans préjudice de l'article 13ter, § 2, l'autorité compétente refuse partiellement la prolongation pour la partie du permis d'environnement qui concerne des emplacements de parcage excédentaires au sens du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie. ".
La seconde phrase du paragraphe 6, alinéa 2 (devenu alinéa 3), est complétée comme suit :
" Toutefois, en tant qu'elle porte sur la partie du permis d'environnement qui concerne des emplacements de parcage excédant les normes fixées par les articles 2.3.53 et 2.3.54, §§ 1er à 3, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie, le permis est prolongé aux conditions contenues dans la demande de prolongation, sans préjudice de l'article 13ter, § 2. ".
CHAPITRE 2. - Modifications de l'ordonnance du 25 mars 1999 relative à la recherche, la constatation, la poursuite et la répression des infractions en matière d'environnement
```

### brussels-air-climate-energy-code-2013-fr p-0d34d72a15d66319d23b62ae (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1er. A l'article 2 de l'ordonnance du 25 mars 1999 relative à la recherche, la constatation, la poursuite et la répression des infractions en matière d'environnement, sont apportées les modifications suivantes :
1° le point 4° est remplacé par ce qui suit : " 4° le Code bruxellois de l'air, du climat et de la maîtrise de l'énergie ";
2° le point 19° est abrogé;
3° le point 20° est abrogé;
4° les points 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° et 29° deviennent respectivement les points 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° et 27°.
§ 2. A l'article 4 de la même ordonnance, les mots " et du chapitre 1er du titre 2 du livre 2 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie " sont insérés après les mots " la loi du 26 mars 1971 sur la protection des eaux souterraines ".
§ 3. A l'article 32, 1°, de la même ordonnance, les mots " de l'ordonnance du 25 mars 1999 relative à l'évaluation et l'amélioration de la qualité de l'air ambiant " sont remplacés par les termes " du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie ".
§ 4. L'article 32, 13°, de la même ordonnance est remplacé par ce qui suit :
" 13° au sens du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie, celui qui :
a) étant déclarant, omet de notifier le changement de déclarant, de conseiller PEB ou de l'architecte chargé du contrôle de l'exécution des travaux conformément au prescrit de l'article 2.2.9, § 2;
b) étant architecte, ne respecte pas les obligations imposées par l'article 2.2.10 ou arrêtées par le Gouvernement en vertu de l'article 2.2.10;
c) étant déclarant, ne respecte pas les obligations imposées par l'article 2.2.9, § 4 et l'article 2.2.10, § 6. ".
§ 5. L'article 33, 14°, de la même ordonnance est remplacé par ce qui suit :
" 14° au sens du Code bruxellois de l'Air, du Climat et de maîtrise de l'énergie :
a) étant déclarant, omet de désigner un conseiller PEB conformément au prescrit de l'article 2.2.9, § 1er;
b) étant déclarant, ne transmet pas la notification de début des travaux conformément au prescrit de l'article 2.2.8;
c) étant architecte ou déclarant, ne notifie pas respectivement le fichier de calcul ou la déclaration PEB dans les formes et délais prévus à l'article 2.2.11;
d) étant la personne à qui il incombe de respecter les obligations dans les conditions arrêtées par le Gouvernement en vertu de l'article 2.2.17, ne les respecte pas;
e) étant la personne soumise à agrément visée à l'article 2.5.1, exerce sans être agréée;
f) étant soumis à l'obligation imposée à l'article 2.2.14, § 1er, 1°, ne la respecte pas;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-391f553c98ca2eb8f841d157 (cited by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
ART 14. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c761ede7bd4616f2e73087bc (cited by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de Vlaamse minister, bevoegd voor omgeving, conform artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
Het beroep schorst de bestuurlijke herstelbeslissingen met uitzondering van de daarin opgelegde inperkende maatregelen en met uitzondering van de beslissingen van bestuursdwang buiten de context van een bestuurlijk herstelbevel zoals vermeld in artikel 52, tweede lid van het KVH.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de Vlaamse minister, bevoegd voor omgeving, op het adres van het departement. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het derde lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
De beroepsindiener kan met een beveiligde zending gevraagd worden om het beroepschrift dat niet voldoet aan de voorwaarden uit het derde lid, te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-11ce53f04c9226d4540ca20d (context by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
§2. Het departement onderzoekt het beroep, vermeld in paragraaf 1, op zijn ontvankelijkheid:
1° als het beroep onontvankelijk is, brengt het departement de beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, daarvan met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen. In dat geval is de procedure voor het niet-ontvankelijk bevonden beroep daarmee beëindigd;
2° als het beroep ontvankelijk wordt bevonden, brengt het departement de beroepsindiener, de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen daarvan gelijktijdig met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ce6793b8698d91cad06208b5 (context by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
§3. De behandelende overheid, vermeld in paragraaf 1, brengt de verzoeker zo snel mogelijk en in elk geval binnen zestig dagen na de kennisgeving van een handhavingsverzoek met een beveiligde zending op de hoogte van haar beslissing.
Zolang niet definitief is beslist over een eerder handhavingsverzoek voor dezelfde schade, kan de verzoeker geen nieuw handhavingsverzoek voor dezelfde schade indienen.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

