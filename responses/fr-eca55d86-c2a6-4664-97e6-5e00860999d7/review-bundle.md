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
  "seconds": 18.5,
  "detail": "run by the remote factory executor at d2d65e55e720315407e5143e4e96fc523f460b19"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at d2d65e55e720315407e5143e4e96fc523f460b19"
 }
]
```

## lk-00bdb5bb-4c66-4473-995d-4ae635f6144b

- inputSha256: `f8323824ce21c37c26aa90bd23b66e1b0732b07eefbebf498db0403effe64ee6`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (context), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (cited), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","kind":"deadline","title":"RSZ royal decree 1969 art. 34: contributions are due on 31 March, 30 June, 30 September and 31 December; an employer with at least EUR 4,000 contributions in quarter K-2 pays monthly advances by the 5th (30/30/25%, Q4 30/35/15% of the same quarter a year before); without a basis EUR 450 a month from the third worker (RSZ charges EUR 450 for each worker from the third; not for PC 124 workers under Dimona art. 5); balance by the last day of the month after the quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 35 en 15 pct."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comit"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"[1 [5 4.000,00]5 euro]1"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>"}],"actor":{"text":"Employer liable for social security contributions.","evidenceIds":["e1"]},"action":{"text":"Pays monthly advances by the 5th of the month following each month of the quarter when its K-2 contributions were at least EUR 4,000, and pays the balance by the last day of the month after the quarter.","evidenceIds":["e2","e8"]},"conditions":[{"text":"Advance percentages: 30, 30 and 25% for quarters 1-3 and 30, 35 and 15% for quarter 4, of the contributions for the same quarter of the previous year; RSZ calculates and communicates the advances.","evidenceIds":["e3","e4","e9"]},{"text":"Without a calculation basis (no contributions in K-4 and/or K-2), EUR 450 per month from the third worker employed at the end of the second-to-last month. The decree says 'een voorschot ... van 450 euro ... vanaf de derde werknemer' without the words 'per worker'; RSZ, which calculates the advance, charges EUR 450 for each worker from the third (RSZ administrative instructions 2026/4, page 'Voorschotten', checked on 24 December 2026; guidance, not law, not archived).","evidenceIds":["e5","e9"]}],"exceptions":[{"text":"The EUR 450 is not due by a PC 124 (construction) employer for workers whose data under art. 5 of the Dimona decree of 5 November 2002 must be reported (art. 34bis applies instead, see lk-0745d4b2-4a64-4082-a7e4-e1139f45080e). In RSZ's instructions this exception covers only the employer's manual workers; its white-collar workers fall under the general rule of EUR 450 (guidance, see the limitations).","evidenceIds":["e6","e7"]},{"text":"The employer may reduce an advance to the percentage of the expected contributions of the current quarter when that is lower, without prejudice to the fixed indemnity of art. 54bis if the advance so paid proves insufficient.","evidenceIds":["e10","e12"]}],"timing":[{"text":"Contributions due on 31 March, 30 June, 30 September and 31 December; advances by the 5th of each following month; current wording of the threshold sentence since 1 January 2014; the amount '4.000,00 euro' in the Minister's adaptation clause and the sentence on RSZ calculation of the advances since 1 April 2016.","evidenceIds":["e1","e2","e11","e13","e14","e9"]}],"quantities":[{"text":"Threshold EUR 4,000 in K-2; advances 30/30/25% (Q1-Q3), 30/35/15% (Q4); EUR 450 per month from the third worker; in RSZ's calculation EUR 450 for each worker from the third, so EUR 900 a month with four workers counted (guidance, see the limitations).","evidenceIds":["e2","e3","e4","e5","e9"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-b92b94c3677ea3007097cfe9 is art. 34.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: financial obligation outside the product; context for the company's payroll calendar only.","LR5 improvement 2026-12-11: the art. 54bis proviso added to the reduction of the advance, and the timing now separates the threshold sentence (KB 2013-12-08, in force 1 January 2014) from the '4.000,00' amount in the adaptation clause and the RSZ-calculation sentence (KB 2016-02-22, in force 1 April 2016).","Per worker or one amount: that the EUR 450 is due for each worker rests on RSZ's own calculation, not on an express word of the decree. The page 'Voorschotten' of the RSZ administrative instructions 2026/4 (https://www.socialsecurity.be, checked on 24 December 2026; guidance, not law, not archived) gives 'een forfait van 450,00 EUR voor elke werknemer vanaf de 3de werknemer die hij tewerkstelt op het einde van de voorlaatste maand (n-2)', and its example with four construction manual workers and four other workers comes to EUR 2,300 (450 x 2 + 700 x 2).","The same RSZ page differs from the decree on two points (guidance, not law). It asks advances only when the contributions for K-2 were above EUR 4,000, where the decree says EUR 4,000 or more. For an employer that owed contributions for K-2 but none for K-4, it asks the flat-rate advance only above that same limit, which the decree does not state for the flat-rate advance.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date. The later changes of 20 March 2020 and 1 January 2022 concern only recognised social secretariats and provincial or local administrations, which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0745d4b2-4a64-4082-a7e4-e1139f45080e

- inputSha256: `ebd8abcf449cf67c479276add70f8ba02bbcec0075b1a0ff347d7575ea4a4720`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (context), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (cited), rsz-royal-decree-1969/p-9a4cf5427c1de6606bdf70f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0745d4b2-4a64-4082-a7e4-e1139f45080e","kind":"financial","title":"RSZ royal decree 1969 art. 34bis: a PC 124 construction employer with no contributions in K-4 and/or K-2 pays by the 5th of each month an advance of EUR 700 from the third manual worker employed at the end of the second-to-last month for whom the art. 34 EUR 450 is not due (RSZ charges EUR 700 for each manual worker from the third); one paying percentage advances pays an extra EUR 700 a month per additional manual worker from the third when its manual workforce grows by at least three between K-4 and K","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"worden deze prioritair toegerekend op de procentuele voorschotten."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"die ressorteert onder het Paritair Comit"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"[2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>"}],"actor":{"text":"Employer under the joint committee for construction (PC 124).","evidenceIds":["e5"]},"action":{"text":"Para. 1: pays an advance of EUR 700 by the 5th of each month, from the third manual worker it employs at the end of the second-to-last month for whom the EUR 450 of art. 34, second paragraph, is not due. The decree says 'een voorschot van 700,00 euro ... vanaf de derde arbeider' without the words 'per worker'; RSZ, which calculates the advance, charges EUR 700 for each manual worker from the third (RSZ administrative instructions 2026/4, page 'Voorschotten', checked on 24 December 2026; guidance, not law, not archived). Para. 2: on top of its percentage advances, pays a monthly flat-rate advance of EUR 700 per additional manual worker, from the third.","evidenceIds":["e1","e8","e2","e3"]},"conditions":[{"text":"Para. 1: no contributions were due for K-4 and/or K-2; the manual workers counted are those employed at the end of the second-to-last month for whom the EUR 450 of art. 34, second paragraph, is not due.","evidenceIds":["e1","e8"]},{"text":"Para. 2: the employer owes percentage advances under art. 34 and its manual workforce grew by at least three workers between K-4 and K.","evidenceIds":["e2"]}],"exceptions":[{"text":"RSZ calculates and communicates the advances; payments are first applied to percentage advances.","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force since 1 January 2010; the count at the end of the second-to-last month and the EUR 450 qualifier of para. 1 in their current wording since 1 April 2013; the Minister may adapt the amount by 30 June each year, within indexation, for the following year.","evidenceIds":["e6","e9","e7"]}],"quantities":[{"text":"Para. 1: EUR 700 a month from the third manual worker counted; in RSZ's calculation EUR 700 for each manual worker from the third, so EUR 1,400 a month with four manual workers counted (guidance, see the limitations). Para. 2: EUR 700 a month per additional manual worker from the third; growth of at least three workers between K-4 and K.","evidenceIds":["e1","e8","e2","e3"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-8f327d75a41e1d939a376f21 is art. 34bis. 'Paritair Comit[e] voor het bouwbedrijf' is quoted only up to the U+FFFD character.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: headcount of manual workers per quarter is visible in Flie, but the advance is calculated by RSZ; context only.","Per worker or one amount: only para. 2 says 'per bijkomende arbeider'; para. 1 says 'een voorschot van 700,00 euro ... vanaf de derde arbeider'. That para. 1 is due for each worker rests on RSZ's own calculation, not on an express word of the decree: the page 'Voorschotten' of the RSZ administrative instructions 2026/4 (https://www.socialsecurity.be, checked on 24 December 2026; guidance, not law, not archived) gives 'een forfait van 700,00 EUR voor elke arbeider vanaf de 3de arbeider die hij tewerkstelt op het einde van de voorlaatste maand (n-2)', and its example with four construction manual workers and four other workers comes to EUR 2,300 (450 x 2 + 700 x 2).","The same RSZ page differs from or adds to the decree on three points (guidance, not law). For an employer that owed contributions for K-2 but none for K-4, it asks the flat-rate advance only if those for K-2 were above EUR 4,000; the decree does not state that limit in art. 34bis. For para. 2 it compares the manual workers at the end of K-4 with those at the end of the second-to-last month, and counts from the third worker of the increase (example: from five to nine workers gives 2 x EUR 700). It counts only manual workers reported in Dimona with worker type BCW; white-collar workers fall under the general rule of art. 34.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 34bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4126323b-c74e-4de9-aa44-f19ca53a404e

- inputSha256: `c116dfd3873d3e67eb2cd6265c0e8d0e6c8f7f5c1134c5c3736e37c1d86ff526`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4126323b-c74e-4de9-aa44-f19ca53a404e","kind":"financial","title":"PC 124 troublesome or arduous work supplements (list B: roofing, heavy drills, paving, lime stabilisation) and compressed-air shifts: 2011 art. 23 B, same wording as art. 3 B of agreement 123049/CO/124 from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bestratingwerken . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Werken in samengeperste lucht :"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve"},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Travail dans l’air comprimé : Werken in samengeperste lucht :"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur."},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden."},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e37","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f2508cdd54ddf66605b8e6a5","quote":"Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e41","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"1.251 tot 2.000 g/cm2 . . . . . 100"},{"id":"e42","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"2.001 tot 2.500 g/cm2 . . . . . 200"},{"id":"e43","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"2.501 tot 3.000 g/cm2 . . . . . 300"},{"id":"e44","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur"},{"id":"e45","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur"}],"actor":{"text":"PC 124 workers performing works on list B (troublesome or arduous works) of Art. 23 of the 2011 agreement (art. 3 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e1","e20"]},"action":{"text":"Are entitled to the listed percentage supplements; the employer must supply boots or thigh boots where such works require them.","evidenceIds":["e1","e9","e21","e32","e33"]},"conditions":[{"text":"Due only for the time during which the works are actually performed (2011 Art. 23, first paragraph; art. 3, first paragraph of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Effective roofing work: 4%; paving works: 10%; operating a pneumatic drill or concrete breaker of at least 15 kg: 15%; soil stabilisation with lime, including drivers permanently employed on such a site: 25%.","evidenceIds":["e1","e2","e3","e4","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Work in compressed air: 50% at 0 to 1,250 g/cm2, 100% at 1,251 to 2,000, 200% at 2,001 to 2,500 and 300% at 2,501 to 3,000 g/cm2.","evidenceIds":["e5","e6","e28","e29","e41","e42","e43"]}],"timing":[{"text":"Compressed-air work is organised in shifts: 3 shifts of 8 hours at 0 to 1,250 g/cm2, 4 of 6 hours at 1,251 to 2,000, 6 of 4 hours at 2,001 to 2,500 and 8 of 3 hours at 2,501 to 3,000 g/cm2.","evidenceIds":["e7","e8","e30","e31","e44","e45"]},{"text":"Art. 23 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e35","e34","e36"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose art. 3 B repeats list B with the same rows, percentages, shifts and boots duty (see timing).","Only selected rows are recorded; the other list B rows (glass wool, breakers and pneumatic hammers, joint blowing, road asphalting, thermal lance) are in lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and list A (unhealthy works) in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The cumulation rule (Art. 24; art. 4 of agreement 123049 from 1 July 2014: not within the same article, total at most 50% of the normal wage) is in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031.","The boots duty and the shift pattern stay in this record because they stand in the same list B of the same article, concern only the works listed there and have been replaced together with it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 B repeats the rows recorded here (roofing 4%, pneumatic drill or breaker of at least 15 kg 15%, paving 10%, lime stabilisation 25% with the same inclusion of permanently employed drivers, compressed air 50% to 300% with 3 shifts of 8 hours up to 8 shifts of 3 hours) and the boots duty with the same wording. The 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is an application of that article, not a statement of the decree. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11: the 2011 dating separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (an application of that article). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e10","e35","e34","e36","e18","e19"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (an application of that article)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 B of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 B of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-421fba92-f5ea-49ee-aa04-2da78dd91da1

- inputSha256: `44675dd804c1fbfce75efcd8366d8f03d083cc76ae43d1db380da831446601bc`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-0f7eb757a5509d7280571874 (context), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (cited), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-421fba92-f5ea-49ee-aa04-2da78dd91da1","kind":"obligation","title":"Subcontractor data in fraud-sensitive sectors (royal decree of 14 January 2013, arts. 2, 25°, 5, 6 and 12/1): for a public contract within the decree's scope in a fraud-sensitive sector (and services performed on site under the authority's direct supervision) the contractor gives the authority, at the latest at the start of performance, the name, contact details and legal representatives of all subcontractors involved, whatever their share or position in the chain, as far as then known, and notifies without delay every change and new subcontractor throughout the contract; the decree does not apply to contracts estimated below EUR 30,000 unless the contract documents make its provisions applicable, art. 6, § 2 keeps art. 12/1 for the contract types art. 6, § 1 otherwise excludes, and the duty does not apply to contracts under the defence and security act; in other cases the authority may ask for the same data, and at or above the European publication thresholds the documents may require it in the form of the ESPD","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"fraudegevoelige sector"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien"}],"actor":{"text":"Contractors performing public contracts in a fraud-sensitive sector.","evidenceIds":["e1","e6"]},"action":{"text":"Provide subcontractor identification data at the start of performance and notify every change or new subcontractor without delay.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to contracts in a fraud-sensitive sector as defined in art. 2, 25°: every works contract, and services contracts for activities under art. 35/1 of the Wage Protection Act of 12 April 1965 that fall under the joint liability for wage debts; and to on-site services under the authority's direct supervision.","evidenceIds":["e1","e2","e6","e7","e8"]},{"text":"Scope (arts. 5 and 6, as replaced by the royal decree of 22 June 2017, in force 30 June 2017 according to the consolidation note): without prejudice to art. 6, § 5, the decree, and so art. 12/1, does not apply to contracts whose estimated amount does not reach EUR 30,000; under art. 6, § 5 the contract documents may make provisions that are not mandatorily applicable apply to a given contract. Art. 6, § 2, second paragraph keeps art. 12/1 applicable to the contracts that art. 6, § 1, 1° to 8° otherwise excludes whatever their amount. How the EUR 30,000 rule combines with art. 6, § 2 for those contracts is not stated in the text read.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Related permissions of other actors, not exceptions to the contractor's duty: in other cases than those of the first paragraph the contracting authority may ask the contractor for the same data (third paragraph); for contracts whose estimated value equals or exceeds the European publication thresholds the contract documents may require the data in the form of the ESPD (fourth paragraph).","evidenceIds":["e4","e5","e20"]}],"exceptions":[{"text":"The duty of the first paragraph and the ESPD option of the fourth paragraph do not apply to contracts under the defence and security act.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest at the start of performance; changes without delay for the whole contract.","evidenceIds":["e1","e3"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-49626168acd18c7d4c043347, p-4189327186275384cdffaeff (art. 2, 25°, neighbouring definition outside the assigned list).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Art. 2, 25° defines a contract in a fraud-sensitive sector as (a) a works contract or (b) a services contract for the activities of art. 35/1 of the Wage Protection Act under the joint liability for wage debts. Every public works contract within the decree's scope (arts. 5 and 6) is therefore covered; which service activities fall under (b) was not checked here. Art. 9 § 1, 2° lists art. 12/1 among the provisions the contract documents may not derogate from.","For Flie: Flie could export the list of subcontracting companies recorded for a site as an office aid; it must not present that list as complete or as a filing.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the decree's own scope rule was missing. A condition now quotes art. 5, second paragraph (no application to contracts estimated below EUR 30,000, without prejudice to art. 6, § 5) and art. 6, §§ 2 and 5 (art. 12/1 kept for the contracts of art. 6, § 1; contract documents may make provisions applicable), and the limitation 'every public works contract is covered' is narrowed to contracts within the decree's scope. The authority's request power and the ESPD option moved from exceptions to a condition marked as permissions of other actors, and the title names the defence and security exclusion."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e15","e16","e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12/1, Art. 2, Art. 5, Art. 6. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c

- inputSha256: `589e434ab129e6fd7c426a5fb75964eb0788c3e41e97faaa39097f7b3d1238ba`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-b8ea87726c4f20cd0f5d49b5 (cited), royal-decree-2001-01-25/p-ebbae33986fe27251a586b60 (cited), royal-decree-2001-01-25/p-54e4f87b862630a24c939b9b (cited), royal-decree-2001-01-25/p-b06044e98c13158106d3f079 (cited), royal-decree-2001-01-25/p-396facc136866264919b5af9 (context), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (context), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (cited), royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (cited), royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), royal-decree-2001-01-25/p-e8cb313977550c4d27c88053 (context), royal-decree-2001-01-25/p-812995b097f33e6cce53d502 (cited), royal-decree-2001-01-25/p-dd0c419931ba278b48d23e00 (cited), royal-decree-2001-01-25/p-88f22802df89078f9b211037 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (context), welfare-act-1996/p-d3b004e1ab151490adc1c667 (cited), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (context), welfare-act-1996/p-4c4f195cb5b9b3c697127bad (context), welfare-act-1996/p-e2ec9ad838dd4c69a257e8b2 (cited), welfare-act-1996/p-7985bb57406b3351fcb0090e (context), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), royal-decree-2007-12-27/p-9e18ba031018c4a426eeaef5 (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), rsz-catena-chain-declaration-faq/p-a7572512d7108cb7dd675f92 (context), rsz-catena-chain-declaration-faq/p-85f26ca7ca897d3fea272a0f (cited), rsz-catena-chain-declaration-faq/p-c1c796e0317a5ad8f77d655e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c","kind":"deadline","title":"Royal decree of 25 January 2001 arts. 45 to 47 and annex II: the execution management gives prior notice to the labour-safety official at least 15 calendar days before works start on sites with art. 26 § 1 works lasting more than five working days or of art. 26 § 2 size, and posts a copy visibly on site at least 10 calendar days before; for unforeseen urgent works or too short a lead time, a communication by suitable means at the latest on the start day replaces it, also posted that day; since 1 January 2014 the Welfare Act (art. 6ter) provides for a prior declaration of works made under art. 30bis of the Act of 27 June 1969, electronically to RSZ, while arts. 45 to 47 still word a separate notice","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-54e4f87b862630a24c939b9b","quote":"Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"10. Vermoedelijk maximumaantal werknemers op de bouwplaats"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"11. Gepland aantal ondernemingen en zelfstandigen op de"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"12. Identificatie van de reeds geselecteerde ondernemingen"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"8. Vermoedelijke datum van aanvang der werkzaamheden op de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-812995b097f33e6cce53d502","quote":"2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"Inwerkingtreding : 27-01-2005>"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-d3b004e1ab151490adc1c667","quote":"vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid."},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-d3b004e1ab151490adc1c667","quote":"Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan."},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-d3b004e1ab151490adc1c667","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>"},{"id":"e23","sourceId":"welfare-act-1996","passageId":"p-e2ec9ad838dd4c69a257e8b2","quote":"(1)<W 2013-12-08/07, art. 4, 026; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers\nbij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische\nweg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde\nRijksdienst."},{"id":"e25","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-85f26ca7ca897d3fea272a0f","quote":"Wanneer het werken betreft op een tijdelijke of mobiele bouwplaats of asbestverwijderingswerken betreft dan moet de aangifte tenminste 15 kalenderdagen voor aanvang van de werken gebeuren."}],"actor":{"text":"Execution management (bouwdirectie belast met de uitvoering); with several, each one that first carries out activities on the site.","evidenceIds":["e1","e4"]},"action":{"text":"Gives prior notice before the site opens for every site where art. 26 § 1 works are carried out with a total duration of more than five working days, and every site whose presumed size meets art. 26 § 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The notice goes to the official responsible for supervising labour safety and contains at least the annex II data, including the presumed start date, duration, maximum number of workers, planned number of undertakings and self-employed persons, and the undertakings already selected.","evidenceIds":["e6","e16","e13","e14","e15"]},{"text":"Declaration of works to RSZ: since 1 January 2014 art. 6ter of the Welfare Act of 4 August 1996 makes the works meant in art. 30bis of the Act of 27 June 1969 subject to a prior declaration made in accordance with art. 30bis and its implementing decrees, and the separate prior notice in art. 21, 2° of the Welfare Act was repealed on the same date. The contractor, or the person treated as the contractor, sends the information electronically to RSZ (royal decree of 27 December 2007, art. 30, § 1). Arts. 45 to 47 were not reworded in the archived text and still name the labour-safety official as the addressee; no archived legal text says expressly that the declaration to RSZ replaces that notice.","evidenceIds":["e20","e21","e22","e23","e24","e6"]}],"exceptions":[{"text":"For unforeseen and urgent works, or where the time between receiving the order and starting does not allow the 15-day term, a communication to the same official by a suitable means, at the latest on the day works start, replaces the prior notice; it has the same annex II data and a copy is posted on site at the latest that day.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"At least 15 calendar days before the works start on site; a copy posted visibly at a place easily accessible to staff at least 10 calendar days before the works start.","evidenceIds":["e5","e7"]},{"text":"RSZ guidance (not law): for works on a temporary or mobile construction site the declaration of works is made at least 15 calendar days before the works start.","evidenceIds":["e25"]}],"quantities":[{"text":"More than 5 working days (art. 26 § 1 works); 15 and 10 calendar days.","evidenceIds":["e2","e5","e7"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned (annex II items 11-12 in the second package, the rest in the first) passages p-ebbae33986fe27251a586b60 (art. 46) and p-b06044e98c13158106d3f079 (art. 47, second part); context passages p-b8ea87726c4f20cd0f5d49b5 (art. 45), p-54e4f87b862630a24c939b9b (art. 47, start) and p-e6cbc79bc1407d213b786a00 (annex II items 1 to 10). Assigned passage p-e0d77b090b8c33697bdc9024 (annex II items 11-12, with the start of annex III) is cited for those items.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Filing route: that the declaration of works to RSZ also serves as the notice of arts. 45 to 47 is not settled by the archived legal texts. The website of FOD WASO, checked on 24 December 2026 and not archived, says that the declarations under the social-security and well-being rules are now made through the RSZ application. The declaration of works and its exemptions for small contracts are not stated here; whether an art. 45 site can fall under such an exemption was not analysed. See lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6 (single declaration), lk-267340fe-3146-4f8f-91cf-41c97bdad85f (who declares) and lk-9b7519fb-0ca3-4803-9a2d-834b0406800b (aim of the bill). Settle the filing route with the regulatory register before any feature.","For Flie: from planned start date, duration and crew size, Flie could show the office a reminder of the 15- and 10-day dates; it must not claim that a notice was filed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e17","e18","e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 45, Art. 46, Art. 47, annex II. Art. 26, §§ 1 and 2, to which Art. 45 refers for the sites concerned, has parts that were reworded from 27 January 2005."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-94ad8a63-4a81-46ca-8477-2859624c323b

- inputSha256: `31cd91201b49f92c866bd8030824118bd3868a9e7f34220b91523c3f8e78eec8`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (context), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (cited), procurement-execution-rules-2013/p-94cd42a1a71ea52b01e0aabf (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94ad8a63-4a81-46ca-8477-2859624c323b","kind":"obligation","title":"Royal decree of 14 January 2013, art. 12/2: the contracting authority may check exclusion grounds for the contractor's direct subcontractors (and further down the chain), and must check the direct subcontractors without delay in fraud-sensitive contracts at or above the European thresholds; it requests replacement of a subcontractor found in an exclusion ground of arts. 67 or 68 of the Act, and may do so for art. 69; the contractor has fifteen days from the report to show replacement; failure to replace is penalised at 0.2 percent of the initial contract amount per day, capped at EUR 5,000 or EUR 10,000 per day","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"In de loop van de uitvoering mag slechts"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"het oorspronkelijke opdrachtbedrag"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"loopt tot en met de dag waarop aan de inbreuk een einde is gesteld."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"gelijk is aan of hoger is dan 10.000.000 euro."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht in een fraudegevoelige sector:"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e27","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e28","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e29","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen."}],"actor":{"text":"The contracting authority of a public contract (checks exclusion grounds and requests replacement) and the contractor (replaces the subcontractor or has it replaced).","evidenceIds":["e1","e2"]},"action":{"text":"The contracting authority may check whether the contractor's direct subcontractors are in an exclusion ground of arts. 67 to 69 of the Act, and may check subcontractors further down the chain. It requests that the contractor replace a subcontractor found in an exclusion ground of arts. 67 or 68 of the Act (for subcontractors further down the chain: take the measures needed to replace it or have it replaced); for an optional exclusion ground of art. 69 it may do the same, and the contractor is then equally bound. The finding and request are recorded in a report sent to the contractor.","evidenceIds":["e1","e2","e3","e7","e5"]},"conditions":[{"text":"In a contract in a fraud-sensitive sector whose estimated value equals or exceeds the European publication thresholds, the authority must carry out the check of the contractor's direct subcontractors (§ 1, first paragraph) without delay once the subcontractor data of art. 12/1 have been provided. The check of subcontractors further down the chain stays optional (§ 2).","evidenceIds":["e4","e1","e7"]},{"text":"A contract in a fraud-sensitive sector is defined in art. 2, 25° of the same decree as (a) a works contract, or (b) a services contract for the activities referred to in art. 35/1 of the Act of 12 April 1965 on the protection of wages that fall within the joint and several liability for wage debts; every public works contract is therefore one in a fraud-sensitive sector. Art. 2, 25° was inserted by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e21","e22","e23","e24"]}],"exceptions":[{"text":"During the fifteen-day period, proof may still be given that the subcontractor's tax or social debts have been regularised.","evidenceIds":["e6"]},{"text":"A subcontractor in an exclusion situation may prove that the measures it has taken suffice to show its reliability despite the exclusion ground; it may also regularise its social and tax debts, but only once during performance. This paragraph does not apply to contracts under the defence and security Act.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"The contractor has fifteen days from the date the report is sent to show that the subcontractor has been replaced. For direct subcontractors (§ 1) the period may be shortened under art. 44, § 2, third paragraph; § 2, on subcontractors further down the chain, sets the same fifteen days but does not provide for shortening.","evidenceIds":["e5","e12","e29"]},{"text":"The daily penalty runs from the fifteenth day after the date of the registered sending, or of an electronic sending that equally guarantees the exact date, referred to in art. 44, up to and including the day the breach ends.","evidenceIds":["e15","e16"]},{"text":"Art. 12/2 was inserted by royal decree of 22 June 2017, in force 30 June 2017; the base 'initial contract amount' was set by royal decree of 15 April 2018, in force 28 April 2018.","evidenceIds":["e19","e20"]}],"quantities":[{"text":"Without prejudice to ex officio measures, any breach of the duty to replace, or of the duty to take the measures needed for replacement further down the chain, gives rise to a daily penalty of 0.2 percent of the initial contract amount, capped at EUR 5,000 per day for a contract whose initial amount is below EUR 10,000,000 and at EUR 10,000 per day for one of EUR 10,000,000 or more.","evidenceIds":["e13","e14","e17","e18"]}],"limitations":["LR5 improvement 2026-12-10: added the definition of a contract in a fraud-sensitive sector from art. 2, 25° of the same decree (passage p-4189327186275384cdffaeff) as a condition: any works contract, or a services contract for the activities of art. 35/1 of the Act of 12 April 1965.","Split from lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2 (LR5 improvement 2026-12-10, review package lp-788601829000ddb756548a6a). The original record held arts. 12/2, 12/3 and 13 of the royal decree of 14 January 2013 as one bundle with different actors and consequences; it stays as history and its earlier review binds only that original. This record states art. 12/2 (exclusion check, replacement and the replacement penalty) only.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The exclusion grounds themselves (arts. 67 to 69 of the Public Procurement Act of 17 June 2016, art. 63 of the royal decree on defence and security) and art. 44 § 2 are not stated here. The text also gives corrective measures within the fifteen-day period unless the contract documents require subcontractor data in the European single procurement document (UEA) under art. 12/1; that detail was read but not stated as a claim. The penalty cap for contracts below EUR 10,000,000 refers to the 'oorspronkelijke aannemingssom', the other cap and the base to the 'oorspronkelijke opdrachtbedrag'; both are read here as the initial contract amount.","For Flie: Flie does not check exclusion grounds; it may show the company's own recorded subcontractor relationships per site.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2","evidenceIds":["e1","e2","e4","e5","e6"],"note":"Atomic successor: art. 12/2 only (exclusion check, replacement duty and its daily penalty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e25","e26","e27","e28"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 12/2, Art. 2. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording of 30 June 2017 quoted in this record does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9

- inputSha256: `d87f2c81f9e185106410c4b4ab485e90ef7ab91704f439d3a393563a87a21c76`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (cited), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (cited), pc124-travel-cao-binding-2024-09-01/p-e05501551ca4f67864fda369 (context), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (cited), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (cited), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9","kind":"reference","title":"Royal decree of 1 September 2024 (Gazette 7 January 2025) declares generally binding the PC 124 CAO of 26 June 2023 (181686/CO/124) amending the 2019 travel-cost CAO; the agreement is in force from 1 September 2023, generally binding by the decree from 7 January 2024 (art. 32 of the Act of 5 December 1968); its bicycle and mobility-day provisions were replaced in 2026 by the agreement of 5 February 2026 (198496/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e2","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)"},{"id":"e3","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e4","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-48f90d63dc4170dea69a6f19","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)"},{"id":"e5","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"te wijzigen."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c35d901a488c4c48d9861cb4","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e19","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"Artikel 5. Artikel 10, 1e lid van de voormelde"},{"id":"e20","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"voor in totaal 28.500 km of meer, heeft recht op"},{"id":"e21","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e22","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"},{"id":"e23","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"per werkelijk afgelegde kilometer."},{"id":"e24","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"ln afwijldng op het vorige lid is het bedrag van de"},{"id":"e25","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"de collectieve arbeidsovereenkomst nr. 164"},{"id":"e26","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"2023 in de Nationale Arbeidsraad, wanneer dit"},{"id":"e27","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"bedrag hoger zou zijn dan het in vorige lid"},{"id":"e28","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"ln afwijking op het vorige lid, treedt artikel4 van"},{"id":"e29","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e30","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e31","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- wijziging van overeenkomst nummer 156421 van 30/09/2019"},{"id":"e32","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."}],"actor":{"text":"The King (royal decree of 1 September 2024, on the request of PC 124).","evidenceIds":["e1","e10"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 26 June 2023 whose purpose is to amend the travel-cost agreement of 30 September 2019 (156421/CO/124); its annex replaced, from 1 September 2023, the art. 5 § 4 table for workers travelling alone to the site in a company vehicle, art. 6 (bicycle allowance at the CAO no. 164 rate) and art. 10, first paragraph (mobility day from 30,000 km a year). The last two are not the latest wording: the agreement of 5 February 2026 replaced them (see timing).","evidenceIds":["e1","e2","e3","e5","e6","e11","e12","e13","e14","e15"]},"timing":[{"text":"The annexed agreement (registered 21 August 2023) enters into force on 1 September 2023 with the same validity and notice terms as the 2019 agreement it amends.","evidenceIds":["e4","e7","e8"]},{"text":"Decree dated 1 September 2024; Official Gazette of 7 January 2025 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. The agreement entered into force on 1 September 2023 and the decree was published in the Gazette of 7 January 2025, more than one year later, so the general binding effect by this decree runs from 7 January 2024, not from 1 September 2023. From 1 September 2023 to 6 January 2024 the agreement bound the signatory organisations and the employers that are members of them (art. 19 of the Act); whether and from when it bound other PC 124 employers in that period under art. 26 of the Act depends on the date of the notice of deposit published under art. 25, which is not archived, so that position is unknown.","evidenceIds":["e7","e9","e16","e17","e18"]},{"text":"Later replacement by the agreement of 5 February 2026 (198496/CO/124): the mobility day is due from 28,500 km a year from 1 January 2026 (its art. 5), and the bicycle allowance is EUR 0.32 per kilometre actually travelled, or the CAO no. 164 amount if that is higher, from 1 October 2026 (its arts. 4 and 6). It does not replace the art. 5 § 4 table. It binds the signatory organisations and the employers that are members of them from those dates (art. 19 of the Act). No royal decree making it generally binding is archived; for other PC 124 employers art. 26 makes its clauses on individual relations binding fifteen days after the notice of deposit, which stands in the Gazette table of contents of 1 April 2026, so from 16 April 2026 on that count, unless the individual employment contract contains a contrary written clause.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e18","e30","e31","e32","e33","e34","e35"]}],"limitations":["Research package rq-7b0817663e76b89ca8f6344850a5f8bf. Assigned passages cited here: p-e48e5738f9a37663b00c4bf9 (title and preamble), p-e2546be1be955c0f2a6e3c91 (art. 1), p-48f90d63dc4170dea69a6f19 (art. 2 and annex heading), p-f10d37be0057b8e753a4cd24 (annex art. 2) and p-ec08af7588c73f51f927e13e (annex art. 6); p-c35d901a488c4c48d9861cb4 (page footer) is context.","The substantive annex articles (art. 3 table, p-6891b8ffff0f71a68f016629; art. 4 bicycle allowance, p-c9161992e2d90cd627b15edb; art. 5 mobility day, p-764f2e088b03c8b93b717d9d) are already stated from the deposited CAO in existing propositions lk-626f9514-9255-4ffa-bcc1-726b7479ea6b (base amounts 0.1000-0.1261 EUR/km), lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle allowance) and lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day 30,000 km, then 28,500 km); the Gazette annex was compared and matches (including the first band '0 tot 59 km'), so they are not duplicated. The summary of the three amendments in the action is read from those annex passages.","Later amendment: the CAO of 5 February 2026 (198496/CO/124) amends arts. 6 and 10 again (bicycle EUR 0.32/km from 1 October 2026; 28,500 km from 1 January 2026) and, by its art. 3, adds a fourth paragraph to art. 1 of the 2019 agreement: trips to and from the places where scheduled winter trainings are given give rise to travel-cost reimbursement and mobility allowance (deposited text pc124-cao-2026-02-05-travel, p-5b1e1b74edfb9dc667719693); no royal decree making that agreement binding is archived.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 7 January 2024).","The Gazette publication date is taken from the archived page footer, not from the decree text.","For Flie (E3 mileage): the amended company-vehicle table applies to all PC 124 employers by this decree from 7 January 2024 (art. 32 of the Act of 5 December 1968). So did the bicycle allowance and the mobility-day threshold of 30,000 km, until the agreement of 5 February 2026 replaced them (see timing); current rules: lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle) and lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day). From 1 September 2023 to 6 January 2024 the three provisions bound the signatory organisations and their members; whether they bound other PC 124 employers in that period is unknown (the art. 25 deposit notice is not archived).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For an employer that is not a member of a signatory organisation and has a contrary written clause in the individual contract, the archived texts do not settle whether the 2023 wording made binding by this decree continues to apply in 2026."]}
```

