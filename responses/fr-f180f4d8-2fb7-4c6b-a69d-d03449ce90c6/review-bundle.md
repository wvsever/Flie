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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-00bdb5bb-4c66-4473-995d-4ae635f6144b

- inputSha256: `795fed9d1842e85f361f4691b2fd24052ab22938c0249032301e7ee0570a188c`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (context), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (cited), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (cited), rsz-royal-decree-1969/p-4d79049d3254b2f748d06979 (context), rsz-royal-decree-1969/p-105cdcc27d1557d8fa0ea296 (cited), rsz-royal-decree-1969/p-a038692009c04d63cc8e40c1 (context), rsz-royal-decree-1969/p-4c36bcf4d60bd3c4e66fb87d (context), rsz-royal-decree-1969/p-11afe722abf9e351aebda158 (cited), rsz-royal-decree-1969/p-a93b8289a9fdd8bd129daeba (context), rsz-royal-decree-1969/p-9a4cf5427c1de6606bdf70f0 (context), social-security-principles-act-1981/p-06b89f17a6307951b405bd32 (context), social-security-principles-act-1981/p-ad8c4ad75043c7a378639488 (cited), social-security-principles-act-1981/p-b887e2b013bf7a148b829bc9 (context), annual-holidays-laws-1971/p-854a518a695a7dc0d9d63e83 (context), annual-holidays-laws-1971/p-236b7dc551bd03967a8ef356 (cited), annual-holidays-laws-1971/p-117e1743ebdb58517a591beb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","kind":"deadline","title":"RSZ royal decree 1969 art. 34: contributions are due on 31 March, 30 June, 30 September and 31 December; an employer with at least EUR 4,000 contributions in quarter K-2 pays monthly advances by the 5th (30/30/25%, Q4 30/35/15% of the same quarter a year before); without a basis EUR 450 a month from the third worker (RSZ charges EUR 450 for each worker from the third; not for PC 124 workers under Dimona art. 5); balance by the last day of the month after the quarter, but other dates for contributions on wage arrears and some termination indemnities (art. 35bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 35 en 15 pct."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comit"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"[1 [5 4.000,00]5 euro]1"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"ten laatste aangegeven en betaald worden, de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben, of in de maand die volgt op deze gedurende welke het recht van de werknemer op deze vergoedingen werd erkend door de werkgever of door een in kracht van gewijsde gegane beslissing , indien ze een periode dekken die geheel of gedeeltelijk voorbij is."},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-11afe722abf9e351aebda158","quote":"is de werkgever een bijdrageopslag van 10 pct. van hun bedrag verschuldigd"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"is bovenop deze procentuele voorschotten gehouden een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt."},{"id":"e19","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt."},{"id":"e20","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor"}],"actor":{"text":"Employer liable for social security contributions.","evidenceIds":["e1"]},"action":{"text":"Pays monthly advances by the 5th of the month following each month of the quarter when its K-2 contributions were at least EUR 4,000, and pays the balance by the last day of the month after the quarter, subject to the exceptions below (wage arrears, termination indemnities, extra PC 124 advance).","evidenceIds":["e2","e8"]},"conditions":[{"text":"Advance percentages: 30, 30 and 25% for quarters 1-3 and 30, 35 and 15% for quarter 4, of the contributions for the same quarter of the previous year; RSZ calculates and communicates the advances.","evidenceIds":["e3","e4","e9"]},{"text":"Without a calculation basis (no contributions in K-4 and/or K-2), EUR 450 per month from the third worker employed at the end of the second-to-last month. The decree says 'een voorschot ... van 450 euro ... vanaf de derde werknemer' without the words 'per worker'; RSZ, which calculates the advance, charges EUR 450 for each worker from the third (RSZ administrative instructions 2026/4, page 'Voorschotten', checked on 24 December 2026; guidance, not law, not archived).","evidenceIds":["e5","e9"]}],"exceptions":[{"text":"The EUR 450 is not due by a PC 124 (construction) employer for workers whose data under art. 5 of the Dimona decree of 5 November 2002 must be reported (art. 34bis applies instead, see lk-0745d4b2-4a64-4082-a7e4-e1139f45080e). In RSZ's instructions this exception covers only the employer's manual workers; its white-collar workers fall under the general rule of EUR 450 (guidance, see the limitations).","evidenceIds":["e6","e7"]},{"text":"The employer may reduce an advance to the percentage of the expected contributions of the current quarter when that is lower, without prejudice to the fixed indemnity of art. 54bis if the advance so paid proves insufficient.","evidenceIds":["e10","e12"]},{"text":"Wage arrears and termination indemnities (art. 35bis, by derogation from art. 34): contributions on wage arrears are declared and paid at the latest in the month after the month in which the employer, or a final court decision, recognised the worker's right to them, so arrears recognised on 5 April are due by 31 May, not 31 July. The same applies to the termination indemnities that art. 19, § 2, 2°, treats as wage where they cover a wholly or partly past period; for a future period they are due by the last day of the month after the quarter in which the indemnities are owed. Late payment costs a 10% surcharge and interest (art. 54). See lk-8141b1c7-7adf-4832-88bc-77251c81cc7a.","evidenceIds":["e15","e16","e17"]},{"text":"A PC 124 employer that owes percentage advances pays on top of them a monthly flat-rate advance of EUR 700 per additional manual worker, from the third, if its manual workforce grew by at least three between quarter K-4 and quarter K (art. 34bis, § 2; lk-0745d4b2-4a64-4082-a7e4-e1139f45080e).","evidenceIds":["e18"]},{"text":"Holiday contribution for manual workers: a part of 10.27% is paid only once a year, in the year after the holiday service year, on the date the King sets (Act of 29 June 1981, art. 38, § 3, 8°). The King may disapply that part for employers that contribute to the construction workers' subsistence fund (coordinated holiday laws, art. 65, § 2); whether construction employers owe the yearly part is not settled in the archive (lk-94810186-055a-4d8a-a7c7-746f658d6a32).","evidenceIds":["e19","e20"]}],"timing":[{"text":"Contributions due on 31 March, 30 June, 30 September and 31 December; advances by the 5th of each following month; for wage arrears and termination indemnities see the exceptions; current wording of the threshold sentence since 1 January 2014; the amount '4.000,00 euro' in the Minister's adaptation clause and the sentence on RSZ calculation of the advances since 1 April 2016.","evidenceIds":["e1","e2","e11","e13","e14","e9"]}],"quantities":[{"text":"Threshold EUR 4,000 in K-2; advances 30/30/25% (Q1-Q3), 30/35/15% (Q4); EUR 450 per month from the third worker; in RSZ's calculation EUR 450 for each worker from the third, so EUR 900 a month with four workers counted (guidance, see the limitations).","evidenceIds":["e2","e3","e4","e5","e9"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-b92b94c3677ea3007097cfe9 is art. 34.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: financial obligation outside the product; context for the company's payroll calendar only.","LR5 improvement 2026-12-11: the art. 54bis proviso added to the reduction of the advance, and the timing now separates the threshold sentence (KB 2013-12-08, in force 1 January 2014) from the '4.000,00' amount in the adaptation clause and the RSZ-calculation sentence (KB 2016-02-22, in force 1 April 2016).","Per worker or one amount: that the EUR 450 is due for each worker rests on RSZ's own calculation, not on an express word of the decree. The page 'Voorschotten' of the RSZ administrative instructions 2026/4 (https://www.socialsecurity.be, checked on 24 December 2026; guidance, not law, not archived) gives 'een forfait van 450,00 EUR voor elke werknemer vanaf de 3de werknemer die hij tewerkstelt op het einde van de voorlaatste maand (n-2)', and its example with four construction manual workers and four other workers comes to EUR 2,300 (450 x 2 + 700 x 2).","The same RSZ page differs from the decree on two points (guidance, not law). It asks advances only when the contributions for K-2 were above EUR 4,000, where the decree says EUR 4,000 or more. For an employer that owed contributions for K-2 but none for K-4, it asks the flat-rate advance only above that same limit, which the decree does not state for the flat-rate advance.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date. The rules of arts. 34bis and 35bis in the exceptions have their own dates. The later changes of 20 March 2020 and 1 January 2022 concern only recognised social secretariats and provincial or local administrations, which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-179d1210-1833-41c0-93fc-18dbdd395a41