## lk-aeab4141-11d3-4367-9a17-29192da1327c

- inputSha256: `240493fb85b735896225e781acf75a7aa308cf80193eaa17c8e0132b005f7998`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c08c2d5735bed063f12ca113 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e62ec8f3e163a3bc368ec3d0 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-850a641e092b883b9cfee188 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-6eb79df602c7bac53e83d817 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9ded36e78378a8a556dcf46b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c4482b64f0342c888313801f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (cited), pc124-travel-cao-binding-2015-04-10/p-c25e6a35afa155fe950f00f5 (context), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas/p-be0b0d189a43f90eb4d943e2 (cited), pc124-cao-2016-02-11-travel-baremas/p-d83b6988f87a543f8cd39f1b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (context), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-aeab4141-11d3-4367-9a17-29192da1327c","kind":"reference","title":"PC 124 mobility scales A and B annexed to the 2011 agreement, valid from 1 February 2011 and 1 February 2012 (historical: art. 30 and its annexes were replaced from 1 July 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"Barema A. Arbeiders die met de trein reizen"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"(geldig vanaf 1 februari 2011)"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"150 82,00 12,2700"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"Barema B. Arbeiders die zich met andere"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug)."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"(geldig vanaf 1 februari 2012)"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"150 82,00 13,0500"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-410d04a0d55473da687e6bcd","quote":"(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)"},{"id":"e10","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-be0b0d189a43f90eb4d943e2","quote":"(valable à partir du / geldig vanaf 01.02.2016)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e21","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e22","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e23","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e36","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e37","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"},{"id":"e38","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR."},{"id":"e39","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012"},{"id":"e40","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;"},{"id":"e41","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e42","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e43","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e44","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e45","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"}],"actor":{"text":"PC 124 employers applying the Art. 30 travel-cost reimbursement and mobility allowance.","evidenceIds":["e1","e4"]},"action":{"text":"HISTORICAL scales (2011 text, until 30 June 2014; see timing): annexes 1-4 set the weekly train-ticket reimbursement and daily mobility allowance (scale A) and the weekly reimbursement and daily passenger/driver mobility allowance (scale B) per kilometre band. Do not use the amounts as current.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For scale B the actual total daily distance is the round-trip total (e.g. 10 km = 5 km out and 5 km back).","evidenceIds":["e5"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site. For the driver of staff, see the next exception.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e29","e30","e31","e32","e33","e34"]},{"text":"Driver of staff from 1 July 2014 to 30 April 2020 (art. 5 of the 2014 agreement, kept in force by art. 12, § 4, of the 2019 agreement): the same corrected mobility allowance, EUR 0.1316 per kilometre actually travelled from the first kilometre, for the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer (see lk-37729e04-d652-4635-9d60-c67f5b99ee87; EUR 0.1579 since 1 May 2020: lk-5c6e3d64-05e7-47b7-a494-1af97f74784c).","evidenceIds":["e35","e36","e37","e40","e41","e42"]}],"timing":[{"text":"Annex 1-2 scales valid from 1 February 2011; Annex 3-4 scales valid from 1 February 2012. Art. 30, § 5, raises the mobility allowance per kilometre already from 1 January 2012, one month before the date printed on annexes 3 and 4 (train EUR 0.0818 to 0.0870; driver of staff EUR 0.1237 to 0.1316; the distance bands for other own means likewise).","evidenceIds":["e2","e6","e8","e38","e39","e30"]},{"text":"General binding effect of the scales: The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e17","e18","e15","e16","e19"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement annexes new scales A and B valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e11","e12","e13","e14","e15","e16"]},{"text":"Scales valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124). That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e10","e20","e21","e22","e23","e15","e16","e19"]},{"text":"The 2014 agreement and the scales annexed to it and to its amendment of 2016 are history too: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e43","e44","e45","e15","e16"]}],"quantities":[{"text":"Historical example (scale A, 150 km): weekly train-ticket amount 82.00 EUR and daily mobility allowance 12.2700 EUR (2011) and 13.0500 EUR (2012), consistent with 0.0818 and 0.0870 EUR/km x 150.","evidenceIds":["e3","e7"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Table rows were extracted from HTML and column alignment was inferred; verify against the Belgisch Staatsblad image. Art. 37 (social peace clause until 31 December 2012) shares passage p-c08c2d5735bed063f12ca113 and was not proposed as it does not concern workforce management.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current scales are those issued under the PC 124 travel agreement of 30 September 2019; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a; the 2019 per-km base amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419 and the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). The 2014 scales (valid from 1 July 2014) and the 2016 scales (valid from 1 February 2016; pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) are cited only to date the replacement; their rows are not compared with the 2011 and 2012 tables. General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentences of art. 30, § 5, and of art. 5 of the 2014 agreement tie the mobility allowance to that minimum; neither text settles the relation expressly.","Under art. 30, § 4, of the 2011 text the reimbursement amounts of scales A and B are adapted at every change of the rail tariffs, in a document deposited each time. Whether other scales applied between 1 February 2012 and 30 June 2014 was not established; none is cited here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-01","evidenceIds":["e2"],"note":"Date printed on annexes 1 and 2; annexes 3 and 4 are valid from 1 February 2012. This is the start under the agreement itself; general binding force runs from 11 October 2011 at the earliest (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e14"],"note":"Exclusive. Art. 11 of the agreement of 12 June 2014 replaces chapter 15 of the 2011 agreement, with its annexed scales, from 1 July 2014."},"verifiedOn":"2026-12-24"}}
```

## lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc

- inputSha256: `68e8c776c404ba19efbc1ae702dc2a6ce066feeb710595188a7febb7bff324b6`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), temporary-work-act-1987-recopy-2026-12/p-1aeb5583bec4e4a40371c13e (context), temporary-work-act-1987-recopy-2026-12/p-5375cf025f5b74b0a17111d1 (cited), temporary-work-act-1987-recopy-2026-12/p-3a607250f2490c6e0d10905e (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (context), nar-cao-108-temporary-work-coordinated/p-07745834d80db2585e6e447c (context), nar-cao-108-temporary-work-coordinated/p-83e7bb4183404f362af8d978 (cited), nar-cao-108-temporary-work-coordinated/p-6059781f1cb375367acfefac (context), nar-cao-108-temporary-work-coordinated/p-bf774832422e915526fe33ab (context), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (cited), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc","kind":"definition","title":"Temporary Work Act art. 1: temporary work means replacing a permanent worker, a temporary increase in work, exceptional work or (via an agency) filling a vacancy for permanent hire; replacing workers suspended for economic reasons or bad weather is excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd"},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e15","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e16","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is."},{"id":"e17","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;"},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:"},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-83e7bb4183404f362af8d978","quote":"De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-\nkrachten worden verricht"},{"id":"e21","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0bb63667885595a02d36714a","quote":"De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten\nvan de Europese Commissie"}],"actor":{"text":"Employers hiring temporary workers directly and users of temporary agency workers.","evidenceIds":["e1","e2"]},"action":{"text":"Temporary work is work under an employment contract to replace a permanent worker, meet a temporary increase in work or perform exceptional work (only the work on the list of § 4, see the conditions); agency work also qualifies when it aims at filling a vacancy with the intention that the user hires the agency worker permanently for that post. Art. 1 also lets artistic performances or works paid by wage for an occasional employer or user be temporary work (§ 6), and employment in a regionally recognised employment trajectory under an agency contract, after prior notice, for six months renewable by six (§ 7); § 5bis leaves the procedure, duration and numbers for the vacancy-filling reason to a generally binding National Labour Council agreement.","evidenceIds":["e1","e2","e10","e11","e12","e13","e16"]},"conditions":[{"text":"Replacing a permanent worker covers the temporary replacement of a worker whose contract is suspended, but not a suspension for lack of work for economic reasons or for bad weather; of a worker whose contract has ended; of a person with public-law status who does not or only partly exercises the function; and of a worker who reduced working time under art. 102 of the Recovery Act of 22 January 1985, where the change was not agreed for an indefinite time.","evidenceIds":["e3","e7","e8","e9"]},{"text":"A replacement temporary worker must belong to the same occupational category (only blue-collar or white-collar).","evidenceIds":["e4","e5"]},{"text":"Exceptional work is not any unusual job: it means only the work named in a generally binding collective agreement of the National Labour Council, or named by the King where the Act of 5 December 1968 on collective agreements and joint committees does not apply (§ 4). The list is in art. 6 of agreement no. 108: it covers only listed work outside the employer's ordinary activities, for at most three months (lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6). For agency workers, art. 14 adds work in certain training and guidance projects, and art. 18 has its own rules for the services of the European Commission.","evidenceIds":["e16","e18","e19","e20","e21"]},{"text":"The procedure and the duration for replacing a worker whose contract has ended (by dismissal or otherwise), a temporary increase in work and strike or lock-out cases are set by a generally binding collective agreement of the National Labour Council.","evidenceIds":["e6","e17"]}],"timing":[{"text":"The Act entered into force on 30 August 1987; the archived consolidated text is updated to 1 June 2026.","evidenceIds":["e14","e15"]}],"limitations":["Read in the archived Dutch consolidation of the Act of 24 July 1987 (Justel, updated to 1 June 2026). Implementing royal decrees, including those for §§ 6 and 7, and case law were not read.","Agreement no. 108 is read in the National Labour Council's coordinated text (with no. 108/2 of 24 July 2018), not in the Gazette publication of the royal decree that makes it generally binding, which is not archived.","Rules of other instruments have their own records: the ban during temporary unemployment (lk-9d60611f-e0dc-492d-9e4f-2109e5797208) and after a collective dismissal (lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce) in PC 124; the PC 124 bar on workers dismissed in the previous 12 months (lk-58f62193-c9f4-47ed-8873-368de4650e07); the three cases in which PC 124 allows agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5); the ban on general sector prohibitions in art. 23 of the Act (lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f); and National Labour Council agreement no. 108 (lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-d159d78d-d242-44a5-999f-c713f03bc7b4, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e).","The Joint Committee 322 agreement of 10 December 2001 is archived only as a scan without a text layer, so its bearing on these rules is not recorded.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the definition of temporary work in art. 1 of the Act.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the definition of temporary work in art. 1 of the Act."}]}
```

## lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8

- inputSha256: `b90f9d927df4fba2ce38eac978a5771d3fa7d84702349f25978ce60f3d325898`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (cited), presence-registration-act-2013-12-08/p-542d885a357180b4099052f8 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (cited), programme-act-2026/p-47597634d45b168bbc6e784a (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), chamber-doc-53-3053-001/p-6c74bc426594fc00257ceb62 (context), chamber-doc-53-3053-001/p-85c2dba64e4410dc3f6f2e86 (cited), chamber-doc-53-3053-001/p-c9ca07d7a9c79f450a1c3afc (context), crossroads-bank-act-1990/p-bf4489c7011e5998a7f46771 (context), crossroads-bank-act-1990/p-923336ecdba68614dac745ca (cited), crossroads-bank-act-1990/p-756c86bcce5309649e34d3af (context), crossroads-bank-act-1990/p-f92747c30196c8f94e13b995 (context), crossroads-bank-act-1990/p-65cf43b42dce6b5a74844cfd (cited), crossroads-bank-act-1990/p-7da0fc406f359e95c19444d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8","kind":"reference","title":"Welfare Act art. 31septies, first paragraph, wording until 31 December 2026: social inspectors and social-security institutions may consult, exchange and use the presence-registration data, with prior authorisation of the social-security section of the sectoral committee (the text still names this committee, although the article that governed it was repealed from 10 September 2018)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten."},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden \"een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:\n1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024."},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-85c2dba64e4410dc3f6f2e86","quote":"droits pour les inspecteurs sociaux et les institutions de"},{"id":"e10","sourceId":"crossroads-bank-act-1990","passageId":"p-923336ecdba68614dac745ca","quote":"<Opgeheven bij W 2018-09-05/01, art. 29, 040; Inwerkingtreding : 10-09-2018>"},{"id":"e11","sourceId":"crossroads-bank-act-1990","passageId":"p-65cf43b42dce6b5a74844cfd","quote":"HOOFDSTUK VI. [1 - De kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité]1"}],"actor":{"text":"Social inspectors and social-security institutions.","evidenceIds":["e1"]},"action":{"text":"May consult the data in the registration system, exchange them among themselves and use them to carry out the tasks the law assigns to them.","evidenceIds":["e1"]},"conditions":[{"text":"Prior authorisation of the social-security section of the sectoral committee of social security and of health referred to in art. 37 of the Act of 15 January 1990. This is the wording of art. 31septies until 31 December 2026, but art. 37 of the Act of 15 January 1990 was repealed from 10 September 2018 (Act of 5 September 2018, art. 29), and chapter VI of that Act now concerns the social security and health chamber of the information security committee. No archived text read says how the condition applied between that date and 1 January 2027.","evidenceIds":["e1","e10","e11"]},{"text":"Explanatory memorandum (preparatory, not law): the right is tied to the tasks the inspectors have as supervising officials.","evidenceIds":["e9"]}],"exceptions":[{"text":"Since 1 January 2024 at the latest (art. 48), this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (cleaning and maintenance under that Act; art. 47).","evidenceIds":["e7","e8"]}],"timing":[{"text":"In force from 1 April 2014; the condition is replaced from 1 January 2027.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-20919dea-8500-4819-9a2e-71005602170c, which joined rules with different periods. This record holds the access of inspectors and social-security institutions under the old condition. The original keeps its text and history.","The original record quoted the 2013 bill (Chamber DOC 53 3053/001); this record quotes the adopted Act of 8 December 2013, art. 12. The memorandum presents this access as a right of the inspectors and institutions tied to their supervisory tasks (e9, preparatory, not law).","The replacing wording (prior deliberation of the social security and health chamber of the information security committee, from 1 January 2027) is held by lk-d952d541-6347-4755-81a0-72dac444becd. The Act of 5 September 2018 itself is not archived; its transitional rules, including whether earlier authorisations stayed valid and whether the chamber already took the committee's place for art. 31septies, were not read.","The article applies without prejudice to art. 14 of the Act of 15 January 1990 on the Crossroads Bank for Social Security.","For Flie: this governs access by the authorities, not a company's access to registrations.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-20919dea-8500-4819-9a2e-71005602170c","evidenceIds":["e1","e9"],"note":"This record holds the access of inspectors and social-security institutions under the old condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e2","e3"],"note":"Art. 16, 2°, of the Act of 8 December 2013: arts. 6 to 14 enter into force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e6"],"note":"Exclusive. Art. 128 of the Programme Act of 30 May 2026 replaces the condition; the royal decree of 16 September 2026, art. 8, sets 1 January 2027. The access itself continues under the new condition."},"verifiedOn":"2026-12-24"}}
```

## lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a

- inputSha256: `b81a9c6e61eca1ffb16569888876726ac1c8ceef39c7eb841c699598aa95a19c`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-af86fce8790174f8a89b647a (context), procurement-execution-rules-2013/p-9656dc660c20914187b804f8 (cited), procurement-execution-rules-2013/p-1b2002b20fb1dea971c759f1 (cited), procurement-execution-rules-2013/p-00f5172e3ae390226685ef6b (context), procurement-execution-rules-2013/p-4ad888300261b8e484c3f437 (cited), procurement-execution-rules-2013/p-08df42e75f1d25dcdc55350b (context), procurement-execution-rules-2013/p-f9ccf6a71aa8d888c875406b (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a","kind":"definition","title":"Public works, counting an execution period in working days (royal decree of 14 January 2013, art. 76 §§ 4-5, with the Report to the King): not counted as working days are Saturdays (except those the contractor worked or should have worked under the site's distribution of working time), Sundays and public holidays, paid annual holidays and compensatory rest days set by royal decree or a generally binding collective agreement, and days on which, as accepted by the contracting authority, work was or would have been impossible for at least four hours because of bad weather or its consequences; a period in calendar days, weeks, months or dates counts every day, but if it is at most eighty days the mandatory holiday period falling within it is deemed excluded","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"Wanneer de uitvoeringstermijn in werkdagen is bepaald, worden als zodanig niet beschouwd :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"de zaterdagen behalve deze waarop de aannemer heeft of had moeten werken omwille van de verdeling van de arbeidsduur op de bouwplaats;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"de zondagen en wettelijke feestdagen;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald bij koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"het werken wegens ongunstige weersomstandigheden of de gevolgen ervan gedurende ten minste vier uren onmogelijk was of zou zijn geweest."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"Indien de uitvoeringstermijn van de opdracht evenwel om economische redenen niet in werkdagen is uitgedrukt maar in dagen, weken, maanden of jaren, of van de ene datum tot de andere of tegen een bepaalde einddatum, worden alle dagen zonder onderscheid in deze termijn gerekend."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"Zo de oorspronkelijke uitvoeringstermijn in dit geval de tachtig dagen niet overschrijdt, is de verplichte vakantieperiode verondersteld niet in deze uitvoeringstermijn te zijn begrepen, voor zover deze vakantieperiode tijdens de uitvoeringstermijn plaatsvindt."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"Indien de aannemer buiten de bij wet gestelde perken moet werken, laat hij de [2 aanbesteder]2 over de werkelijkheid van deze toestand oordelen en vraagt hij daarvoor bij de bevoegde overheden de nodige toelatingen aan."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-4ad888300261b8e484c3f437","quote":"dient rekening te houden met de sluitingsperiode van de onderneming van de aannemer voor de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen die op reglementaire wijze of in een algemeen bindende collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-4ad888300261b8e484c3f437","quote":"Indien de opdrachtdocumenten dit vereisen, worden deze periodes vermeld en bewezen in de offerte of worden zij, zodra zij bekend zijn, onmiddellijk aan de aanbestedende overheid medegedeeld."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-4ad888300261b8e484c3f437","quote":"De vierde paragraaf bevat de berekeningsmodaliteiten van de uitvoeringstermijn die uitgedrukt is in werk- of in kalenderdagen."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-1b2002b20fb1dea971c759f1","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"}],"actor":{"text":"The contracting authority and the contractor of a public works contract, when counting the execution period.","evidenceIds":["e1"]},"action":{"text":"Count only working days in a period expressed in working days, leaving out Saturdays (except those on which the contractor worked or should have worked because of the site's distribution of working time), Sundays, public holidays, paid annual holidays, compensatory rest days and bad-weather days accepted by the authority; count all days in a period expressed otherwise.","evidenceIds":["e1","e2","e3","e4","e5","e6","e11"]},"conditions":[{"text":"A bad-weather day counts only if the contracting authority accepts that work was, or would have been, impossible for at least four hours because of bad weather or its consequences.","evidenceIds":["e5"]},{"text":"The Report to the King says, in its comment on § 2 (setting the start date), that the contracting authority must take account of the closure of the contractor's undertaking for paid annual holidays and compensatory rest days; if the contract documents require it, these periods are stated and proven in the tender or communicated to the authority as soon as known. The Report does not say this about the count of working days, and the operative art. 76 does not contain the sentence.","evidenceIds":["e9","e10"]},{"text":"If the contractor has to work beyond the legal limits (of working time), it lets the authority judge the reality of the situation and requests the necessary permits from the competent authorities.","evidenceIds":["e8"]}],"exceptions":[{"text":"For a period expressed in calendar days, weeks, months, years or dates, every day counts; if the original period is at most eighty days, the mandatory holiday period is deemed not included when it falls within it.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Bad-weather threshold: work impossible for at least four hours on the day.","evidenceIds":["e5"]},{"text":"Calendar-period holiday rule applies when the original period does not exceed eighty days.","evidenceIds":["e7"]}],"limitations":["Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075; assigned passages p-4ad888300261b8e484c3f437, Report to the King) and rq-417718a736298188739fce89596fa219 (P1-074; assigned passages p-9656dc660c20914187b804f8, operative article). P1-074 proposed art. 76 as a whole (§§ 1-5) separately; on 2026-12-09 its §§ 4-5 part was merged into this proposition and that file was removed. The start-of-works rules of §§ 1-3 are in lk-d40665f3-a040-437d-a65b-93d4e8a15f80.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","'Wettelijke feestdagen', the dates of the construction sector's annual holiday and compensatory rest days (PC 124 collective agreements) and the meaning of 'bij wet gestelde perken' were not verified in this batch.","The bad-weather day here is a contractual counting rule accepted by the contracting authority; it is distinct from temporary unemployment for bad weather under social security law.","For Flie: this is close to Flie's data: per-site daily records of weather interruptions, Saturday work, public holidays and company closure days could support a working-day count for the office, shown as the company's own count until the contracting authority accepts the bad-weather days; whether a day counts is the authority's decision, and Flie must not present its count as the official one. The four-hour weather test here is a procurement rule, distinct from temporary unemployment for bad weather.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 76. An earlier wording may have applied before this date. First application, unverified: the amending royal decree of 22 June 2017 is not archived. Art. 161 and Art. 161/1 extend only Art. 38/1, Art. 38/2 and Art. 38/19 to contracts published, or for which tenders were invited, before 30 June 2017. This suggests that this wording applies only to contracts published or put out to tender from that date, and that older contracts keep the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f

- inputSha256: `d873b8cf1b2190a00460ac3ba045c71283a3ccc08193061a32ae7b3f6ad45514`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-e1d37975438d494a64903b0d (context), procurement-execution-rules-2013/p-dc37f398313443a9e9d179f2 (cited), procurement-execution-rules-2013/p-5344b71735999c5cb7bc0646 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context), procurement-execution-rules-2013/p-5d0dd56cba9c451936a16f36 (context), procurement-execution-rules-2013/p-e34f00c94cddc8257f2d8ef5 (cited), procurement-execution-rules-2013/p-019367955a9243a888bd8666 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f","kind":"obligation","title":"Royal decree of 14 January 2013, art. 44: the contractor of a public contract is in default when performance does not follow the contract documents, does not progress so as to finish on the set dates, or ignores validly given written orders; shortcomings are recorded in a report sent at once by registered or equivalent dated electronic sending; the contractor remedies them without delay and may send its defence within fifteen days of sending, silence counting as acknowledgement; in those cases the period is shortened to a period the authority sets, no less than five working days for serious wage-payment failures and two working days for employing illegally staying third-country nationals; default exposes the contractor to the measures of arts. 45 to 49, 85 to 88, 123, 124, 154 and 155","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De opdrachtnemer wordt voor de uitvoering van de opdracht geacht in gebreke te zijn :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"wanneer de prestaties niet uitgevoerd worden volgens de voorschriften bepaald in de opdrachtdocumenten;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"wanneer de prestaties niet zodanig vorderen dat zij op de vastgestelde data volledig kunnen worden voltooid;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"wanneer hij de geldig gegeven schriftelijke bevelen van de [2 aanbesteder]2 niet naleeft."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"worden in een proces-verbaal vastgesteld, waarvan onmiddellijk een afschrift aan de opdrachtnemer wordt verzonden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De opdrachtnemer dient zonder ver wijl zijn tekortkomingen te her stellen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Hij kan aan de aanbesteder zijn verweer middelen doen gelden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Dit verweer moet hij verzenden binnen de vijftien dagen volgend op de datum van verzending van het proces-verbaal. Zijn stil zwijgen na die termijn geldt als een erkenning van de vastgestelde feiten."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"op zwaarwichtige wijze tekort is geschoten in zijn verplichting om zijn werknemers tijdig het loon te betalen waarop deze recht hebben"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De ingekorte termijn mag evenwel niet korter zijn dan vijf werkdagen indien het een zwaarwichtige tekortkoming op het vlak van de uitbetaling van het loon betreft, en twee werkdagen"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"maatregelen bepaald in de artikelen 45 tot 49, 85 tot 88, 123, 124, 154 en 155."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"<KB 2017-06-22/01, art. 23, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-e34f00c94cddc8257f2d8ef5","quote":"9; 12/2; 12/3; 45; 67; 30; 32; 38/12; 44; 161; 161/1"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Hetzelfde geldt wanneer de aanbesteder vaststelt of er kennis van heeft dat de opdrachtnemer of een onderaannemer in de onderaannemingsketen"}],"actor":{"text":"Contractor (opdrachtnemer) of a public contract; the contracting authority (aanbesteder) records the shortcomings.","evidenceIds":["e1","e5"]},"action":{"text":"All shortcomings, including non-compliance with the authority's orders, are recorded in a report (proces-verbaal), a copy of which is sent to the contractor at once by registered sending or by electronic sending that equally guarantees the exact date; the contractor must remedy its shortcomings without delay and may send its defence by the same means.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"The contractor is in default when the performance does not follow the rules of the contract documents, when, at any time, it does not progress so that it can be fully completed on the set dates, or when the contractor does not comply with validly given written orders of the authority.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Shortcomings expose the contractor to sanctions by one or more of the measures of arts. 45 to 49, 85 to 88, 123, 124, 154 and 155.","evidenceIds":["e12"]}],"exceptions":[{"text":"Where the authority is informed under art. 49/1 of the Social Penal Code that the contractor or a subcontractor in the chain seriously failed to pay its employees their wages on time, or finds or has knowledge that one of them employs illegally staying third-country nationals, it shortens the fifteen-day defence period to a period it sets.","evidenceIds":["e9","e10","e11","e17"]}],"timing":[{"text":"Defence within fifteen days of the date the report was sent; silence after that period counts as acknowledgement of the facts found; a shortened period may not be less than five working days for a serious wage-payment failure or two working days for employing illegally staying third-country nationals.","evidenceIds":["e8","e11"]}],"quantities":[{"text":"Fifteen days; at least five working days (wages) or two working days (illegal residence) where shortened.","evidenceIds":["e8","e11"]}],"limitations":["Split from lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 44 only (default, report and defence), now including the § 3 exposure to further measures.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: Flie never reports wage or residence matters to an authority; the company's payroll and identity checks remain outside Flie's claims.","The archived text prints 'zonder ver wijl' and 'her stellen' with stray spaces; the quote keeps them. § 2 in this wording results from the royal decree of 22 June 2017 (in force 30 June 2017).","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): title corrected from 'the authority may shorten' to 'the period is shortened to a period the authority sets': art. 44 § 2, third paragraph ('wordt ... teruggebracht tot een door de aanbesteder te bepalen termijn') makes the reduction mandatory on those triggers and leaves only its length to the authority. Claims unchanged."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32","evidenceIds":["e1","e5","e6","e8","e9","e11"],"note":"Atomic successor: art. 44 only (default, report, remedy and defence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e13","e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 44. An earlier wording may have applied before this date. First application, unverified: the amending royal decree of 22 June 2017 is not archived. Art. 161 and Art. 161/1 extend only Art. 38/1, Art. 38/2 and Art. 38/19 to contracts published, or for which tenders were invited, before 30 June 2017. This suggests that this wording applies only to contracts published or put out to tender from that date, and that older contracts keep the earlier rules. The amendment list of the archived copy also names Art. 44 for the royal decree of 15 April 2018, but the Dutch text of the article shows no mark for it. That decree is not archived; that it changed only the French text of § 2 is unverified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ea5cea5f-95d7-4333-8c60-11acd4743d89

- inputSha256: `3d10a67624fe9f08451f196859ebda43de7a514e7d2cb5217b7288446d606550`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-14a03fda7d9a74a4cb1b8277 (context), social-penal-code-2010/p-c63ce8e5dfff20fd10536aa3 (cited), social-penal-code-2010/p-1dfb05b9d6901aeac6ccbb7a (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea5cea5f-95d7-4333-8c60-11acd4743d89","kind":"prohibition","title":"Social Penal Code, article 138: work beyond eight hours a day or 40 hours a week in breach of the Labour Act (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"1° een werknemer of een jeugdige werknemer meer dan acht uur per dag of meer dan 40 uur per week werk"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"heeft doen of laten verrichten of die de kortere maximumduur bepaald door de wet of door een bij koninklijk"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"2° wanneer hij zich bevindt in een hypothese waarin de wet de overschrijding van de dagelijkse duur van acht"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"3° nalaat de werknemer of de jeugdige werknemer de inhaalrust toe te kennen waarin de wet voorziet bij"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"(1)<W 2022-04-01/08, art. 5, 052; Inwerkingtreding : 07-05-2022>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"de arbeidswet van 16 maart 1971 [1 ...]1 :"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for having, in breach of the Labour Act of 16 March 1971, a worker or young worker work more than eight hours a day or 40 hours a week, or beyond a shorter maximum set by law or by a collective agreement made binding by royal decree.","evidenceIds":["e1","e2","e3","e9"]},"conditions":[{"text":"Also covered, again only in breach of the Labour Act: exceeding the limits that apply where the law allows the eight-hour day or 40-hour week to be exceeded, and not granting the compensatory rest the law provides.","evidenceIds":["e4","e5","e9"]}],"timing":[{"text":"One amendment by the Act of 1 April 2022 is in force from 7 May 2022 (which words it changed was not mapped).","evidenceIds":["e7"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-c63ce8e5dfff20fd10536aa3).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The applicable PC 124 limits and exceptions are in the Labour Act and sector agreements, not here. Flie relevance: Flie time records may warn an office user when recorded time exceeds limits the company configured; Flie must not block a worker on this basis.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 138."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f57c7b27-1a52-407c-95ed-b40401ed2c64

- inputSha256: `f747f414260300c2006c2ac622a097e26e61f99bd9751bebf47712cefd37d322`
- dependencyDigests: `{}`
- passages: pc124-rest-days-cao-binding-2023-01-08/p-6dbf8a6cb566fd52ddf2abdf (context), pc124-rest-days-cao-binding-2023-01-08/p-2cd41ea6651679bd205a73b9 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e3c7890ddb4115af8cd290cf (context), pc124-rest-days-cao-binding-2023-01-08/p-58bdec29b8a4fd7e2f51dab1 (cited), pc124-rest-days-cao-binding-2023-01-08/p-558d216e861e8ce1106c92aa (context), pc124-rest-days-cao-binding-2023-01-08/p-a5301d39faeb2e6bc04fcb3a (context), pc124-rest-days-cao-binding-2023-01-08/p-01a6df808098f09f4262bf61 (cited), pc124-rest-days-cao-binding-2023-01-08/p-42f807f7a2d75532492c81a0 (cited), pc124-rest-days-cao-binding-2023-01-08/p-72d14e79719655567263bf72 (cited), pc124-rest-days-cao-binding-2023-01-08/p-297db637ccc0df0b8babec5b (cited), pc124-rest-days-cao-binding-2023-01-08/p-7c740ec3080198cabd2441b1 (context), pc124-rest-days-cao-binding-2023-01-08/p-342bb18537113dcc2fb44b32 (context), pc124-rest-days-cao-binding-2023-01-08/p-07d9da8d6258c5e262f38e65 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e695ef4865e27bd2e32724ae (context), pc124-rest-days-cao-binding-2023-01-08/p-ae09644461bf83570ee8fc84 (context), pc124-rest-days-cao-binding-2023-01-08/p-21bfdc48681caaa5b53b6484 (cited), pc124-rest-days-cao-binding-2023-01-08/p-49cec96c331f9804de8a421e (context), pc124-rest-days-cao-binding-2023-01-08/p-202b79592648a452fdb85218 (context), pc124-rest-days-cao-binding-2023-01-08/p-b1b22c0b2c2d435922c11db8 (cited), pc124-rest-days-cao-binding-2023-01-08/p-7e81e4218f917906475b0f05 (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f57c7b27-1a52-407c-95ed-b40401ed2c64","kind":"financial","title":"PC 124 collective rest days 2023-2026 (until 31 December 2026) (CAO 10 February 2022 art. 5 §§ 1-2, made binding 8 January 2023): rest days suspend the contract and give a flat daily allowance (unemployment benefit plus Constructiv supplement) paid at Constructiv's expense, not by the employer (flexi-job workers excluded by a sector agreement from 1 July 2026, binding effect partly open, see exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-2cd41ea6651679bd205a73b9","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022"},{"id":"e2","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-58bdec29b8a4fd7e2f51dab1","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten"},{"id":"e3","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-01a6df808098f09f4262bf61","quote":"De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijkse forfaitaire vergoeding die gelijk is aan de werkloosheidsuitkering"},{"id":"e4","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-01a6df808098f09f4262bf61","quote":"vermeerderd met de aanvullende werkloosheidsuitkering die door Constructiv wordt toegekend."},{"id":"e5","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"Deze vergoeding valt ten laste van Constructiv"},{"id":"e6","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"wordt betaald door de organisaties die deze collectieve arbeidsovereenkomst ondertekenen en door de patronale dienst"},{"id":"e7","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"aan de arbeiders die op datum van de rustdag door een arbeidsovereenkomst gebonden zijn aan een bij artikel 1 bedoelde werkgever."},{"id":"e8","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-72d14e79719655567263bf72","quote":"In afwijking op § 2, heeft een arbeider recht op een vergoeding voor bepaalde rustdagen die zich situeren buiten de duurtijd van zijn arbeidsovereenkomst"},{"id":"e9","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-297db637ccc0df0b8babec5b","quote":"Deze vergoeding wordt pro rata temporis toegekend aan de arbeiders die verbonden zijn geweest voor een bepaalde tijd van minstens 3 maanden"},{"id":"e10","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-07d9da8d6258c5e262f38e65","quote":"In afwijking op artikel 5 bepaalt dit hoofdstuk :"},{"id":"e11","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-21bfdc48681caaa5b53b6484","quote":"Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e12","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-b1b22c0b2c2d435922c11db8","quote":"vordert Constructiv bij de werkgevers een forfaitair bedrag van 60 EUR terug voor elke rustdag waarvoor de arbeider de vergoeding heeft ontvangen"},{"id":"e13","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e14","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e18","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par\novereenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par"}],"actor":{"text":"PC 124 manual workers (including agency workers placed with a PC 124 undertaking) on the collective rest days of art. 2 of the CAO of 10 February 2022, and their employers.","evidenceIds":["e2","e3"]},"action":{"text":"The rest days suspend the performance of the employment contract; instead of wages the worker receives a flat daily allowance equal to the unemployment benefit plus the supplementary unemployment allowance granted by Constructiv. The allowance is charged to Constructiv and paid by the signatory (union) organisations and Constructiv's employers' service.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Paid to workers who, on the date of the rest day, are bound by an employment contract to a PC 124 employer.","evidenceIds":["e7"]},{"text":"The CAO was declared generally binding by royal decree of 8 January 2023, so it applies to all PC 124 employers, not only members of the signatory organisations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 5 § 3: a worker dismissed (other than for urgent reasons) within 60 days before the main period and still fully unemployed at its start is paid for certain rest days outside the contract (see proposition lk-91adaa61-07cf-4029-bf50-627f393d7fb1).","evidenceIds":["e8"]},{"text":"Art. 5 § 4: pro rata allowance for former fixed-term workers of at least 3 months who are involuntarily fully unemployed (see proposition lk-e4935b41-bd25-46f4-a681-9963ef3d87ff).","evidenceIds":["e9"]},{"text":"Chapter IV (arts. 9-14) derogates from art. 5 for workers with at least 75 days of economic temporary unemployment in the reference period (pro rata amount) and provides recovery of EUR 60 per paid rest day from employers when the worker had at least 50 such days (see propositions lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a and lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1).","evidenceIds":["e10","e12"]},{"text":"Flexi-job workers, from 1 July 2026: workers employed by a PC 124 undertaking under a flexi-job contract are excluded from all sectoral subsistence-security benefits (art. 6, second paragraph, of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, in force from 1 July 2026 to 30 June 2027 under its art. 8; it replaces the agreement of 16 July 2026, whose art. 6 had the same clause). The rest-day allowance is charged to Constructiv, the sector's subsistence-security fund, so under that agreement they do not receive it for the rest days of December 2026; that the allowance is such a benefit is a reading, because art. 6 does not name it. The flexi-job agreement does not say what applies to these workers on the rest days instead. No royal decree making it generally binding is archived: it binds the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968); whether it also binds other PC 124 employers is an open question (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, row 9; see lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab).","evidenceIds":["e13","e14","e20","e15","e16","e17","e18","e19","e5"]}],"timing":[{"text":"Fixed-term CAO in force from 1 January 2023 to 31 December 2026.","evidenceIds":["e11"]}],"limitations":["Research package rq-85207679932cbb5027e63c9c3b131fda (assigned passage p-297db637ccc0df0b8babec5b, art. 5 § 4, cited here only as an exception). Art. 5 §§ 1-3 (p-01a6df808098f09f4262bf61, p-42f807f7a2d75532492c81a0, p-72d14e79719655567263bf72), art. 9, art. 1 and art. 15 of the annexed CAO and art. 1 of the royal decree are context passages of the same archived Gazette text.","Source: royal decree of 8 January 2023 declaring generally binding the PC 124 CAO of 10 February 2022 on working-time reduction (172954/CO/124), Official Gazette of 30 March 2023 (Numac 2022034349), with the CAO annexed. The royal decree is legislation; the annexed CAO remains a collective agreement whose generally binding effect comes from the decree. The decree's text states no start date of its own; under art. 32 of the Act of 5 December 1968 the binding effect follows the agreement's entry into force, at most one year before publication. As the decree was published on 30 March 2023, that limit (30 March 2022) lies before the start of the agreement, so the binding effect covers the whole term (general rule in lk-3c96b801-afdb-44a2-b792-8c48a0704b56). The deposited CAO (pc124-cao-2022-02-10-rest-days) has the same wording for art. 5 §§ 1-2; no existing proposition covered these two paragraphs.","Art. 5 § 5 (added by the CAO of 28 October 2025, made binding by royal decree of 5 March 2026, archived as pc124-rest-days-cao-binding-2026-03-05) lets Constructiv's management committee set the allowance modalities for special cases (change of employer, agency workers) where the 2026 regime A and B days differ.","The amount of the allowance depends on the unemployment benefit and on Constructiv's supplementary allowance scales (for 2025-2027 see the CAO of 5 February 2026 on supplementary unemployment allowances, art. 7); no amount is stated in this article. The statutory rest days under royal decree no. 213 are paid on the same model (royal decree no. 213 art. 5, context only).","For Flie: on PC 124 collective rest days the employer pays no wage; time records should show the day as a sector rest day (suspension), not as paid leave or absence. Payroll codes (DmfA code 12 per art. 10, 2°) should come from the payroll provider.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For the rest days of 2027 and 2028 see the agreement of 2 July 2026 (lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426); its allowance rules are not stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 15 of the agreement: in force on 1 January 2023."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-fe18a541-36b3-48e0-8188-5f2ab590fd72

- inputSha256: `9da9db33f2e28574e81ecd72f30a6cdf585f84ec4cf4db58ebaf1c4a85a94232`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-a62226d995e5bcd1326f8c34 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (context), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (cited), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (cited), pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe18a541-36b3-48e0-8188-5f2ab590fd72","kind":"financial","title":"PC 124 mobility allowance rates per kilometre (historical: 2011 text, 1 January 2011 to 30 June 2014; its 2012 rates were kept by the 2014 agreement until 30 November 2019 and for the driver of staff until 30 April 2020)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"0 tot 59 km 0,0485 EUR 0,0516 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"260 km en meer 0,0680 EUR 0,0723 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"0 tot 59 km 0,0516 EUR"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"260 km en meer 0,0723 EUR"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-84ef1c28f35ee93a2936a3f2","quote":"ontvangt de mobiliteitsvergoeding \"chauffeur\" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt."},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-84ef1c28f35ee93a2936a3f2","quote":"De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding \"passagier\"."},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e28","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e29","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e30","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e31","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;"},{"id":"e32","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e33","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e34","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-43f9ce0dcb244d3b48eab490","quote":"mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de"},{"id":"e35","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"o tot 59 km € 0,0619 o à 59 km € 0,0619"},{"id":"e36","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-614438400750d4ea88618e54","quote":"260 km en meer € 0,0868 260 km et plus € 0,0868"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (2011 text, until 30 June 2014; see timing for the later agreements): had to pay the mobility allowance for all actually travelled kilometres once the 10 km minimum distance was reached (for the driver of staff, from the first kilometre: see conditions). Do not use the rates as current: the current amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419 and, for the driver of staff, lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e1"]},"conditions":[{"text":"Train: daily amount = rate x kilometres on the train ticket.","evidenceIds":["e2"]},{"text":"Other own means: daily amount = base rate (by actual total daily distance band) x total actually travelled kilometres.","evidenceIds":["e3","e4","e5"]},{"text":"A worker transporting staff outside working hours in an employer vehicle receives a corrected mobility allowance per actually travelled km from the first km; above 2 hours travel per trip there are two drivers. The driver receives the driver's allowance for the whole trip, including the part driven alone; a driver who carries no staff receives the passenger allowance. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e6","e7","e25","e26","e27"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 the 2011 amounts bound all PC 124 employers through the decree only from 11 October 2011 at the earliest. Before that date they bound the signatory organisations and their member employers (art. 19); their effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e22","e23","e17","e18","e24"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 5 of the 2014 agreement keeps the 10 km condition and the 2012 rates: 0.0870 EUR per km for train travel, 0.0516 EUR (0 to 59 km) to 0.0723 EUR (260 km and more) for other means, and 0.1316 EUR per km for a worker driving staff. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. From 1 July 2014 a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 (art. 6 of 123377/CO/124).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"End of these rates: the 2014 agreement applied until 30 November 2019. The agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2), with higher rates for other own means and the same EUR 0.0870 for train travel. It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019. For the driver of staff its art. 12, § 4, kept EUR 0.1316 per kilometre in force until the royal decree raising the ceiling of the mobility allowance to EUR 0.1579 entered into force on 1 May 2020.","evidenceIds":["e28","e29","e30","e17","e18","e31","e32","e33","e34","e35","e36"]}],"quantities":[{"text":"Train: 0.0818 EUR/km, 0.0870 EUR/km from 1 January 2012 (historical).","evidenceIds":["e2"]},{"text":"Other means: from 0.0485/0.0516 EUR/km (0-59 km) to 0.0680/0.0723 EUR/km (260 km and more), 2011/2012 amounts (historical).","evidenceIds":["e4","e5"]},{"text":"Driver transporting staff: 0.1237 EUR/km, 0.1316 EUR/km from 1 January 2012 (historical).","evidenceIds":["e6"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Historical text only; do not use as the current rule. The current rule is art. 5 of the PC 124 travel agreement of 30 September 2019: 10 km condition and 2019 base amounts in lk-110377b1-8485-4e3d-a7bd-856be708a419, driver amounts in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-4c0758e1-a6d5-407f-b86e-24cff272902b and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b; daily amounts in force from 1 February 2026 (union copy, secondary) in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-b8a1565d-56d8-401f-b010-ab69549d513a. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date.","The two exceptions in art. 30, § 3, of the 2011 text (train travel; from 1 January 2012, travel from home to a mobile site with own means at the employer's request) are exceptions to the under-10-km exemption for the reimbursement of travel costs only ('Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten', p-150b85320014a83cf4898dfc); on the text they do not lift the 10 km minimum for the mobility allowance, so they are not recorded as exceptions here and are recorded in lk-8b66ad3e-e77a-4eea-9afc-831601c0d947."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e22"],"note":"Art. 35: the agreement of 13 October 2011 is in force from 1 January 2011. This is the start under the agreement itself; general binding force runs from 11 October 2011 at the earliest (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e16"],"note":"Exclusive. Art. 11 of the agreement of 12 June 2014 replaces chapter 15 of the 2011 agreement from 1 July 2014. The 2014 agreement kept the 2012 rates; they ended on 30 November 2019 and, for the driver of staff, on 30 April 2020 (see timing)."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### rsz-royal-decree-1969 p-0189465e4133c72be59aba2c (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 33.(§ 1. De Rijksdienst voor sociale zekerheid kent aan iedere bijdrageplichtige werkgever een inschrijvingsnummer toe dat hem wordt meegedeeld binnen acht dagen volgend op de verzending van de ter post aangetekende aanvraag.) <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
(§ 2.) De werkgever bezorgt het in artikel 21 van de wet bedoelde aangifteformulier aan de Rijksdienst voor maatschappelijke zekerheid uiterlijk de laatste dag van de maand na elk kalenderkwartaal, waarop de aangifte betrekking heeft. <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
De erkende sociale secretariaten van werkgevers beschikken over een termijn van [1 veertien]1 werkdagen te rekenen van het verstrijken van de in het eerste lid bepaalde termijn om de Rijksdienst voor maatschappelijke zekerheid de aangiften van hun aangeslotenen te doen geworden. ([2 De Federale Overheidsdienst Beleid en Ondersteuning]2 beschikt over eenzelfde termijn van [1 veertien]1 werkdagen om de Rijksdienst voor maatschappelijke zekerheid de aangifte betreffende het door zijn bemiddeling betaalde overheidspersoneel, te doen geworden.) <KB 5-02-1979, art. 1>
De werkgever moet (vijf jaar) lang een afschrift van zijn aangiften bewaren. <KB 1996-12-20/31, art. 2, 067; Inwerkingtreding : 01-07-1996>
(De werkgever moet de Rijksdienst voor sociale zekerheid inlichten overeenkomstig artikel 21bis van de wet uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld.) <KB 2000-07-20/47, art. 1, 093; Inwerkingtreding : 01-10-2000>
----------
(1)<KB 2012-07-02/01, art. 1, 156; Inwerkingtreding : 01-06-2012>
(2)<KB 2026-04-14/05, art. 4, 259; Inwerkingtreding : 02-05-2026>
```

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34.Het bedrag van de bijdragen is door de werkgever aan de Rijksdienst voor maatschappelijke zekerheid verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december.
[1 [4 De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal.]4 Voor het eerste, tweede en derde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde verschuldigde voorschot gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. Voor het vierde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde te betalen voorschot gelijk aan respectievelijk, 30, 35 en 15 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. [3 [4 Als de bedoelde werkgever geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of de werkgever geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of de betrokken werkgever geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4,]4 is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand. Deze som van 450 euro]3 is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels moeten worden meegedeeld. Wanneer het bedrag van de percentages berekend ten aanzien van de verschuldigde bijdrage van het overeenstemmende kwartaal van het vorige kalenderjaar, het bedrag van de percentages van de vermoedelijke bijdragen van het lopende kwartaal overschrijdt, kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen, onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is.]1
(Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken de bedragen van [1 [5 4.000,00]5 euro]1 en [3 450 euro]3, bedoeld bij het vorige lid, aanpassen. De nieuwe, aldus vastgestelde bedragen, worden in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.) [5 Het bedrag van de voorschotten bedoeld in de voorgaande leden wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]5 <KB 1994-07-25/39, art. 1, 056; Inwerkingtreding : 01-10-1994>
(Vierde lid opgeheven) <KB 2005-10-14/39, art. 1, 125; Inwerkingtreding : 01-10-2005>
(lid opgeheven) <KB 1993-01-25/31, art. 1, 048; Inwerkingtreding : 01-01-1993>
De bijdragen die voor het verstreken kwartaal verschuldigd zijn, alsook het saldo van die bijdragen, wanneer het een bij het tweede lid beoogde werkgever betreft, dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald [7 , of, als de werkgever een provinciaal of plaatselijk bestuur is, voor wie de betaling van het saldo via automatische inning wordt geregeld, uiterlijk de laatste dag van de tweede maand na dit kwartaal]7.
De erkende sociale secretariaten van werkgevers beschikken over een termijn van zes werkdagen, te rekenen van het verstrijken van de bij het tweede lid beoogde termijnen, en van [2 veertien]2 werkdagen, te rekenen van het verstrijken van [1 de bij het vierde lid beoogde termijnen, om de Rijksdienst]1 voor maatschappelijke zekerheid de bijdragen te doen geworden die zij binnen die termijnen van hun aangeslotenen hebben bekomen.
[6 De erkende sociale secretariaten beschikken over een termijn tot 24 april 2020 om de bijdragen die zij van hun aangeslotenen hebben ontvangen voor het derde voorschot voor het eerste kwartaal 2020 van hun aangeslotenen hebben ontvangen, aan de Rijksdienst voor Sociale Zekerheid door te storten.]6
----------
(1)<KB 2010-01-22/02, art. 1, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-07-02/01, art. 2, 156; Inwerkingtreding : 01-06-2012>
(3)<KB 2013-03-20/06, art. 1, 158; Inwerkingtreding : 01-04-2013>
(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>
(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>
(6)<KB 2020-04-09/09, art. 1, 209; Inwerkingtreding : 20-03-2020>
(7)<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>
```

### rsz-royal-decree-1969 p-8f327d75a41e1d939a376f21 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34bis.[1 § 1. In afwijking van artikel 34, is de werkgever, die ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde [2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
§ 2. De werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf, die procentuele voorschotten verschuldigd is in toepassing van artikel 34, is bovenop deze procentuele voorschotten gehouden een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
[3 § 2/1. Het bedrag van de voorschotten bedoeld in de voorgaande paragrafen wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]3
§ 3. Indien betalingen worden ontvangen zowel in het kader van procentuele als van forfaitaire voorschotten, worden deze prioritair toegerekend op de procentuele voorschotten.]1
----------
(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>
(3)<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>
```

### rsz-royal-decree-1969 p-9a4cf5427c1de6606bdf70f0 (context by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34ter.[1 § 1. [2 In afwijking van artikel 34 is het provinciaal of plaatselijk bestuur aan de Rijksdienst voor Sociale Zekerheid het bedrag van de bijdragen, waarvan de berekeningsbasis vóór het eerste kwartaal van 2022 ligt, verschuldigd op de vervaldatum vermeld in de maandelijkse factuur.]2
§ 2. [2 In afwijking van artikel 34, kan de voornoemde Rijksdienst, voor de voorschotten die voor de kwartalen van het jaar 2022 verschuldigd zijn, en voor zover het provinciaal of plaatselijk bestuur geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4, de maandelijkse voorschotten voor dat jaar vastleggen op basis van de geraamde bijdragen voor het lopende jaar.]2]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 2, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2022-01-26/02, art. 2, 226; Inwerkingtreding : 01-01-2022>
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cernent in de betonmolen . . . . . 12,5
Behandeling van los cement wanneer er geen spe- ciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-882fa18d3cbeb63fe9f2c651 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
B. Lijst der hinderlijke of lastige werken
Toe te kennen loonbijslag (pct.)
Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4
Werk van de kalorifugeurs wanneer zij los glasvvol gebruiken . . . . . 5
Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10
Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15
Bestratingwerken . . . . . 10
Uitblazen van bestratingsvoegen met samengeperste lucht . . . . . 10
Aanleggen van wegenasfalt : voor de bestuurders van de afwerkmachine, de aanstampers, de harkers en de walsbestuurders . . . . . 10
Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25
Het werken met een thermische lans :
- buiten . . . . . 25
- binnen . . . . . 50
Werken in samengeperste lucht :
Druk van :
0 tot 1.250 g/cm2 . . . . . 50
1.251 tot 2.000 g/cm2 . . . . . 100
2.001 tot 2.500 g/cm2 . . . . . 200
2.501 tot 3.000 g/cm2 . . . . . 300
De volgende prestaties worden van de arbeiders gevraagd :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5a5776d92f1fffe336215e5b (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden.
Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3fe03841ddcede5f989af9e3 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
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
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
ciment ........................................................................................................ 12,5
24702 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-
ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5
Imprégnation des bois par trempage avec des produits nocifs et/ou Impregneren van hout door bevochtiging met schadelijke producten
façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15
Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers.
couvreurs.
Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25
Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25
Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25
Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze
au contact de matières organiques en décomposition, à l’influence du blootgesteld is aan aanrakingen met in ontbinding verkerende organi-
feu, de l’eau, des radiations radioactives, des marais, de la boue, des sche stoffen, aan de uitwerkselen van vuur, water, radioactieve
usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,
les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in
ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25
Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen
réparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;
émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-
rieur ............................................................................................................. 100 gum ............................................................................................................ 100
B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken
Supplément de salaires à accorder p.c. Toe te kennen loonbijslag pct.
Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve
ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4
Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5
vrac .................................................................................................................. 5
Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de
pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10
Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van
moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15
Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10
Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10
Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-
finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10
Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs
occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25
Travail à la lance thermique : Werken met een thermische lans :
- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50
Travail dans l’air comprimé : Werken in samengeperste lucht :
Pression de : Druk van :
2
- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50
2
- 1 251 à 2 000 g/cm ........................................................................... 100 - 1 251 tot 2 000 g/cm2 ......................................................................... 100
- 2 001 à 2 500 g/cm2 ........................................................................... 200 - 2 001 tot 2 500 g/cm2 ......................................................................... 200
2
- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300
Les prestations réclamées des ouvriers sont les suivantes : De volgende prestaties worden van de arbeiders gevraagd :
Pression de : Druk van :
- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;
- 1 251 à 2 000 g/cm2 : 4 équipes de 6 heures; - 1 251 tot 2 000 g/cm2 : 4 ploegen van 6 uur;
2
- 2 001 à 2 500 g/cm : 6 équipes de 4 heures; - 2 001 tot 2 500 g/cm2 : 6 ploegen van 4 uur;
- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur.
Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,
doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden.
III. Cumul des suppléments de salaires pour travaux spéciaux III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de
articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen.
Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de
travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-
conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct.
normal. van het normale loon overschrijdt.
Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de
ce genre de prestations que ces suppléments de salaire sont uniquement bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd
dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd.
effectués.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24703
CHAPITRE III. — Travail en équipes successives HOOFDSTUK III. — Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
- meer dan 10 meters in de ruimte . . . . . 10
- meer dan 15 meters in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich tenminste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meters hoog voorzover de arbeiders zich bevinden op hangladers, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### procurement-execution-rules-2013 p-0f7eb757a5509d7280571874 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12.[1 § 1. De opdrachtnemer blijft aansprakelijk ten opzichte van de aanbesteder wanneer hij de uitvoering van zijn verbintenissen geheel of gedeeltelijk aan derden toevertrouwt. De aanbesteder heeft geen enkele contractuele band met die derden.
§ 2. In volgende gevallen doet de opdrachtnemer verplicht een beroep op een of meerdere vooraf bepaalde onderaannemer(s):
1° wanneer de opdrachtnemer voor zijn kwalitatieve selectie in verband met de criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, gebruik heeft gemaakt van de draag kracht van vooraf bepaalde onderaannemers overeen komstig artikel 73, § 1, van het koninklijk besluit klassieke sectoren, artikel 72 van het koninklijk besluit speciale sectoren of artikel 79 van het koninklijk besluit defensie en veiligheid, al naargelang ;
2° wanneer de aanbesteder het inzetten van bepaalde onderaannemers oplegt aan de opdrachtnemer.
Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder.
Enkel in het in het eerste lid, onder 2°, bedoelde geval, staat de aanbesteder in voor de financiële en economische draagkracht en de technische en beroepsbekwaamheid van de betreffende onderaannemer(s).
§ 3. Wanneer de opdrachtnemer bepaalde onderaannemers in zijn offerte heeft voorgedragen overeenkomstig artikel 74 van het koninklijk besluit klassieke sectoren, artikel 73 van het koninklijk besluit speciale sectoren of artikel 140 van het koninklijk besluit defensie en veiligheid, al naargelang, kan de eerstgenoemde, wanneer hij in de uitvoering gebruik maakt van onderaanneming, daarbij in principe alleen beroep doen op de betreffende voorgedragen onderaannemers, tenzij wanneer hij de toestemming van de aanbesteder verkrijgt tot het inzetten van een andere onderaannemer.
Het eerste lid is niet van toepassing in het geval waarbij de aanbesteder, overeenkomstig artikel 12/2, zou hebben verzocht om vervanging van de betreffende onderaannemer(s) omdat deze zich in een uitsluitingsgrond bevind(en)t.
§ 4. Wanneer het om een overheidsopdracht voor werken gaat verwijst de aanbesteder in de opdrachtdocumenten naar de rechtstreekse vordering van de onderaannemer conform artikel 1798 van het Burgerlijk Wetboek.]1
----------
(1)<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-49626168acd18c7d4c043347 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b)

```text
Art. 12/1. [1 Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming, die bij de uitvoering van de werken of het verrichten van de diensten betrokken zijn, voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd.
De opdrachtnemer is tijdens de volledige looptijd van de in het eerste lid bedoelde opdrachten gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers die hij nadien bij de uitvoering van deze werken of verlening van deze diensten zal betrekken.
In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument, hierna UEA genoemd. In dat geval moet het UEA volledig worden ingevuld en alle informatie omtrent de betreffende onderaannemer bevatten, overeenkomstig het bepaalde in de uitvoeringsverordening nr. 2016/7 van de Commissie van 5 januari 2016 houdende een standaardformulier voor het UEA.
Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b)

```text
Art. 12/2.[1 § 1. De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn als bedoeld in de artikelen 67 tot 69 van de wet of in artikel 63 van het koninklijk besluit defensie en veiligheid. De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden.
In afwijking van het eerste lid, wanneer het een opdracht in een fraudegevoelige sector betreft waarvan de geraamde waarde gelijk is aan of over hoger dan de drempels voor de Europese bekendmaking, is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd. De in de derde paragraaf bedoelde corrigerende maatregelen mogen eveneens nog worden aangebracht in de loop van de voormelde termijn van vijftien dagen, tenzij de opdrachtdocumenten opleggen dat de gegevens omtrent de onderaannemers worden verstrekt onder de vorm van het UEA overeenkomstig artikel 12/1, vierde lid, in welk geval de corrigerende maatregelen reeds in het UEA worden aangebracht.
De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44, § 2, derde lid.
§ 2. De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn als bedoeld in de eerste paragraaf, eerste lid. De aanbestedende overheid verzoekt dat de opdrachtnemer de nodige maatregelen neemt teneinde in de vervanging te voorzien van de onderaannemer over wie in het onderzoek een uitsluitingsgrond als bedoeld als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid, aan het licht is gekomen of hierin te laten voorzien. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer tot hetzelfde gehouden.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld, dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende de voormelde termijn van vijftien dagen mogen de in de derde paragraaf bedoelde corrigerende maatregelen nog worden aangebracht en mag het bewijs nog worden geleverd dat de fiscale en sociale schulden werden geregulariseerd.
§ 3. Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond.
De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen. In de loop van de uitvoering mag slechts één keer van deze mogelijkheid gebruik gemaakt worden.
De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.
§ 4. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b)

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

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b)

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

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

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

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-687e9c41fa71a29389a3f9d3 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 160.[1 De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke beëindiging van de diensten, waarvan de modaliteiten zijn vastgelegd in de opdrachtdocumenten. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingsstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het beëindigen van de diensten;
- indien de aanbesteder de factuur vóór het beëindigen van de diensten ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het beëindigen van de diensten.
De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;
2° dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 7. - Slotbepalingen
```

### procurement-execution-rules-2013 p-626479b47b613f99a8d9c3cc (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 161.[1 De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 13, 005; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-c267095f6bf096c5a4676eed (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 161/1. [1 Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<Ingevoegd bij KB 2018-04-15/01, art. 14, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-df08a8fb5b48dfc2a54f97dc (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-94ad8a63-4a81-46ca-8477-2859624c323b, lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 162. De Eerste Minister is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. [1 Bijlage 1. - Lijst van de in artikel 38/7, §1, bedoelde diensten.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 27-06-2017, p. 68375)
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 45, 004; Inwerkingtreding : 30-06-2017>
Art. N2.[1 Bijlage 2.
Inlichtingen die in de aankondiging van een wijziging als bedoeld in artikel 38/19, voor de wijzigingen zoals bepaald in de artikelen 38/1 en 38/2 aan een opdracht waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking bereikt, moeten worden opgenomen
1. Naam, identificatienummer, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de aanbesteder en, indien het een andere dienst betreft, van de dienst waar nadere inlichtingen kunnen worden verkregen.
2. CPV-codes.
3. NUTS-code voor de hoofdlocatie van de werken in het geval van opdrachten voor werken of NUTS-code voor de hoofdplaats van levering of uitvoering voor opdrachten voor leveringen en diensten.
4. Omschrijving van de overheidsopdracht voor en na de wijziging: aard en omvang van de werken, aard en hoeveelheid of waarde van leveringen, aard en omvang van diensten.
5. Indien van toepassing, prijsstijging als gevolg van de wijziging.
6. Omschrijving van de omstandigheden die de wijziging noodzakelijk maakten.
7. Datum van de gunningbeslissing.
8. Indien van toepassing, naam, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de nieuwe opdrachtnemer(s).
9. Vermelding of de opdracht betrekking heeft op een project en/of programma dat met middelen van de Europese Unie wordt gefinancierd.
10. Naam en adres van de toezichtsinstantie en de verhaalinstantie en eventueel de instantie bevoegd voor bemiddelingsprocedures. Preciseringen betreffende de termijn voor beroepsprocedures of, in voorkomend geval, naam, adres, telefoonnummer, fax en e-mailadres van de dienst waar deze inlichtingen kunnen worden verkregen.
11. Datum of data van en verwijzing(en) naar eerdere bekendmakingen in in het Bulletin der Aanbestedingen en/ of het Publicatieblad van de Europese Unie ten aanzien van de opdracht(en) waar deze aankondiging betrekking op heeft.
12. Datum van verzending van de aankondiging.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-b8ea87726c4f20cd0f5d49b5 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de
bouwplaats, wat betreft :
1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,
uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.
2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze
bedoeld in artikel 26, § 2.
Op tijdelijke of mobiele bouwplaatsen waar meerdere bouwdirecties belast met de uitvoering actief zijn, valt de in
het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats
uitvoert.
```

### royal-decree-2001-01-25 p-ebbae33986fe27251a586b60 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken
op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten
minste de in de bijlage II van dit besluit opgesomde gegevens.
Een kopie van de voorafgaande kennisgeving moet zichtbaar op de bouwplaats op een voor het personeel
gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de
werken.
```

### royal-decree-2001-01-25 p-54e4f87b862630a24c939b9b (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de
opdracht en de datum van de effectieve aanvang der werken niet toelaat om de kennisgeving binnen de door
```

### royal-decree-2001-01-25 p-b06044e98c13158106d3f079 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan
de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van
de werken bij wijze van een geschikt middel.
Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel
gemakkelijk toegankelijke plaats, ten laatste de dag zelf van het begin van de werken.
De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit.
Onderafdeling III. - De overdracht, de terbeschikkingstelling en de opvraging van het postinterventiedossier.
```

### royal-decree-2001-01-25 p-396facc136866264919b5af9 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 48. Teneinde de nieuwe eigenaar inzonderheid toe te laten zijn toekomstige verplichtingen als
opdrachtgever van eventuele latere werken aan het bouwwerk uit te oefenen, overhandigt de persoon of
overhandigen de personen, die, bij elke gehele of gedeeltelijke overdracht van het bouwwerk, het bouwwerk
afstaan of overdragen, het postinterventiedossier aan de nieuwe eigenaar.
Deze overhandiging wordt in de akte die de overdracht bevestigt, opgetekend.
(In de gevallen van een overdracht van een bouwwerk of een deel ervan op het ogenblik dat de tijdelijke of
mobiele bouwplaats voor dit bouwwerk nog niet beëindigd is, wordt in de akte die de overdracht bevestigt,
vermeld dat de persoon die het bouwwerk afstaat of overdraagt, zich ertoe verbindt het postinterventiedossier
aan de nieuwe eigenaar te overhandigen, zodra de voorlopige oplevering, of bij ontstentenis, de oplevering van
het bouwwerk heeft plaats gehad.) <KB 2006-03-22/45, art. 5, 006; Inwerkingtreding : 22-04-2006>
Tevens houdt elke eigenaar van het geheel of een gedeelte van het bouwwerk een exemplaar van het
postinterventiedossier ter beschikking van elke persoon die hierin als opdrachtgever van latere werken aan het
bouwwerk mag optreden, inzonderheid, een huurder.
```

### royal-decree-2001-01-25 p-8fe690d4d0eedaf156ac250f (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de identificatie van de gebruikte materialen.
Deel D.
Samenstelling van de coördinatiestructuur gedefinieerd in artikel 3, 9°.
De coördinatiestructuur is samengesteld uit :
1° de opdrachtgever of zijn vertegenwoordiger;
2° de coordinator-verwezenlijking;
3° de aanwezige aannemers of hun vertegenwoordigers;
4° de bouwdirectie belast met de uitvoering;
5° de bouwdirectie belast met de controle op de uitvoering;
6° een vertegenwoordiger van elk comité voor preventie en bescherming op het werk, of bij ontstentenis, van
elke syndicale afvaardiging van de op de bouwplaats aanwezige aannemers;
7° indien nodig, de preventieadviseurs van de opdrachtgever en van de op de bouwplaats aanwezige
aannemers;
8° twee vertegenwoordigers van het comité voor Preventie en Bescherming op het werk van de onderneming
van de opdrachtgever, wanneer de tijdelijke of mobiele bouwplaats gelegen is in een instelling of een site waar de
opdrachtgever personeel tewerkstelt en waarvoor hij zulk comité heeft opgericht;
9° iedere andere persoon die door de opdrachtgever wordt uitgenodigd.
```

### royal-decree-2001-01-25 p-e6cbc79bc1407d213b786a00 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
----------
(1)<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>
Art. N2. Bijlage II. - Voorafgaande kennisgeving bedoeld in artikel 45.
1. Datum van de mededeling : ............................................
2. Volledig adres van de bouwplaats : ...................................
3. Opdrachtgever(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
4. Aard van het bouwwerk : ..............................................
5. Bouwdirectie(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
6. Coordinator(en) inzake veiligheid en gezondheid tijdens de
uitwerkingsfase van het ontwerp van het bouwwerk [naam/namen,
adres(sen) en telefoon- en faxnummer(s)] : ...........................
7. Coordinator(en) inzake veiligheid en gezondheid tijdens de
verwezenlijkingsfase van het bouwwerk [naam/namen, adres(sen)
en telefoon- en faxnummer(s)] : ......................................
8. Vermoedelijke datum van aanvang der werkzaamheden op de
bouwplaats : .........................................................
9. Vermoedelijke duur van de werkzaamheden op de bouwplaats : ...........
10. Vermoedelijk maximumaantal werknemers op de bouwplaats : ............
```

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-2ac04420af2993712dc95de3 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
3. Vluchtroutes en nooduitgangen.
3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een
veiligheidszone te voeren.
Pagina 28 van 37 Copyright Belgisch S taatsblad 18-04-2023
3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden
geëvacueerd.
3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de
bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal
personen dat zich aldaar kan ophouden.
3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de
bepalingen betreffende de veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden
aangebracht.
3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen
vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt.
3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een
veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit.
4. Brandmelding en -bestrijding.
4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de
aanwezige uitrusting, de fysische en chemische eigenschappen van de aanwezige stoffen of materialen alsmede
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-e8cb313977550c4d27c88053 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 26. § 1. Ongeacht de voorziene preventiemaatregelen, is het opstellen en bijhouden van een veiligheids- en
gezondheidsplan steeds verplicht voor de tijdelijke of mobiele bouwplaatsen (waarvoor een coördinator-ontwerp
of een coördinator-verwezenlijking moet worden aangesteld en) waar één of meer van de volgende
werkzaamheden uitgevoerd worden : <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
1° werkzaamheden, zoals bedoeld in het tweede lid, die de werknemers aan gevaren van bedelving, wegzinken
of vallen blootstellen, gevaren die bijzonder vergroot worden door de aard van de werkzaamheden of van de
toegepaste procédés of door de omgeving van de arbeidsplaats of de werken;
2° werkzaamheden die de werknemers blootstellen aan chemische of biologische agentia die een bijzonder
risico voor de gezondheid en de veiligheid van de werknemers inhouden;
3° elk werk met ioniserende stralingen waarvoor de aanwijzing van gecontroleerde of bewaakte zones zoals
bepaald in artikel 2 van het koninklijk besluit van 28 februari 1963 houdende algemeen reglement op de
bescherming van de bevolking en van de werknemers tegen het gevaar van de ioniserende stralingen, vereist is;
4° werkzaamheden in de nabijheid van elektrische hoogspanningslijnen of -kabels (of van leidingen onder een
inwendige druk van 15 bar of meer); <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
5° werkzaamheden die de werknemers blootstellen aan een risico op verdrinking;
6° ondergrondse werken en tunnelwerken;
7° werkzaamheden met duikuitrusting;
8° werkzaamheden onder overdruk;
9° werkzaamheden waarbij springstoffen worden gebruikt;
10° werkzaamheden in verband met de montage of demontage van (zware) geprefabriceerde elementen. <KB
```

### royal-decree-2001-01-25 p-812995b097f33e6cce53d502 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
Voor de toepassing van het eerste lid, 1° worden inzonderheid als bijzonder vergrote gevaren beschouwd :
a) het graven van sleuven of putten van meer dan 1,20 m diepte en het werken aan of in deze putten;
b) het werken in de onmiddellijke nabijheid van materialen zoals drijfzand of slib;
c) het werken met een valgevaar van een hoogte van 5 m of meer.
```

### royal-decree-2001-01-25 p-dd0c419931ba278b48d23e00 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
§ 2. (Voor de tijdelijke of mobiele bouwplaatsen waarvoor een coördinator-ontwerp of een coördinator-
verwezenlijking moet worden aangesteld, is het opstellen en het bijhouden van een veiligheids- en
gezondheidsplan bovendien verplicht wanneer de omvang van de bouwplaats van aard is dat :
1° hetzij, de vermoedelijke duur van de werkzaamheden langer is dan dertig werkdagen en waar op één of meer
ogenblikken meer dan twintig werknemers tegelijkertijd aan het werk zijn;
2° hetzij, het vermoedelijke werkvolume groter is dan 500 mandagen.) <KB 2005-01-19/31, art. 20, 004;
Inwerkingtreding : 27-01-2005>
Voor de bepaling van de omvang van tijdelijke of mobiele bouwplaatsen die het voorwerp uitmaken van een
Pagina 11 van 37 Copyright Belgisch S taatsblad 18-04-2023
continue opdracht of van een pakket opdrachten zonder onderling verband, wordt het geheel van de werken die
een onderling verband hebben, als een afzonderlijke tijdelijke of mobiele bouwplaats beschouwd.
```

### royal-decree-2001-01-25 p-88f22802df89078f9b211037 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
§ 3. (Voor de andere tijdelijke of mobiele bouwplaatsen dan deze bedoeld in § 1 en § 2 en waarvoor een
coördinator-ontwerp of een coördinator-verwezenlijking moet worden aangesteld, is het opstellen en bijhouden
van een veiligheids- en gezondheidsplan of een schriftelijke overeenkomst verplicht overeenkomstig de
bepalingen van artikel 27, § 2, respectievelijk artikel 29.) <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-
01-2005>
```

### welfare-act-1996 p-3ab1e924d89b64a881e5081a (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 6bis. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005> Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming.
Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden.
De Koning bepaalt de voorwaarden waaronder en de nadere regels volgens welke de ondernemingen bedoeld in het eerste lid en de werkgevers bedoeld in het tweede lid kunnen erkend worden, wat de technische bekwaamheden waarover men moet beschikken betreft om de werken uit te voeren, de beschermingsmiddelen voor de werknemers, alsook hun vorming en informatie.
De Koning kan, bij besluit overlegd in Ministerraad, de in het eerste en tweede lid bedoelde verplichting uitbreiden tot die gevallen waar het niet correct uitvoeren van zeer gespecialiseerde werkzaamheden aanleiding kan geven tot een ernstig probleem voor de werknemers.
```

### welfare-act-1996 p-d3b004e1ab151490adc1c667 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 6ter. [1 De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>
HOOFDSTUK III. - (Bijzondere bepalingen betreffende tewerkstelling op eenzelfde arbeidsplaats of op aanpalende of naburige arbeidsplaatsen.) <W 2007-06-03/81, art. 86; Inwerkingtreding : 02-08-2007>
```

### welfare-act-1996 p-6df9a80ffa65e9559281e9fc (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 7. <W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007> § 1. Verschillende ondernemingen of instellingen die bedrijvig zijn op eenzelfde arbeidsplaats waar werknemers werken, ongeacht of ze daar al dan niet zelf werknemers tewerkstellen, zijn ertoe gehouden :
1° samen te werken bij de uitvoering van de maatregelen met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk;
2° rekening houdend met de aard van hun werkzaamheden, hun optreden te coördineren met het oog op de bescherming tegen en de preventie van risico's voor het welzijn van de werknemers bij de uitvoering van hun werk;
3° elkaar wederzijds de nodige informatie te geven inzonderheid betreffende, naargelang het geval :
a) de risico's voor het welzijn alsmede de preventiemaatregelen en -activiteiten, voor elk type werkpost en/of elke soort functie en/of elke activiteit voor zover deze informatie relevant is voor de samenwerking of coördinatie;
b) de maatregelen welke zijn genomen voor de eerste hulp, de brandbestrijding en de evacuatie van de werknemers en de aangeduide personen die belast zijn met het in praktijk brengen van deze maatregelen.
§ 2. Verschillende ondernemingen of instellingen die bedrijvig zijn op aanpalende of naburige arbeidsplaatsen, gelegen in eenzelfde onroerend goed met gemeenschappelijke uitrustingen, toegangs-, evacuatie- of reddingsvoorzieningen, werken samen en coördineren hun optreden met betrekking tot het gebruik en desgevallend het beheer van deze uitrustingen en voorzieningen die een invloed kunnen hebben op de veiligheid en de gezondheid van de werknemers die op deze arbeidsplaatsen werken.
§ 3. De Koning kan de wijze waarop de in § 1, 3°, bedoelde informatie wordt verstrekt, bepalen.
Hij kan eveneens de nadere regels bepalen voor de in §§ 1 en 2 bedoelde samenwerking en coördinatie.
§ 4. De bepalingen van dit hoofdstuk zijn niet van toepassing wanneer de bepalingen van hoofdstuk IV of V van toepassing zijn.
HOOFDSTUK IV. - (Bijzondere bepalingen betreffende werkzaamheden uitgevoerd door ondernemingen van buitenaf of door uitzendkrachten.) <W 2004-12-27/30, art. 158, Inwerkingtreding : 01-01-2005>
Afdeling 1. (Werkzaamheden van werkgevers of zelfstandigen van buitenaf.) <W 2007-06-03/81, art. 88; Inwerkingtreding : 02-08-2007>
```

### welfare-act-1996 p-4c4f195cb5b9b3c697127bad (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 20. De opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de uitvoering organiseert de coördinatie van de werkzaamheden van de verschillende aannemers en, in voorkomend geval, van de andere betrokkenen, evenals de samenwerking tussen deze verschillende aannemers, en in voorkomend geval, van de andere betrokkenen met het oog op de veiligheid en gezondheid op de bouwplaats wanneer :
1° zij zich gelijktijdig op de bouwplaats bevinden;
2° zij elkaar op de bouwplaats opvolgen.
De aannemers en, in voorkomend geval, de andere betrokkenen zijn er toe gehouden hun medewerking te verlenen aan deze coördinatie en samenwerking.
```