- inputSha256: `72769d1ee401a8cf3e4b609ffb21e176b8f50a888a81987606ab8f5e80deedba`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (cited), rsz-checkinatwork-rest-user-guide-1-4/p-10ac2734eda6b523211c7270 (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (cited), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (context), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-179d1210-1833-41c0-93fc-18dbdd395a41","kind":"deadline","title":"Royal decree 11 February 2014 art. 11: equivalence guarantees for another automatic registration method (not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;"},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden gelinkt aan de identiteit van een geauthentificeerde verzender."},{"id":"e9","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"opgeheven."},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e13","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e14","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e15","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e16","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e17","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e18","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats."},{"id":"e19","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"(/presenceRegistrations/registerInBulk)"},{"id":"e20","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e21","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat"},{"id":"e22","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend."},{"id":"e23","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd"},{"id":"e24","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8570e9f1a7a71062027cf3ef","quote":"CIAO_32 Termijn voor ontvangst van de registratie"},{"id":"e27","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:"},{"id":"e28","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen"},{"id":"e29","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e30","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd"},{"id":"e31","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e32","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e34","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e35","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft"},{"id":"e36","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"beschikbaar. geen aanwezigheidsregistratie meer uit te\nvoeren voor de duur van de niet-\nbeschikbaarheid. Die moet wel verifieerbaar\nzijn."},{"id":"e37","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e38","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e39","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e40","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e41","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e42","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e43","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"3° ze worden uitgevoerd op het ogenblik dat:\n- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;\n- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.\nZe dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e44","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e45","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e46","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"Als het probleem niet veroorzaakt wordt door u of\ndoor middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur"},{"id":"e47","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"De medewerker is de smartphone vergeten of In dat geval kan er geen\nde batterij is leeg. aanwezigheidsregistratie gebeuren. De\nbetrokken persoon riskeert een sanctie bij een\nmogelijke controle."}],"actor":{"text":"Registrations made through another automatic registration method.","evidenceIds":["e1"]},"action":{"text":"Must use secured applications requiring prior identification, contain the same data as arts. 7 and 8, be positively acknowledged, be recorded immediately in the database, undergo the same form and consistency checks and be linked to an authenticated sender; until 31 December 2026 they also complete the art. 7, 4° timestamp with the day(s) of actual presence (5°). Cleaning activities have their own rules (see the exceptions).","evidenceIds":["e2","e3","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act: on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2).","evidenceIds":["e45"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): a registration sent to registerInBulk is answered per item with either the created registration (with its unique id) or an error list explaining why it was not created; consistency remarks are computed asynchronously and a FAILED validity does not mean the registration was refused, it stays valid and can be consulted; only real-time registrations are accepted, not those more than 10 minutes late, while remark CIAO_32 flags a registration received after the time limit.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e33","e34"]}],"exceptions":[{"text":"RSZ procedures v5.0 for technical failure, negligence or mistake (for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, undated): if a supplier's system fails, try another channel; if no channel works and the problem is not caused by the employer or by means the employer provides but by the infrastructure (power or internet failure), workers are exempt from registering at that moment, the reason may be verified, and they register at the next registration moment once the failure is fixed; if the Check in and out at work service itself is unavailable, no registration is needed for as long as that lasts, provided the unavailability is verifiable; a forgotten registration cannot be put right, and a forgotten smartphone or an empty battery is no exemption: the person risks a sanction on inspection.","evidenceIds":["e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e46","e47"]},{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own guarantees for another automatic registration method (art. 2). One registration on entry, or an earlier one, is not enough: a worker or a person treated as one, including a self-employed person (art. 23, 1°) registers at the moment the activities and the rest breaks begin and end; an employer, contractor or subcontractor (art. 23, 2° and 3°) at the moment of arrival at and departure from the workplace. A positive acknowledgement of receipt is required each time. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e37","e38","e39","e40","e41","e42","e43","e44"]}],"timing":[{"text":"At the latest on the day of presence and at the latest when the person enters the workplace; other moments apply to cleaning activities (see the exceptions).","evidenceIds":["e4"]},{"text":"From 1 January 2027 point 5° (completing the timestamp with the days of actual presence) is repealed (royal decree of 16 September 2026, arts. 7 and 8). Points 1° to 4°, 6° and 7°, including the latest moment in 3°, are not amended.","evidenceIds":["e10","e11","e12","e13"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): registration in Checkinatwork must be made daily, before the person who carries out the works starts work; the notice of 30 July 2026 puts the start of the IN and OUT obligation on 1 April 2027.","evidenceIds":["e14","e15","e16"]},{"text":"Guidance (INSTRUCTION, not law): RSZ's Check in and out at work employer page says that, for the IN and OUT regime, registration cannot be made in advance; FOD WASO's Beswic article reads the Programme Act as requiring registration in real time by the person concerned at the workplace.","evidenceIds":["e17","e18"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Point 3° still says registration happens \"at the latest\" on the day and at entry, while arts. 4 and 9 from 1 January 2027 provide only immediate registration and art. 10 is repealed; how far ahead a registration may still be made is not settled by the text and stays open. RSZ's Checkinatwork portal (guidance) says only that registration must be made daily, before work starts; RSZ's Check in and out at work employer page and FOD WASO's Beswic article (guidance, rsz-ciao-employer-page, beswic-check-out-at-work-2026-10-09) say registration cannot be made in advance and must be made in real time, but they are not law and do not amend 3°. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Supports Flie's stance of no silent backdating or offline statutory replay after entry. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 requires the data to be registered and sent 'onmiddellijk' to the database and each contractor to let every person register before entering or leaving the site; art. 127 requires registration at each arrival and departure. This is consistent with the claims; the Act does not say how far ahead a registration may be made, so the open point on point 3° stays open. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and procedures v5.0 (guidance, not law) were added: acknowledgement per registration, asynchronous checks, real-time acceptance (no more than 10 minutes late) and what to do on failure. They do not amend 3° ('at the latest'). The guide's '10 minutes not accepted' and remark CIAO_32 (received after the limit) do not fully agree. Committee report 024 says nothing on art. 11.","Open points: the conflict between the royal decree of 16 September 2026 (1 January 2027) and the guidance (1 April 2027) and the open point on 3° stay unresolved."]}
```

## lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e

- inputSha256: `3b69cd6d353843b3f21666314616cd2ef4a6963b26de5bd15619ca8fe9ad2882`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (context), rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (cited), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e","kind":"definition","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction is not tied to a worker: the employer chooses each quarter the worker (non-overlapping employment lines) for a rank; the 1st-worker right lapses after 12 consecutive months without an eligible worker, while an nth-worker right can still be used within its 20 quarters while a balance of quarters remains","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest."},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden."},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren."},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"en er nog een saldo rechtopenende kwartalen beschikbaar is."},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest."},{"id":"e15","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen."},{"id":"e17","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e18","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden."},{"id":"e19","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022."},{"id":"e20","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"wordt voor de kwalificatie ‘nieuwe werkgever’ en voor het toekennen van de vermindering, nooit rekening gehouden met:\njongeren tot 31 december van het jaar dat zij 18 worden;\nleerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;\ndienstboden;\ngelegenheidsarbeiders in de land- en tuinbouwsector;\ngelegenheidswerknemers in de horeca"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"verenigingswerkers - socioculturele sector en sport - artikel 17\nalle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan."},{"id":"e23","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"Met (leerlingen), dienstboden, deeltijds leerplichtigen (, [7 gelegenheidswerknemers en flexi-jobwerknemers]7) wordt geen rekening gehouden voor wat betreft de toepassing van"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om voor de doelgroepvermindering in aanmerking te komen moet de werknemer uiteraard wel voldoen aan de algemene voorwaarden om van een doelgroepvermindering gebruik te kunnen maken, in het bijzonder wat betreft de prestaties, die, als de werknemer niet verbonden is door een minstens halftijdse arbeidsovereenkomst, 27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal"},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"Er is dus geen keuze binnen de simultane TBE bij welke werknemer de vermindering in rekening wordt gebracht, enkel binnen de juridische entiteit."}],"actor":{"text":"Employer with an open first-recruitment reduction right.","evidenceIds":["e1"]},"action":{"text":"May choose each quarter to which eligible worker it applies the reduction for a given rank, including successive workers in the same quarter, as long as the employment lines on which that rank is applied do not overlap; the worker who opened the right need no longer be employed.","evidenceIds":["e1","e2","e11"]},"conditions":[{"text":"An exact 'right opening' date is needed to apply the reductions correctly; an nth-worker reduction stays tied to the legal entity where the right-opening worker was hired. In a simultaneous technical business unit the choice of worker therefore exists only within that legal entity.","evidenceIds":["e8","e10","e25"]},{"text":"Workers who neither open a right, nor can be chosen for the reduction, nor count towards the number of workers (RSZ instructions): young people until 31 December of the year they turn 18, apprentices in alternating training (art. 1bis of the royal decree of 28 November 1969), domestic servants, occasional workers in agriculture, horticulture and hospitality, flexi-job workers, association workers under art. 17, and all workers outside the Act of 27 June 1969, such as job students and IBO trainees. Law: apprentices, domestic servants, pupils in part-time compulsory education, occasional workers and flexi-job workers are left out of account (royal decree of 16 May 2003, art. 16, § 2). An employer with one worker and one apprentice therefore has one worker for this purpose, not two. See lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39.","evidenceIds":["e9","e20","e21","e22","e23"]},{"text":"The chosen worker must also meet the general conditions for target-group reductions: without an at least half-time contract, performance of at least 27.5% of full time over the whole quarter.","evidenceIds":["e24"]},{"text":"Law: each reduction can be enjoyed for only one worker per simultaneous technical business unit, except for reductions already started before 1 January 2022 in units that existed as such on 1 January 2022 (royal decree of 16 May 2003, art. 16, § 4).","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"The 1st-worker right, opened for an unlimited time, lapses if for 12 consecutive months no eligible worker is employed; the initial conditions must then be met again. An nth-worker right can be resumed after more than 12 months without n workers as long as its 20 quarters have not expired and a balance of unused quarters is still available.","evidenceIds":["e3","e4","e5","e6","e12"]}],"timing":[{"text":"An nth-worker right runs for 20 quarters from the quarter of hire. For rights opened from 1 July 2026 the reduction can be applied in at most 12 of those 20 quarters (also royal decree of 16 May 2003, art. 16, § 1, 2° to 5°, law); older rights follow transitional schemes (lk-d993ccb1-e6a9-4b31-9bed-ed0703845710). It applies only in a quarter in which at least n workers are or were employed at the same time. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba). A new 20-quarter period can start only after 12 consecutive months with no more than n-1 workers at the same time. Replacement of a departed worker on the same reduction is allowed from 1 January 2022.","evidenceIds":["e5","e7","e11","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-f3f853a046224e55715f4d22, p-c296d8562e725d52906fce08 and p-42094ae3fe9bbe765188d735.","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3a60caae-c47c-45de-9958-a4f762dd081d

- inputSha256: `18d59862d2a652348a97a5836f34c3b22fe6caf750ac76093ea18b86d152b9ef`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (cited), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (context), royal-decree-2014-02-11/p-f84033dc17409f529d700391 (context), royal-decree-2014-02-11/p-883da65f073eb4ee91a62985 (cited), royal-decree-2014-02-11/p-d51f21524e118d4530a0ac5b (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), royal-decree-2026-09-16/p-8632a5194e337feac5cf1771 (context), royal-decree-2026-09-16/p-c60d4822b09911c814937dc7 (cited), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (cited), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), liantis-checkinatwork-postponement-2026-09-11/p-d7f9be2af68f26dd193d4337 (context), nar-advice-2465-attendance-registration/p-b9aa19ddf939783e8d85abfa (cited), nar-advice-2465-attendance-registration/p-9a3725d80fd54c835bfa2c88 (cited), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), nar-advice-2465-attendance-registration/p-63a3770dc547214198422e5d (context), nar-advice-2465-attendance-registration/p-79e9124f888cb4daa6157adf (cited), nar-advice-2465-attendance-registration/p-ee8fc2c1e72eb88af9e1a09f (context), hrpbw-advice-281-check-out-construction/p-a88c1f49963a53d3602439b5 (context), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (cited), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), workinginbelgium-check-in-and-out-at-work/p-fcc6baffc68bf812b21c946c (context), workinginbelgium-check-in-and-out-at-work/p-97a1cba0740e7e32089681ac (cited), workinginbelgium-check-in-and-out-at-work/p-e07971dba20d4822bfd7ac02 (context), rsz-checkinatwork-citizen-page/p-3d6d348d25f25dec12645d00 (context), rsz-checkinatwork-citizen-page/p-29d41f2b2f3dd64539e86322 (cited), rsz-checkinatwork-citizen-page/p-2e0d463fdd41cb37934e8228 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context), chamber-doc-56-1378-001-programme-act-bill/p-17a42a1dbe7ff4068b314c8f (context), chamber-doc-56-1378-001-programme-act-bill/p-159ec6f84c25fb86a640d588 (cited), chamber-doc-56-1378-001-programme-act-bill/p-14de450289fcedef93825c7e (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (cited), cleaning-attendance-royal-decree-2024/p-946893e47b54672a0914c1b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3a60caae-c47c-45de-9958-a4f762dd081d","kind":"threshold","title":"Royal decree 11 February 2014 art. 10: anticipatory registration up to 31 calendar days, cancellable until end of day (repealed from 1 January 2027; not for cleaning activities)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"kan gebeuren voor een periode van maximum eenendertig kalenderdagen."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-883da65f073eb4ee91a62985","quote":"kunnen worden geannuleerd tot op de dag waarop ze betrekking hebben, uiterlijk om 10 uur."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e8","sourceId":"royal-decree-2026-09-16","passageId":"p-c60d4822b09911c814937dc7","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e13","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e14","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e15","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e17","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-11c7b10b1ca25d1f0689c960","quote":"intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027"},{"id":"e18","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-9a3725d80fd54c835bfa2c88","quote":"tie\", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit."},{"id":"e19","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-b9aa19ddf939783e8d85abfa","quote":"door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de"},{"id":"e20","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-79e9124f888cb4daa6157adf","quote":"een Limosa-aangifte, elektronische tijdelijke werkloosheid (eC3.2), momenteel kan"},{"id":"e21","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-d84646e9001b33a9e79f8fb3","quote":"- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop"},{"id":"e22","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft."},{"id":"e23","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e24","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-97a1cba0740e7e32089681ac","quote":"Als werkgever kunt u de registratie niet op voorhand doen."},{"id":"e25","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-29d41f2b2f3dd64539e86322","quote":"Elke werkdag moet je je aanwezigheid registreren, ofwel de dag zelf, ofwel op voorhand."},{"id":"e26","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden \"tegelijk\" en de woorden"},{"id":"e27","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e28","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e29","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e30","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"anticipatieve registratie uit te sluiten."},{"id":"e31","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"De voorafgaande registratie zal worden afge-"},{"id":"e32","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-159ec6f84c25fb86a640d588","quote":"werkgevers niet langer op voorhand vanop afstand de"},{"id":"e33","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"afschaffen van de anticipatieve registratiemogelijkheid."},{"id":"e34","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"door de werkgever worden gedaan in de plaats van de"},{"id":"e35","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e36","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"500.000"},{"id":"e37","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e38","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e39","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e40","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e41","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e42","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e43","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes"},{"id":"e44","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e45","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"3° ze worden uitgevoerd op het ogenblik dat:\n- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;\n- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.\nZe dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e46","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e47","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-a4a229587f45bd0443c55ec9","quote":"De gegevensbank maakt een onmiddellijke registratie mogelijk."}],"actor":{"text":"Self-employed person for own work, or employer for its employees.","evidenceIds":["e3"]},"action":{"text":"May register presence in advance through another automatic method; data must be correct and positively acknowledged, and may be cancelled for a given person. This does not hold for cleaning activities (see the exceptions).","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Art. 10 operates only within the presence-registration duty of the Welfare Act art. 31bis § 2, that is for construction sites where the works are worth at least EUR 500,000 excluding VAT; it does not apply to sites outside that scope.","evidenceIds":["e1","e35","e36"]}],"exceptions":[{"text":"Cleaning: since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, whatever the joint committee of the undertaking that carries them out, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them art. 10 gives no right to register in advance, also before 1 January 2027: the royal decree of 15 May 2024, in force since 1 September 2024, provides only for immediate registration (arts. 1, 2 and 6). A worker or a person treated as one, including a self-employed person (art. 23, 1°) registers at the moment the activities and the rest breaks begin and end; an employer, contractor or subcontractor (art. 23, 2° and 3°) at the moment of arrival at and departure from the workplace. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47"]}],"timing":[{"text":"Cancellation possible until the end of the day the data relate to; the draft's 10 o'clock limit criticised by the Council of State was not retained.","evidenceIds":["e5","e6"]},{"text":"Art. 10 applies until 31 December 2026 and is repealed from 1 January 2027 (royal decree of 16 September 2026, arts. 6 and 8), together with the anticipatory-registration wording in arts. 4, 7, 4°, 8, 6° and 9.","evidenceIds":["e7","e8","e9","e10","e26","e27","e28","e29"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law) puts the start of the IN and OUT obligation on 1 April 2027 and says that from then works in immovable property can no longer be registered in Check in at work; it says nothing about anticipatory registration.","evidenceIds":["e11","e12","e13"]},{"text":"SECONDARY commentary (Liantis, 11 September 2026, not law): under the new rules it will no longer be possible to register persons in advance; registration must happen when the person enters the site and again when leaving. Liantis says RSZ confirmed the new rules take effect on 1 April 2027 and that the current system applies until 31 March 2027; it does not say whether advance registrations are still accepted between 1 January and 31 March 2027 or what happens to advance registrations already made.","evidenceIds":["e14","e15","e16","e17"]},{"text":"Preparatory texts (not law): the National Labour Council (advice 2.465 of 21 October 2025) records that the draft decree removes anticipatory registration from arts. 4 and 9 and repeals art. 10, and that controls such as proof of a Limosa declaration and electronic temporary unemployment (eC3.2) can currently be checked through advance registration, asking for another solution; the High Council (advice 281 of 2 June 2026) notes that abolishing employers' advance remote registration makes registration hard for foreign workers when no device is on site.","evidenceIds":["e18","e19","e20","e21"]},{"text":"Guidance (INSTRUCTION, not law): FOD WASO's Beswic article of 9 October 2026 says employers' possibility to register workers in advance or remotely (anticipatory registration) is abolished; RSZ's Check in and out at work employer page and the Working in Belgium page say that, for works in immovable property from 1 April 2027, registration cannot be made in advance and an employer cannot register in advance. RSZ's Checkinatwork citizen page, describing the current Checkinatwork service, still says presence must be registered each working day, either the same day or in advance, without an end date for that statement.","evidenceIds":["e22","e23","e24","e25"]},{"text":"Preparatory texts (not law): the Council of State (advice 79.084/16) describes the draft decree as excluding anticipatory registration; the minister told the Social Affairs committee (report of 20 March 2026) that prior registration will be abolished; the explanatory memorandum to the Programme Act bill says employers can no longer register their workers' presence in advance from a distance, that the anticipatory registration possibility is abolished and that registration can no longer be made in advance by the employer in place of the worker. None of them gives a transitional rule.","evidenceIds":["e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Maximum period of thirty-one calendar days.","evidenceIds":["e2"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Still open: no text with legal force says whether anticipatory registrations made in December 2026 for presence days from 1 January 2027 remain valid or until when they can be cancelled, or whether Check in at work still accepts anticipatory registrations between 1 January 2027 (art. 10 repealed by the royal decree of 16 September 2026, legislation) and 1 April 2027 (the start RSZ announces). Guidance points both ways: RSZ's Check in and out at work pages (rsz-ciao-employer-page, workinginbelgium-check-in-and-out-at-work) and FOD WASO's Beswic article (beswic-check-out-at-work-2026-10-09) say advance registration is abolished under the new regime, while RSZ's Checkinatwork citizen page (rsz-checkinatwork-citizen-page, archived 8 December 2026) still offers registration 'in advance' for the current service; Liantis (SECONDARY) says the current system applies until 31 March 2027. The National Labour Council and High Council advices (preparatory) describe the abolition but propose no transitional rule. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","The Council of State remark is non-normative context. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 requires the data to be sent 'onmiddellijk' to the database and every person to be able to register before entering or leaving the site; art. 127 requires registration at each arrival and departure. The Act does not mention anticipatory registration; it is consistent with the repeal of art. 10 from 1 January 2027 and has no transitional rule, so the open point stays open. Claims unchanged.","The removal of the anticipatory wording in arts. 4, 7, 4°, 8, 6° and 9 from 1 January 2027 is quoted from arts. 2 to 5 of the amending royal decree of 16 September 2026.","Follow-up 2026-12-10: committee report 024, the bill's explanatory memorandum (doc 56-1378/001) and Council of State advice 79.084/16 were read and added; they confirm the abolition and give no transitional rule. The 2025 RSZ FAQ (rsz-checkinatwork-faq-2025-10-15) covers the cleaning regime and says nothing on advance registration in construction. Still open: whether registrations made in advance before 1 January 2027 for later days stay valid, and whether Check in at work accepts them between 1 January and 31 March 2027 (conflict 13).","LR5 improvement 2026-12-10: added the scope condition (EUR 500,000 excluding VAT, welfare-act-1996 art. 31bis § 2) that the empty conditions array left out; the threshold itself is stated in the Welfare Act, not in the quoted passage of the royal decree.","LR5 improvement 2026-12-10 (second): the scope condition now cites welfare-act-1996 art. 31bis, § 2 (passage p-d03fc06e3dd6188a0260f476, e35 and e36: the section applies to temporary or mobile construction sites where works of EUR 500,000 or more excluding VAT are carried out; the amount is set in the Act as amended by the royal decree of 15 February 2016, in force 1 March 2016). The royal decree's art. 10 passage (e1) itself does not contain the threshold."]}
```

## lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248

- inputSha256: `2494e170d77603b5c452b93bcce8e9a3efc3894e1b5c7ebc292db15fb0737242`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-overview/p-6f0d61f2a8e00db11d22a19e (context), rsz-withholding-overview/p-bd351af719a370b01b85c3c9 (cited), rsz-withholding-overview/p-86c00c41618dffb79526fc1d (context), rsz-withholding-overview/p-66f6339d9ef92c4c4a52dab9 (context), rsz-withholding-overview/p-b2539731b4a7b85ab392e8a0 (cited), rsz-withholding-overview/p-41e4c0f75b643f196b2721e6 (context), rsz-withholding-contractors-clients-notice/p-de56f64b3b46d3c02beff2d6 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (cited), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-27d3370f8a41abf19cc4e381 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-6fed2588a6f6b5177ef4b467 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-d8a6a5ee0f7fb3907eebd075 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-8af355c9f039f379825978e6 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (context), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (context), royal-decree-2019-12-20/p-acdb6aca85fc273087f0f1d7 (context), royal-decree-2019-12-20/p-dbdfa269947dca0a504f4077 (cited), royal-decree-2019-12-20/p-481fa43f0a11ad55bb956bfc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248","kind":"threshold","title":"Withholding percentages: tax 15%, social 35% (RSZ/funds) and 15% (RSVZ), each of the amount owed at the payment excluding VAT","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"35%: statuut RSZ (en/of PDOK/FZBZ)\n15%: statuut RSVZ\n50%: som van bovengenoemde statuten"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-bd351af719a370b01b85c3c9","quote":"Fiscaal luik FOD Financiën 15% Het bedrag van de inhouding op een factuur (excl. btw) is beperkt tot maximaal 50% voor beide luiken."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-b2539731b4a7b85ab392e8a0","quote":"moet een inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw)"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"Fiscaal luik FOD Financiën 15% Het bedrag van de"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"RSVZ 15% luiken."},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"maximaal 50% voor beide"},{"id":"e8","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity"},{"id":"e9","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation obligation 15  35"},{"id":"e10","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation noObligation 0  50"},{"id":"e11","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-d8a6a5ee0f7fb3907eebd075","quote":"noObligation obligation obligation 15  15"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e16","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e22","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e23","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e24","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e26","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e27","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e28","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e29","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e30","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e31","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e32","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e33","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e34","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e35","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft."},{"id":"e36","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."},{"id":"e37","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e38","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e39","sourceId":"royal-decree-2019-12-20","passageId":"p-dbdfa269947dca0a504f4077","quote":"Het attest bedoeld in artikel 55, § 5, tweede lid van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen is geldig gedurende twintig dagen volgend op de uitreiking ervan door de bevoegde ontvanger."}],"actor":{"text":"Payer applying the withholding.","evidenceIds":["e1"]},"action":{"text":"Applies the percentage the law sets and RSZ's status shows: tax part 15%; social part 35% for RSZ and/or fund status, 15% for RSVZ status, or 50% for both social statuses (RSZ guidance for the combined figure).","evidenceIds":["e1","e2","e12","e13","e14"]},"exceptions":[{"text":"The RSZ and tax withholdings are limited, where applicable, to the payee's debts at the moment of payment (art. 30bis, § 4, third paragraph; Recovery Code art. 55, § 3). Art. 15/1, § 6 of royal decree no. 38 has no such limitation for the RSVZ 15%.","evidenceIds":["e15","e16","e14"]},{"text":"Where the payer establishes from the public database of RSZ or of FOD Financiën that it must withhold and the invoice is EUR 7,143 or more, it invites the co-contractor to provide a certificate of the debt (art. 30bis, § 4, sixth paragraph; Recovery Code art. 55, § 5); the certificate route limits the part concerned to the certified debt, only where that debt is lower than the withholding and only while the certificate is valid: twenty days after its issue (RSZ part: art. 23, second paragraph, of the royal decree of 27 December 2007, lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9; tax part: art. 5 of the royal decree of 20 December 2019). An older certificate, for example one received for an earlier progress invoice, no longer counts. If the co-contractor confirms that the debts exceed the withholding, or gives no certificate within a month of the request, the payer withholds 35% of the invoice amount (RSZ part) or 15% of the amount it owes, excluding VAT (tax part).","evidenceIds":["e17","e15","e16","e37","e35","e36","e38","e39"]},{"text":"The art. 30bis, § 4 withholdings do not apply to a payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and whose workers all hold a valid posting certificate.","evidenceIds":["e18"]},{"text":"Self-employed debts are not 'social debts' for the RSVZ 15% to the extent that the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (royal decree no. 38, art. 15/1, § 1, 5°, fourth indent); read with 'en' as requiring both, the RSVZ 15% then does not add to 35% + 15%.","evidenceIds":["e19","e20","e21"]},{"text":"Tax part: sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e22"]},{"text":"RSZ part: debts under a payment plan obtained from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a final court decision, are not taken into account in the RSZ databases if the debtor proves that the instalments are strictly respected (Act of 27 June 1969, art. 12, § 3, second paragraph). When an employer is not regarded as a debtor towards RSZ or a fund is in lk-78ea0afe-fcec-4587-8031-63462a9dc683.","evidenceIds":["e23","e24"]},{"text":"RSVZ part: also not counted as social debts (royal decree no. 38, art. 15/1, § 1, 5°, first to third indents): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, and amounts under a correctly observed payment plan.","evidenceIds":["e19","e25","e26","e27","e28","e29","e30","e31"]},{"text":"None of the three withholdings applies to a principal who is a natural person having the works carried out exclusively (tax part: 'louter') for private purposes (art. 30bis, § 10; Recovery Code art. 58; art. 15/1, § 7, of royal decree no. 38).","evidenceIds":["e32","e33","e34"]}],"quantities":[{"text":"Law: 35% (Act of 27 June 1969, art. 30bis, § 4), 15% (Recovery Code art. 55, § 1) and 15% (royal decree no. 38, art. 15/1, § 6), each of the amount the payer owes at that payment ('van het door hem verschuldigde bedrag'), excluding VAT, withheld at that payment.","evidenceIds":["e12","e13","e14"]},{"text":"RSZ guidance: tax 15% of the invoice excl. VAT; social 35%, 15% or 50%; total withholding on an invoice (excl. VAT) capped at 50% for both parts together. RSZ's notice to contractors and principals has the same table (tax 15%, RSZ and/or funds 35%, RSVZ 15%, capped at 50% for both parts).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"RSZ's BillRetainment test scenarios v2.1 (INSTRUCTION, simulation data of 13 March 2026), columns RSZ, RSVZ, FOD Financiën, fiscal %, social %: with obligations towards all three the result is 15% fiscal and 35% social, the RSVZ 15% not being shown; RSZ and RSVZ without tax debts give 0% and 50%; RSVZ and tax debts without RSZ debts give 15% and 15%.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["The RSZ guidance quoted here is an archived web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The 50% cap is RSZ's wording; no statutory text read sets a joint cap. Art. 15/1, § 1, 5°, fourth indent of royal decree no. 38 (e19 to e21) gives the same result: with debts towards RSZ (or a fund) and the tax authority, the self-employed debts do not count for the RSVZ withholding, so the total stays at 35% + 15%; with RSZ and RSVZ debts only it is 35% + 15%. Whether that indent needs both debts (literal 'en') or one is not settled by the text (see lk-581d76b9); the test scenarios v2.1 match the literal reading. Register Q-e694eb3e conflict 56 records 'no joint cap' in law; the owner may wish to revisit it in the light of this indent.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","RSZ's notice and the BillRetainment test scenarios v2.1 are guidance sources for the percentages, the cap and the combined results; no legal source for the 50% cap was found in them.","The percentages, their base (the amount owed at the payment, excluding VAT) and the statutory limits are cited from the statutes; the RSZ figures and the 50% cap are guidance. Art. 30ter is not cited here."]}
```

## lk-65e66af8-a945-4c58-936c-c090480c630d

- inputSha256: `87104edf5b2847181cc492e3d97c23ba3b39f02c160c7b5c9300d2ea3d4f4880`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (cited), royal-decree-2007-12-27-gazette/p-c27f516f8ba061fe80fedcee (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65e66af8-a945-4c58-936c-c090480c630d","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §3: components of an employer's own social debts for that decree (not the definition for withholding and joint liability under art. 30bis)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de socialezekerheidsbijdragen;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de eventuele gerechtelijke kosten."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e9","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever."},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"Employer.","evidenceIds":["e1"]},"action":{"text":"For this decree, own social debts consist of social security contributions, contribution surcharges and late interest (art. 28 of the Act of 27 June 1969), fixed indemnities (arts. 28, 29, 29bis and 30 of that Act and art. 38 §3quater of the Act of 29 June 1981) and any court costs. The paragraphs of art. 26 that used this list (§§ 1, 2 and 2/1) are repealed from 1 April 2019. The list is not the definition for withholding and joint liability in construction (see the exceptions).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e11"]},"exceptions":[{"text":"Withholding and joint liability for works (art. 30bis of the Act of 27 June 1969): the Act has its own, wider definition in § 3, seventh paragraph. Own social debts are there the sums that may be due, in the capacity of employer, to RSZ or to a subsistence fund (Fonds voor bestaanszekerheid), so debts to the construction fund count too. When an employer is or is not regarded as a debtor (missing declarations or wage data, EUR 2,500 towards RSZ, the PC 124 provisions, EUR 70 towards the fund) follows from § 3 and § 3/1: see lk-779d3696-bfdc-4084-9c84-e2ecd192aafc.","evidenceIds":["e10"]}],"limitations":["Quoted from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The archived consolidated text (royal-decree-2007-12-27, amendments published up to 12 February 2026) has the same six items; later amendments were not checked.","Do not use this list to decide whether a contractor or subcontractor has own social debts for withholding or joint liability: art. 30bis, § 3, of the Act of 27 June 1969 decides that. §§ 1, 2 and 2/1 of art. 26 are repealed from 1 April 2019; which provisions still rely on the list of § 3 was not established. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: the same art. 26, § 3, from the consolidated text royal-decree-2007-12-27 is stated in lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61; the wording is unchanged.","The consolidated text royal-decree-2007-12-27 (amendments published to 12 February 2026) carries § 3 with the same six items, while §§ 1, 2 and 2/1 are repealed from 1 April 2019. Art. 29bis of the Act of 27 June 1969, named in the list, is itself repealed from 1 September 2015 (see lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8","e9"],"note":"Art. 43 of the royal decree of 27 December 2007: in force on 1 January 2008; the exclusions listed there do not concern art. 26. The archived consolidation (amendments published up to 12 February 2026) prints art. 26, § 3, with the same six items and no amendment marker; the amendments of 2010, 2013 and 2018 noted under the article are not marked in § 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f247b86-362f-4f86-a85e-ba9ee726a18b

- inputSha256: `ba6ffc900488e84bc8767e829b5ccfcbb07be4643e19a38061dfe68c185f91e7`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (context), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (cited), rsz-withholding-faq-invoice/p-15bee4ef2a912785b70b9baa (cited), rsz-withholding-faq-invoice/p-950a1d0cbbf0d17303d83c3b (context), rsz-withholding-overview/p-46ca57f405b1a5b945019f36 (context), rsz-withholding-overview/p-66f6339d9ef92c4c4a52dab9 (cited), rsz-withholding-overview/p-b2539731b4a7b85ab392e8a0 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-8af355c9f039f379825978e6 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-301e41e91e46382ad901d53e (cited), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (cited), rsz-withholding-contractors-clients-notice/p-40118ea9112b643eccb7f27c (context), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f247b86-362f-4f86-a85e-ba9ee726a18b","kind":"reference","title":"RSZ guidance (not law): preparing the social-part withholding payment and stating its unique structured communication","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-3facccfc250e8073957717a1","quote":"U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Vermeld de gestructureerde mededeling bij de betaling van de inhouding."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"gebruik een gestructureerde mededeling niet voor meerdere voorbereidingen, want elke mededeling is uniek"},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-66f6339d9ef92c4c4a52dab9","quote":"De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-Box Enterprise of per post een melding van uw inhouding op factuur."},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld."},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller"},{"id":"e8","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-301e41e91e46382ad901d53e","quote":"Hierbij wordt de consultatiereferentie (resultaat van eerste methode) meegegeven"},{"id":"e9","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-301e41e91e46382ad901d53e","quote":"Een gestructureerde mededeling kan ook aangevraagd worden zonder voorafgaande consultatie."},{"id":"e10","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze"},{"id":"e11","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld"},{"id":"e12","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen\nvoorziet geen beperking."},{"id":"e13","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e14","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"Het afgeleverde attest is geldig tijdens de 20 dagen die volgen op de uitreiking ervan."},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."}],"actor":{"text":"Payer applying the withholding.","evidenceIds":["e1"]},"action":{"text":"RSZ guidance: the payer may prepare ('U kunt ... voorbereiden') the social-part payment via checkinhoudingsplicht.be or BillRetainment, which returns a structured communication, and RSZ asks that it be stated on the payment ('Vermeld'); for the tax part, RSZ says to request an attestation from FOD Financiën and pay with the structured communication it states. The withheld undertaking is notified via e-Box Enterprise or by post.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"RSZ guidance: each structured communication is unique to one preparation and is not to be reused for several preparations.","evidenceIds":["e3"]},{"text":"RSZ's notice (INSTRUCTION): the structured communication is obtained after completing the preparation steps and lets the payment be processed automatically and the undertaking's situation be updated sooner.","evidenceIds":["e6","e7"]},{"text":"BillRetainment test scenarios v2.1 (INSTRUCTION): the preparation can pass the consultation reference returned by the status search, or can be requested without a prior consultation, in which case it returns a consultation reference itself.","evidenceIds":["e8","e9"]},{"text":"With an RSZ certificate limiting the withholding (invoice of EUR 7,143 or more), the principal prepares the withholding in the usual way, receives a structured communication and pays the amount on the certificate with that communication (RSZ notice, INSTRUCTION). This holds only while the certificate is valid, that is for twenty days after its issue by RSZ (law: art. 23, second paragraph, of the royal decree of 27 December 2007; the notice says the same), and only where the certified debt is lower than the withholding of 35% of the amount owed excluding VAT (law: art. 30bis, § 4, of the Act of 27 June 1969); after those twenty days a new certificate is needed, and with a higher debt the payer withholds the 35%. See lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9. The same notice says the legislation on withholding for self-employed social debts provides no such limitation, so the certificate does not apply to the RSVZ part.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["The RSZ sources cited are guidance (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The undertaking subject to withholding is notified of the payment via e-Box Enterprise or by post (e4); the guidance does not say what the payer must send to the contractor.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The RSZ guidance quoted here sends the whole social part, including the RSVZ 15%, to RSZ's 'Retenue Sociale Inhoudingen' account; art. 53bis/2 of the royal decree of 17 July 2024 (royal-decree-2024-07-17) says the RSVZ amount is paid only by transfer to RSVZ's bank account. Law and guidance conflict; recorded in Q-e694eb3e (conflict 24). The company settles which account it uses; Flie makes no payment.","Follow-up 2026-12-10: RSZ's notice to contractors and principals and the BillRetainment test scenarios v2.1 were added (three new conditions): the communication serves automatic processing, the preparation can run with or without a prior consultation reference, and the certificate route uses the same preparation. The OpenAPI description v2.1 (`rsz-withholding-billretainment-rest-openapi-v2`, INSTRUCTION) is archived but its YAML member is not indexed, so it cannot be quoted; read directly, it describes a search for 1 to 200 enterprise identifiers and a payment preparation that takes the orderer, the contractor and invoice data (identifier, date, amount in eurocents) and returns a structured communication with the social withholding percentage. No new text says what the payer must send to the contractor, and the payee conflict for the RSVZ part (register conflict 24) is unchanged.","LR5 improvement 2026-12-11: the record stated an optional preparation and a guidance request as the payer's obligation. Kind changed from obligation to reference and the action now says the preparation is optional ('U kunt') and the structured communication is RSZ's request (guidance). What the law requires is the payment itself, at the same time as the payment to the (sub)contractor, with the data the law lists: for the art. 30bis/30ter part, art. 23 of the royal decree of 27 December 2007 (royal-decree-2007-12-27, p-c965d1374b1549b8d5246d64) requires the transfer to RSZ's State account and names the payee's name, enterprise number and where applicable address, the words 'Art. 30bis' or '30ter', and the invoice date, reference and amount excluding VAT; for the RSVZ part, art. 53bis/2 of the general regulation (royal-decree-2024-07-17, p-b9d6773462014da9695788aa; see lk-35e6632a) requires the enterprise number, invoice date, number and amount excluding VAT and a copy of the invoice. Whether the structured communication alone satisfies these lists is not stated in the texts read; unknown. The certificate condition now notes that it does not reach the RSVZ part (e12). The tax-part sentence stays in the action as labelled guidance; it was not split."]}
```

## lk-9d5518bd-6606-4cc6-afa6-7e339410cca4

- inputSha256: `88000368e8e81c61b47b18647c23471206c8baaae937101a997afb5b51d3880e`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-a23de48b22f3a18cfcd429b6 (context), rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (cited), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (context), programme-act-2026/p-b485fbe809305ad90009620b (context), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (cited), programme-act-2026/p-e04c0f424e46edc771aba694 (context), rsz-royal-decree-1969/p-4d79049d3254b2f748d06979 (context), rsz-royal-decree-1969/p-105cdcc27d1557d8fa0ea296 (cited), rsz-royal-decree-1969/p-a038692009c04d63cc8e40c1 (cited), rsz-royal-decree-1969/p-b82033424c8310bedcc9efd9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9d5518bd-6606-4cc6-afa6-7e339410cca4","kind":"deadline","title":"RSZ royal decree 1969 art. 33: the employer files the quarterly declaration (DmfA) by the last day of the month after each calendar quarter (social secretariats 14 more working days), keeps copies for five years and reports a full quarter without staff by the same deadline; art. 35bis sets its own, usually shorter, term for wage arrears and termination indemnities","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"kent aan iedere bijdrageplichtige werkgever een inschrijvingsnummer toe dat hem wordt meegedeeld binnen acht dagen"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"De werkgever bezorgt het in artikel 21 van de wet bedoelde aangifteformulier aan de Rijksdienst voor maatschappelijke zekerheid uiterlijk de laatste dag van de maand na elk kalenderkwartaal, waarop de aangifte betrekking heeft."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"De erkende sociale secretariaten van werkgevers beschikken over een termijn van [1 veertien]1 werkdagen"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"De werkgever moet (vijf jaar) lang een afschrift van zijn aangiften bewaren."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"(1)<KB 2012-07-02/01, art. 1, 156; Inwerkingtreding : 01-06-2012>"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-cee52ea1793b1cc34be5cfd7","quote":"onverminderd de kwartaalaangifte in uitvoering van artikel 21"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben, of in de maand die volgt op deze gedurende welke het recht van de werknemer op deze vergoedingen werd erkend door de werkgever of door een in kracht van gewijsde gegane beslissing , indien ze een periode dekken die geheel of gedeeltelijk voorbij is."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"waarover de erkende sociale secretariaten van werkgevers beschikken om de bijdragen die op deze achterstallen verschuldigd zijn, aan te geven en te betalen een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid."},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"waarover de erkende sociale secretariaten van werkgevers beschikken om de [1 bijdragen]1 die op deze vergoedingen verschuldigd zijn, aan te geven en te betalen, een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon"}],"actor":{"text":"Employer liable for social security contributions.","evidenceIds":["e1","e2"]},"action":{"text":"Sends the quarterly declaration to RSZ by the last day of the month after each calendar quarter (subject to the exceptions below) and keeps a copy for five years.","evidenceIds":["e2","e4"]},"exceptions":[{"text":"Approved social secretariats have fourteen extra working days after that deadline to file their affiliates' declarations; for the arrears and indemnities of art. 35bis these days run from the end of the art. 35bis term.","evidenceIds":["e3","e10","e11"]},{"text":"Wage arrears and termination indemnities (art. 35bis of the same decree, by derogation from art. 33, § 2, first paragraph): contributions on wage arrears are declared and paid at the latest in the month after the month in which the employer, or a final court decision, recognised the worker's right to them. The same term applies to termination indemnities counted as wage that cover a period wholly or partly past; for indemnities relating to a future period the term is the last day of the month after the quarter in which they are due. See lk-8141b1c7-7adf-4832-88bc-77251c81cc7a.","evidenceIds":["e8","e9"]},{"text":"Part of the wage paid through a third party (art. 36 of the same decree): that third party, not the employer, declares that part, unless it gives the employer in time all data needed to declare it and passes on the deductions. See lk-d6771400-87e6-4406-bcc4-d9912ae73007.","evidenceIds":["e12"]}],"timing":[{"text":"Declaration due by the last day of the month after the quarter, except where art. 35bis sets another term (see the exceptions; for example, for arrears recognised on 10 January the term ends at the end of February, not on 30 April); a quarter with no staff is reported by the last day of the following month; the fourteen-day term dates from 1 June 2012.","evidenceIds":["e2","e5","e6","e8","e9"]},{"text":"From 1 January 2027 the monthly wage-data transmission of new art. 21/2 of the Act of 27 June 1969 (optional from 1 January 2027, mandatory from 1 January 2028) applies without prejudice to the quarterly declaration under art. 21, so this quarterly deadline stays (Programme Act 2026, art. 115).","evidenceIds":["e7"]}],"quantities":[{"text":"Fourteen working days; five years.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-0189465e4133c72be59aba2c is art. 33. The Act of 27 June 1969 art. 21 (existing proposition lk-f94c098d-3b39-4c9e-93ba-138f5b78125b) sets the duty to declare; this article sets the terms.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","The existing proposition lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f covers a separate monthly wage-data transmission from 2027; the new art. 21/2 makes it 'onverminderd de kwartaalaangifte in uitvoering van artikel 21' (Programme Act 2026 art. 115, p-cee52ea1793b1cc34be5cfd7), so the quarterly deadline of this article stays.","For Flie: the payroll export must be ready well before the quarterly deadline; Flie does not file DmfA and must never claim a declaration was filed.","LR5 improvement 2026-12-11: context, not a condition: RSZ gives each employer liable for contributions a registration number within eight days of the registered request (art. 33, e1); this is an RSZ duty, so it was moved out of the conditions and quantities. The interaction with the monthly transmission is now stated from Programme Act 2026 art. 115.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d44b074c-8444-458d-be65-07d7493c2c86

- inputSha256: `30774e71771bac2268ba6069b4f134a7ac319540fa2b38e8df87ff569fe7602a`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (cited), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (cited), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context), pc124-rest-days-cao-binding-2023-01-08/p-58bdec29b8a4fd7e2f51dab1 (cited), pc124-rest-days-cao-binding-2023-01-08/p-558d216e861e8ce1106c92aa (cited), pc124-rest-days-cao-binding-2023-01-08/p-e16b59d5dbe20a8084be7849 (context), pc124-rest-days-cao-binding-2023-01-08/p-f690931e0c97c0c15ec3f688 (cited), pc124-rest-days-cao-binding-2023-01-08/p-a5301d39faeb2e6bc04fcb3a (context), pc124-rest-days-cao-binding-2023-01-08/p-6dbf8a6cb566fd52ddf2abdf (context), pc124-rest-days-cao-binding-2023-01-08/p-2cd41ea6651679bd205a73b9 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e3c7890ddb4115af8cd290cf (context), pc124-rest-days-cao-binding-2023-01-08/p-65b01ed074b433d21263d8a5 (cited), pc124-rest-days-cao-binding-2023-01-08/p-ae09644461bf83570ee8fc84 (context), pc124-rest-days-cao-binding-2023-01-08/p-21bfdc48681caaa5b53b6484 (cited), pc124-rest-days-cao-binding-2023-01-08/p-49cec96c331f9804de8a421e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (context), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (cited), pc124-cao-2026-07-02-rest-days/p-765ef5c26c137eee7503429b (cited), pc124-cao-2026-07-02-rest-days/p-16b28aaf460b2aeeee17c393 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (context), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), pc124-rest-days-royal-decree-2025-12-19/p-c52c8a328f854f99ec96e303 (context), pc124-rest-days-royal-decree-2025-12-19/p-3d7cc53f22a05f2740c3ed79 (cited), pc124-rest-days-royal-decree-2025-12-19/p-434c3cbca9e2e4d28ee78350 (context), pc124-rest-days-cao-binding-2026-03-05/p-36804b13844d9867194b24b0 (context), pc124-rest-days-cao-binding-2026-03-05/p-035ec41ab0312403a353a835 (cited), pc124-rest-days-cao-binding-2026-03-05/p-1a719c7fa7b86700863a2363 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d44b074c-8444-458d-be65-07d7493c2c86","kind":"obligation","title":"Royal decree no. 213 arts. 1-2: PC 124 manual workers are entitled to six rest days for every year after 2000, on dates set by the King after advice of the joint committee; the rest days count as working days for social security; the sector agreements add six more rest days a year, on other dates","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comit"},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"na advies van het paritair comit"},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.)"},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen."},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2"},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-c94e7c80b503d64e1dd8b522","quote":"bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-c94e7c80b503d64e1dd8b522","quote":"Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e13","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-558d216e861e8ce1106c92aa","quote":"Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, hebben de bij artikel 1 bedoelde arbeiders recht op 6 rustdagen voor elk jaar in de periode 2023-2026."},{"id":"e14","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-f690931e0c97c0c15ec3f688","quote":"Het is verboden de bij artikel 1 bedoelde arbeiders gedurende de bij artikel 2 bepaalde rustdagen tewerk te stellen."},{"id":"e15","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-2cd41ea6651679bd205a73b9","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022"},{"id":"e16","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-65b01ed074b433d21263d8a5","quote":"Publicatie van 30 maart 2023"},{"id":"e17","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-21bfdc48681caaa5b53b6484","quote":"Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e18","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-58bdec29b8a4fd7e2f51dab1","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028."},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;"},{"id":"e24","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:"},{"id":"e25","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"- Maandag 28 december 2026;\n- Dinsdag 29 december 2026;\n- Woensdag 30 december 2026;\n- Donderdag 31 december 2026.\nRegime B :"},{"id":"e26","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :"},{"id":"e27","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht."}],"actor":{"text":"Employers under Joint Committee 124 (construction) and the manual workers (werklieden) they employ.","evidenceIds":["e1","e2"]},"action":{"text":"The workers are entitled to six rest days for every year after 2000; the King sets the dates each year after advice of the joint committee. These six days are not the whole number: the sector agreements add six more (see the exceptions).","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Context, art. 5 (outside this package): the rest days suspend the employment contract and give a daily flat-rate wage equal to the unemployment benefit plus the Fund for Security of Subsistence supplement, charged to that Fund.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Six further rest days a year under the sector agreements. The PC 124 agreement of 10 February 2022 (art. 2) gives the manual workers, and agency workers placed with a PC 124 undertaking, six rest days for each year 2023-2026 without prejudice to the six of this decree, so twelve in all, on other dates and with its own ban on work and its own exceptions (art. 3; lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d). It is generally binding under the royal decree of 8 January 2023 (Gazette 30 March 2023), from 1 January 2023 to 31 December 2026. The agreement of 2 July 2026 (art. 2) does the same for 2027 and 2028 (lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426); no royal decree making it generally binding is archived.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Work on a rest day of this decree: arts. 3 and 4 allow it in some cases, with compensatory rest within six weeks; how far these articles cover the days after 1992 is an open question (lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1).","evidenceIds":["e26","e27"]}],"timing":[{"text":"Rule for years after 2000 inserted by the Act of 12 August 2000 (in force 10 September 2000); the decree applies from 1 January 1983.","evidenceIds":["e7","e10"]},{"text":"Example for December 2026: the decree fixes 21 to 24 December 2026 (royal decree of 19 December 2025) and the sector agreement 28 to 31 December 2026 (agreement of 28 October 2025, regimes A and B, generally binding under the royal decree of 5 March 2026). Both sets apply; the full 2026 dates are in lk-84e79a18-becc-44f6-898b-3fd67e750169 and lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf.","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Six rest days a year under this decree; rest days count as working days for social security. With the six rest days of the sector agreements the total is twelve a year in 2023-2026, and also in 2027 and 2028 where the agreement of 2 July 2026 applies (see the exceptions).","evidenceIds":["e3","e6","e13","e20","e21","e22","e23"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passages p-5ba80df940dd8236e42b830c (art. 1) and p-6db6d9cfe8a30502780155aa (art. 2). Passage p-6db6d9cfe8a30502780155aa is also cited as context by lk-392afdcd-1838-4160-a53c-d79728e68e4e (annual-holidays decree art. 68); that proposition does not state the six-day entitlement, so this is not a duplicate. It is also cited as context by lk-691244e4-fd56-445d-93fc-757e6ee5506c (royal decree of 18 May 2022 fixing the 2023-2025 dates, batch P1-042), which covers the yearly dates, not the framework entitlement. Art. 5 (p-c94e7c80b503d64e1dd8b522) is context.","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","The dates come from two sources that apply together: the royal decrees that fix the six days of this decree, and the PC 124 agreements that grant and date the six further days. The earlier yearly figures in art. 2 (four days for 1983, six for 1984-1992) are historical.","For Flie: the six rest days of this decree and the six of the sector agreement are together twelve non-working days a year for PC 124 manual workers. The calendar must combine the dates of the royal decree with those of the sector agreement (which in 2026 and 2027 differ by region, regime A or B, or by company choice), not take them from this article.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2000-09-10","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2, Art. 1, Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### rsz-royal-decree-1969 p-0189465e4133c72be59aba2c (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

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

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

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

### rsz-royal-decree-1969 p-8f327d75a41e1d939a376f21 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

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

### rsz-royal-decree-1969 p-4d79049d3254b2f748d06979 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 35.De door de werkgevers verschuldigde bedragen worden op [2 de Staatsrekening van de Rijksdienst voor Sociale Zekerheid]2 gestort.
[1 In afwijking van het vorige lid worden de door de provinciale en plaatselijke besturen verschuldigde bedragen gestort op de rekening van de Rijksdienst voor Sociale Zekerheid bij Belfius Bank.]1
----------
(1)<KB 2017-03-15/07, art. 3, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2026-02-04/02, art. 2, 258; Inwerkingtreding : 15-12-2025>
```

### rsz-royal-decree-1969 p-105cdcc27d1557d8fa0ea296 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 35bis.<KB 15-06-1970, art. 6> § 1. Met afwijking van de [1 artikelen 33, § 2, eerste lid, en 34, eerste en vierde lid]1, moeten de bijdragen die op het bedrag van (de door artikel 19, § 2, 2°, als loon beschouwde vergoedingen) verschuldigd zijn, ten laatste aangegeven en betaald worden, de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben, of in de maand die volgt op deze gedurende welke het recht van de werknemer op deze vergoedingen werd erkend door de werkgever of door een in kracht van gewijsde gegane beslissing , indien ze een periode dekken die geheel of gedeeltelijk voorbij is. <KB 1984-01-20/31, art. 3, 002>
Met afwijking van de [1 artikelen 33, § 2, tweede lid en 34, vijfde lid, nemen de termijnen van veertien en van zes werkdagen]1 waarover de erkende sociale secretariaten van werkgevers beschikken om de [1 bijdragen]1 die op deze vergoedingen verschuldigd zijn, aan te geven en te betalen, een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid.
De bijdragepercentages en loongrenzen welke op het bedrag van deze vergoedingen toepasselijk zijn, zijn deze in voege op het ogenblik dat de werkgever, een einde stelde aan de dienstbetrekking van de werknemer, schuldeiser van de vergoeding.
(§ 2. Met afwijking van de artikelen 33, § 2, eerste lid, [1 en 34, eerste en vierde lid]1, moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing.
Met afwijking van de artikelen 33, § 2, tweede lid, [1 en 34, vijfde lid, neemt de termijn van veertien werkdagen]1 waarover de erkende sociale secretariaten van werkgevers beschikken om de bijdragen die op deze achterstallen verschuldigd zijn, aan te geven en te betalen een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid.
Op die achterstallen worden de bijdragepercentages en, in voorkomend geval, de loongrenzen toegepast die golden voor de kwartalen waarop de achterstallen betrekking hebben.) <KB 1991-08-05/59, art. 1, 041; Inwerkingtreding : 05-10-1991>
----------
(1)<KB 2026-04-14/05, art. 5, 259; Inwerkingtreding : 02-05-2026>
Afdeling 2. _ Bijzondere regelingen.
```

### rsz-royal-decree-1969 p-a038692009c04d63cc8e40c1 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 36.[1 § 1.]1 Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon welke op die werkgever rusten in toepassing van dit besluit. Deze bepaling vindt geen toepassing op het gedeelte van het loon dat bestaat uit fooien en bedieningsgeld, en op het loon voor de wettelijke feestdagen dat de Rijksverlofkas voor de diamantnijverheid betaalt aan de werknemers van de ' diamantnijverheid.
Voor de berekening van de bijdragen, wordt dit loon beperkt overeenkomstig het bepaalde bij het tweede hoofdstuk zonder dat er met het rechtstreeks door de werkgever toegekende loon rekening wordt gehouden.
De derde wordt van zijn verplichtingen die uit de voorgaande bepalingen voortvloeien ontlast, op voorwaarde dat hij aan de werkgever alle inlichtingen verschaft, welke vereist zijn om hem deze loonaangifte mogelijk te maken binnen de reglementaire termijn, en dat hij het bedrag v n de op dat loon verrichte inhoudingen doorgeeft, van zodra zij gedaan zijn.
(Zo de derde geen gebruik maakt van deze mogelijkheid tot ontlasting deelt hij aan de werkgever, onmiddellijk na de uitbetaling, het brutobedrag mee van het gedeelte van de lonen die door zijn tussenkomst werden betaald.) <KB 1994-03-31/30, art. 5, 0053; Inwerkingtreding : 01-04-1994>
[1 § 2. § 1 is niet van toepassing op de personen bedoeld bij artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]1
----------
(1)<KB 2014-03-26/14, art. 7, 170; Inwerkingtreding : 01-01-2014>
```

### rsz-royal-decree-1969 p-4c36bcf4d60bd3c4e66fb87d (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 53/3. [1 De artikelen 48, § 1, 3°, 53, 53/1 en 53/2 van dit besluit zijn, met uitzondering van wat is bepaald in artikel 53/1, § 2, 3°, ook van toepassing op de sociale dienstverrichters zoals bepaald in artikel 31ter, § 2, 1°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.]1
----------
(1)<Ingevoegd bij KB 2017-02-02/12, art. 9, 187; Inwerkingtreding : 20-02-2017>
HOOFDSTUK V. _ Burgerlijke sancties.
```

### rsz-royal-decree-1969 p-11afe722abf9e351aebda158 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 54.Op de bijdragen die niet betaald zijn binnen de termijnen [2 bepaald in de artikelen 34, vijfde en zesde lid, 34ter, 35bis en 41, § 1, derde lid]2, is de werkgever een bijdrageopslag van 10 pct. van hun bedrag verschuldigd, alsmede (een verwijlintrest van 7 pct. per jaar), te rekenen van het verstrijken van deze termijnen tot op de dag waarop de betaling plaats heeft. <KB 15-06-1970, art. 54, 1°> <KB 1996-12-05/35, art. 1, 068; Inwerkingtreding : 01-09-1996> <KB 2000-07-18/40, art. 1, 092; Inwerkingtreding : 01-10-2000>
(Tweede lid opgeheven) <KB 2006-06-22/50, art. 3, 129; Inwerkingtreding : 01-01-2006>
(Derde lid opgeheven) <KB 2006-06-22/50, art. 3, 129; Inwerkingtreding : 01-01-2006>
(De bijdragen die de erkende sociale secretariaten van werkgevers van hun aangeslotenen binnen de termijnen bepaald bij [1 artikel 34, 2e en 4e lid]1, hebben ontvangen, en die niet worden doorgestort binnen de termijnen bepaald bij [1 artikel 34, 5e lid]1, geven in hoofde van de erkende sociale secretariaten aanleiding tot de aanrekening van een verwijlintrest van 25 pct. per jaar, te rekenen van het verstrijken van die termijnen tot op de dag van de betaling.) <KB 1994-03-29/32, art. 1, 054; Inwerkingtreding : 1994-07-01>
(Vijfde lid opgeheven) <KB 2006-06-22/50, art. 3, 129; Inwerkingtreding : 01-01-2006>
----------
(1)<KB 2012-07-02/01, art. 3, 156; Inwerkingtreding : 01-06-2012>
(2)<KB 2017-03-15/07, art. 7, 189; Inwerkingtreding : 01-01-2017>
```

### rsz-royal-decree-1969 p-a93b8289a9fdd8bd129daeba (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 54bis.<Inséré par KB 2000-07-18/40, art. 2; Inwerkingtreding : 01-10-2000> [1 De werkgever die voor een kwartaal voorschotten in de zin van artikel 34, tweede lid, verschuldigd is en die zijn verplichtingen ter zake niet nakomt, is de Rijksdienst voor Sociale Zekerheid een vaste vergoeding verschuldigd naar verhouding van de "schijf" van aangegeven bijdragen voor het betrokken kwartaal.]1 Deze sanctie wordt als volgt toegepast :
[ Bedrag van de aangegeven bijdragen Sancties
0 tot 18 592,03 EUR 123,95 EUR
18 592,04 tot 24 789,37 EUR 185,92 EUR
24 789,38 tot 37 184,04 EUR 247,89 EUR
37 184,05 tot 49 578,72 EUR 371,84 EUR
49 578,73 tot 61 973,40 EUR 495,79 EUR
61 973,41 tot 74 368,07 EUR 619,73 EUR
74 368,08 ot 99 157,42 EUR 743,68 EUR
99 157,43 tot 123 946,78 EUR 991,57 EUR
123 946,79 tot 198 314,84 EUR 1 239,47 EUR
198 314,85 tot 247 893,54 EUR 1 983,15 EUR
247 893,55 tot 495 787,06 EUR 2 478,94 EUR
495 787,07 tot 743 680,59 EUR 4 957,87 EUR
743 680,60 tot 991 574,11 EUR 7 436,81
991 574,12 tot 1 239 467,62 EUR 9 915,74 EUR
+ de 1 239 467,62 EUR 12 394,68 EUR]
<KB 2001-12-11/44, art. 1, 100; Inwerkingtreding : 01-01-2002>
----------
(1)<KB 2010-01-22/02, art. 3, 145; Inwerkingtreding : 01-01-2010>
```

### rsz-royal-decree-1969 p-9a4cf5427c1de6606bdf70f0 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 34ter.[1 § 1. [2 In afwijking van artikel 34 is het provinciaal of plaatselijk bestuur aan de Rijksdienst voor Sociale Zekerheid het bedrag van de bijdragen, waarvan de berekeningsbasis vóór het eerste kwartaal van 2022 ligt, verschuldigd op de vervaldatum vermeld in de maandelijkse factuur.]2
§ 2. [2 In afwijking van artikel 34, kan de voornoemde Rijksdienst, voor de voorschotten die voor de kwartalen van het jaar 2022 verschuldigd zijn, en voor zover het provinciaal of plaatselijk bestuur geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4, de maandelijkse voorschotten voor dat jaar vastleggen op basis van de geraamde bijdragen voor het lopende jaar.]2]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 2, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2022-01-26/02, art. 2, 226; Inwerkingtreding : 01-01-2022>
```

### social-security-principles-act-1981 p-06b89f17a6307951b405bd32 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 38.<KBN96 28-09-1982, art. 1>
§ 1.
De sociale zekerheidsbijdragen worden berekend op grond van het volledig loon van de werknemer, bedoeld bij artikel 23.
[60 De bijdragen bedoeld in artikel 38, § 3, 1° of 2° of 3°, en § 3bis, zijn niet verschuldigd op het deel van het basisloon dat een grensbedrag per kwartaal overschrijdt. Dit grensbedrag wordt verhoogd met 2 % voor elke verhoging van de loongrenzen bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ten gevolge van de koppeling aan de index zoals bedoeld in artikel 2, § 2, derde lid, van voornoemde wet van 20 december 1999, met ingang van het kwartaal dat volgt op het kwartaal waarin deze loongrenzen verhoogd worden of, indien deze verhoging samenvalt met het begin van een kwartaal, met ingang van dat kwartaal.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, wat wordt begrepen onder het begrip basisloon en legt eveneens het grensbedrag vast.
In geval voornoemde overschrijding een gevolg is van meerdere tewerkstellingen, zoals bepaald in artikel 2, eerste lid, 1°, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, bij eenzelfde werkgever, wordt het grensbedrag evenredig verdeeld over de tewerkstellingen volgens de verhouding van het basisloon van de tewerkstelling in het kwartaal en het totale basisloon van al de tewerkstellingen van de werknemer samen over het kwartaal.]60
[63 De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002.]63
§ 2.
De bijdragevoeten van de werknemersbijdragen worden vastgesteld als volgt :
1° (7,5 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) rust- en overlevingspensioenregeling van de werknemers; (Voor mijnwerkers en ermee gelijkgestelden tewerkgesteld in de ondergrond van de mijnen of steengroeven met ondergrondse winning wordt deze bijdragevoet op 8,50 pct. gebracht;) <KBN214. 30-9-1983, art. 1, 1°> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
2° 1,15 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen); (Voor mijnwerkers en ermee gelijkgestelden wordt deze bijdragevoet op 0,15 pct. gebracht;) <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
3° 0,87 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling inzake arbeidsvoorziening en werkloosheid; <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
4° (3,55 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging). <W 1992-06-26/30, art. 11, 023; Inwerkingtreding : 01-07-1992> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
(5° 1,00 pct. van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden;) <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
§ 3.
De bijdragevoeten van de werkgeversbijdragen worden vastgesteld als volgt :
1° [22 Een basiswerkgeversbijdrage van 24,92 % is verschuldigd voor alle werknemers met uitzondering van de werknemers bedoeld in de bepalingen onder 2° en 3° hieronder.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2° van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken.]22
2° [22 Voor de werknemers die tewerkgesteld zijn door een private persoon die een instelling voor onderwijs, een dienst voor school- en beroepsoriëntering of een psycho-medisch-sociaal centrum inricht en die niet met eigen middelen worden betaald, of die deel uitmaken van het academisch personeel van een universiteit, of die tewerkgesteld zijn door het Rijk, de Gemeenschappen, de Gewesten, alsmede de instellingen van openbaar nut en de autonome overheidsbedrijven die er van afhangen, met uitzondering van de autonome overheidsbedrijven bedoeld in artikel 1, § 4, van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, is een basiswerkgeversbijdrage van 24,82 % verschuldigd.
Indien zij evenwel vallen onder de toepassing van de artikelen 7, 8, 9 of 11 tot 14 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en zij vastbenoemd zijn of in sta-tutair verband werken, is een basiswerkgeversbijdrage verschuldigd van 17,82 % .
```