### welfare-act-1996 p-e2ec9ad838dd4c69a257e8b2 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 21.De opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de uitvoering :
1° stelt een coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk aan, voor een bouwplaats waarop verscheidene aannemers werkzaam zullen zijn;
2° [1 ...]1.
----------
(1)<W 2013-12-08/07, art. 4, 026; Inwerkingtreding : 01-01-2014>
```

### welfare-act-1996 p-7985bb57406b3351fcb0090e (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 22. De coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk heeft inzonderheid als opdracht :
1° de tenuitvoerlegging te coördineren van de algemene beginselen inzake preventie en veiligheid bij de technische of organisatorische keuzen met het oog op de planning van de verschillende werken of werkfasen die tegelijkertijd of na elkaar worden uitgevoerd evenals bij de raming van de duur van de uitvoering van deze verschillende werken of werkfasen;
2° de tenuitvoerlegging te coördineren van de relevante bepalingen om ervoor te zorgen dat de aannemers :
a) de algemene preventiebeginselen en de na te leven beginselen tijdens de verwezenlijking van het bouwwerk bedoeld in de artikelen 4, 5 en 15 coherent toepassen;
b) het veiligheids- en gezondheidsplan bedoeld in artikel 16, 2° toepassen;
3° de eventuele aanpassingen aan te brengen in het veiligheids- en gezondheidsplan bedoeld in artikel 16, 2°, en het dossier bedoeld in artikel 18, 3° of deze te laten aanbrengen naar gelang van de voortgang van de werken en de eventueel daarin aangebrachte wijzigingen;
4° de samenwerking en de coördinatie te organiseren van de aannemers, ook van die welke elkaar op de bouwplaats opvolgen, met het oog op de bescherming van de werknemers en de preventie van ongevallen en van beroepsmatige gezondheidsrisico's, alsmede de wederzijdse informatie;
5° de controle op de juiste toepassing van de werkprocedures te coördineren;
6° de nodige maatregelen te treffen opdat alleen bevoegde personen de bouwplaats kunnen betreden.
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-9e18ba031018c4a426eeaef5 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of
diensten moeten worden uitgevoerd, moet de aannemer of diegene die met hem wordt gelijkgesteld de
inlichtingen bedoeld bij, naar gelang het geval, artikel 30bis, § 7, [2 , van voormelde wet van 27 juni 1969 en bij de
uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische
weg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde
Rijksdienst. Na ontvangst van de inlichtingen deelt de Rijksdienst aan de aannemer of diegene die met hem wordt
gelijkgesteld een identificatienummer mee.]1
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### rsz-catena-chain-declaration-faq p-a7572512d7108cb7dd675f92 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Veelgestelde vragen
```