### social-security-principles-act-1981 p-ad8c4ad75043c7a378639488 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Hetzelfde percentage is van toepassing voor de personen die voldoen aan de voorwaarden van artikel 4 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
3° [22 Voor de werknemers die tewerkgesteld zijn door de provinciale en plaatselijke besturen die [34 ...]34, is een ba-siswerkgeversbijdrage van 23,07 % verschuldigd.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
4° [22 Voor de toepassing van de bepalingen onder 1°, 2° en 3° in fine worden de overeenkomstige bijdragevoeten als volgt bepaald :
Pensioenen : 8,86 %
ZIV-uitkeringen : 2,35 %
Werkloosheid : 1,46 %
Gezondheidszorg : 3,80 %
Beroepsziekten : 1,00 %
Arbeidsongevallen : 0,30 %;]22
5° [34 0,17 % van het bedrag van het loon van de werknemer bestemd voor de regeling van de beroepsziekten in de overheidssector; deze bijdrage bedoeld bij artikel 56, 3°, van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970, is verschuldigd door elke werkgever bedoeld bij artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De door het eerste lid bedoelde werkgeversbijdrage is niet verschuldigd voor de personen, bedoeld bij de artikelen 17 en 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]34
6° [22 ...]22;
7° [22 ...]22;
8° wat de handarbeiders (en de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken) betreft, (16,27) pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt. <W 2001-05-22/36, art. 9, 050; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/58, art. 9, 052; Inwerkingtreding : 01-01-2003> <W 2002-12-04/31, art. 174, 058; Inwerkingtreding : 01-07-2003>
[26 Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :
- 16,10 pct. vanaf het 2de kwartaal 2015;
- 15,92 pct. vanaf het 1ste kwartaal 2016;
- 15,88 pct. vanaf het 1ste kwartaal 2017;
```

### social-security-principles-act-1981 p-b887e2b013bf7a148b829bc9 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
- 15,84 pct. vanaf het 1ste kwartaal 2018.]26
[11 De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze [49 mits aan de volgende cumulatieve voorwaarden is voldaan:
1° de totale nominale waarde van de maatregelen die zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020 betreffende de tijdelijke kaderregeling inzake staatssteun ter ondersteuning van de economie vanwege de huidige COVID-19-uitbraak, laatstelijk gewijzigd op 28 januari 2021, onder het algemene plafond van 1,8 miljoen euro per onderneming blijft;
2° de onderneming is op 31 december 2019 geen "onderneming in moeilijkheden" in de zin van artikel 2, punt 18, van Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard.]49.]11
[49 In afwijking van paragraaf 3, 2°, kan de vervanging van het bijdragepercentage worden toegekend aan micro- of kleine ondernemingen in de zin van bijlage I bij Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 die op 31 december 2019 reeds in moeilijkheden verkeerden, op voorwaarde dat zij niet het voorwerp uitmaken van een collectieve insolventieprocedure overeenkomstig boek XX van het Wetboek van economisch recht en geen reddingssteun hebben ontvangen waarvoor de lening niet is terugbetaald of de garantie niet is vrijgegeven tegen 15 juni 2021, noch herstructureringssteun waarvoor het plan niet is voltooid tegen 15 juni 2021.
Voor de werkgevers voor wie de toepassing van het derde lid leidt tot een vermindering van de bijdragen met een bedrag dat, opgeteld bij de bedragen van de maatregelen die reeds zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020, gelijk is aan of groter is dan het algemene plafond bedoeld in het derde lid, 1°, worden de percentages van 5,57 p. c. en 0,00 p.c. verhoogd tot respectievelijk 15,84 p.c. en 10,27 p.c. voor de beloningen die, indien de in het eerste en tweede lid bedoelde bijdragepercentages waren toegepast, hoger zouden liggen dan de loonmassa waarvan is uitgegaan voor de berekening van het algemene maximum van 1,8 miljoen euro.
De krachtens het vorige lid verschuldigde bedragen worden aan de Rijksdienst betaald uiterlijk op de dertigste dag na de bekendmaking in het Belgisch Staatsblad van de wet van 23 november 2021 houdende wijziging van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voorvloeit, gecoördineerd op 3 juni 1970 en tot wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.]49
9° [12 1,60 procent van het bedrag van het loon van de werknemer; deze bijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers voor wie hij onder de toepassing van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971, valt [13 , met uitzondering van :
1° de gesubsidieerde contractuelen bedoeld in hoofdstuk II van titel III van de programmawet van 30 december 1988;
2° de gesubsidieerde contractuelen bedoeld in het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
3° de contractuele werknemers ter vervanging van ambtenaren die genieten van de onderbreking van de beroepsloopbaan ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de contractuele werknemers bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de contractuele werknemers tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn.]13
Van deze bijdrage zijn vrijgesteld de werkgevers die gemiddeld minder dan 10 werknemers tewerkstelden gedurende een te bepalen referteperiode
Deze referteperiode en de wijze waarop het gemiddelde van de tijdens deze referteperiode tewerkgestelde werknemers wordt berekend, worden bepaald door de Koning.
Evenmin is de bijdrage van 1,60 procent van het bedrag van het loon van de werknemers, verschuldigd door de Fondsen voor bestaanszekerheid die, vóór 30 september 1983, lonen uitbetaalden als derde betalers in toepassing van artikel 43 van de wet van 27 juni 1969 en die het voordeel, voorzien in artikel 35 van de wet van 29 juni 1981, niet genoten.
De opbrengst van de bijdrage van 1,60 procent wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.
Voor de toepassing van dit punt van het huidige lid, wordt onder werknemers verstaan de werknemers verbonden door een arbeidsovereenkomst alsmede de erkende leerlingen en de werknemers die uitsluitend aan de sector der geneeskundige verzorging onderworpen zijn. Bij het bepalen van het aantal werknemers dienen ook begrepen te worden de werknemers wiens arbeid geschorst is om een wettige oorzaak overeenkomstig de bepalingen van titel I, hoofdstuk III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, met uitzondering van de werknemers in volledige beroepsloopbaanonderbreking.
10° 1,00 procent van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden.
```

### annual-holidays-laws-1971 p-854a518a695a7dc0d9d63e83 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 64. (Opgeheven) <W. 27-12-1973, art. 1>
```

### annual-holidays-laws-1971 p-236b7dc551bd03967a8ef356 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 65. <W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001> § 1. De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, niet verschuldigd is door de werkgevers die dienen bij te dragen in een fonds voor bestaanszekerheid, zo de aan dat fonds verschuldigde bijdrage respectievelijk dient tot het toekennen hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek en het gewoon vakantiegeld voor de vierde week, hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon of het dubbel vakantiegeld voor de derde week en het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek.
In dat geval stort het fonds voor bestaanszekerheid aan de instelling belast met de uitbetaling van het vakantiegeld aan de werknemers die tijdens het vakantiedienstjaar tewerkgesteld waren bij de werkgevers die dienen bij te dragen tot het Fonds, een bedrag gelijk aan het bij het eerste lid bedoelde deel van 8 % of van 6 %.
§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking). In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %. <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-117e1743ebdb58517a591beb (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 65bis. <ingevoegd bij W 1996-04-29/32, art. 137, Inwerkingtreding : 01-01-1999> De Rijksdienst voor Jaarlijkse vakantie neemt de bevoegdheden en taken over van het Nationaal Pensioenfonds voor mijnwerkers inzake de toepassing van de bepalingen betreffende de jaarlijkse vakantie, de bijkomende vakantie, het vakantiegeld en de kosteloze reisbiljetten van de mijnwerkers en gelijkgestelden.
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 11. De aanwezigheidsregistraties die worden uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats :
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de FOD Informatie- en Communicatietechnologie;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;
3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 7, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender.
HOOFDSTUK 3. - Uitvoering van artikel 31quinquies, vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-824bdc24b496b64eb80dec5e (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Art. 12.De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt, dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren alsook op hun verplichting om deze gegevens naar de gegevensbank door te sturen, en dit door hen te wijzen op [1 de bepalingen van de artikelen 28 en 32 van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG]1 en door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren en deze door te sturen naar de gegevensbank van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
----------
(1)<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Dit onderdeel richt zich tot softwareleveranciers die hun diensten wensen aan te bieden aan ondernemingen die
onder Check in and out at work vallen.
Gebruiksscenario: registraties verzenden
Wanneer een softwareoplossing uitsluitend wordt gebruikt om aanwezigheidsregistraties naar de Sociale
Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier.
Gebruiksscenario: registraties raadplegen
Wanneer een softwareoplossing eveneens de raadpleging van aanwezigheidsregistraties of bijhorende
opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt.
In dat geval moet de klant:
• een self-signed certificaat genereren;
Versie 1.4 7
• dit certificaat registreren in Channel Management;
• de omgeving waarop de toepassing wordt gehost ter beschikking stellen.
Versie 1.4 8
Asynchroniteit
De berekening van de opmerkingen die gekoppeld zijn aan een aanwezigheidsregistratie gebeurt niet synchroon.
Voor deze berekening zijn controles nodig waarbij verschillende systemen en diensten van de Sociale Zekerheid
betrokken zijn.
Daarom maakt de REST-webservice PresenceRegistration een onderscheid tussen:
• het registreren van aanwezigheden;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
• het raadplegen van aanwezigheden en hun opmerkingen.
Standaardverloop
Creatie
• De gebruiker moet het creatie-endpoint gebruiken om de aanwezigheden in te dienen.
(/presenceRegistrations/registerInBulk)
• Vervolgens ontvangt u één van de volgende codes:
o 200: in dit geval bevat het antwoord evenveel objecten als aanwezigheidsregistraties die
door de gebruiker zijn aangemaakt. Voor elke registratie bevat het bijbehorende object twee
elkaar uitsluitende eigenschappen :
▪ createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde
aanwezigheidsregistratie. Er moet worden opgemerkt dat de eigenschap 'remarks'
leeg is. Zoals eerder vermeld, is de verwerking van opmerkingen asynchroon.
Daarom worden opmerkingen nog niet berekend bij het aanmaken van de
aanwezigheidsregistratie in Check in and out at work. Als deze eigenschap leeg is,
geeft dit aan dat er een fout is opgetreden bij het creëren van de aanwezigheid.
Deze fout wordt beschreven in de eigenschap ‘notCreatedPresenceRegistration’.
▪ notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat
er een fout is opgetreden bij het creëren van de aanwezigheid. Het probleem wordt
beschreven in de eigenschappen van dit object:
▪ ‘presenceRegistrationSubmitted’: zoals de naam al aangeeft, bevat deze
```

### rsz-checkinatwork-rest-user-guide-1-4 p-7d46518d74d570e5539cca33 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
eigenschap de aanwezigheidsregistratie zoals deze door de gebruiker is
ingediend. Deze aanwezigheid bevat dus één (of meerdere) fout(en),
beschreven in de eigenschap ‘errorList’.
▪ ‘errorList’: bevat een lijst met fouten die de redenen beschrijven waarom de
registratie niet kon worden aangemaakt. Het is dus nodig om de vermelde
fouten te corrigeren en alleen de foutieve aanwezigheden opnieuw in te
dienen.
Versie 1.4 9
o 400, 401, 403 …: De server kan het verzoek niet verwerken. De oorzaak ligt bij de Client. Er
kunnen twee oorzaken zijn:
▪ Non-conformiteit met openAPI. Enkele voorbeelden zijn:
▪ Het NISS-nummer heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer een extra cijfer aan het einde
van een NISS toegevoegd wordt : "[Path '/items/0/ssin']
ECMA 262 regex \"^\\d{11}$\" does not match input string \"904101
963209\"" .
▪ Betekenis : een NISS-nummer moet altijd exact 11 tekens hebben
(nvdr : in dit voorbeeld zijn er 12 tekens).
▪ De referte aangifte (Catena) heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer er 2 streepjes zijn toegevoegd aan
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c8d11dd9ba88f9340595c091 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
▪ “403 forbidden”
▪ Meer info is beschikbaar op : Additional guidelines for calling REST APIs |
REST Documentation
o 500: er heeft zich een onbeheerde fout voorgedaan, de aanwezigheidsregistraties zijn niet
aangemaakt.
Versie 1.4 10
Raadpleging
Er zijn twee methoden om de aanwezigheidsregistraties te raadplegen:
• Op basis van een ID, om de informatie van een specifieke aanwezigheid te krijgen
(/presenceRegistrations/{id}), en
• Op basis van zoekcriteria, om de aanwezigheden op te lijsten die overeenkomen met de genoemde
criteria (/presenceRegistration/search).
Een gebruiker van de webservices zal altijd worden geassocieerd met de werkgever die het certificaat bezit.
Daarom zal de raadpleging van de aanwezigheidsregistraties beperkt zijn tot de registraties voor deze
werkgever, of zijn keten van onderaannemers.
Zoals eerder vermeld, zal het veld remarks leeg zijn bij het aanmaken van de registraties. Het is dus
noodzakelijk om te wachten tot Check in and out at work de opmerkingen heeft verwerkt vooraleer ze te
proberen raadplegen.
Verwerkingstermijnen
Om onnodige belasting van de PresenceRegistration-webservice te voorkomen, is het essentieel om rekening
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eddac79f3e0d35030fcc88b6 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
te houden met de volgende informatie :
• Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend.
Deze status kan één van de volgende waarden aannemen:
• PENDING: de aanwezigheidsregistratie werd aangemaakt, maar nog niet verwerkt. De lijst
met opmerkingen is momenteel leeg, maar kan nog wijzigen na verdere controles.
• VALIDATED: de aanwezigheidsregistratie werd verwerkt zonder dat opmerkingen werden
gegenereerd. De lijst met opmerkingen blijft leeg en er zullen geen bijkomende
opmerkingen meer worden berekend.
• FAILED: betekent dat de registratie werd verwerkt maar dat één of meerdere opmerkingen
werden vastgesteld tijdens de controles. Een status FAILED betekent niet dat de
aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd
worden.
Wat betekent de geldigheid ("validity") "failed" precies?
De status "failed" geeft aan dat de aanwezigheidsregistratie met succes werd opgeslagen door de RSZ.
Tijdens de daaropvolgende controles werden echter één of meerdere opmerkingen gegenereerd. Deze
opmerkingen zijn beschikbaar in de eigenschap "remarks". De aanwezigheidsregistratie blijft opgeslagen
en raadpleegbaar, ook wanneer de status "failed" is.
• Het kan een probleem zijn met de Dimona-aangifte. In dit geval moet het probleem worden
opgelost in de 'Dimona'-applicatie. Wanneer dit probleem is opgelost in Dimona, zal dit worden
weergegeven in Check in and out at work (zie het volgende punt "Batch").
```

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Versie 1.4 11
• Het kan een probleem zijn met de aangifte in Catena. Dit moet in Catena opgelost worden.
Bijvoorbeeld, de opmerking "12. De onderneming heeft geen contract in Catena". Als u een
aangevende ondernemer bent, betekent dit dat een werker van een onderneming die niet is
aangegeven in Catena, voor uw aangifte heeft gewerkt. In dit geval moet de aangifte in Catena zo
snel mogelijk aangepast worden.
• Het kan ook een probleem zijn met het gebruik van Check in and out at work door uw werkers.
Bijvoorbeeld, de opmerking "21. Ontbrekende registratie OUT" betekent dat twee opeenvolgende
‘IN’-registraties voor deze werker werden ontvangen.
De opmerkingen
Dit zijn de verschillende mogelijke opmerkingen. Raadpleeg titel 3 van het document met procedures bij
technisch defect, nalatigheid of vergissing om te weten te komen welke actie u moet ondernemen.
Code van de opmerking Benaming
CAW_1 Er bestaat geen relatie tussen de werknemer en de
onderneming
CAW_2 De relatie tussen de werker en de onderneming is niet
meer actief
CAW_3 De onderneming is geen werkgever of zelfstandige
CAW_4 De onderneming bestaat niet
CAW_5 De geregistreerde persoon is geen houder van een
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Dagelijks wordt een batchverwerking uitgevoerd waarbij de opmerkingen van registraties met status FAILED
opnieuw worden geëvalueerd volgens onderstaande termijnen.
Tijd na het aanmaken van
Frequentie van oproepen om opmerkingen op te halen
de aanwezigheid
Eén enkele oproep om de 5 seconden zolang de status van de opmerking
PENDING is. Als de geldigheid (validity) staat op:
van 0 tot 1 minuut • FAILED: de opmerkingen zullen niet meer veranderen tot de
volgende dag, omdat ze zijn verwerkt
• VALIDATED: de opmerkingen zullen niet meer veranderen omdat de
aanwezigheid als geldig beschouwd wordt
Eén enkele oproep. De opmerkingen zullen niet meer worden verwerkt tot
Op dag D + 1 de volgende batch (op dag D + 7), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden pas weer verwerkt bij de
Op dag D + 7 volgende batch (op dag D + 30), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden niet opnieuw verwerkt tot de
Op dag D + 30 volgende batch (op dag D + 90), en alleen als de geldigheid van de
aanwezigheid FAILED is.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
wettelijke functie voor deze onderneming
CAW_6 Er bestaat geen Limosa voor deze identificatie
CAW_7 Limosa bestaat maar is niet actief
CAW_8 Geen Limosa voor dit INSZ-BIS
CAW_9 Geen actieve Limosa voor dit INSZ-BIS
CAW_10 De aangifte in Catena bestaat niet voor deze
identificatie
CAW_11 De aangifte in Catena bestaat maar is niet actief
CAW_12 De onderneming heeft geen contract in Catena
CAW_14 Een gelijkaardige registratie bestaat al
CAW_15 INSZ is onbekend
Versie 1.4 12
Code van de opmerking Benaming
CAW_16 De werkgever is inactief in het repertorium
CAW_17 Contract is inactief in Catena
CIAO_21 Twee of meer IN's na elkaar
CIAO_22 Twee of meer OUT's na elkaar
CIAO_24 OUT zonder dat er in de 24 uur voordien een IN was
CIAO_25 Geen GPS-coördinaten
CIAO_32 Termijn voor ontvangst van de registratie
```

### rsz-checkinatwork-rest-user-guide-1-4 p-10ac2734eda6b523211c7270 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
overschreden
CIAO_33 Geen Limosa voor INSZ-BIS
CIAO_35 Dienst geocoding niet beschikbaar
CIAO_36 GPS-coördinaten niet correct
CIAO_37 Adres niet verifieerbaar wegens ontbrekende
informatie
CIAO_38 Adres kan niet bepaald worden op basis van het
ingegeven adres
Batchverwerking
Een batchverwerkingssysteem wordt dagelijks uitgevoerd en herberekent de opmerkingen voor
aanwezigheidsregistraties met de validiteit FAILED. Elke dag zal de batch alle opmerkingen opnieuw
berekenen op de volgende datums:
Als D de datum is waarop de batch wordt uitgevoerd:
• D - 1 (opmerkingen van de vorige dag)
• D - 7 (opmerkingen aangemaakt 1 week geleden)
• D - 30 (opmerkingen aangemaakt 1 maand geleden)
• D - 90 (opmerkingen aangemaakt 3 maanden geleden)
Versie 1.4 13
Om onnodige belasting van de dienst te vermijden wordt aanbevolen de registraties enkel te raadplegen op
momenten waarop een herberekening van de opmerkingen kan plaatsvinden.
```

### rsz-checkinatwork-procedures-v5 p-9261597446c6e84e22dc01ae (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Check In and Out at Work: Procedures bij technisch defect, nalatigheid
en vergissing
Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:
1. De werknemer is in de onmogelijkheid om aanwezigheidsregistraties uit te voeren wegens
een technisch defect.
2. De werknemer is vergeten om de aanwezigheidsregistratie uit te voeren.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of de werkgever ziet
opmerkingen in de onlinedienst.
1. De werknemer is niet in de mogelijkheid om aanwezigheidsregistraties uit te
voeren wegens een technisch defect
Oorzaak van het technische probleem Oplossing
Softwareleverancier (Track & Trace, Contacteer eerst de leverancier of de
badgelezer, ERP-planningstool …) of het IT- onderneming/werkgever om samen met hen
systeem van de onderneming/werkgever een oplossing te zoeken.
Externe derde partij (leverancier van U hoeft niets te doen en de medewerker hoeft
internetverbinding, telefoonoperator, geen aanwezigheidsregistratie meer uit te
energieleverancier ...) voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft
```

### rsz-checkinatwork-procedures-v5 p-b76043a35b1691c05c290d6d (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
beschikbaar. geen aanwezigheidsregistratie meer uit te
voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De medewerker is de smartphone vergeten of In dat geval kan er geen
de batterij is leeg. aanwezigheidsregistratie gebeuren. De
betrokken persoon riskeert een sanctie bij een
mogelijke controle.
1
CIaO – Procedure v5.0
Gedetailleerde procedure
1. Als medewerkers zich registreren via een systeem dat afkomstig is van een
softwareleverancier (Track & Trace, badgelezer, ERP-planningstool ...), neem dan eerst
contact op met uw leverancier. Ga na of het probleem niet veroorzaakt wordt door de
software en of de leverancier het kan oplossen. Als het probleem veroorzaakt wordt door de
software en uw leverancier kan het niet verhelpen, gaat u over naar stap 2.
2. Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen
(onlinedienst via desktop of mobiel). Bent u een onderaannemer? Bespreek dan op
voorhand, wanneer u met uw medecontractant afspraken maakt over het registratiemiddel,
dat het kanaal kan wijzigen wanneer het afgesproken middel niet bruikbaar blijkt te zijn.
```

### rsz-checkinatwork-procedures-v5 p-247a43fafc1c1c262ba9acf9 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of
door middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur
(bijvoorbeeld: elektriciteitspanne, internet buiten dienst ...), dan zijn de medewerkers
vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren. De reden
die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd
worden door de bevoegde diensten. Eens het technisch defect verholpen is, moeten de
medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)
registreren.
2. De werknemer is vergeten de aanwezigheidsregistratie uit te voeren
In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet
worden.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of u ziet
opmerkingen in de onlinedienst
Onderstaande tabel geeft alle opmerkingen weer die de onlinedienst Check In and Out at
Work kan genereren. U kunt die in de onlinedienst consulteren.
Raadpleeg de tabel om te weten welke actie u bij welke opmerking moet ondernemen. Slechts
in enkele gevallen kan u aan de RSZ een aanpassing van registraties aanvragen, door het
invullen van het webformulier waar in de tabel naar wordt verwezen.
2
CIaO – Procedure v5.0
```

### rsz-checkinatwork-procedures-v5 p-7844157eba2b4cd8fa7607ba (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Tabel met opmerkingen, oorzaken en acties
Opmerking in de onlinedienst Oorzaak van de opmerking Te ondernemen actie
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
1. Er bestaat geen relatie tussen
aangifte ingediend, of de aangifte of pas ze aan. Is dat
de werknemer en de
werknemer registreerde zich niet het geval, dan registreerde
onderneming
voor de verkeerde de werknemer zich voor de
onderneming. verkeerde onderneming. Meld
deze situatie binnen de 30
dagen via het webformulier.
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
2. De relatie tussen de
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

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

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 2. De registraties uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats:
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 9 en 10;
3° ze worden uitgevoerd op het ogenblik dat:
- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;
- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.
Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender, dit wil zeggen een verzender die de procedure van authenticatie gevolgd heeft, bepaald in het kader van het gebruik van applicaties die ter beschikking worden gesteld op de portaalsite van de sociale zekerheid, opdat hij zich daarna kan authentifieren wanneer hij meldingen doet via de ter beschikking gestelde beveiligde kanalen.
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### rsz-first-recruitment-reduction p-c296d8562e725d52906fce08 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Indien hij deel uitmaakt van een historische TBE, mag hij geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd. Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn. In sommige gevallen is het dus mogelijk dat het recht niet opnieuw kan worden geopend.
Aanwerving van een nde werknemer (met n = 2, 3, 4 of 5)
Op het moment van indienstneming mag de werkgever sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), nooit meer dan (n - 1) werknemers onderworpen aan de wet van 27 juni 1969 tegelijkertijd in dienst hebben gehad. De nde werknemer mag tevens geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming, het recht van de werkgever op de doelgroepvermindering voor een nde werknemer, in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest. Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest.
Ook als gedurende langer dan 12 maanden het recht voor een vermindering voor een nde werknemer niet kan worden ingevuld (geen n werknemers gelijktijdig in dienst), kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn en er nog een saldo rechtopenende kwartalen beschikbaar is. Het is na 12 maanden echter ook mogelijk om indien aan de voorwaarden voldaan wordt, opnieuw een periode van 20 kwartalen op te starten met een nieuw saldo.
Voorwaarde vervanging:
Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling.
Dit geldt zowel voor de doelgroepvermindering eerste aanwerving van een 1ste werknemer als voor de daarop volgende verminderingen (2de, 3de, 4de of 5de werknemer).
Om na te gaan of er geen 'vervanging' is binnen een TBE, gaat men als volgt te werk:
eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht; er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B).
Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend.
Voorbeeld
Werkgever A neemt in februari 2022 zijn 1ste en 2de werknemer in dienst die het recht openen op de doelgroepvermindering eerste aanwervingen voor een 1ste en 2de werknemer. Op 15 januari 2023 start werkgever B die met werkgever A een historische TBE vormt, met één van de twee werknemers van werkgever A. Werkgever A heeft dus nog maar één werknemer in dienst waarvoor hij verder de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer blijft genieten (saldo van de nog niet opgenomen kwartalen, maar dan met het forfait G18).
Werkgever B daarentegen kan niet genieten van de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer, omdat zijn werknemer een werknemer van werkgever A vervangt die daar werkzaam was gedurende de 12 maanden voorafgaand aan zijn indiensttreding (namelijk zichzelf). Werkgever B kan evenmin de doelgroepvermindering eerste aanwervingen voor een 2de werknemer verkrijgen, want hij heeft slechts één werknemer tegelijkertijd in dienst in de loop van het 1ste kwartaal 2023.
Betrokken werknemers
Voorwaarden toekenning:
Het betreft alle werknemers die onderworpen zijn aan de wet van 27 juni 1969 behalve de reeds opgesomde werknemers. De werknemer moet dus vóór zijn aanwerving aan geen enkele specifieke voorwaarde voldoen. Om voor de doelgroepvermindering in aanmerking te komen moet de werknemer uiteraard wel voldoen aan de algemene voorwaarden om van een doelgroepvermindering gebruik te kunnen maken, in het bijzonder wat betreft de prestaties, die, als de werknemer niet verbonden is door een minstens halftijdse arbeidsovereenkomst, 27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal (µ(glob) ten minste gelijk aan 0,275).
```

### rsz-first-recruitment-reduction p-f3f853a046224e55715f4d22 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast. Het is dus best mogelijk dat de werknemer die oorspronkelijk het recht opende, niet meer in dienst is.
Wanneer een werknemer uit dienst treedt en vervangen wordt door een andere werknemer, kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten. In algemene zin kan een vermindering voor een bepaalde rang in de loop van een kwartaal bij meerdere werknemers worden toegepast, zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast. Dit geldt ook voor een werknemer die deeltijds gaat werken en dus een andere tewerkstellingslijn moet opstarten omdat de Q/S wijzigt.
Tellingen
Geen deel uitmakend van een TBE:
voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets. Er wordt gekeken naar de voorwaarde waaraan de werknemer moet voldoen en naar de rang die kan ingenomen worden bij de werkgever.
Deel uitmakend van een TBE:
voor juridische entiteiten die wel deel uitmaken van een TBE, wijzigt de bepaling voor de ranginname
zoals gezegd, wordt bij simultane TBE's de rang bepaald binnen de TBE, dus niet binnen de juridische entiteit
wanneer er een meertewerkstelling is, kan de indiensttreding van een werknemer binnen een TBE het recht op de eerste aanwervingen openen, maar steeds met een rang rekening houdend met eventueel overgenomen werknemers
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht
er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
wanneer bijvoorbeeld tijdens de referteperiode een evenement heeft plaatsgehad en er uitzonderlijk voor een zeer beperkte periode personeel werd aangetrokken, zal er met deze dagen geen rekening worden gehouden bij het nagaan of er een meertewerkstelling was
om te verzekeren dat de bijkomende tewerkstelling(en) op het moment van indienstname effectief een meer duurzame extra tewerkstelling is (zijn), wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE
De ranginname bij een simultane TBE wordt gekoppeld aan de juridische entiteit waar de rang initieel wordt ingenomen en kan nadien niet meer bij een andere juridische entiteit van de TBE worden ingevuld. Er is dus geen keuze binnen de simultane TBE bij welke werknemer de vermindering in rekening wordt gebracht, enkel binnen de juridische entiteit.
Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren.
Dat wil zeggen dat als het aantal werknemers bij een (nieuwe) juridische entiteit dat geen deel uitmaakt van de meertewerkstelling binnen de TBE, groter is dan 5, de werknemer geen rang kan innemen die het recht opent op de vermindering ondanks een meertewerkstelling.
Voorbeeld
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 2 werknemers in dienst en bij werkgever A met initieel 14 werknemers vertrekt 1 werknemer. Het gaat dus om een meertewerkstelling van 1 werknemer, die rang 2 zal innemen (en niet zoals vóór 1 januari 2022 rang 1). De vermindering eerste aanwervingen voor een 2de werknemer kan dus bij werkgever B worden toegepast.
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 11 werknemers in dienst en bij werkgever A met initieel 10 werknemers vertrekken 9 werknemers. Het gaat dus om een meertewerkstelling van 2 werknemers, die echter geen rang openen die recht geeft op de vermindering (rang 1 tot en met 6 wordt reeds ingenomen door werknemers die geen deel uitmaken van de meertewerkstelling. De vermindering eerste aanwervingen kan dus bij werkgever B niet worden toegepast.
Regels voor de toepassing van de vermindering
```