### rsz-catena-chain-declaration-faq p-85f26ca7ca897d3fea272a0f (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Wie moet een werkmelding doen?
Wanneer moet de aannemer de werken melden?
De aannemer (aannemer die de aangifte doet) op wie de opdrachtgever (bouwheer) een beroep doet om, tegen een prijs, geviseerde werken uit te voeren of te laten uitvoeren moet de werken melden en alle inlichtingen betreffende de bouwplaats, de opdrachtgever en de eventuele onderaannemers verstrekken.
Opmerking: Onder geviseerde werken wordt verstaan de werken die vallen onder het toepassingsgebied van de artikelen 30bis en 30ter van de wet van 27 juni 1969.
De aangifte moet gedaan worden vóór het begin van de werken.
Wanneer het werken betreft op een tijdelijke of mobiele bouwplaats of asbestverwijderingswerken betreft dan moet de aangifte tenminste 15 kalenderdagen voor aanvang van de werken gebeuren. Meld Asbestverwijderingswerken, waarbij werknemers blootgesteld worden aan asbest, ook altijd aan de plaatselijke directie Toezicht op het Welzijn op het Werk. U vindt hun contactgegevens op de pagina Arbeidsinspectie van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg Nieuw venster
Een onderaannemer die op zijn beurt een beroep zal doen op andere onderaannemers moet de aannemer die aangifte doet hiervan voorafgaandelijk in kennis stellen zodat de hoofdaannemer hiervan melding kan doen. Onderaannemers die nog niet gekend zijn op het ogenblik dat de werken gemeld werden en waarop later toch een beroep wordt gedaan, moeten door de aannemer die de aangifte doet toegevoegd worden aan de werkmelding.
Zie ook vraag 2.
Hoe de drempelwaarden berekenen?
De berekening van de drempelwaarden gebeurt op basis van de contracten:
Contract van bepaalde duur (werk voor een specifiek doel) : Bereken of schat het totale bedrag van het contract.
Contract voor onbepaalde tijd (doorlopend werken) : Bereken of schat het bedrag dat jaarlijks wordt gefactureerd.
Uitzondering vanaf 1 januari 2014: werkzaamheden in onroerende staat hoeven niet te worden aangegeven als:
De aannemer geen gebruik maakt van onderaannemers EN
Het totaalbedrag (uitgezonderd BTW) lager is dan €30 000,00
OF
De aannemer doet een beroep op een enkele onderaannemer EN
Het totaalbedrag (uitgezonderd BTW) lager is dan €5 000,00
Indien tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden. Bij het inbrengen van een elektronische aangifte kan aangevinkt worden dat bij de aanvang van de werken het totaalbedrag, BTW niet inbegrepen, lager was dan 30.000 EUR en er geen beroep op onderaanneming was voorzien.
Voorbeelden:
```

### rsz-catena-chain-declaration-faq p-c1c796e0317a5ad8f77d655e (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Contract van onbepaalde duur zonder onderaannemer, jaarlijkse schatting van €25.000 ➔ het drempelbedrag wordt niet bereikt, dus aangifte is niet verplicht;
Contract van onbepaalde duur met onderaannemer, jaarlijkse schatting van €25.000 ➔ het drempelbedrag is bereikt, dus een verklaring is verplicht;
3-jarig contract van bepaalde duur zonder onderaannemer, totale contractwaarde €40.000 ➔ het drempelbedrag is bereikt, dus een verklaring is verplicht.
2 maanden contract van bepaalde duur met twee onderaannemers, totale waarde van het contract is 600 euro ➔ het drempelbedrag is bereikt, dus aangifte is verplicht.
Wanneer moet de bouwpromotor de werken melden?
De bouwpromotor moet de werken melden wanneer hij met de aannemer gelijkgesteld is. Lees aandachtig de interpretatie van §7 alinea 5 a, b, c van art. 30bis van de wet van 27 juni 1969 .pdf - Nieuw venster.
Hoe zit het met buitenlandse aannemers en buitenlandse onderaannemers of werven in het buitenland?
Buitenlandse onderneming
Voor een buitenlandse onderneming die werken uitvoert in België gelden dezelfde regels als voor een Belgisch bedrijf: zij moet ook een werkmelding uitvoeren.
Om werkmeldingen uit te voeren, hebben ook buitenlandse ondernemingen een Belgisch ondernemingsnummer nodig. Buitenlandse firma's die er nog geen hebben, kunnen dit aanvinken in de aangifte. Ze krijgen dan automatisch op het scherm een aanvraagformulier dat ze moeten invullen. De RSZ (initiator van het Belgische ondernemingsnummer) behandelt die aanvraag en kent een nummer toe. Na het toekennen van het ondernemingsnummer kan de buitenlandse ondernemer overgaan tot het melden van de werken.
Buitenlandse onderaannemers
Buitenlandse onderaannemers die de bedoelde werken uitvoeren, moeten ook via de elektronische werfmelding aangegeven worden. Voor Belgische onderaannemers is de invoering van hun ondernemingsnummer verplicht. Voor buitenlandse onderaannemers kan de aangifte gedaan worden met of zonder Belgisch ondernemingsnummer.
Als u aangifte doet zonder Belgisch ondernemingsnummer, dan kunt u het intracommunautair btw-nummer invoeren voor ondernemingen gevestigd in de lidstaten van de EU, en het identificatienummer van het land van oorsprong invoeren voor ondernemingen gevestigd in landen die geen lid zijn van de EU.
Als de buitenlandse onderaannemer niet over een intracommunautair btw-nummer beschikt, moeten alle verplichte gegevens in de elektronische werfmelding ingevoerd worden.
Werf in het buitenland
Werken in het buitenland moeten niet gemeld worden aan de Belgische sociale zekerheid, maar eventueel aan de bevoegde instanties van het betrokken land.
```

### procurement-execution-rules-2013 p-94cd42a1a71ea52b01e0aabf (context by lk-94ad8a63-4a81-46ca-8477-2859624c323b)

```text
Art. 12/3.[1 § 1. Het is verboden voor een onderaannemer om het geheel van de opdracht dat hem werd toegewezen in onderaanneming te geven aan een andere onderaannemer. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de opdracht te behouden.
§ 2. Onverminderd artikel 2, § 3bis, van de wet van 10 april 1990 tot regeling van de private en bijzondere veiligheid, wordt de keten van onderaanneming voor de opdrachten in een fraudegevoelige sector die worden geplaatst door aanbestedende overheden als volgt beperkt:
1° als het een opdracht voor werken betreft die volgens zijn aard in een categorie wordt ingedeeld overeenkomstig artikel 4 van het koninklijk besluit van 26 september 1991 tot vaststelling van bepaalde toepassingsmaatregelen van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken, mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer, de onderaannemer van het tweede niveau en de onderaannemer van het derde niveau;
2° als het een opdracht voor werken betreft die volgens zijn aard in een ondercategorie wordt ingedeeld overeenkomstig artikel 4 van het voormelde koninklijk besluit van 26 september 1991, mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau;
3° als het een opdracht voor diensten betreft in een fraudegevoelige sector mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau.
Onverminderd artikel 78/1 is in de volgende gevallen echter één bijkomend niveau van onderaanneming mogelijk:
1° wanneer zich omstandigheden voordoen die redelijkerwijze niet voorzienbaar waren bij de indiening van de offerte, die niet konden worden ontweken en waarvan de gevolgen niet konden worden verholpen door de ondernemers, niettegenstaande al het nodige daartoe werd gedaan en voor zover deze omstandigheden schriftelijk kenbaar gemaakt worden aan de aanbestedende overheid binnen de dertig dagen nadat ze zich hebben voorgedaan; of
2° mits voorafgaandelijk schriftelijk akkoord van de aanbestedende overheid.
Wanneer het een opdracht van werken betreft en de opdrachtnemer om het in tweede lid, 2°, bedoelde akkoord van de aanbestedende overheid verzoekt, voegt hij een attest toe waaruit blijkt dat de betreffende onderaannemer over de erkenning beschikt. Zoniet verschaft hij een kopij van de in artikel 6 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde beslissing dat, in hoofde van de betreffende onderaannemer, voldaan is aan de erkenningsvoorwaarden, dan wel aan de vereisten inzake gelijkwaardigheid van een erkenning. De aanbestedende overheid ziet dit attest of deze beslissing na.
Worden niet beschouwd als onderaannemer voor de toepassing van dit artikel :
1° de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke handelsvennootschap;
2° leveranciers van goederen, zonder bijkomende plaatsings- of installatiewerken;
3° de organismen of instellingen die controle of certificatie uitvoeren;
4° uitzendkantoren in de zin van wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
§ 3. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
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
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-e05501551ca4f67864fda369 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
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

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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
Inhoudstafel van 1 april 2026
Numac : 2026200879
2026200879
```

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 194549 van 08/07/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198440/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198441/CO/1490100.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2028-2029
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
```

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
- registratienummer : 198491/CO/2250100.
PARITAIR SUBCOMITE VOOR DE BEDIENDEN VAN DE INRICHTINGEN VAN HET GESUBSIDIEERD VRIJ ONDERWIJS VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 02/03/2026, neergelegd op 03/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- Inrichtingen van het gesubsidieerd vrij onderwijs waarvan de maatschappelijke zetel gevestigd is in het Vlaams Gewest, en inrichtingen gesubsidieerd door de Vlaamse Gemeenschap, waarvan de maatschappelijke zetel in het Brussel Hoofdstedelijk Gewest gevestigd is en die bij de Rijksdienst voor Sociale Zekerheid ingeschreven zijn op de Nederlandse taalrol
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige mindervalide werknemers en werknemers met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198492/CO/2250100.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- niet van toepassing op :
- Handel in bier en drinkwaters en technische functies in de slagerij, spekslagerij en penserij
- onderwerp : Lonen
- vervanging van overeenkomst nummer 191692 van 15/01/2025
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 198493/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Maaltijdcheques
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
- registratienummer : 198494/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 198495/CO/1190000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978
- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten
- wijziging van overeenkomst nummer 156421 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198496/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement
- wijziging van overeenkomst nummer 176761 van 17/11/2022
- verlenging van overeenkomst nummer 176761 van 17/11/2022
- wijziging van overeenkomst nummer 181690 van 26/06/2023
```

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
- verlenging van overeenkomst nummer 181690 van 26/06/2023
- wijziging van overeenkomst nummer 181689 van 26/06/2023
- verlenging van overeenkomst nummer 181689 van 26/06/2023
- wijziging van overeenkomst nummer 181722 van 26/06/2023
- verlenging van overeenkomst nummer 181722 van 26/06/2023
- wijziging van overeenkomst nummer 181720 van 26/06/2023
- verlenging van overeenkomst nummer 181720 van 26/06/2023
- wijziging van overeenkomst nummer 183902 van 14/09/2023
- verlenging van overeenkomst nummer 183902 van 14/09/2023
- geldigheidsduur : van 01/04/2026 tot 31/12/2026
- registratienummer : 198497/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Toekenning aan sommige oudere arbeiders van een aanvullende vergoeding
- vervanging van overeenkomst nummer 197250 van 11/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2026
- registratienummer : 198498/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ERKENDE MAATSCHAPPIJEN VOOR SOCIALE HUISVESTING VAN HET WAALSE GEWEST
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 10/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c08c2d5735bed063f12ca113 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2012, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteits- vergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e62ec8f3e163a3bc368ec3d0 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
5 11,20 0,4090
6 11,90 0,4908
7 12,60 0,5726
8 13,30 0,6544
9 14,10 0,7362
10 14,80 0,8180
11 15,50 0,8998
12 16,20 0,9816
13 16,90 1,0634
14 17,60 1,1452
15 18,30 1,2270
16 19,10 1,3088
17 19,80 1,3906
18 20,50 1,4724
19 21,20 1,5542
20 21,90 1,6360
21 22,60 1,7178
22 23,40 1,7996
23 24,10 1,8814
24 24,80 1,9632
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
125 71,00 10,2250
126 73,00 10,3068
127 73,00 10,3886
128 73,00 10,4704
129 73,00 10,5522
130 73,00 10,6340
131 75,00 10,7158
132 75,00 10,7976
133 75,00 10,8794
134 75,00 10,9612
135 75,00 11,0430
136 77,00 11,1248
137 77,00 11,2066
138 77,00 11,2884
139 77,00 11,3702
140 77,00 11,4520
141 80,00 11,5338
142 80,00 11,6156
143 80,00 11,6974
144 80,00 11,7792
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
145 80,00 11,8610
146 82,00 11,9428
147 82,00 12,0246
148 82,00 12,1064
149 82,00 12,1882
150 82,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 0,1237
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
8 0,9896
9 1,1133
10 11,20 0,4850 1,2370
11 11,55 0,5335 1,3607
12 11,90 0,5820 1,4844
13 12,25 0,6305 1,6081
14 12,60 0,6790 1,7318
15 12,95 0,7275 1,8555
16 13,30 0,7760 1,9792
17 14,05 0,8245 2,1029
18 14,80 0,8730 2,2266
19 15,15 0,9215 2,3503
20 15,50 0,9700 2,4740
21 15,85 1,0185 2,5977
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-850a641e092b883b9cfee188 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
322 102,00 21,8960 39,8314
323 102,00 21,9640 39,9551
324 102,00 22,0320 40,0788
325 102,00 22,1000 40,2025
326 102,00 22,1680 40,3262
327 102,00 22,2360 40,4499
328 102,00 22,3040 40,5736
329 102,00 22,3720 40,6973
330 102,00 22,4400 40,8210
331 102,00 22,5080 40,9447
332 102,00 22,5760 41,0684
333 102,00 22,6440 41,1921
334 102,00 22,7120 41,3158
335 102,00 22,7800 41,4395
336 102,00 22,8480 41,5632
337 102,00 22,9160 41,6869
338 102,00 22,9840 41,8106
339 102,00 23,0520 41,9343
340 102,00 23,1200 42,0580
341 102,00 23,1880 42,1817
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-6eb79df602c7bac53e83d817 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
342 102,00 23,2560 42,3054
343 102,00 23,3240 42,4291
344 102,00 23,3920 42,5528
345 102,00 23,4600 42,6765
346 102,00 23,5280 42,8002
347 102,00 23,5960 42,9239
348 102,00 23,6640 43,0476
349 102,00 23,7320 43,1713
350 102,00 23,8000 43,2950
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 3 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9ded36e78378a8a556dcf46b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
1 5,50
2 6,10
3 6,70
4 7,30
5 11,20 0,4350
6 11,90 0,5220
7 12,60 0,6090
8 13,30 0,6960
9 14,10 0,7830
10 14,80 0,8700
11 15,50 0,9570
12 16,20 1,0440
13 16,90 1,1310
14 17,60 1,2180
15 18,30 1,3050
16 19,10 1,3920
17 19,80 1,4790
18 20,50 1,5660
19 21,20 1,6530
20 21,90 1,7400
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c4482b64f0342c888313801f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
121 71,00 10,5270
122 71,00 10,6140
123 71,00 10,7010
124 71,00 10,7880
125 71,00 10,8750
126 73,00 10,9620
127 73,00 11,0490
128 73,00 11,1360
129 73,00 11,2230
130 73,00 11,3100
131 75,00 11,3970
132 75,00 11,4840
133 75,00 11,5710
134 75,00 11,6580
135 75,00 11,7450
136 77,00 11,8320
137 77,00 11,9190
138 77,00 12,0060
139 77,00 12,0930
140 77,00 12,1800
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
141 80,00 12,2670
142 80,00 12,3540
143 80,00 12,4410
144 80,00 12,5280
145 80,00 12,6150
146 82,00 12,7020
147 82,00 12,7890
148 82,00 12,8760
149 82,00 12,9630
150 82,00 13,0500
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 3,90 0,1316
2 7,80 0,2632
3 8,25 0,3948
4 8,70 0,5264
5 9,10 0,6580
6 9,50 0,7896
7 9,90 0,9212
8 10,30 1,0528
9 10,75 1,1844
10 11,20 0,5160 1,3160
11 11,55 0,5676 1,4476
12 11,90 0,6192 1,5792
13 12,25 0,6708 1,7108
14 12,60 0,7224 1,8424
15 12,95 0,7740 1,9740
16 13,30 0,8256 2,1056
17 14,05 0,8772 2,2372
18 14,80 0,9288 2,3688
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-travel-cao-binding-2015-04-10 p-c25e6a35afa155fe950f00f5 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
19 22,20 1,6530 57 45,50 4,9590
20 23,00 1,7400 58 46,50 5,0460
21 23,70 1,8270 59 46,50 5,1330
22 24,50 1,9140 60 46,50 5,2200
23 25,00 2,0010 61 48,50 5,3070
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### pc124-cao-2016-02-11-travel-baremas p-be0b0d189a43f90eb4d943e2 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
27 28,50 2,3490 65 49,20 5,6550
28 29,40 2,4360 66 51,30 5,7420
29 30,30 2,5230 67 51,30 5,8290
30 30,90 2,6100 68 51,30 5,9160
31 32,10 2,6970 69 51,30 6,0030
32 32,10 2,7840 70 51,30 6,0900
33 32,10 2,8710 71 53,70 6,1770
34 33,90 2,9580 72 53,70 6,2640
35 33,90 3,0450 73 53,70 6,3510
36 33,90 3,1320 74 53,70 6,4380
37 36,00 3,2190 75 53,70 6,5250
38 36,00 3,3060 . 76 55,80 6,6120
Afstand Bedrag Dagbedrag Afstand Bedrag Dagbedrag
in km per week in km erweek
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verolaatsinq vergoeding verplaatsin
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 3
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
```

### pc124-cao-2016-02-11-travel-baremas p-d83b6988f87a543f8cd39f1b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
77 55,80 6,6990 114 71,40 9,9180
78 55,80 6,7860 115 71,40 10,0050
79 55,80 6,8730 116 73,50 10,0920
80 55,80 6,9600 117 73,50 10,1790
81 57,90 7,0470 118 73,50 10,2660
82 57,90 7,1340 119 73,50 10,3530
83 57,90 7,2210 120 73,50 10,4400
84 57,90 7,3080 121 75,60 10,5270
85 57,90 7,3950 122 75,60 10,6140
86 60,30 7,4820 123 75,60 10,7010
87 60,30 7,5690 124 75,60 10,7880
88 60,30 7,6560 125 75,60 10,8750
89 60,30 7,7430 126 78,00 10,9620
90 60,30 7,8300 127 78,00 11,0490
91 62,40 7,9170 128 78,00 11,1360
92 62,40 8,0040 129 78,00 11,2230
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-099803f8e87e1387671a964d (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-07fb667b657e2a8c8f873841 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bij-
du 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,
paritaire de la construction, modifiant la convention collective de gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van
travail du 12 juin 2014 relative à l’intervention dans les frais de de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de
déplacement. tegemoetkoming in de reiskosten.
30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-fffa21a26c4704f4e255424a (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 20 janvier 2017. Gegeven te Brussel, 20 januari 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 11 février 2016 Collectieve arbeidsovereenkomst van 11 februari 2016
Modification de la convention collective de travail du 12 juin 2014 rela- Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement (Convention fende de tegemoetkoming in de reiskosten (Overeenkomst geregis-
enregistrée le 7 avril 2016 sous le numéro 132620/CO/124) treerd op 7 april 2016 onder het nummer 132620/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-7c48a25a1e09b89e24e97084 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-ffa9e9e9a8fcf59d39dde69f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 4. Conformément à l’article 4, alinéa 4 de la convention Art. 4. Conform artikel 4, 4de lid van de voormelde collectieve
collective de travail précitée du 12 juin 2014, les montants du arbeidsovereenkomst van 12 juni 2014, worden de bedragen van de
remboursement des frais de déplacement sont adaptés à la modification terugbetaling van de reiskosten aangepast aan de wijziging van de
des tarifs de la SNCB au 1er février 2016. Les barèmes A et B valables à tarieven van de NMBS per 1 februari 2016. De barema’s A en B geldig
partir du 1er février 2016 sont mis en annexe de la présente convention vanaf 1 februari 2016 zijn als bijlage bij deze collectieve arbeids-
collective de travail. overeenkomst gevoegd.
CHAPITRE IV. — Durée de validité HOOFDSTUK IV. — Geldigheidsduur
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-352e75901ce936080c8738a4 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er février 2016. 1 februari 2016.
Sa durée de validité et ses modalités de dénonciation sont identiques Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de
à celles de la convention collective de travail précitée du 12 juin 2014 rela- voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement, qu’elle modifie. fende de tegemoetkoming in de reiskosten, die zij wijzigt.
Vu pour être annexé à l’arrêté royal du 20 janvier 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
20 januari 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD 30641
Bijlage aan de collectieve arbeidsovereenkomst van 11 februari 2016, gesloten in het Paritair Comité voor het
bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetko-
ming in de reiskosten
Annexe à la convention collective de travail du 11 février 2016, conclue au sein de la Commission paritaire de la
construction, modifiant la convention collective de travail du 12 juin 2014 relative à l’intervention dans les frais de
déplacement
Barema A : Arbeiders die met de trein reizen (geldig vanaf 1 februari 2016)
Barème A : Ouvriers qui se déplacent par chemin de fer (valable à partir du 1er février 2016)
Bedrag per week Dagbedrag
Afstand in km
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-e36143b882a0bbc66224ad4f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Dagelijkse verplaatsing Mobiliteits-vergoeding
Déplacement quotidien Indemnité de mobilité
Distance en km
Montant hebdomadaire Montant journalier
1 10,05
2 10,05
3 10,05
4 10,95
5 11,85 0,4350
6 12,60 0,5220
7 13,35 0,6090
8 14,25 0,6960
9 15,00 0,7830
10 15,60 0,8700
11 16,50 0,9570
12 17,10 1,0440
13 18,00 1,1310
14 18,60 1,2180
15 19,50 1,3050
16 20,40 1,3920
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue
par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012 Montant au
1er janvier 2011 Montant à partir
du 1er janvier 2012
0 tot 59 km 0,0485 EUR 0,0516 EUR 0 à 59 km 0,0485 EUR 0,0516 EUR
60 tot 77 km 0,0529 EUR 0,0563 EUR 60 à 77 km 0,0529 EUR 0,0563 EUR
78 tot 103 km 0,0548 EUR 0,0583 EUR 78 à 103 km 0,0548 EUR 0,0583 EUR
104 tot 129 km 0,0567 EUR 0,0603 EUR 104 à 129 km 0,0567 EUR 0,0603 EUR
130 tot 155 km 0,0605 EUR 0,0644 EUR 130 à 155 km 0,0605 EUR 0,0644 EUR
156 tot 207 km 0,0641 EUR 0,0682 EUR 156 à 207 km 0,0641 EUR 0,0682 EUR
208 tot 259 km 0,0661 EUR 0,0703 EUR 208 à 259 km 0,0661 EUR 0,0703 EUR
260 km en meer 0,0680 EUR 0,0723 EUR 260 km et plus 0,0680 EUR 0,0723 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-84ef1c28f35ee93a2936a3f2 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding "passagier".
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-908af538f7b48cd2a5488059 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
22 16,20 1,0670 2,7214
23 16,55 1,1155 2,8451
24 16,90 1,1640 2,9688
25 17,25 1,2125 3,0925
26 17,60 1,2610 3,2162
27 17,95 1,3095 3,3399
28 18,30 1,3580 3,4636
29 18,70 1,4065 3,5873
30 19,10 1,4550 3,7110
31 19,45 1,5035 3,8347
32 19,80 1,5520 3,9584
33 20,15 1,6005 4,0821
34 20,50 1,6490 4,2058
35 21,20 1,6975 4,3295
36 21,90 1,7460 4,4532
37 21,90 1,7945 4,5769
38 21,90 1,8430 4,7006
39 22,25 1,8915 4,8243
40 22,60 1,9400 4,9480
41 23,00 1,9885 5,0717
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1774c025f5c2f40e3e9cbad6 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
19 15,15 0,9804 2,5004
20 15,50 1,0320 2,6320
21 15,85 1,0836 2,7636
22 16,20 1,1352 2,8952
23 16,55 1,1868 3,0268
24 16,90 1,2384 3,1584
25 17,25 1,2900 3,2900
26 17,60 1,3416 3,4216
27 17,95 1,3932 3,5532
28 18,30 1,4448 3,6848
29 18,70 1,4964 3,8164
30 19,10 1,5480 3,9480
31 19,45 1,5996 4,0796
32 19,80 1,6512 4,2112
33 20,15 1,7028 4,3428
34 20,50 1,7544 4,4744
35 21,20 1,8060 4,6060
36 21,90 1,8576 4,7376
37 21,90 1,9092 4,8692
38 21,90 1,9608 5,0008
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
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

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Inhoudstafel
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-1aeb5583bec4e4a40371c13e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987-recopy-2026-12 p-5375cf025f5b74b0a17111d1 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987-recopy-2026-12 p-3a607250f2490c6e0d10905e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-07745834d80db2585e6e447c (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 13
In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°
toegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-
ging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid.
In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de
duur verlengd worden zonder een totale duur van 12 maanden te overschrijden.
In geval van verlenging moet de procedure opnieuw worden gevolgd.
cao 108/10. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-83e7bb4183404f362af8d978 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 14
De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-
krachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-
dracht:
- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen
integreren in de arbeidsmarkt;
- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die
getroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-
treffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni
2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een
nieuwe arbeidsovereenkomst of dienstbetrekking.
```