### rsz-first-recruitment-reduction p-42094ae3fe9bbe765188d735 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Het recht op de vermindering wordt nagegaan op het moment dat een werknemer in dienst treedt. Dat wil zeggen dat:
een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE's volgt
wanneer werknemers opeenvolgend in de loop van het kwartaal in dienst treden, zij de vermindering voor een 1ste of een nde werknemer binnen eenzelfde kwartaal kunnen verderzetten zolang hun tewerkstellingsperiodes niet overlappen
zo kan in de loop van een kwartaal de doelgroepvermindering voor een 1ste werknemer toegepast worden op elkaar opvolgende werknemers
de werkgever kan zelf kiezen op wie hij de vermindering toepast, zelfs op tewerkstellingslijnen binnen het kwartaal die de opening van het recht voorafgaan maar met de beperking dat er geen overlap is voor de toepassing van een bepaalde rang tussen de periodes gedekt door de tewerkstellingslijnen
de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden.
in tegenstelling tot de vermindering 1ste werknemer, de vermindering wel verder uitgeput kan worden binnen de periode van 20 kwartalen te rekenen vanaf het kwartaal van indienstname van de nde werknemer, ook wanneer meer dan 12 maanden geen n werknemers tegelijkertijd in dienst waren
met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden (zij komen dus niet meer in aanmerking om een vermindering te openen, maar tellen ook niet mee om de rang te bepalen of om te beoordelen of er sprake is van meertewerkstelling).
Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren.
Voorbeelden
Ranginname simultane TBE bijkomende juridische entiteit
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
2
2
```

### rsz-first-recruitment-reduction p-5a850e48d5dcf47b7a707de7 (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
klandizie
administratieve organisatie en/of personeelsbeheer.
Om een onderscheid te maken én een aparte telling voor de ‘rang’ in te voeren werden 2 definities ingevoerd:
simultane technische bedrijfseenheid
deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten
het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid
het niveau om de vermindering toe te passen blijft nog steeds de juridische entiteit
eenmaal de rang bepaald, blijft deze vastgeklikt aan de juridische entiteit en kan de vermindering toegepast worden met respect voor de algemene voorwaarden die eraan gekoppeld zijn wat betreft het aantal in dienst zijnde werknemers bij die entiteit
omdat de technische bedrijfseenheid quasi als één werkgever gezien wordt wat betreft de telling, zal wanneer binnen de technische bedrijfseenheid 5 werknemers tegelijkertijd werkzaam zijn , er geen mogelijkheid meer zijn om nog een bijkomend recht te openen (gaat maar tot rang 5 voor nieuwe tewerkstellingen vanaf 1 juli 2026 )
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen een TBE
om de vermindering voor bijvoorbeeld een 3de te kunnen toepassen bij één van de juridische entiteiten binnen de TBE, moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn
historische technische bedrijfseenheid
het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen maar waarbij op het moment van indienstname van een nieuwe werknemer, de beide juridische entiteiten niets meer met elkaar te maken hebben
het principe van de meertewerkstelling ten opzichte van de situatie juist voor de indienstname van de nieuwe werknemer blijft behouden (totaal aantal werknemers / koppen in de TBE op de dag van indienstname ten opzichte van het maximum aantal werknemers / koppen dat gelijktijdig in de TBE tewerkgesteld was in de loop van de 12 maanden die de indienstname voorafgaan)
het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen dezelfde juridische entiteit (maar eventueel meermaals binnen de technische bedrijfseenheid).
Aanwerving van een 1ste werknemer
Op het moment van indienstneming mag de werkgever nooit onderworpen zijn geweest aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders of, sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), hieraan niet meer onderworpen geweest zijn (nieuwe werkgever).
Is deze voorwaarde vervuld, dan moet men nagaan of de werkgever samen met andere werkgevers geen zelfde technische bedrijfseenheid uitmaakt.
Indien hij deel uitmaakt van een simultane TBE waar al een werknemer in dienst is, is de vermindering voor een 1ste werknemer immers niet mogelijk.
```

### rsz-first-recruitment-reduction p-7db3218b2ecef5924e28cb03 (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
2
3
2
B
1
4
2
4
opening
recht
4de
2de kwartaal 2022
B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet; er wordt niet voldaan aan de voorwaarde dat er minstens 3 werknemers tegelijkertijd bij de juridische entiteit werkzaam moeten zijn om het recht op de eerste aanwerving voor een 3de werknemer te kunnen openen.
3de kwartaal 2022
B: neemt 3 extra werknemers op hetzelfde moment in dienst
B: rang 4 mogelijk
B: omdat de werkgever op dat moment ook 4 werknemers tegelijkertijd in dienst heeft, wordt het recht op de eerste aanwerving voor een 4de werknemer geopend
B: geen recht op vermindering voor 2de en 3de werknemer want reeds 3 werknemers in dienst in de simultane TBE.
4de kwartaal 2022
A: 3de rang is reeds ingenomen in TBE, er kan geen nieuw recht meer worden geopend.
```

### rsz-first-recruitment-reduction p-48c21a68a699fcd695096989 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Eerste aanwervingen
Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 ).
Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel. Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR.
Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen.
De overgangsmaatregelen die golden voor rechten met begindatum vóór 1 januari 2024 blijven doorlopen.
Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen.
De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR.
Afhankelijk van de begindatum van de opening van het recht is dus de nieuwe regeling of een overgangsmaatregel van toepassing.
Betrokken werkgevers
Een werkgever die de 12 maanden voorafgaand aan de indienstname geen werknemer in dienst heeft gehad kan beschouwd worden als een nieuwe werkgever. Als de werknemer voldoet aan de voorwaarden komt hij in aanmerking voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer. Kan niet in aanmerking komen voor de vermindering voor een 1ste werknemer:
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een simultane TBE waar al een werknemer in dienst is
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een historische TBE waarbij in de TBE bij de andere werkgever(s) het aantal werknemers afneemt (omdat bijvoorbeeld één of meerdere werknemers mee werden overgenomen); het gaat met andere woorden over een meertewerkstelling bij de TBE die echter kleiner is dan het aantal in dienst getreden werknemers bij de werkgever.
De werkgever die 12 opeenvolgende maanden geen werknemers in dienst heeft gehad, moet terug aan de voorwaarden voldoen om in aanmerking te komen voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer.
De werkgever die de 12 maanden voorafgaand aan de indienstname geen 'n' werknemers gelijktijdig in dienst heeft gehad ('n' = 2, 3, 4 of 5), kan in aanmerking komen voor de doelgroepvermindering eerste aanwervingen voor een nde werknemer.
Enkel werkgevers uit de privésector die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders, komen in aanmerking. In de bespreking die volgt wordt voor de kwalificatie ‘nieuwe werkgever’ en voor het toekennen van de vermindering, nooit rekening gehouden met:
jongeren tot 31 december van het jaar dat zij 18 worden;
leerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;
dienstboden;
gelegenheidsarbeiders in de land- en tuinbouwsector;
gelegenheidswerknemers in de horeca
```

### rsz-first-recruitment-reduction p-c8581a6b2f190570fb5abe80 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
flexi-jobwerknemers (ook niet met flexi-jobwerknemers met de notie FL in het blok 'tewerkstelling – inlichtingen' in de DmfA)
verenigingswerkers - socioculturele sector en sport - artikel 17
alle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO'ers, vrijwilligers, bepaalde stagiairs, …).
Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan.
Technische bedrijfseenheid (TBE)
Omdat het begrip 'nieuwe werkgever voor een 1ste werknemer' en het bepalen van de rang voor de daarop volgende in dienst genomen werknemers, afhangen van het al dan niet behoren tot een 'simultane' TBE en ook om het begrip 'vervanging' te kunnen plaatsen, is het concept 'TBE' zeer belangrijk. Een omschrijving werd dan ook geïntroduceerd in de regelgeving zelf van de doelgroepvermindering eerste aanwervingen.
Als onderdeel van een TBE worden de juridische entiteiten beschouwd die
gemeenschappelijke personen hebben (sociale band)
werknemers die van de ene juridische entiteit overstappen naar een andere
werknemers die zelfstandig beginnen met dezelfde of een gelijkaardige activiteit
voortgezette ondernemingen met een andere eigenaar maar met (gedeeltelijk) hetzelfde personeel
na faillissement overgenomen werknemers in toepassing van hoofdstuk III van CAO 32bis worden niet mee in rekening genomen om te besluiten dat er een sociale band is; als op een andere manier een sociale band aanwezig is, worden ze wel mee in rekening gebracht bij de tellingen
en gelijkaardige of aanvullende activiteiten hebben, zoals bijvoorbeeld (socio-economische verwevenheid)
bankfilialen die opsplitsen in verschillende filialen – juridische entiteiten
verzelfstandigde informaticadiensten binnen eenzelfde groep
.... .
Het kan gaan over juridische entiteiten die gelijktijdig bestaan of juridische entiteiten die elkaar opvolgen.
Mogelijke elementen die ook kunnen wijzen op een socio-economische verwevenheid zijn:
plaats: wanneer de gebouwen waar de activiteiten worden uitgeoefend op dezelfde plaats of in elkaars nabijheid liggen;
bedrijfsmateriaal: geheel of gedeeltelijk hetzelfde
```

### contribution-reductions-royal-decree-2003-05-16 p-eb61fc235205d54108b266fa (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Art. 15/1. [1 In toepassing van artikel 344 van de wet van 24 december 2002, moet men, voor het bepalen van de hoedanigheid van vervanger van een werknemer, het volgende vergelijken:
- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;
- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.
Als B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger.
Voor de toepassing van dit hoofdstuk wordt een werknemer beschouwd als zijnde in dienst wanneer hij op grond van zijn tewerkstelling onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002.]1
----------
(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>
```

### contribution-reductions-royal-decree-2003-05-16 p-200fefb1ebc12c6d3d9d39a0 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Art. 16.§ 1.[10 § 1. Een doelgroepvermindering voor eerste aanwervingen wordt op de volgende wijze toegekend:
1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 2°, van de programmawet van 24 december 2002, een eerste werknemer in dienst neemt;
2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een tweede werknemer in dienst neemt;
3° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum drie werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een derde werknemer in dienst neemt;
4° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vier werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vierde werknemer in dienst neemt;
5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vijfde werknemer in dienst neemt.]10
§ 2. Met (leerlingen), dienstboden, deeltijds leerplichtigen (, [7 gelegenheidswerknemers en flexi-jobwerknemers]7) wordt geen rekening gehouden voor wat betreft de toepassing van § 1. <KB 2004-01-21/33, art. 64, 002; Inwerkingtreding : 01-01-2004>
[7 § 3. Per werkgever kan de vermindering voor de n-de werknemer, bedoeld in § 1, telkens maar één keer per kwartaal worden genoten.
§ 4. De verminderingen bedoeld in § 1, kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden.
De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022.
§ 5. In afwijking van § 3, wanneer de n-de werknemer bedoeld in § 1, in de loop van het betrokken kwartaal uit dienst gaat en een andere n-de werknemer in datzelfde kwartaal in dienst komt, dan kan de werkgever voor deze laatste werknemer de vermindering voor de n-de werknemer verder toepassen.
§ 6. [10 Wanneer werknemers deel uitmaken van een technische bedrijfseenheid, moet voor de bepaling van de rang n, zoals bedoeld in artikel 343, § 1, 3° van de wet van 24 december 2002, eerst het aantal werknemers in rekening gebracht worden dat op dezelfde dag in dienst treedt en die vervanger zijn in de zin van artikel 15/1. Deze werknemers openen bovendien geen recht op de vermindering eerste aanwervingen.]10
§ 7. De verminderingen voor de n-de werknemer, bedoeld in § 1, 2°[10 tot 5°]10, kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt.]7
----------
(1)<KB 2013-03-04/12, art. 1, 028; Inwerkingtreding : 01-10-2012. In afwijking van het eerste lid, voor de werknemers die vóór het 4e kwartaal 2012 in dienst werden genomen, Inwerkingtreding : 01-01-2013>
(2)<KB 2014-02-16/02, art. 2, 033; Inwerkingtreding : 01-01-2014>
(3)<KB 2015-02-22/13, art. 2, 036; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-01-26/05, art. 1, 037; Inwerkingtreding : 01-01-2016>
(5)<KB 2017-01-31/03, art. 1, 045; Inwerkingtreding : 01-01-2017>
(6)<KB 2021-01-05/01, art. 1, 064; Inwerkingtreding : 01-01-2021>
```

### contribution-reductions-royal-decree-2003-05-16 p-d730f26018bd398a596fa90a (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
(7)<KB 2022-01-27/12, art. 4, 068; Inwerkingtreding : 01-01-2022>
(8)<KB 2023-11-13/03, art. 2, 079; Inwerkingtreding : 01-01-2024>
(9)<KB 2023-11-13/03, art. 3, 079; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### royal-decree-2014-02-11 p-f84033dc17409f529d700391 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 9
9. Artikel 9 van het ontwerp vormt een herhaling van artikel 4 van het ontwerp en kan weggelaten worden.
```

### royal-decree-2014-02-11 p-883da65f073eb4ee91a62985 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 11
10. Artikel 11, tweede lid, van het ontwerp bepaalt dat de gegevens voor een bepaalde persoon kunnen worden geannuleerd tot op de dag waarop ze betrekking hebben, uiterlijk om 10 uur.
Deze bepaling zou praktische problemen kunnen opleveren voor werknemers die bijvoorbeeld avondwerk verrichten en na 10 uur ziek worden. Bovendien rijst de vraag of deze bepaling wel verantwoord kan worden in het licht van het gelijkheidsbeginsel aangezien de ene werknemer geruime tijd vóór de aanvang van het werk zijn gegevens geannuleerd moet hebben, terwijl de andere werknemer de gegevens nog kan annuleren tijdens zijn gewone werkuren.
```

### royal-decree-2014-02-11 p-d51f21524e118d4530a0ac5b (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 18
11. In het laatste lid van artikel 18 van het ontwerp verwijze men ook naar het gebruikersreglement voor de toegang en het gebruik door de ondernemingen, zoals ook het geval is in artikel 15 van het ontwerp.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### royal-decree-2026-09-16 p-8632a5194e337feac5cf1771 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden ″hetzij Art. 5. Dans l’article 9 du même arrêté, les mots ″ soit directement,
onmiddellijk hetzij anticipatief″ vervangen door het woord ″onmiddel- soit anticipativement, ″ sont remplacés par le mot ″ directement ″.
lijk″.
```

### royal-decree-2026-09-16 p-c60d4822b09911c814937dc7 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven. Art. 6. L’article 10 du même arrêté est abrogé.
o
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### liantis-checkinatwork-postponement-2026-09-11 p-7f9e5914699349f4138ce20a (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wat betekent dit voor werkgevers?
Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing. Werkgevers, aannemers en onderaannemers krijgen zo drie maanden extra om hun registratieprocessen, interne afspraken en eventuele technische oplossingen af te stemmen op de nieuwe IN- en OUT-registratieverplichting. Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-b9e15aa6f19403b036ecdf39 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### liantis-checkinatwork-postponement-2026-09-11 p-d7f9be2af68f26dd193d4337 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
```

### nar-advice-2465-attendance-registration p-b9aa19ddf939783e8d85abfa (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 4 van het koninklijk besluit van 11 februari 20141 bepaalt immers het volgende:
"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die
op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaats-
vindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4
augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitge-
maakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in
die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats be-
treedt."
De Raad stelt in dit verband vast dat artikel 1 van het ter advies voorgelegde ontwerp
van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast
door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de
regelgeving te schrappen.
```

### nar-advice-2465-attendance-registration p-9a3725d80fd54c835bfa2c88 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 4 van het ontwerp van koninklijk besluit schrapt die mogelijkheid ook uit arti-
kel 9 van het koninklijk besluit van 11 februari 2014. Artikel 10 van het koninklijk be-
sluit van 11 februari 2014, dat betrekking heeft op het begrip "anticipatieve registra-
tie", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit.
De Raad merkt ook op dat de inwerkingtreding van het ontwerp van koninklijk besluit
uiterlijk op 1 januari 2027 is vastgesteld.
2.1.3 Wijziging van het Sociaal Strafwetboek
De Raad stelt vast dat niet-naleving van de registratieplicht op tijdelijke of mobiele
bouwplaatsen kan worden bestraft met een sanctie zoals bedoeld in artikel 132/1 van
het Sociaal Strafwetboek.
1 Koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3,
eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie
van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Advies nr. 2.465 4
```

### nar-advice-2465-attendance-registration p-9f023fc84b0818ad77c1bd57 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 132/1 van het Sociaal Strafwetboek bepaalt het volgende: "Met een sanctie
van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1,
van voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouw-
plaats en zijn aanwezigheid niet onmiddellijk en dagelijks registreert op de bouw-
plaats."
In het kader van zijn werkzaamheden werd de Raad er door de vertegenwoordiger
van de beleidscel van de minister belast met Sociale Fraudebestrijding van in kennis
gesteld dat een sanctie van niveau 1 overeenkomt met een administratieve boete. In
de praktijk blijkt dat de administratieve boetes die voortvloeien uit de toepassing van
```

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
ken een verband te leggen met de 183-dagenregel, volgens welke beroepsinkomsten
worden belast in het land van verblijf van de betrokken werknemer, op voorwaarde
dat hij minder dan 183 dagen in het land van tewerkstelling verblijft.
Advies nr. 2.465 3
Hij merkt bovendien op dat de hervorming uiterlijk op 1 januari 2027 in werking treedt.
2.1.2 Afschaffing van de voorafgaande registratie
De Raad stelt vast dat de aanwezigheidsregistratie ook kan gebeuren door middel
van een voorafgaande registratie.
```

### nar-advice-2465-attendance-registration p-63a3770dc547214198422e5d (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
de werknemers op het terrein, met name een betere identificatie bij een arbeidson-
geval, en de bestrijding van sociale fraude moeten versterken.
Hij is van mening dat de invoering van de registratieplicht bij aankomst op en vertrek
van de bouwplaats in de praktijk de toepassing van de in punt 2.1.1 van dit advies
aangehaalde 183-dagenregel zou moeten vergemakkelijken en de overheid bijgevolg
in staat zou moeten stellen om de naleving van de sociale en fiscale verplichtingen
van de betrokken partijen te controleren en tegelijkertijd oneerlijke concurrentie bin-
nen de bouwsector helpen terugdringen.
Hij stelt voor om het nieuwe registratiesysteem geleidelijk en in fasen in te voeren.
Hij benadrukt namelijk dat het van belang is om parallel aan die geleidelijke invoering
een reflectie te houden om te analyseren welke praktische moeilijkheden zich zouden
kunnen voordoen bij de uitvoering van de nieuwe verplichting tot registratie van aan-
wezigheid (check-OUT). In dit verband stelt hij voor om in overleg met de sociale
partners in de bouwsector mogelijke oplossingen uit te werken.
Met het oog op een adequate implementatie van het nieuwe verplichte registratiesys-
teem (check-OUT) vraagt hij ook dat zowel de bouwsector als andere sectoren die
betrokken zijn bij werken in onroerende staat (bijvoorbeeld de sector van de socio-
professionele inschakeling) daadwerkelijk bij het proces worden betrokken.
Advies nr. 2.465 6
2.2.3 Gevolgen van de schrapping van de voorafgaande registratie
```

### nar-advice-2465-attendance-registration p-79e9124f888cb4daa6157adf (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
De Raad stelt vast dat een reeks administratieve verplichtingen, zoals het bewijs van
een Limosa-aangifte, elektronische tijdelijke werkloosheid (eC3.2), momenteel kan
worden gecontroleerd in het kader van een voorafgaande registratie van de aanwe-
zigheid.
Gelet op het feit dat de hervorming de voorafgaande registratie wil schrappen, pleit
hij ervoor dat wordt gezocht naar een passende oplossing voor de controle van deze
verplichtingen, die tegelijkertijd een administratieve vereenvoudiging voor de betrok-
ken partijen mogelijk maakt.
2.2.4 Overdracht van de verantwoordelijkheid
De Raad was niet in staat een eenparig standpunt in te nemen over deze kwestie.
2.2.4.1 Standpunt van de leden die de werknemersorganisaties vertegenwoordigen
De leden die de werknemersorganisaties vertegenwoordigen, stellen vast dat de
sanctie van niveau 1 in artikel 132/1 van het Sociaal Strafwetboek ongewijzigd blijft
en dat de aanpassing enkel tot doel heeft de registratieplicht aan te vullen met de
vermelding "bij elke aankomst op en elk vertrek van de bouwplaats".
Het is voor de leden die de werknemersorganisaties vertegenwoordigen van essen-
tieel belang dat de strafrechtelijke aansprakelijkheid van de werknemers niet wordt
verzwaard. De werknemer staat immers onder het gezag en toezicht van de werkge-
ver. Daarnaast moet de werkgever op basis van artikel 20 van de Arbeidsovereen-
komstenwet, de werknemer de voor de uitvoering van het werk nodige hulp, hulpmid-
```

### nar-advice-2465-attendance-registration p-ee8fc2c1e72eb88af9e1a09f (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
delen en materialen ter beschikking te stellen. Rekening houdende met deze alge-
mene, sociaalrechtelijke principes, is het evident dat de strafrechtelijke verantwoor-
delijkheid, net als bij Checkin@work, hoofdzakelijk bij de werkgever blijft liggen.
Belangrijke elementen in dit kader zijn:
 de louter technische aanpassing van artikel 132/1 Sociaal Strafwetboek, zoals op-
genomen in het voorontwerp van wet, zonder in enige verzwaring te voorzien;
 het behoud van de huidige wettelijke verplichtingen voor de bouwdirectie, de aan-
nemers, onderaannemers en de werkgevers, opgenomen in onder andere artike-
len 31ter tot 31sexies van de Welzijnswet;
Advies nr. 2.465 7
 de verplichting voor de werkgevers om de nodige middelen ter beschikking te stel-
len en in de nodige ondersteuning te voorzien, zodat de werknemers aan deze
checkin-checkout-verplichting kunnen voldoen;
 de verplichting voor de werkgevers om na te gaan dat de registraties in de praktijk
effectief gebeuren.
Bij de invoering is het dan ook belangrijk dat in overleg met de sociale partners maat-
regelen worden getroffen om de werknemers te informeren en mobiliseren met be-
trekking tot de nieuwe check-out-registratieplicht.
2.2.4.2 Standpunt van de leden die de werkgeversorganisaties vertegenwoordigen
De leden die de werkgeversorganisaties vertegenwoordigen, stellen, overeenkomstig
```