### nar-cao-108-temporary-work-coordinated p-6059781f1cb375367acfefac (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 15
De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de
vakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde
procedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-bf774832422e915526fe33ab (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 17
Bij ontstentenis van een vakbondsafvaardiging kan de tewerkstelling van uitzendkrachten in de gevallen bedoeld
bij de artikelen 13, 14 en 15 maar gebeuren voor zover de procedure wordt toegepast die bepaald is in artikel 8, §
3 tot § 8 van deze overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-0bb63667885595a02d36714a (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 18
De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten
van de Europese Commissie ter uitvoering van werkzaamheden in de administratieve en sociale diensten, alsme-
de in de restaurantsector, onder de volgende voorwaarden :
- de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van
de Europese Commissie; een nieuwe tewerkstelling als uitzendkracht kan slechts gebeuren na een onderbre-
king van ten minste een maand;
- van deze beperking kan worden afgeweken wanneer de uitzendkracht deelneemt aan een vergelijkend exa-
men georganiseerd door de Europese Commissie;
- de beperking bedoeld in het eerste streepje is niet van toepassing wanneer uitzendkrachten in dienst genomen
zijn voor bijzondere arbeidsprestaties waartoe wordt besloten door de communautaire overheden, in het kader
van een arbeidsovereenkomst voor een duidelijk omschreven werk;
- in geval van toelating tot het in het tweede streepje bedoeld vergelijkend examen zal de tewerkstelling van de
uitzendkracht een einde nemen uiterlijk drie maanden nadat de uitslagen zijn meegedeeld.
cao 108/11. 24.07.2018
Afdeling IV - Staking of lock-out
```

### nar-cao-108-temporary-work-coordinated p-0f47bc3fc09a20bb78d27ca8 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 19
Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van
staking of lock-out.
Evenmin mogen uitzendkrachten tewerkgesteld of aan het werk gehouden worden bij weigering of bij gebrek aan
een akkoord, zoals bedoeld bij de artikelen 4, 5, 8, § 2 en 10, § 1 van deze overeenkomst, of bij niet-naleving van de
procedures bedoeld bij artikel 8, §§ 3 en 4 en artikel 10, §§ 2 en 3 van deze overeenkomst.
Afdeling V - Bijzondere bepaling
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-542d885a357180b4099052f8 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 13. In dezelfde afdeling 4 wordt een artikel 31octies ingevoegd luidende :
"Art. 31octies. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### chamber-doc-53-3053-001 p-6c74bc426594fc00257ceb62 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
sonnes qui sollicitent ces indépendants doivent leur four- moeten de personen die op deze zelfstandigen een
nir des moyens d’enregistrement compatibles. Il s’agit, beroep doen hen compatibele registratiemiddelen be-
selon le cas, du maître d’œuvre chargé de l’exécution, zorgen. Het gaat hier, al naargelang het geval, om de
de l’entrepreneur ou du sous-traitant, qui a conclu un bouwdirectie belast met de uitvoering, de aannemer
contrat avec cet indépendant. of de onderaannemer die met deze zelfstandige een
overeenkomst heeft gesloten.
Lorsque d ’autres personnes que les personnes Wanneer ook andere personen dan de voormelde
mentionnées ci-dessus sont obligées d’enregistrer leur verplicht worden om hun aanwezigheid te registreren,
présence, la personne qui doit leur fournir le moyen zal de persoon die hen de registratiemiddelen moet
d’enregistrement sera désignée par arrêté royal délibéré bezorgen worden aangeduid bij in Ministerraad overlegd
en Conseil des ministres. Un même arrêté fixera les koninklijk besluit. Bij eenzelfde besluit worden de regels
règles de compatibilité avec le système. inzake de compatibiliteit met het systeem vastgesteld.
```

### chamber-doc-53-3053-001 p-85c2dba64e4410dc3f6f2e86 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Article 12 Artikel 12
L’article 31septies énumère un certain nombre de Artikel 31septies somt een aantal rechten op voor de
droits pour les inspecteurs sociaux et les institutions de sociale inspecteurs en instellingen voor sociale zeker-
sécurité sociale. Étant donné que les données qui sont heid. Aangezien de gegevens die opgenomen zijn in het
reprises dans le système d’enregistrement sont des registratiesysteem persoonsgegevens zijn, is het van
données personnelles, il est important que la possibilité belang dat de mogelijkheid voor de sociaal inspecteurs
pour les inspecteurs sociaux de consulter ces données, om deze gegevens te raadplegen, uit te wisselen en te
de les échanger et de les utiliser soit reprise dans la loi gebruiken in de wet zelf wordt opgenomen. Uiteraard
même. Ce droit est bien sûr lié aux missions qu’ils ont is dit recht gebonden aan de opdrachten die zij hebben
lors de l’exercice de leur fonction en tant que fonction- bij de uitoefening van hun functie als met het toezicht
naire chargé de la surveillance. En outre, l’échange de belaste ambtenaar. Daarnaast wordt eveneens voor-
données avec des services d’inspection étrangers est zien in de uitwisseling van gegevens met buitenlandse
également prévu. inspectiediensten.
La consultation des données par les personnes De consultatie van de gegevens door personen die
impliquées dans les activités sur le chantier sera réglée betrokken zijn bij de activiteiten op de bouwplaats zal
par arrêté délibéré en Conseil des ministres. Chaque geregeld worden bij in Ministerraad overlegd besluit.
acteur doit en effet pouvoir avoir accès aux données Elke actor moet immers toegang hebben tot gegevens
qui sont importantes pour lui permettre de respecter die van belang zijn voor de uitvoering van zijn eigen
ses propres obligations. verplichtingen.
D’une part, les personnes mentionnées à l’article Enerzijds moeten de personen zoals opgesomd in
```

### chamber-doc-53-3053-001 p-c9ca07d7a9c79f450a1c3afc (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
31bis, § 1er, alinéa premier, doivent avoir accès aux artikel 31bis, § 1, eerste lid toegang hebben tot de gege-
données qui sont importantes pour l’exécution de leurs vens die van belang zijn voor de uitvoering van hun eigen
propres obligations concernant l’enregistrement de verplichtingen betreffende de aanwezigheidsregistratie.
présence.
D’autre part, est fourni au maître d’ouvrage, au Anderzijds wordt aan de opdrachtgever, de bouwdi-
maître d’oeuvre exécution, au maître d’oeuvre contrôle rectie belast met de uitvoering, de bouwdirectie belast
de l’exécution et au coordinateur-réalisation, un accès met de controle op de uitvoering en de coördinator-
aux données concernant les présences et certaines verwezenlijking toegang verleend tot de gegevens
coordonnées des autres intervenants au chantier, pour betreffende de aanwezigheid en betreffende bepaalde
exercer leurs missions concernant l’organisation de la coördinaten van de andere personen die tussenkomen
coordination et de la collaboration en matière de sécurité op de bouwplaats, opdat zij hun opdrachten betreffende
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
20 DOC 53 3053/001
et de santé entre les différents intervenants au chantier de organisatie van de coördinatie en de samenwerking
ou concernant le contrôle du respect des mesures de inzake veiligheid en gezondheid tussen de verschillende
sécurité et de santé applicables sur le chantier. Pour partijen die tussenkomen op de bouwplaats of hun op-
l’exercice de leur fonction en matière de sécurité, drachten betreffende het toezicht op de naleving van
ces personnes ont besoin de pouvoir identifier très de maatregelen inzake veiligheid en gezondheid van
rapidement et très précisément par exemple pour quel toepassing op de bouwplaats zouden kunnen uitvoeren.
employeur travaille tel travailleur ne respectant pas les Om hun functie inzake veiligheid te kunnen uitoefenen,
```

### crossroads-bank-act-1990 p-bf4489c7011e5998a7f46771 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 36. De Kruispuntbank wordt met de Staat gelijkgesteld voor de toepassing van de wetten en verordeningen betreffende de directe belastingen, de taksen, de rechten en de retributies van de Staat, de provincies, de gemeenten en de agglomeraties van gemeenten.
HOOFDSTUK VI. [1 - De kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité]1
----------
(1)<W 2018-09-05/01, art. 28, 040; Inwerkingtreding : 10-09-2018>
Afdeling 1. - (Oprichting en samenstelling van het Comité.) <W 2003-02-26/42, art. 13, 022; Inwerkingtreding : 13-11-2003>
```

### crossroads-bank-act-1990 p-923336ecdba68614dac745ca (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 37.
<Opgeheven bij W 2018-09-05/01, art. 29, 040; Inwerkingtreding : 10-09-2018>
Afdeling 2. - (Benoeming en statuut van de leden.) <W 2003-02-26/42, art. 13, 022; Inwerkingtreding : 13-11-2003>
```

### crossroads-bank-act-1990 p-756c86bcce5309649e34d3af (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 38.
<Opgeheven bij W 2018-09-05/01, art. 30, 040; Inwerkingtreding : 10-09-2018>
```

### crossroads-bank-act-1990 p-f92747c30196c8f94e13b995 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 32-34
Afdeling 4. - De financiële middelen.
```

### crossroads-bank-act-1990 p-65cf43b42dce6b5a74844cfd (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 35-36
HOOFDSTUK VI. [1 - De kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité]1
Afdeling 1. - (Oprichting en samenstelling van het Comité.) <W 2003-02-26/42, art. 13, 022; Inwerkingtreding : 13-11-2003>
```

### crossroads-bank-act-1990 p-7da0fc406f359e95c19444d1 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 37
Afdeling 2. - (Benoeming en statuut van de leden.) <W 2003-02-26/42, art. 13, 022; Inwerkingtreding : 13-11-2003>
```

### procurement-execution-rules-2013 p-af86fce8790174f8a89b647a (context by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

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

### procurement-execution-rules-2013 p-9656dc660c20914187b804f8 (cited by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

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

### procurement-execution-rules-2013 p-1b2002b20fb1dea971c759f1 (cited by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 37, 004; Inwerkingtreding : 30-06-2017>
Ter beschikking stellen van gronden en lokalen
```

### procurement-execution-rules-2013 p-00f5172e3ae390226685ef6b (context by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

```text
Art. 75. Dit artikel bevat een vereenvoudigde versie van de inhoud van artikel 26 van de Algemene aannemingsvoorwaarden, betreffende de leiding en controle van de werken.
De eerste paragraaf ervan stemt overeen met de tweede paragraaf van voormeld artikel 26 en bevat de regel dat de aanbestedende overheid de controle uitoefent op de werken. Daartoe maakt ze gebruik van dienstbevelen, processen-verbaal en andere akten of documenten die aan de aannemer worden betekend, onverminderd het bijhouden van het in artikel 83 bedoelde dagboek van de werken. Deze betekening gebeurt bij aangetekende brief of via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt op datzelfde document of via een afzonderlijk document. De formaliteit van de betekening bij deurwaardersexploot is daarentegen afgeschaft.
De tweede paragraaf van artikel 75 bevat de eerste paragraaf van artikel 26 van de Algemene aannemingsvoorwaarden en verduidelijkt dat de aannemer of zijn gemachtigde de leiding van en het toezicht op de werken op zich neemt.
Ten slotte blijkt uit de bepaling dat de aanbestedende overheid gerechtigd is de gemachtigde te doen vervangen, om redenen die vanzelfsprekend gegrond moeten zijn.
De herinnering dat de aannemer in elk geval verantwoordelijk is voor de goede uitvoering van de opdracht, wordt daarentegen niet overgenomen uit voormeld artikel 26 omdat die hier overbodig is. Hetzelfde geldt voor de bepaling volgens dewelke de gemachtigde van de aannemer door de aanbestedende overheid moet worden erkend en voor die waaruit blijkt dat de woonplaats van die gemachtigde ambtshalve de werkelijke of de gekozen woonplaats van de aannemer is.
Uitvoeringstermijnen
```

### procurement-execution-rules-2013 p-4ad888300261b8e484c3f437 (cited by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

```text
Art. 76. De eerste paragraaf van dit artikel vormt een nieuwe bepaling. Hij verduidelijkt de wijze waarop de uitvoeringstermijnen moeten worden gestructureerd. In de huidige reglementering wordt deze problematiek immers enkel behandeld in artikel 48, § 2, 3° en 4°, van de Algemene aannemingsvoorwaarden waarin de toepassingsmodaliteiten van de vertragingsboetes worden bepaald. Er wordt een onderscheid gemaakt naargelang de uitvoeringstermijn betrekking heeft op de volledige opdracht of afzonderlijke termijnen zijn bepaald wanneer de opdracht uit verschillende delen of fasen bestaat. Het deel heeft betrekking op een ruimtelijke opdeling van de opdracht en de fase op een opdeling in de tijd. Zoals delen elkaar kunnen overlappen kunnen ook fases in de tijd elkaar overlappen. Bovendien kunnen de opdrachtdocumenten gedeeltelijke uitvoeringstermijnen vermelden die al dan niet bindend zijn.
De paragrafen 2 tot 5 van artikel 76 nemen, in een gewijzigde vorm, de inhoud over van artikel 28, § 1, van de Algemene aannemingsvoorwaarden, betreffende de vaststelling van de aanvang van de werken en de berekeningsmodaliteiten van de uitvoeringstermijn.
De tweede paragraaf bepaalt de termijn waarbinnen de aanbestedende overheid de aanvang van de werken moet vaststellen. Dit begrip heeft uitsluitend betrekking op het oorspronkelijke bevel om het bouwwerk aan te vatten en niet op de eventuele studiefasen die voorafgaan aan de uitvoering van de werken. In de bepalingen onder 1° en 2° werden de uiterste data respectievelijk verlengd tot de zestigste en de vijfenzeventigste dag en dit hoofdzakelijk om rekening te houden met de evolutie van de reglementering, met name die betreffende de tijdelijke of mobiele bouwplaatsen en de tussenkomst van de veiligheidscoördinator voor de opdrachten met onderaanneming.
De aanvangsdatum van de werken kan eveneens worden bepaald in onderling overleg tussen de aanbestedende overheid en de aannemer.
De aanbestedende arbeid dient rekening te houden met de sluitingsperiode van de onderneming van de aannemer voor de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen die op reglementaire wijze of in een algemeen bindende collectieve arbeidsovereenkomst zijn bepaald. Indien de opdrachtdocumenten dit vereisen, worden deze periodes vermeld en bewezen in de offerte of worden zij, zodra zij bekend zijn, onmiddellijk aan de aanbestedende overheid medegedeeld.
Volgens het tweede lid van dezelfde paragraaf moeten minstens vijftien dagen verlopen tussen de verzending van de brief waarin de aanvang van de werken wordt vastgesteld en de hiervoor bepaalde datum. Naast de uitzonderingen op deze regel in geval van behoorlijk gemotiveerde dringendheid en voor elke andere dan de eerste fase van eenzelfde opdracht, is nu in een bijkomende uitzondering voorzien voor de opdrachten die volgen op de eerste opdracht gesloten op basis van een raamovereenkomst.
Voor de gevallen waarin de aanbestedende overheid lang talmt om de aanvangsdatum van de werken vast te stellen, verbindt de derde paragraaf aan het verzoek tot verbreking bijkomende voorwaarden ten opzichte van het artikel 54 en wijkt er in die zin van af. De termijnen van vijfenveertig en zestig dagen worden verlengd tot honderdtwintig respectievelijk honderdvijftig dagen. Deze termijnverlenging maakt het mogelijk om rekening te houden met de ernst van de impact van een verbreking van de opdracht op de continuïteit van de openbare dienstverlening. Er dient te worden opgemerkt dat de regeling van artikel 54 geldt voor de verzoeken tot herziening of schadevergoeding in die gevallen, in tegenstelling tot de huidige situatie volgens artikel 28 van de Algemene aannemingsvoorwaarden.
De vierde paragraaf bevat de berekeningsmodaliteiten van de uitvoeringstermijn die uitgedrukt is in werk- of in kalenderdagen. De volgorde van de tekst van het ontwerp is enigszins aangepast met het oog op een betere samenhang.
De vijfde paragraaf herinnert eraan dat indien de aannemer buiten de wettelijke perken moet werken, hij de aanbestedende overheid over de gegrondheid van deze toestand moet laten oordelen en daarvoor de toelatingen moet aanvragen bij de bevoegde overheden.
Ter beschikking stellen van gronden en lokalen
```

### procurement-execution-rules-2013 p-08df42e75f1d25dcdc55350b (context by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

```text
Art. 77. Dit artikel vereenvoudigt en verduidelijkt de bepalingen van artikel 32, § 1, eerste lid, en § 2, van de Algemene aannemingsvoorwaarden.
Het eerste lid van artikel 77 bepaalt dat het terrein dat door de werken of het bouwwerk wordt ingenomen, door de aanbestedende overheid gratis ter beschikking gesteld wordt van de aannemer. Deze precisering bleek nuttig om een bepaalde praktijk tegen te gaan waarbij de aannemer verplicht wordt voor deze terbeschikkingstelling te betalen.
Buiten het terrein dat door het werk wordt ingenomen, zorgt de aannemer er zelf voor dat hij de beschikking krijgt over de gronden die hij voor de uitvoering nodig acht. Indien de aanbestedende overheid deze gronden wil verschaffen, dan moeten de opdrachtdocumenten dit vermelden.
Het tweede lid bepaalt de verplichtingen van de aannemer wanneer hem lokalen ter beschikking worden gesteld.
Voorwaarden betreffende het personeel
```

### procurement-execution-rules-2013 p-f9ccf6a71aa8d888c875406b (context by lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a)

```text
Art. 77.Het terrein dat door de werken of het bouwwerk wordt ingenomen, wordt door de [1 aanbesteder]1 gratis ter beschikking gesteld van de aannemer. Buiten dat terrein zorgt de aannemer er zelf voor dat hij de beschikking krijgt over de gronden, die hij voor de uitvoering van de opdracht nodig acht. Wil de [1 aanbesteder]1 de aannemer deze gronden geheel of ten dele verschaffen, dan wordt dit aangeduid in de opdrachtdocumenten.
Wanneer lokalen ter beschikking van de aannemer gesteld worden voor om het even welk gebruik, moet hij die lokalen in goede staat houden zolang hij ze in gebruik heeft, en moet hij ze desgevraagd op het einde van de opdracht in hun oorspronkelijke staat herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Voorwaarden betreffende het personeel
```

### procurement-execution-rules-2013 p-e1d37975438d494a64903b0d (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 43.§ 1. Ongeacht of er in een voorafgaande keuring is voorzien, kan voor de in de opdrachtdocumenten gespecifieerde categorieën van prestaties een keuring a posteriori worden verricht na de uitvoering van deze prestaties.
Deze keuringen en het nemen van stalen geschieden op tegenspraak overeenkomstig de voorschriften van de opdrachtdocumenten die de draagwijdte ervan nader bepalen.
§ 2. De [1 aanbesteder]1 deelt de resultaten van de keuring mee binnen de volgende termijnen na de uitvoering ervan :
1° dertig dagen;
2° zestig dagen indien de keuringsformaliteiten in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
§ 3. Voor de prestaties die aan een a posteriori uitgevoerde keuring onderworpen zijn, wordt :
1° hetzij in een specifieke aanvullende borgtocht voorzien;
2° hetzij op de betalingen van die prestaties een inhouding verricht totdat de resultaten van de keuring bekend zijn.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 7. - Actiemiddelen van de [1 aanbesteder]1
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
In gebreke blijven en sancties
```

### procurement-execution-rules-2013 p-dc37f398313443a9e9d179f2 (cited by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 44.§ 1. De opdrachtnemer wordt voor de uitvoering van de opdracht geacht in gebreke te zijn :
1° wanneer de prestaties niet uitgevoerd worden volgens de voorschriften bepaald in de opdrachtdocumenten;
2° ongeacht het ogenblik, wanneer de prestaties niet zodanig vorderen dat zij op de vastgestelde data volledig kunnen worden voltooid;
3° wanneer hij de geldig gegeven schriftelijke bevelen van de [2 aanbesteder]2 niet naleeft.
§ 2. [4 Al de tekortkomingen op de bepalingen van de opdracht, daarin begrepen het niet-naleven van de bevelen van de aanbesteder, worden in een proces-verbaal vastgesteld, waarvan onmiddellijk een afschrift aan de opdrachtnemer wordt verzonden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt.
De opdrachtnemer dient zonder ver wijl zijn tekortkomingen te her stellen. Hij kan aan de aanbesteder zijn verweer middelen doen gelden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt. Dit verweer moet hij verzenden binnen de vijftien dagen volgend op de datum van verzending van het proces-verbaal. Zijn stil zwijgen na die termijn geldt als een erkenning van de vastgestelde feiten.
Indien de aanbesteder, overeenkomstig artikel 49/1 van het Sociaal Strafwetboek, ervan in kennis is gesteld dat de opdrachtnemer of een onderaannemer in de onderaannemingsketen, op welke plaats en voor welk aandeel deze laatste ook tussenkomt, op zwaarwichtige wijze tekort is geschoten in zijn verplichting om zijn werknemers tijdig het loon te betalen waarop deze recht hebben, wordt de in het tweede lid bedoelde verweertermijn van vijftien dagen teruggebracht tot een door de aanbesteder te bepalen termijn. Hetzelfde geldt wanneer de aanbesteder vaststelt of er kennis van heeft dat de opdrachtnemer of een onderaannemer in de onderaannemingsketen, op welke plaats en voor welk aandeel deze laatste ook tussenkomt, één of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. De ingekorte termijn mag evenwel niet korter zijn dan vijf werkdagen indien het een zwaarwichtige tekortkoming op het vlak van de uitbetaling van het loon betreft, en twee werkdagen indien het de tewerkstelling van illegaal verblijvende onderdanen van derde landen betreft.]4
§ 3. Wanneer in hoofde van de opdrachtnemer tekortkomingen worden vastgesteld, stelt hij zich bloot aan sancties door toepassing van één of meer van de maatregelen bepaald in de artikelen 45 tot 49, 85 tot 88, 123, 124, 154 en 155.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 23, 004; Inwerkingtreding : 30-06-2017>
Straffen
```

### procurement-execution-rules-2013 p-5344b71735999c5cb7bc0646 (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 45.§ 1. De opdrachtdocumenten kunnen voorzien in de toepassing van een bijzondere straf voor elke gebrekkige uitvoering.
§ 2. Elke gebrekkige uitvoering waarvoor niet in een bijzondere straf is voorzien, geeft aanleiding tot een algemene straf die :
1° eenmalig is en 0,07 procent bedraagt van [4 het oorspronkelijke opdrachtbedrag]4 met een minimum van veertig euro en een maximum van vierhonderd euro, of
2° dagelijks is en 0,02 procent bedraagt van [4 het oorspronkelijke opdrachtbedrag]4 met een minimum van twintig euro en een maximum van tweehonderd euro, wanneer de gebrekkige uitvoering onmiddellijk ongedaan moet worden gemaakt.
Deze straf wordt toegepast vanaf de derde dag na de datum van afgifte van de [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 vermeld in artikel 44, § 2, tot en met de dag waarop aan de gebrekkige uitvoering een einde werd gesteld door toedoen van de opdrachtnemer of van de [2 aanbesteder]2 zelf.
§ 3. De paragrafen 1 en 2 zijn van toepassing wanneer geen enkele rechtvaardiging werd aanvaard of wanneer deze rechtvaardiging niet binnen de termijn vereist door artikel 44, § 2, werd verstrekt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-5d0dd56cba9c451936a16f36 (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de Grondwet, artikel 108,
Gelet op de wet overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten van 15 juni 2006, de artikelen 7, tweede lid, gewijzigd bij de wet van 5 augustus 2011, 10, 28, gewijzigd bij de wet van 5 augustus 2011, 39 en 55, eerste lid, vervangen bij de wet van 5 augustus 2011;
Gelet op de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied, de artikelen 8, tweede lid, 11, 28 en 35;
Gelet op het advies van de Commissie voor de overheidsopdrachten, gegeven op 4 juli 2011,16 april 2012 en 1 oktober 2012;
Gelet op de adviezen van de Inspecteur van Financiën, gegeven op 1 december 2011 en op 4 juni 2012;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 7 juni 2012;
Gelet op het advies 51.586/1/V, van de Raad van State, gegeven op 2 augustus 2012, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Eerste Minister en op het advies van de in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### procurement-execution-rules-2013 p-e34f00c94cddc8257f2d8ef5 (cited by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Wijziging(en)
Koninklijk Besluit van 12-08-2024 gepubliceerd op 16-09-2024
Gewijzigde artikelen :
2; 9; 66/1; 68; 69; 70; 95; 120; 127; 129; 131; 156; 160
Wet van 22-12-2023 gepubliceerd op 08-01-2024
Gewijzigd artikel :67
Koninklijk Besluit van 04-09-2023 gepubliceerd op 21-09-2023
Gewijzigde artikelen :
25; 33; 33/1
Koninklijk Besluit van 15-04-2018 gepubliceerd op 18-04-2018
Gewijzigde artikelen :
9; 12/2; 12/3; 45; 67; 30; 32; 38/12; 44; 161; 161/1
Koninklijk Besluit van 22-06-2017 gepubliceerd op 27-06-2017
Gewijzigde artikelen :
OPSCHRIFT; 2; 9-12; 14-25; 27-31; 33; 36; 39-47; 50; 58; 60-63; 65; 66; 68; 70-83; 85; 87-95; 115; 118-121; 123-128; 130-132; 136-138; 140-142; 145; 146; 149-151; 153; 156; 159; 160; 1; 2; 4; 5; 7; 8; 9; 12/1-12/4; 13; 35; 37; 38; 38/1-38/19; 46/1; 48; 49; 67; 69; 78/1; 122; 154; 155; N1; N2; 52; 53; 54-57; 59; 96-103; 104-114
Koninklijk Besluit van 22-05-2014 gepubliceerd op 30-05-2014
Gewijzigde artikelen :
1; 29; 44; 45; 47; 70; 75; 76; 80; 81; 83; 87; 92; 102; 121; 124; 125; 131; 142; 145; 150; 151; 5; 9; 68; 69; 92; 95; 96; 100; 103; 104; 120; 127; 129; 150; 156; 157; 160
Koninklijk Besluit van 07-02-2014 gepubliceerd op 21-02-2014
Gewijzigde artikelen :
```

### procurement-execution-rules-2013 p-019367955a9243a888bd8666 (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
2; 3; 5; 25; 34; 50; 56/1; 65; 67; 115; 117; 121; 126; 146; 148; 150; 151
```

### social-penal-code-2010 p-14a03fda7d9a74a4cb1b8277 (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 137/5. [1 Het gebruik van het geregistreerde kassasysteem
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die het
geregistreerde kassasysteem zoals bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van
Pagina 77 van 130 Copyright Belgisch S taatsblad 10-09-2026
de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, niet
of niet correct heeft gebruikt, terwijl de fiscale bepalingen dit vereisen.
Wanneer de inbreuk [3 opzettelijk]3 is gepleegd, wordt ze met een sanctie [2 van niveau 4]2 bestraft.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 89, 063; Inwerkingtreding : 08-01-2024>
(2)<W 2024-05-15/19, art. 64, 068; Inwerkingtreding : 01-07-2024>
(3)<W 2026-03-16/16, art. 37, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 2. - De inbreuken met betrekking tot de arbeidstijd
Afdeling 1. - Arbeids- en de rusttijden
```

### social-penal-code-2010 p-c63ce8e5dfff20fd10536aa3 (cited by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 138.De dag- en weekgrens van de arbeidstijd
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de arbeidswet van 16 maart 1971 [1 ...]1 :
1° een werknemer of een jeugdige werknemer meer dan acht uur per dag of meer dan 40 uur per week werk
heeft doen of laten verrichten of die de kortere maximumduur bepaald door de wet of door een bij koninklijk
besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst heeft doen of laten overschrijden;
2° wanneer hij zich bevindt in een hypothese waarin de wet de overschrijding van de dagelijkse duur van acht
uren of de wekelijkse duur van veertig uren toestaat, werk heeft doen of laten verrichten boven de maximale
dagelijkse of wekelijkse duur toegestaan door de afwijkende bepaling;
3° nalaat de werknemer of de jeugdige werknemer de inhaalrust toe te kennen waarin de wet voorziet bij
overschrijding van de maximaal toegestane arbeidsduur.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2022-04-01/08, art. 5, 052; Inwerkingtreding : 07-05-2022>
```

### social-penal-code-2010 p-1dfb05b9d6901aeac6ccbb7a (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 139.
<Opgeheven bij W 2022-04-01/08, art. 6, 052; Inwerkingtreding : 07-05-2022>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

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

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### pc124-rest-days-cao-binding-2023-01-08 p-6dbf8a6cb566fd52ddf2abdf (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
8 JANUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-cao-binding-2023-01-08 p-2cd41ea6651679bd205a73b9 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering.
```

### pc124-rest-days-cao-binding-2023-01-08 p-e3c7890ddb4115af8cd290cf (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 8 januari 2023.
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
Collectieve arbeidsovereenkomst van 10 februari 2022
Arbeidsduurvermindering (Overeenkomst geregistreerd op 24 mei 2022 onder het nummer 172954/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-rest-days-cao-binding-2023-01-08 p-58bdec29b8a4fd7e2f51dab1 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
HOOFDSTUK II. - Arbeidsduurvermindering
```

### pc124-rest-days-cao-binding-2023-01-08 p-558d216e861e8ce1106c92aa (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, hebben de bij artikel 1 bedoelde arbeiders recht op 6 rustdagen voor elk jaar in de periode 2023-2026.
Deze rustdagen moeten genomen worden op de volgende data :
Voor 2023 :
- Maandag 30 oktober 2023;
- Dinsdag 31 oktober 2023;
- Dinsdag 26 december 2023;
- Woensdag 27 december 2023;
- Donderdag 28 december 2023;
- Vrijdag 29 december 2023.
Voor 2024 :
- Maandag 23 december 2024;
- Dinsdag 24 december 2024;
- Donderdag 26 december 2024;
- Vrijdag 27 december 2024;
- Maandag 30 december 2024;
- Dinsdag 31 december 2024.
Voor 2025 :
- Dinsdag 23 december 2025;
- Woensdag 24 december 2025;
- Vrijdag 26 december 2025;
```

### pc124-rest-days-cao-binding-2023-01-08 p-a5301d39faeb2e6bc04fcb3a (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 4. De arbeiders die gedurende de bij artikel 2 bedoelde rustdagen worden tewerkgesteld, hebben recht op inhaalrust. Deze inhaalrustdagen moeten worden toegekend :
1° Binnen 7 maanden die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 1° ;
2° Binnen 6 weken die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 2° en 3°.
Bij beëindiging van de arbeidsovereenkomst, moet de werkgever het aantal niet-toegekende inhaalrustdagen vermelden op het bewijs van volledige werkloosheid C4.
```

### pc124-rest-days-cao-binding-2023-01-08 p-01a6df808098f09f4262bf61 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 5. § 1. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijkse forfaitaire vergoeding die gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door Constructiv wordt toegekend.
```

### pc124-rest-days-cao-binding-2023-01-08 p-42f807f7a2d75532492c81a0 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv en wordt betaald door de organisaties die deze collectieve arbeidsovereenkomst ondertekenen en door de patronale dienst bedoeld bij artikel 12 van de statuten van Constructiv, aan de arbeiders die op datum van de rustdag door een arbeidsovereenkomst gebonden zijn aan een bij artikel 1 bedoelde werkgever.
```

### pc124-rest-days-cao-binding-2023-01-08 p-72d14e79719655567263bf72 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht op een vergoeding voor bepaalde rustdagen die zich situeren buiten de duurtijd van zijn arbeidsovereenkomst, op voorwaarde dat hij ontslagen is, behalve omwille van dringende redenen, door een werkgever bedoeld bij artikel 1 in de 60 dagen voorafgaand aan het begin van de hoofdperiode en dat hij nog volledig werkloos is bij het begin van de hoofdperiode.
Het recht op een vergoeding in toepassing van vorig lid geldt vanaf de eerste rustdag van de hoofdperiode tot en met de laatste rustdag toegekend voor het kalenderjaar waarin de arbeidsovereenkomst een einde heeft genomen.
De hoofdperiode bedoeld in deze paragraaf neemt een aanvang op 26 december 2023 in 2023, op 23 december 2024 in 2024, op 22 december 2025 in 2025 en op 21 december 2026 in 2026.
```

### pc124-rest-days-cao-binding-2023-01-08 p-297db637ccc0df0b8babec5b (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 4. Deze vergoeding wordt pro rata temporis toegekend aan de arbeiders die verbonden zijn geweest voor een bepaalde tijd van minstens 3 maanden en in volledige onvrijwillige werkloosheid zijn tijdens de periode van de rustdagen.
HOOFDSTUK III. - Bijzondere bepalingen
```

### pc124-rest-days-cao-binding-2023-01-08 p-7c740ec3080198cabd2441b1 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 6. De patronale dienst bedoeld bij artikel 12 van de statuten van Constructiv is belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen welke voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
```

### pc124-rest-days-cao-binding-2023-01-08 p-342bb18537113dcc2fb44b32 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 8. De opzeggingstermijn betekend door de werkgever wordt geschorst tijdens de rustdagen die krachtens deze collectieve arbeidsovereenkomst en het voormeld koninklijk besluit nr. 213 worden toegekend :
- In de periode van 3 januari 2023 tot en met 6 januari 2023;
- In de periode van 26 december 2023 tot en met 5 januari 2024;
- In de periode van 23 december 2024 tot en met 3 januari 2025;
- In de periode van 22 december 2025 tot en met 2 januari 2026;
- In de periode van 21 december 2026 tot en met 31 december 2026.
HOOFDSTUK IV. - Strijd tegen de sociale fraude
```

### pc124-rest-days-cao-binding-2023-01-08 p-07d9da8d6258c5e262f38e65 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 9. In afwijking op artikel 5 bepaalt dit hoofdstuk :
1° specifieke regels voor de berekening van de dagelijkse forfaitaire vergoeding voor de arbeiders die tijdens de referteperiode gedurende tenminste 75 dagen tijdelijk werkloos werden gesteld bij gebrek aan werk wegens economische oorzaken;
2° de modaliteiten van terugvordering van een forfaitair bedrag bij de werkgevers indien de arbeiders tijdens de referteperiode gedurende tenminste 50 dagen tijdelijk werkloos werden gesteld bij gebrek aan werk wegens economische oorzaken.
Afdeling 1. - Definities
```

### pc124-rest-days-cao-binding-2023-01-08 p-e695ef4865e27bd2e32724ae (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 10. Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° "Referteperiode" : voor de pro rata berekening van de vergoeding is de referteperiode, de periode van 4 kwartalen die voorafgaat aan het kwartaal waarin de hoofdperiode van de rustdagen een aanvang neemt. Voor de terugvordering bij de werkgever is de referteperiode het kalenderjaar waarvoor de rustdagen zijn toegekend;
2° "Gepresteerde dagen" : alle dagen die aangegeven zijn via de DmfA-aangifte verminderd met de rustdagen (code 12), de vakantiedagen (codes 2 en 3) en de dagen economische werkloosheid (code 71);
3° "Dagen economische werkloosheid" : de dagen die zijn aangegeven via de DmfA-aangifte onder code 71;
4° "Baremiek dagbedrag" : het dagbedrag dat volgens de barema's van Constructiv wordt toegekend aan de arbeider die minder dan 75 dagen economische werkloosheid kende in de referteperiode;
5° "Pro rata dagbedrag" : het dagbedrag voor de rustdagen berekend volgens de formule bepaald bij artikel 11.
Afdeling 2. - Berekeningsformule van de vergoeding voor de rustdagen
```

### pc124-rest-days-cao-binding-2023-01-08 p-ae09644461bf83570ee8fc84 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 14. Indien de arbeider in de referteperiode bij meerdere werkgevers was tewerkgesteld, wordt er enkel overgegaan tot terugvordering bij die werkgever(s) bij wie er een overmatig gebruik van economische werkloosheid geweest is voor de betrokken arbeider in de referteperiode.
Er is een overmatig gebruik van economische werkloosheid in de zin van vorig lid wanneer het resultaat van de volgende formule groter of gelijk is aan 0,2185 :
Aantal dagen eco bij WG
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen
Het terug te vorderen bedrag wordt als volgt berekend :
Aantal vergoede dagen 60 EUR x Aantal dagen eco bij WG/ Aantal dagen eco in referteperiode
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-rest-days-cao-binding-2023-01-08 p-21bfdc48681caaa5b53b6484 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 15. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 8 januari 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-rest-days-cao-binding-2023-01-08 p-49cec96c331f9804de8a421e (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2023-03-30&lg_txt=N&numac_search=2022034349 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 maart 2023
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

### pc124-rest-days-cao-binding-2023-01-08 p-202b79592648a452fdb85218 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 11. Als de arbeider tijdens de referteperiode minstens 75 dagen economisch werkloos werd gesteld, wordt het dagbedrag van de rustdagen pro rata berekend volgens de volgende formule :
Baremiek dagbedrag x Gepresteerde dagen in refererteperiode/229
Het pro rata dagbedrag kan niet lager zijn dan het bedrag van de werkloosheidsvergoeding die wordt toegekend aan een werknemer met gezinslast - code 59, dat geldig is op 1 oktober van het jaar waarin de hoofdperiode van de rustdagen een aanvang neemt. Indien het resultaat van de voormelde berekening kleiner is dan dit minimumbedrag, wordt een pro rata dagbedrag toegekend gelijk aan dit minimumbedrag.
Afdeling 3. - Terugvorderingsmodaliteiten van een forfaitair bedrag bij de werkgevers
```

### pc124-rest-days-cao-binding-2023-01-08 p-b1b22c0b2c2d435922c11db8 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 12. Indien de arbeider tijdens de referteperiode ten minste 50 dagen economische werkloosheid heeft gekend, vordert Constructiv bij de werkgevers een forfaitair bedrag van 60 EUR terug voor elke rustdag waarvoor de arbeider de vergoeding heeft ontvangen bedoeld bij artikel 5 en artikel 9 van deze collectieve arbeidsovereenkomst.
```

### pc124-rest-days-cao-binding-2023-01-08 p-7e81e4218f917906475b0f05 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 13. Indien de arbeider in de referteperiode bij slechts één werkgever was tewerkgesteld, wordt bij deze werkgever het forfaitaire bedrag van 60 EUR teruggevorderd voor elke vergoede rustdag.
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-a62226d995e5bcd1326f8c34 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 6. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### pc124-cao-2019-09-30-travel p-264f6e03578ba20b36661db6 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