### hrpbw-advice-281-check-out-construction p-a88c1f49963a53d3602439b5 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Raad voor Preventie en Bescherming op het Werk van 2 juni 2026 (PPT/PBW – D299 – 943).
De Hoge Raad heeft nota genomen van de bekommernissen van de leden van het uitvoerend bureau en hun
bemerkingen en aanvullingen.
De Hoge Raad voor Preventie en Bescherming op het Werk heeft zijn advies geformuleerd tijdens de plenaire
vergadering van 2 juni 2026.
II. ADVIES VAN DE HOGE RAAD VAN 2 JUNI 2026
De Hoge Raad voor Preventie en Bescherming op het Werk brengt een unaniem positief advies uit over het
ontwerp van koninklijk besluit (OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen
31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies,
derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Dit advies vormt een aanvulling op het eerdere advies nr. 2.465 van de Nationale Arbeidsraad (NAR). Beide
adviezen zijn complementair aan elkaar, waarbij er niet wordt geraakt aan de eerder ingenomen (unanieme en
verdeelde) standpunten.
De Hoge Raad kan zich aansluiten bij de doelstellingen van de nieuwe maatregel nl. het bestrijden van sociale
dumping en oneerlijke concurrentie, alsook het verhogen van de veiligheid op de werven en wenst bijkomend
een aantal opmerkingen te formuleren.
De Hoge Raad:
-3-
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
- herinnert eraan dat de werknemers moeten worden geïnformeerd betreffende het registratiesysteem zoals
bedoeld in artikel II.1-4, 9° van de codex over het welzijn op het werk;
- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop
afstand de aanwezigheid van hun werknemers te registreren, het moeilijk is voor buitenlandse werkkrachten
om zich op de bouwplaats te registeren wanneer er geen registratieapparaat ter plaatse is. Het zou immers op
dit ogenblik technisch niet mogelijk zijn om de mobiele applicatie te gebruiken.
Hij wenst bijgevolg dat er specifieke aandacht wordt besteed aan personen voor wie de Checkin@Work- app
niet toegankelijk is en die, door het wegvallen van de mogelijkheid tot voorafgaande registratie, moeilijkheden
kunnen ondervinden om hun aanwezigheid (IN-OUT) op de bouwplaats in real time te registreren wanneer er
geen registratieapparaat ter plaatse beschikbaar is.
Hij stelt daarom voor om, in navolging van het door de NAR in zijn advies nr. 2465 geformuleerde punt 2.2.6
met betrekking tot de digitale inclusie, in overleg met de betrokken sectoren:
o oplossingen uit te werken om ervoor te zorgen dat die personen kunnen voldoen aan de verplichting om
hun aanwezigheid (IN-OUT) op bouwplaatsen te registreren;
o deze oplossingen op een precieze en formele wijze uit te werken en vast te leggen zodat elk risico op
juridische onduidelijkheid zoveel mogelijk uitgesloten wordt;
- wijst erop dat er ook voldoende aandacht moet worden geschonken aan de zeer kleine ondernemingen die
wellicht nog niet over alle elektronische mogelijkheden beschikken om aan de nieuwe registratie-eisen te
voldoen;
- uit zijn bekommernis over het feit dat niet elke betrokken werkgever op de hoogte zal zijn van de nieuwe
```

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
regelgeving bij de inwerkingtreding ervan. De Hoge Raad verzoekt dan ook te voorzien in een voldoende ruime
overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke
aanpassingen kunnen doorvoeren met het oog op de naleving van de nieuwe regelgeving door alle betrokken
personen;
- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen.
III. BESLISSING
Overmaken van het advies aan de Minister van Consumentenbescherming, Sociale Fraude-bestrijding, Personen
met een handicap en Gelijke Kansen en de Minister van Werk.
```

### workinginbelgium-check-in-and-out-at-work p-fcc6baffc68bf812b21c946c (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wat moet er precies geregistreerd worden?
Iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert, zal de eigen aankomst op en het vertrek van de werkplaats moeten registreren.
Er zijn twee soorten registraties: in en out. De registratie ‘in’ gebeurt wanneer de persoon die het werk uitvoert op de werkplaats aankomt. De registratie ‘out’ gebeurt wanneer de persoon die het werk uitvoert de werkplaats verlaat.
```

### workinginbelgium-check-in-and-out-at-work p-97a1cba0740e7e32089681ac (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wie is verantwoordelijk voor de registratie in Check in and out at work?
De verantwoordelijkheid voor de registratie ligt zowel bij de onderneming die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. Als werkgever kunt u de registratie niet op voorhand doen.
```

### workinginbelgium-check-in-and-out-at-work p-e07971dba20d4822bfd7ac02 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Werkgevers
Als werkgever, aannemer of onderneming dat een contract heeft met een opdrachtgever gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
U moet ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers geregistreerd zijn. Daarvoor moet u:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen,
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank,
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats, en
uw personeel informeren over de registratieprocedure.
```

### rsz-checkinatwork-citizen-page p-3d6d348d25f25dec12645d00 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Voor wie is Checkinatwork bedoeld?
Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Je werkgever moet je laten weten of de registratieplicht voor jouw werkplaats geldt. Dat kan bijvoorbeeld met een poster op de werkplaats zelf.
Zowel de persoon die iemand uitstuurt om te werken als de persoon die het werk uitvoert, zijn verantwoordelijk voor de registratie. Jullie moeten onderling afspreken wie de registratie uitvoert en je kunt controleren of de registratie gebeurd is.
Als werknemer moet je je ervan verzekeren dat je aanwezigheid op de werkplaats geregistreerd is. Je kunt:
zelf je aanwezigheid registreren op Checkinatwork, als je dat zo overeengekomen bent met je werkgever, of
de registratie van aanwezigheden door je werkgever consulteren en nakijken.
```

### rsz-checkinatwork-citizen-page p-29d41f2b2f3dd64539e86322 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Wanneer moet je je aanwezigheid registreren in Checkinatwork?
Je moet je registreren, of laten registreren, in Checkinatwork voordat je aan het werk gaat. Elke werkdag moet je je aanwezigheid registreren, ofwel de dag zelf, ofwel op voorhand.
```

### rsz-checkinatwork-citizen-page p-2e0d463fdd41cb37934e8228 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Hoe gebruik je Checkinatwork?
Je kunt je registreren via verschillende kanalen. Welk kanaal je precies gebruikt, spreek je af met je werkgever.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
gen in geval van fraude. De minister herinnert eraan cotisations sociales en cas de fraude sociale. Le ministre
dat de huidige wetgeving in bepaalde gevallen toelaat rappelle que la législation actuelle permet dans certains
dat een werkgever die schuldig wordt bevonden aan cas à un employeur reconnu coupable de fraude sociale
sociale fraude, bij een regularisatie toch nog bepaalde de bénéficier malgré tout de certaines réductions de
bijdrageverminderingen kan genieten. Volgens hem cotisations lors d’une régularisation. Selon lui, cette
is deze situatie moeilijk te verantwoorden en creëert situation est difficilement justifiable et elle crée une
zij een ongelijke behandeling tussen werkgevers. De inégalité de traitement entre les employeurs. C’est
nieuwe regeling zal daarom de rechter de mogelijk- pourquoi, la nouvelle réglementation permettra au juge
heid bieden om, naast de bestaande sancties, ook het de prononcer, en plus des sanctions existantes, la perte
verlies van de betrokken bijdrageverminderingen uit te des réductions de cotisations concernées. Dans ce cas,
spreken. In dat geval zal de RSZ deze verminderingen l’ONSS ne pourra plus appliquer ces réductions lors du
niet langer kunnen toepassen bij de herberekening van recalcul des cotisations dues.
de verschuldigde bijdragen.
Het derde luik heeft betrekking op de versterking van Le troisième volet concerne le renforcement de la lutte
de strijd tegen sociale dumping in de transportsector. contre le dumping social dans le secteur des transports.
De bevoegde sociaalinspecteurs zullen de hoedanigheid Les inspecteurs sociaux compétents obtiendront la qualité
van officier van gerechtelijke politie krijgen, waardoor zij d’officier de police judiciaire, grâce à laquelle ils pourront
onder meer onmiddellijk geldboeten zullen kunnen innen notamment percevoir ou consigner immédiatement des
of consigneren in geval van een inbreuk. De minister amendes en cas d’infraction. Le ministre souligne que
onderstreept dat sommige buitenlandse ondernemingen certaines entreprises étrangères échappent aujourd’hui à
```

### chamber-doc-56-1378-001-programme-act-bill p-17a42a1dbe7ff4068b314c8f (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 115 Art. 115
Dit artikel bepaalt de inwerkingtreding van de bepa- Cert article détermine l’entrée en vigueur des dispo-
lingen van dit hoofdstuk. sitions de ce chapitre.
TITEL 6 TITRE 6
Bestrijding van sociale fraude Lutte contre la fraude sociale
HOOFDSTUK 1 CHAPITRE 1ER
Wijzigingen betreffende Modifications concernant
de verplichte registratie l’obligation d’enregistrement
op tijdelijke of mobiele bouwplaatsen sur les chantiers temporaires ou mobiles
Het federaal regeerakkoord 2025-2029 voorziet in de L’accord de coalition du gouvernement fédéral 2025-
invoering van een verplichte registratie bij het verlaten 2029 prévoit l’introduction d’un enregistrement obligatoire
van de werf, zoals beslist is voor de schoonmaak en à la sortie du chantier, comme décidé pour le secteur
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 91
verhuissector, dit om sociale dumping tegen te gaan en du nettoyage et du déménagement, afin de lutter contre
de veiligheid op bouwwerven te verhogen. le dumping social et d’augmenter la sécurité sur les
chantiers.
In 2024 werd de aanwezigheidsregistratie IN, voor En 2024, l’enregistrement des présences IN, pour les
schoonmaak -en onderhoudsactiviteiten voor rekening activités de nettoyage et d’entretien pour le compte de
van derden aan onroerende goederen, uitgebreid met tiers sur des biens immobiliers, a été étendu à l’enre-
```

### chamber-doc-56-1378-001-programme-act-bill p-159ec6f84c25fb86a640d588 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
een OUT-registratie. gistrement OUT.
Voor de verhuissector werd een gelijkaardige maatregel Une mesure similaire a été prise pour le secteur
genomen die ten laatste zal ingaan op 1 januari 2027. du déménagement, qui prendra effet au plus tard le
1er janvier 2027.
Naast de toevoeging van de OUT-registratie veran- Outre l’ajout de l’enregistrement OUT, le principe de
derde eveneens het basisprincipe. Voortaan kunnen base a également changé. Désormais, les employeurs
werkgevers niet langer op voorhand vanop afstand de ne peuvent plus enregistrer à distance la présence de
aanwezigheid van hun werknemers registreren. De nieuwe leurs travailleurs à l’avance. Le nouvel enregistrement
uitgebreide registratie moet in real time gebeuren, met étendu doit être effectué en temps réel par la personne
name door de betrokkene zelf op de bouwplaatsen op concernée elle-même sur les chantiers, à chaque moment
ieder moment van aanvang en einde van de activiteit. du début et de la fin de l’activité.
Deze maatregel wordt nu uitgebreid naar werken in Cette mesure sera désormais étendue aux travaux
onroerende staat. immobiliers.
De invoering van de UIT-registratie in de bouw ge- L’introduction de l’enregistrement OUT dans le sec-
combineerd met de afschaffing van de voorafgaande teur de la construction, combinée à la suppression de
registratiemogelijkheid kadert in het optimaliseren van la possibilité d’enregistrement préalable, s’inscrit dans
de strijd tegen de sociale fraude en oneerlijke concur- le cadre de l’optimisation de la lutte contre la fraude
rentie en beoogt eveneens een verbeterde veiligheid sociale et la concurrence déloyale et vise également à
op de werkplek. améliorer la sécurité sur le lieu de travail.
De bepalingen betreffende het aanwezigheidsregis- Les dispositions concernant le système d’enregis-
```

### chamber-doc-56-1378-001-programme-act-bill p-14de450289fcedef93825c7e (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
tratiesysteem worden uitgevoerd bij en dienen dan ook trement de présences sont exécutés par, et doivent
te worden samenlezen met het koninklijk besluit van être lus ensemble avec l’arrêté royal du 11 février 2014
11 februari 2014 tot uitvoering van de artikelen 31ter, portant exécution des articles 31ter, § 1er, alinéa 2 et § 3,
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 119 Art. 119
Overeenkomstig artikel 31sexies Welzijnswet moet elke Conformément à l’article 31sexies de la loi sur le
natuurlijke persoon die zich aanbiedt op een tijdelijke of bien-être des travailleurs, toute personne physique qui
mobiele bouwplaats onmiddellijk zijn aanwezigheid op se présente sur un chantier temporaire ou mobile doit
de bouwplaats registreren. Deze bepaling wordt aange- immédiatement enregistrer sa présence sur le chantier.
past vanwege de uitbreiding tot de verplichte registratie Cette disposition est modifiée en raison de l’extension
bij het verlaten van de bouwplaats (check-OUT) en het de l’enregistrement obligatoire au départ du chantier
afschaffen van de anticipatieve registratiemogelijkheid. (check-OUT) et de la suppression de la possibilité
Voortaan moeten betrokkenen hun aanwezigheid op de d’enregistrement anticipé. Désormais, les personnes
bouwplaats bij elke aankomst en bij elk vertrek in real concernées doivent enregistrer leur présence sur le
time registreren. Om die manier kan op elk ogenblik de chantier en temps réel à chaque arrivée et à chaque
reële aanwezigheid van de betrokken personen geverifi- départ. De cette manière, la présence réelle des per-
eerd worden. Hiertoe wordt in paragraaf 1 gepreciseerd sonnes concernées peut être vérifiée à tout moment. À
dat de registratie bij elke aankomst en vertrek dient te cette fin, le paragraphe 1er précise que l’enregistrement
gebeuren. Verder wordt de mogelijkheid tot registratie doit se faire à chaque arrivée et à chaque départ. En
vanop een andere plaats dan de werf, voorzien bij outre, la possibilité d’enregistrement à un autre endroit
paragraaf 3, opgeheven. De werkgever moet ervoor que le chantier, prévu au paragraphe 3, est supprimée.
zorgen dat zijn werknemer zich kan registreren. De L’employeur doit veiller à ce que son travailleur puisse
werknemer zelf is verantwoordelijk voor de registratie s’enregistrer. Le travailleur est lui-même responsable
van zijn aanwezigheid op de arbeidsplaats met behulp de l’enregistrement de sa présence sur le lieu de travail
```

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
§ 2, eerste en tweede lid, van de Welzijnswet wordt in alinéas, 1er et 2, de la loi sur le bien-être des travailleurs
die zin aangepast. De registratie kan niet langer vooraf est adapté en ce sens. L’enregistrement ne peut plus
door de werkgever worden gedaan in de plaats van de être effectué à l’avance par l’employeur à la place du
werknemer. De werknemer zelf is verantwoordelijk voor travailleur. Le travailleur est lui-même responsable de
het registreren van zijn aanwezigheid op de arbeidsplaats, l’enregistrement de sa présence sur le lieu de travail, au
op het moment van de activiteit. De registratie moet moment de l’activité. L’enregistrement doit être effectué
worden uitgevoerd door de werknemer zelf. par le travailleur lui-même.
De aanduiding van de actoren verantwoordelijk voor La désignation des acteurs responsables de la livrai-
de levering, de plaatsing en de goede werking van het son, de l’installation et du bon fonctionnement de l’appa-
registratieapparaat op de bouwplaats blijft onveranderd. reil d’enregistrement sur le chantier reste inchangée.
De bestaande bewoordingen van de wet zijn techno- Les termes actuels de la loi sont neutres sur le plan
logieneutraal en geschikt voor toekomstige technolo- technologique et appropriés aux technologies futures.
gieën. Zo kan de registratie bv. klassiek gebeuren via Ainsi, l’enregistrement peut par exemple se faire de
een badgesysteem waarvoor de aannemer-werkgever manière classique via un système de badges, pour
dan ook een badge ter beschikking moet stellen aan lequel l’entrepreneur-employeur doit alors mettre un
zijn werknemer of de zelfstandige die in zijn opdracht badge à la disposition de son employé ou du travailleur
de arbeidsplaats betreedt maar de registratie kan even indépendant qui accède au lieu de travail pour son
goed gebeuren door een QR-code. compte, mais l’enregistrement peut tout aussi bien se
faire via un code QR.
Ook de sancties voor de werkgever, zijn aangestelde of Les sanctions pour l’employeur, son préposé ou son
```

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### cleaning-attendance-royal-decree-2024 p-a4a229587f45bd0443c55ec9 (cited by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 6. De gegevensbank maakt een onmiddellijke registratie mogelijk.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### cleaning-attendance-royal-decree-2024 p-946893e47b54672a0914c1b9 (context by lk-3a60caae-c47c-45de-9958-a4f762dd081d)

```text
Art. 7. Bij ontvangst van de in de artikelen 9 en 10 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet.
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-overview p-6f0d61f2a8e00db11d22a19e (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Consulteren van de statuten inzake inhoudingsplicht op factuur voor sociale en/of fiscale schulden
```

### rsz-withholding-overview p-bd351af719a370b01b85c3c9 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Via de onlinedienst ‘checkinhoudingsplicht’
De onlinedienst CheckInhoudingsplicht Nieuw venster toont u in een oogopslag of een Belgische of buitenlandse aannemer sociale en/of fiscale schulden heeft.
Voer het ondernemingsnummer van de aannemer of het identificatienummer van de buitenlandse onderneming in op www.checkinhoudingsplicht.be Nieuw venster en volg de aangegeven stappen.
Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor zowel het sociale als het fiscale luik. Is er een verplichting tot inhouding op factuur dan wordt er, afhankelijk van de aard van de schuld, ook een percentage weergegeven.
Aard van de schuld Organisatie Percentage van de inhouding Opmerking
Fiscaal luik FOD Financiën 15% Het bedrag van de inhouding op een factuur (excl. btw) is beperkt tot maximaal 50% voor beide luiken.
Sociaal luik RSZ en/of Fonds (PDOK/FBZB) 35%
RSVZ 15%
Via de onlinedienst checkinhoudingsplicht kunt u de betalingen van inhoudingen op factuur voor het sociale luik voorbereiden.
```

### rsz-withholding-overview p-86c00c41618dffb79526fc1d (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Via de webservice BillRetainment
U kunt gebruikmaken van de beveiligde webservice BillRetainment, waarmee u voor een lijst van ondernemingen kunt controleren of de inhoudingsplicht voor sociale en fiscale schulden van toepassing is.
Met deze webservice kunt u bovendien voor een lijst van ondernemingen de betalingen voor het sociale luik voorbereiden wanneer een inhouding op factuur moet worden toegepast. Voor meer informatie inzake de procedure om toegang te krijgen tot BillRetainment, kunt u contact met ons opnemen via het e-mailadres billretainment30bis@rsz.fgov.be of deze pagina over de webservice raadplegen.
Opgelet, via de webservice kunnen geen betalingen worden voorbereid voor het fiscale luik. Meer informatie over de betalingsprocedure voor fiscale schulden kan u terugvinden op de website van FOD Financiën.
```

### rsz-withholding-overview p-66f6339d9ef92c4c4a52dab9 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Sociaal luik
Wanneer u de onlinedienst CheckInhoudingsplicht Nieuw venster of de webservice Billretainment consulteert ter verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde mededeling.
Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk gestort worden op de rekening ‘Retenue Sociale Inhoudingen’: BE76 6790 0001 9295; BIC: GEBABEBB.
De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-Box Enterprise of per post een melding van uw inhouding op factuur.
```

### rsz-withholding-overview p-b2539731b4a7b85ab392e8a0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Fiscaal luik
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering, Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van fiscale schulden kan u terugvinden op de website van de FOD Financiën Nieuw venster. Gebruik de mededeling vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
```

### rsz-withholding-overview p-41e4c0f75b643f196b2721e6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Vrijstelling van inhouding op factuur
Een onderneming met sociale of fiscale schulden kan worden vrijgesteld van de verplichting tot inhouding op factuur voor sociale of fiscale schulden wanneer die
uitstel van betaling heeft gekregen zonder gerechtelijke procedure, of
de opgelegde termijnen strikt naleeft bij een in kracht van gewijsde gegane rechterlijke beslissing.
```

### rsz-withholding-contractors-clients-notice p-de56f64b3b46d3c02beff2d6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
• De vennootschap is de forfaitaire jaarlijkse bijdrage en de bijkomende kosten nog verschuldigd.
Er is vrijstelling van inhouding op factuur (of er wordt van uitgegaan dat er geen ‘sociale schulden’ zijn)
indien voor de sociale schulden, zoals deze hierboven gedefinieerd zijn, de onderneming een
afbetalingsplan verkregen heeft zonder gerechtelijke procedure of bij gerechtelijke beslissing die in kracht
van gewijsde is getreden en zij de opgelegde termijnen strikt naleeft.
c. Fiscale schulden
Op fiscaal vlak is de inhouding van 15%, zoals voorzien in artikel 400, 1°b van het Wetboek van de
Inkomstenbelastingen 1992, van toepassing.
4. Praktische bepalingen
a. Consultatie
Via de website ‘Checkinhoudingsplicht’ kunt u in een oogopslag nagaan of een Belgische of
buitenlandse onderneming fiscale of sociale schulden heeft.
Voer het ondernemingsnummer van de aannemer of het identificatienummer van de buitenlandse
onderneming in op www.checkinhoudingsplicht.be en volg de aangegeven stappen.
Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor
zowel het sociale als het fiscale luik. Is er een verplichting tot inhouding op factuur dan wordt er,
afhankelijk van de aard van de schuld, ook een percentage weergegeven.
Percentage van de
Aard van de schuld Organisatie Opmerking
inhouding
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-27d3370f8a41abf19cc4e381 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
eventueel toe te passen inhoudingspercentage wanneer er een inhoudingsplicht geldt.
De methode paymentPreparations kan enkel gebruikt worden wanneer er een sociale inhoudingsplicht
bestaat, om een gestructureerde mededeling aan te maken.
De input- en outputwaarden worden uitgebreider beschreven in de OpenAPI die beschikbaar is op de
website van de RSZ:
https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm
Aandachtspunten
De testgevallen zijn gebaseerd op statische data. Dit betekent dat de geldigheidsdatum
(nonRetainmentExpirationDate) in de datasets niet overeenkomt met de situatie in productie.
Wanneer er geen inhoudingsplicht van toepassing is, wordt in het consultatieresultaat de
geldigheidsdatum weergegeven als de datum van consultatie. In de praktijk is deze datum normaal
gesproken geldig tot de laatste donderdag van de maand.
Door het gebruik van statische gegevens zal de geldigheidsdatum in de testresultaten niet in de toekomst
liggen, waardoor de uitkomst in jullie resultaten kan afwijken van de weergegeven voorbeelden.
3
Testscenario’s
retainmentObligations/search methode
Overzicht testcases:
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-6fed2588a6f6b5177ef4b467 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
1 663024001 obligation obligation obligation 15  35 
2 431480942 obligation obligation noObligation 0  50 
3 416708832 obligation obligation notInDomain 0  50 
4 458902248 obligation noObligation obligation 15  35 
5 465225262 obligation noObligation noObligation 0  35 
6 466586727 obligation noObligation notInDomain 0  35 
7 453804996 obligation notInDomain obligation 15  35 
8 441684649 obligation notInDomain noObligation 0  35 
9 464371167 obligation notInDomain notInDomain 0  35 
4
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-d8a6a5ee0f7fb3907eebd075 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
10 415573734 noObligation obligation obligation 15  15 
11 450882526 noObligation obligation noObligation 0  15 
12 543494958 noObligation obligation notInDomain 0  15 
13 817420186 noObligation noObligation obligation 15  0 
14 441225581 noObligation noObligation noObligation 0  0 
15 447997369 noObligation noObligation notInDomain 0  0 
16 455005917 noObligation notInDomain obligation 15  0 
17 606820914 noObligation notInDomain noObligation 0  0 
18 724352844 noObligation notInDomain notInDomain 0  0 
19 783736541 notInDomain obligation obligation 15  15 
20 1024699189 notInDomain obligation noObligation 0  15 
21 476980573 notInDomain obligation notInDomain 0  15 
22 834073306 notInDomain noObligation obligation 15  0 
5
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-8af355c9f039f379825978e6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
23 745725805 notInDomain noObligation noObligation 0  0 
24 404429919 notInDomain noObligation notInDomain 0  0 
25 730815321 notInDomain notInDomain obligation 15  0 
26 404399730 notInDomain notInDomain noObligation 0  0 
27 402352634 notInDomain notInDomain notInDomain 0  0 
28 RO34040794 obligation obligation obligation 15  35 
29 NL815224953B01 noObligation obligation noObligation 0  15 
30 LU32337538 noObligation noObligation noObligation 0  0 
6
Voorbeelden in- en output
Nr Input Output
1
7
Nr Input Output
14
8
Nr Input Output
29
9
PaymentPreparations methode
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-65e66af8-a945-4c58-936c-c090480c630d, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-65e66af8-a945-4c58-936c-c090480c630d, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b; excerpt; retrieve the complete passage with source.passages)

```text
[... 651 characters before]
gezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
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

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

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

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2019-12-20 p-acdb6aca85fc273087f0f1d7 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Artikel 4
Het krachtens artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen ingehouden bedrag moet worden gestort bij de ontvanger van de dienst van de administratie van de Federale Overheidsdienst Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen, belast met de inning van de bedragen verschuldigd met toepassing van de artikelen 53 tot 59 van hetzelfde Wetboek.
De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door storting of overschrijving op de financiële rekening van de ontvanger bedoeld in het eerste lid.
Op het stortings- of overschrijvingsbewijs moeten achtereenvolgens het ondernemings-nummer, het bedrag en de datum van de factuur waarop de betaling van de inhouding betrekking heeft, en de naam van de in tweede lid bedoelde aannemer worden vermeld.
Gelijktijdig met de vermelde storting of overschrijving, zendt degene die de storting moet verrichten, aan de ontvanger bedoeld in het eerste lid een afschrift van de facturen waarop de betaling betrekking heeft.
```

### royal-decree-2019-12-20 p-dbdfa269947dca0a504f4077 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Artikel 5
Het attest bedoeld in artikel 55, § 5, tweede lid van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen is geldig gedurende twintig dagen volgend op de uitreiking ervan door de bevoegde ontvanger.
```

### royal-decree-2019-12-20 p-481fa43f0a11ad55bb956bfc (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Artikel 6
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

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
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
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### rsz-withholding-faq-invoice p-15bee4ef2a912785b70b9baa (cited by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Aan het einde van de voorbereiding krijgt u een gestructureerde mededeling. Deze stelt ons in staat om de situatie van de onderneming waarvoor de inhouding werd toegepast en de reden ervan te achterhalen. Vermeld de gestructureerde mededeling bij de betaling van de inhouding.
Opmerking: gebruik een gestructureerde mededeling niet voor meerdere voorbereidingen, want elke mededeling is uniek (doordat ze specifieke informatie op basis van de voorbereiding bevat).
Voor het fiscale luik:
U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld.
Op welke rekening moet de inhouding op factuur worden gestort en wanneer?
De inhouding op factuur voor het sociale luik moet worden gestort op de rekening ‘Retenue Sociale Inhoudingen’:
BE76 6790 0001 9295; BIC: GEBABEBB.
De inhouding op factuur voor het fiscale luik moet worden gestort op de rekening van de FOD Financiën:
BE63 6792 0036 4008; BIC: GEBABEBB
In beide gevallen moet de betaling onmiddellijk, op hetzelfde moment als de betaling van de factuur, worden uitgevoerd.
Waarom is het aangewezen om gebruik te maken van de gestructureerde mededeling die door ‘checkinhoudingsplicht’ wordt gegenereerd?
Het gebruiken van de gestructureerde mededeling is voordelig voor beide partijen. De betaling wordt namelijk sneller verwerkt.
De gestructureerde mededeling bevat alle informatie die nodig is om zowel de onderneming die de betaling heeft uitgevoerd als de onderneming waarvoor deze inhouding werd toegepast, te identificeren.
De onderneming waarop de inhouding van toepassing is, ontvangt via e-Box Enterprise of per post een melding van de betaling.
Hoe wordt een inhouding op factuur verwerkt?
De inhouding op factuur wordt gebruikt om de vervallen schulden van de onderneming die aan de inhoudingsplicht onderworpen is te dekken.
Beperking van de inhouding op factuur
Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw). Met dit attest kunt u voorkomen dat de toegepaste inhouding niet in verhouding staat tot het werkelijke bedrag dat uw (onder)aannemer verschuldigd is.
Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast.
Voor het sociale luik:
```

### rsz-withholding-faq-invoice p-950a1d0cbbf0d17303d83c3b (context by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Stappen:
De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest voor het beperken van de inhouding via de website https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze en ontvangt een gestructureerde mededeling;
Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking.
Gebruik de gestructureerde mededeling bij het uitvoeren van de betaling.
Voor het fiscale luik:
De aanvraag moet online worden ingediend door uw (onder)aannemer via de website van de FOD Financiën: Fiscaal Attest Nieuw venster.
Dit attest is 20 dagen geldig. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw) u moet 15% van het totaalbedrag van de factuur (excl. btw) inhouden.
Contactgegevens voor vragen inzake de inhoudingsplicht
Fiscaal luik:
FOD Financiën:
cpic.finwithholdingobligation@minfin.fed.be,
tel: 02 572 57 57
Sociale luik:
RSZ:
inhoudingen@rsz.fgov.be
```

### rsz-withholding-overview p-46ca57f405b1a5b945019f36 (context by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Voorbereiden en uitvoeren van de betaling van de inhouding op factuur voor sociale en fiscale schulden
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-301e41e91e46382ad901d53e (cited by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Voorbeelden in- en output
In het voorbeeld 1 van de methode retainmentObligations/search werd een consultatie gedaan voor onderneming 663024001. Het resultaat is dat deze
onderneming onder inhoudingsplicht valt voor sociale schuld en fiscale schuld, met consultatiereferentie “1Y201HMJQFSKZ”.
Uit dit resultaat blijkt dat er inhouding dient toegepast worden en kan met de PaymentPreparations methode een gestructureerde mededeling aangevraagd
worden voor de betaling van de inhouding voor de sociale schuld. Hierbij wordt de consultatiereferentie (resultaat van eerste methode) meegegeven :
Nr Input Output
1
10
Een gestructureerde mededeling kan ook aangevraagd worden zonder voorafgaande consultatie. In dat geval verkrijgt u de consultatiereferentie
(retainmentCheckReference) als resultaat van deze methode.
Nr Input Output
29
11
```

### rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266 (cited by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
Het afgeleverde attest is geldig tijdens de 20 dagen die volgen op de uitreiking ervan.
Stappen:
• De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest
voor het beperken van de inhouding via de website
https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
• De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
• De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze
en ontvangt een gestructureerde mededeling;
• Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld
wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen
voorziet geen beperking.
Voor het fiscale luik:
De aanvraag voor het attest moet online ingediend worden door uw (onder)aannemer op de website
van FOD Financiën.
6
Dit attest is geldig voor 20 dagen. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
• Het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u
moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
• Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw): u
```

### rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c (context by lk-7f247b86-362f-4f86-a85e-ba9ee726a18b)

```text
moet 15% van het totaalbedrag van de factuur (excl. BTW) inhouden.
f. Sancties bij nalatigheid van betaling van de inhouding op factuur
Voor het sociale luik:
• Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever
of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag
van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt
wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de
inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de
inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de
(onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor
zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde
onderworpen aan de inhoudingsplicht.
• Hoofdelijke aansprakelijkheid
• De opdrachtgever die voor de bedoelde werken (activiteiten vermeld in bijlagen) een
beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het
afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale
```

### rsz-royal-decree-1969 p-a23de48b22f3a18cfcd429b6 (context by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 32bis.<KB 2007-04-30/42, art. 9, 135; Inwerkingtreding : 01-04-2007> § 1. [2 Op de eerste dag van elk kwartaal worden de forfaitaire daglonen, waarop de socialezekerheidsbijdragen worden berekend, [6 die van toepassing zijn in het Paritair Comité voor het hotelbedrijf,]6 aangepast aan de evolutie van het gewaarborgd gemiddeld minimum maandinkomen in de zin van artikel 3 van de collectieve arbeidsovereenkomst nr. 43 gesloten op 2 mei 1988 in de Nationale Arbeidsraad houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen, algemeen verbindend verklaard bij koninklijk besluit van 29 juli 1988.]2
[2 Wanneer een verhoging van het gewaarborgd gemiddeld minimum maandinkomen in de loop van een kwartaal wordt vastgesteld, worden de forfaitaire daglonen aangepast met ingang van de eerste dag van het kwartaal dat volgt op deze verhoging; indien de verhoging van het gewaarborgd gemiddeld minimum maandinkomen samenvalt met het begin van een kwartaal, worden de forfaitaire daglonen aangepast met ingang van dat kwartaal.]2
[6 Op 1 januari van elk jaar worden de forfaitaire daglonen waarop de socialezekerheidsbijdragen worden berekend, die van toepassing zijn in het Paritair Comité voor de landbouw en in het Paritair Comité voor het tuinbouwbedrijf, geïndexeerd. De toe te passen indexeringscoëfficiënt is gelijk aan de afgevlakte gezondheidsindex van november van het jaar N-1/afgevlakte gezondheidsindex november van het jaar N-2. De coëfficiënt bestaat uit 4 decimalen en wordt afgerond naar het hogere cijfer indien het vijfde decimaal gelijk is aan of groter dan 5. De berekening gebeurt steeds op basis van de meest recente forfaitaire daglonen.
Indien tijdens een kwartaal een absolute verhoging van het gewaarborgd gemiddeld minimum maandinkomen onafhankelijk van de indexevolutie wordt vastgesteld, worden de forfaitaire daglonen aangepast met ingang van de eerste dag van het kwartaal volgend op deze verhoging. Valt deze verhoging van het gewaarborgd gemiddeld minimum maandinkomen samen met het begin van een kwartaal, dan worden de forfaitaire daglonen aangepast met ingang van datzelfde kwartaal.]6
[7 § 1/1. Voor de toepassing van artikel 31bis vormen de forfaitaire daglonen die van toepassing zijn op 1 juli 2023 de basis voor de indexering.]7
§ 2. [2 Op 1 januari van alle oneven jaren vergelijkt de minister bevoegd voor Sociale Zaken de evolutie van de forfaitaire daglonen, zoals aangepast overeenkomstig de bepaling van § 1, met de evolutie van de conventionele lonen van toepassing in de sector waartoe de werkgever behoort en past hij de forfaitaire daglonen aan, rekening houdend met de evolutie van deze conventionele lonen, evenwel zonder dat de forfaitaire daglonen kunnen dalen. De aanpassing wordt gedaan bij [7 ministerieel]7 besluit dat een tabel bevat met de forfaitaire daglonen per functie en per leeftijdscategorie. De aldus herberekende en kenbaar gemaakte forfaits gelden vanaf de eerste dag van het kwartaal dat volgt op de publicatie in het Belgisch Staatsblad.
[5 De forfaitaire daglonen die van toepassing zijn op 1 juli 2023, gelden als basis voor de vergelijking en aanpassing bedoeld in het eerste lid.]5]2
[5 ...]5
§ 3. [6 ...]6
----------
(1)<KB 2016-07-15/03, art. 5, 184; Inwerkingtreding : 01-01-2017>
(2)<KB 2018-03-18/08, art. 5, 199; Inwerkingtreding : 01-01-2018>
(3)<KB 2023-11-08/03, art. 3, 242; Inwerkingtreding : 01-07-2023>
(4)<KB 2023-12-17/13, art. 3, 244; Inwerkingtreding : 01-01-2024>
(5)<KB 2026-04-14/05, art. 3,e,f, 259; Inwerkingtreding : 01-01-2024>
(6)<KB 2026-04-14/05, art. 3,a,b,g, 259; Inwerkingtreding : 01-01-2026>
(7)<KB 2026-04-14/05, art. 3, 259; Inwerkingtreding : 02-05-2026>
HOOFDSTUK III. - Aangifte en betaling van de bijdragen.
Afdeling 1. - Algemene regeling.
```

### programme-act-2026 p-b485fbe809305ad90009620b (context by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 5. - Wijzigingen betreffende een toekomstigbestendige digitalisering van de sociale zekerheid
```

### programme-act-2026 p-cee52ea1793b1cc34be5cfd7 (cited by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 115. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt een artikel 21/2 ingevoegd, luidende:
"Art. 21/2. Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.".
```

### programme-act-2026 p-e04c0f424e46edc771aba694 (context by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 116. In dezelfde wet wordt een artikel 21/3 ingevoegd, luidende:
"Art. 21/3. Het aggregeren, op het niveau van de natuurlijke persoon, van loon- en prestatiegegevens verkregen van de werkgever die nodig zijn voor de toepassing van de sociale zekerheid geschiedt door de Rijksdienst van Sociale Zekerheid.
Het aggregeren van gegevens, op het niveau van de natuurlijke persoon, met andere dan in het eerste lid bedoelde gegevens die nodig zijn voor de toepassing van de sociale zekerheid geschiedt gezamenlijk door de openbare instellingen van sociale zekerheid die overeenkomstig de functionele opdeling bedoeld in artikel 9 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid met de opslag van de betrokken gegevens zijn belast.".
```

### rsz-royal-decree-1969 p-b82033424c8310bedcc9efd9 (context by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 37. (Opgeheven) <KB 2001-06-10/61, art. 2, 099; Inwerkingtreding : 01-01-2003>
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86; excerpt; retrieve the complete passage with source.passages)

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

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### pc124-rest-days-cao-binding-2023-01-08 p-58bdec29b8a4fd7e2f51dab1 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
HOOFDSTUK II. - Arbeidsduurvermindering
```

### pc124-rest-days-cao-binding-2023-01-08 p-558d216e861e8ce1106c92aa (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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

### pc124-rest-days-cao-binding-2023-01-08 p-e16b59d5dbe20a8084be7849 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
- Maandag 29 december 2025;
- Dinsdag 30 december 2025;
- Woensdag 31 december 2025.
Voor 2026 :
- Woensdag 23 december 2026;
- Donderdag 24 december 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
```

### pc124-rest-days-cao-binding-2023-01-08 p-f690931e0c97c0c15ec3f688 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde arbeiders gedurende de bij artikel 2 bepaalde rustdagen tewerk te stellen.
In afwijking van dit verbod mogen de arbeiders gedurende deze rustdagen worden tewerkgesteld :
1° Wanneer de ondernemingen waarin ze tewerkgesteld zijn, gewoonlijk een periode van intense activiteit kennen op het ogenblik van de toekenning van de rustdagen;
2° Wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen, met uitzondering van het vervoer;
3° In de gevallen waar arbeid op zondag is toegestaan bij artikel 12 van de arbeidswet van 16 maart 1971.
```

### pc124-rest-days-cao-binding-2023-01-08 p-a5301d39faeb2e6bc04fcb3a (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 4. De arbeiders die gedurende de bij artikel 2 bedoelde rustdagen worden tewerkgesteld, hebben recht op inhaalrust. Deze inhaalrustdagen moeten worden toegekend :
1° Binnen 7 maanden die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 1° ;
2° Binnen 6 weken die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 2° en 3°.
Bij beëindiging van de arbeidsovereenkomst, moet de werkgever het aantal niet-toegekende inhaalrustdagen vermelden op het bewijs van volledige werkloosheid C4.
```

### pc124-rest-days-cao-binding-2023-01-08 p-6dbf8a6cb566fd52ddf2abdf (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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

### pc124-rest-days-cao-binding-2023-01-08 p-2cd41ea6651679bd205a73b9 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering.
```

### pc124-rest-days-cao-binding-2023-01-08 p-e3c7890ddb4115af8cd290cf (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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

### pc124-rest-days-cao-binding-2023-01-08 p-65b01ed074b433d21263d8a5 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2022034349
Publicatie van 30 maart 2023
2022034349
```

### pc124-rest-days-cao-binding-2023-01-08 p-ae09644461bf83570ee8fc84 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 14. Indien de arbeider in de referteperiode bij meerdere werkgevers was tewerkgesteld, wordt er enkel overgegaan tot terugvordering bij die werkgever(s) bij wie er een overmatig gebruik van economische werkloosheid geweest is voor de betrokken arbeider in de referteperiode.
Er is een overmatig gebruik van economische werkloosheid in de zin van vorig lid wanneer het resultaat van de volgende formule groter of gelijk is aan 0,2185 :
Aantal dagen eco bij WG
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen
Het terug te vorderen bedrag wordt als volgt berekend :
Aantal vergoede dagen 60 EUR x Aantal dagen eco bij WG/ Aantal dagen eco in referteperiode
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-rest-days-cao-binding-2023-01-08 p-21bfdc48681caaa5b53b6484 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 15. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 8 januari 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-rest-days-cao-binding-2023-01-08 p-49cec96c331f9804de8a421e (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2026-07-02-rest-days p-153ebf54326a9a1a58166e7b (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers : les ouvriers et les ouvrières ;
Constructiv: het fonds voor Constructiv: le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
```

### pc124-cao-2026-07-02-rest-days p-765ef5c26c137eee7503429b (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la
rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028.
```

### pc124-cao-2026-07-02-rest-days p-16b28aaf460b2aeeee17c393 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 1
Regime A: RégimeA:
Dinsdag 30 maart 2027; Le mardi 30 mars 2027;
Woensdag 31 maart 2027; Le mercredi 31 mars 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027;
Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Regime B: Régime B :
Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;
Woensdag 5 mei 2027; Le mercredi 5 mai 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027 ;
- Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19.§ 1. [Met afwijking van artikel 2, derde lid, 1° [21 , a)]21, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt het gedeelte van het vakantiegeld dat overeenstemt met het normaal loon voor de vakantiedagen als loon beschouwd.] <KB 10-07-1973, art. 1>
[Het gedeelte van het vakantiegeld dat betaald wordt door de Rijksdienst voor jaarlijkse vakantie of door een bijzonder vakantiefonds, en dat aanleiding geeft tot de inning van bijdragen bij toepassing van het voorgaande lid , wordt forfaitair vastgesteld op 8 pct. van de andere sommen en voordelen die het loon vormen. Het wordt elk kwartaal aangegeven, samen met deze sommen en voordelen.] <KB 28-03-1975, art. 1>
[Wat de hoofdarbeiders betreft voor wie de aftrek werd verricht, bedoeld bij de artikelen 48, 49, 57 of 58 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie der loonarbeiders, zijnde verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, berekend overeenkomstig de artikelen 38, 39, 53 of 53bis van hetzelfde besluit [, verminderd met het bedrag waarop reeds bijdragen zijn betaald bij toepassing van het voorgaand lid].] <KB 29-09-1978, art. 1> <KB 2001-08-10/68, art. 1; Inwerkingtreding : 01-01-1998>
[31 Met afwijking van artikel 2, derde lid, 1°, a), van voornoemde wet van 12 april 1965, wordt eveneens als loon beschouwd, het normale loon zoals bedoeld in artikel 67, tweede lid, 1°, van het voornoemde koninklijk besluit van 30 maart 1967, in toepassing van hetzij artikel 67, hetzij artikel 67bis van hetzelfde besluit.]31
[21 Met afwijking van artikel 2, derde lid, 1°, c), van voornoemde wet van 12 april 1965, worden eveneens als loon beschouwd, de als aanvulling bij het wettelijk dubbel vakantiegeld uitbetaalde bedragen, met uitzondering van de aanvullende bedragen die bepaald zijn bij nationale collectieve arbeidsovereenkomsten die voor 31 december 1974 in paritair comité zijn gesloten, en de bedragen die betaald worden aan de begunstigden bedoeld in de collectieve arbeidsovereenkomst van 7 juni 2006, afgesloten in het nationaal paritair comité voor de sport, betreffende het vakantiegeld van de betaalde voetballer, ten belope van het deel van de daarin vermelde vergoeding dat het wettelijk dubbel vakantiegeld overschrijdt.]21
[4 Met afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt als loon beschouwd, de vergoeding die rechtstreeks of onrechtstreeks door de werkgever in deze arbeidsovereenkomst, wordt betaald, aan de werknemer in deze arbeidsovereenkomst, ingevolge een binnen een termijn van 12 maanden na het einde van de arbeidsovereenkomst gesloten overeenkomst op grond waarvan de vroegere werknemer zich ertoe verbindt om geen personeel of zelfstandige medecontractanten af te werven van zijn vroegere werkgever hetzij in eigen naam en voor eigen rekening hetzij in naam en voor rekening van één of meerdere derden, en/of zich ertoe verbindt om geen soortgelijke activiteiten uit te oefenen als dewelke hij uitoefende bij zijn vroegere werkgever, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden van een concurrerende werkgever.]4
§ 2. Met afwijking van voornoemd artikel 2, eerste lid, worden niet als loon aangemerkt :
1° [de sluitingsvergoeding ten belope van een bedrag toegekend aan de werknemer per jaar anciënniteit in de onderneming en het totaal bedrag vermeld in artikel 23 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen, die wordt uitgekeerd aan werknemers in geval van sluiting van de onderneming die hen tewerkstelt onder de voorwaarden bedoeld in artikel 3, van voormelde wet van 26 juni 2002 en de sluitingsvergoeding die aan werknemers wordt toegekend in geval van de stopzetting van de activiteiten van de natuurlijke persoon of van de vereniging die hen tewerkstelt, voor zover de natuurlijke persoon of de onderneming aan de voorwaarden voldoet bedoeld in artikel 3 van voornoemde wet van 26 juni 2002, ten belope van dezelfde bedragen als bedoeld in artikel 23 van bovenvermelde wet van 26 juni 2002;] <KB 2007-07-13/34, art. 1, 138; Inwerkingtreding : 01-07-2007>
2° [5 de aan de werknemers verschuldigde vergoedingen, wanneer de werkgever zijn wettelijke, contractuele of statutaire verplichtingen niet nakomt, met uitzondering nochtans van de vergoedingen, verschuldigd naar aanleiding van :
a) de onregelmatige beëindiging van de arbeidsovereenkomst door de werkgever;
b) de eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden;
c) de eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden;
d) de beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord;]5
3° [6 ...]6
4° de bedragen die gelden als terugbetaling van de kosten die de werknemer heeft verricht om zich van zijn woonplaats naar zijn werkplaats te begeven, alsook de kosten die ten laste van zijn werkgever vallen [22 , inclusief de kosten ten laste van de werkgever, zoals bedoeld in de artikelen 32/1, § § 5 en 6, en 32/2, § § 5 en 6, van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992), ingevoegd bij de programmawet van 27 december 2021, zoals die gelden op 1 januari 2022]22;
[Wordt gelijkgesteld met een terugbetaling van de kosten, in de zin van het eerste lid, de mobiliteitsvergoeding die wordt betaald aan de werknemers bij toepassing van een forfaitaire regeling van terugbetaling van verplaatsingskosten, in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :
a) de forfaitaire regeling van terugbetaling moet zijn ingesteld voor 1 januari 1980 zijn toegepast zonder onderbreking;
(NOTA : het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002 (VIIde Kamer) vernietigt het a) van het onderhavig besluit, zie B.S. 11-04-2002, p. 14916)
b) de forfaitaire rege
[... 1111 more characters]
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld;] <KB 1999-10-05/32, art. 1, 088; Inwerkingtreding : 01-07-1998> <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
[18° het voordeel opgeleverd door opties op aandelen, zoals bepaald bij artikel 42 van de wet van 26 maart 1999 betreffende het Belgisch actieplan voor werkgelegenheid 1998 en houdende diverse bepalingen. Indien de prijs van de uitoefening van de optie lager is dan de op het ogenblik van het aanbod geldende waarde van de aandelen waarop de optie betrekking heeft, wordt dat verschil toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen.
Het zeker voordeel bedoeld in artikel 43, § 8, van de voornoemde wet wordt toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen;] <KB 1999-10-05/33, art. 1, 089; Inwerkingtreding : 01-01-1999>
[19° de vermindering, ten laste van de werkgever, van de normale prijs van de gefabriceerde of verkochte producten, of diensten geleverd door de werkgever, op voorwaarde dat de hoeveelheid van de aan elke werknemer verkochte producten of geleverde diensten het normale verbruik van het gezin van de werknemer niet overschrijdt. De werkgever moet kunnen aantonen dat hij zijn werknemers op deze voorwaarde heeft gewezen.
Onder normale prijs wordt de prijs verstaan die de werknemer als particuliere consument had moeten betalen, indien hij niet zou tewerkgesteld zijn door de werkgever die het product fabriceert of verkoopt of de dienst levert.
Levert de werkgever niet rechtstreeks producten of diensten aan de particuliere klant, dan is de normale prijs die welke een particuliere klant met een vergelijkbaar profiel als de werknemer in de detailhandel moet betalen.
De werkgever moet de nodige elementen kunnen voorleggen om de normale prijs te staven.
Is de prijsvermindering groter dan 30 % van het bedrag van de normale prijs, dan wordt het bedrag van de vermindering dat 30 % van de normale prijs overschrijdt, als loon beschouwd.
Is de prijs die de werknemer na aftrek van de prijsvermindering betaalt, lager dan de kostprijs van het product of de dienst, dan wordt het verschil tussen de prijs betaald door de werknemer en de kos
[... 2905 more characters]
```

### pc124-rest-days-royal-decree-2025-12-19 p-c52c8a328f854f99ec96e303 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Tekst
```

### pc124-rest-days-royal-decree-2025-12-19 p-3d7cc53f22a05f2740c3ed79 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 1. Artikel 5 van het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren, wordt vervangen als volgt:
"Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:
- vrijdag 2 januari;
- vrijdag 15 mei;
- maandag 21 december;
- dinsdag 22 december;
- woensdag 23 december;
- donderdag 24 december.".
```

### pc124-rest-days-royal-decree-2025-12-19 p-434c3cbca9e2e4d28ee78350 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 2. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-rest-days-cao-binding-2026-03-05 p-36804b13844d9867194b24b0 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (registratienummer : 172954/CO/124) te wijzigen wat betreft de rustdagen voor 2026.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-rest-days-cao-binding-2026-03-05 p-035ec41ab0312403a353a835 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 3. Artikel 2, laatste lid van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering, wordt vervangen door de volgende bepaling :
"Voor 2026 :
Regime A :
- Dinsdag 7 april 2026;
- Woensdag 8 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Regime B :
- Woensdag 29 april 2026;
- Donderdag 30 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Het regime A is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Vlaamse Gewest en in de gemeenten die behoren tot de Duitstalige Gemeenschap, van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Waalse Gewest (met uitzondering van de gemeenten die behoren tot de Duitstalige Gemeenschap), van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Brusselse Hoofdstedelijk Gewest, van de ondernemingen bedoeld in artikel 1, wordt het toepasselijke regime (A of B) bepaald op ondernemingsvlak overeenkomstig artikel 2/2 van deze collectieve overeenkomst.".
```

### pc124-rest-days-cao-binding-2026-03-05 p-1a719c7fa7b86700863a2363 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 4. In de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 wordt een artikel 2/1 ingevoegd dat als volgt luidt :
"Art. 2/1. Wanneer voor de rustdagen voor 2026 regime A of B van toepassing is volgens artikel 2 van deze collectieve arbeidsovereenkomst, kan op ondernemingsvlak gekozen worden voor de toepassing van het andere regime mits toepassing van de volgende modaliteiten :
- Indien er een syndicale afvaardiging aanwezig is in de onderneming, wordt dit samen in een schriftelijk akkoord met de syndicale afvaardiging beslist tegen 1 december 2025;
- Is er geen syndicale afvaardiging, dan moet de werkgever, indien hij het andere regime wenst toe te passen, daartoe een beslissing nemen vóór 1 december 2025 en een bericht met deze beslissing aanplakken in de lokalen van de onderneming vóór 15 december 2025;
- De werkgever stelt Constructiv in kennis van het akkoord of de beslissing om het andere regime toe te passen, volgens de modaliteiten bepaald door het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv;
- Bij gebrek aan akkoord of beslissing om het andere regime toe te passen tegen de voormelde data, is het regime zoals bepaald in artikel 2 van deze collectieve arbeidsovereenkomst van toepassing.".
```

