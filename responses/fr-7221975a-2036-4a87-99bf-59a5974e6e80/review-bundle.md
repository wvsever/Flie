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
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0

- inputSha256: `17ef27025c60accdc3354d283af2cf92385fd39579de3f00287cd2986cdb6437`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-2a31a584f4573ce60e450b40 (context), rsz-royal-decree-1969/p-1a03987f0fcd1779cbad0fe0 (cited), rsz-royal-decree-1969/p-61fa96a73ab94f3a3e1a2c40 (context), rsz-royal-decree-1969/p-bb6fb816db3882f98639f59a (cited), rsz-royal-decree-1969/p-2a97b94481197ca328fd9bbf (context), social-security-act-1969/p-ab360744cde6dabfbacd7038 (context), social-security-act-1969/p-924ca065a71c2eff464a7f86 (cited), social-security-act-1969/p-1db650a292943829f78b95a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0","kind":"deadline","title":"RSZ royal decree 1969 arts. 43octies and 43decies: on request, RSZ may grant a payment plan for overdue or known contribution debt (not debts already under legal action or a writ), of at most twelve monthly instalments, extendable to twenty-four, with a first payment within ten days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-1a03987f0fcd1779cbad0fe0","quote":"De Rijksdienst kan een of meer afbetalingsplan(nen) verlenen, bestaande uit minnelijke afbetalingstermijnen verleend aan werkgevers-schuldenaars die hiertoe een aanvraag doen"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-1a03987f0fcd1779cbad0fe0","quote":"zijn de vervallen schulden die reeds het voorwerp uitmaken van rechtsvervolgingen of invordering door middel van dwangbevel door de Rijksdienst echter uitgesloten uit de mogelijkheid om een afbetalingsplan te verkrijgen."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-bb6fb816db3882f98639f59a","quote":"overschrijdt niet twaalf maandelijkse afbetalingen."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-bb6fb816db3882f98639f59a","quote":"Ze kunnen nochtans worden uitgebreid tot vierentwintig maandelijkse afbetalingen wanneer de werkgever aantoont"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-bb6fb816db3882f98639f59a","quote":"Het plan voorziet steeds in een eerste onmiddellijke betaling, ten laatste binnen de tien dagen na de vermoedelijke datum van ontvangst van het afbetalingsplan."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-1a03987f0fcd1779cbad0fe0","quote":"(1)<KB 2016-12-01/28, art. 1, 186; Inwerkingtreding : 01-11-2016>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-1a03987f0fcd1779cbad0fe0","quote":"voor zover deze betrekking heeft op de totale vervallen schuld op de datum waarop het verzoek wordt ingediend, of op een te vervallen schuld waarvan de RSZ het bedrag in bijdragen kent."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-bb6fb816db3882f98639f59a","quote":"Het afbetalingsplan wordt verzonden bij aangetekende brief en heeft uitwerking de derde werkdag na de datum van verzending"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-924ca065a71c2eff464a7f86","quote":"Ingevoegd bij W 2005-07-03/46, art. 43; Inwerkingtreding : onbepaald"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-bb6fb816db3882f98639f59a","quote":"(1)<KB 2016-12-01/28, art. 3, 186; Inwerkingtreding : 01-11-2016>"}],"actor":{"text":"Employer with contribution debt that applies to RSZ.","evidenceIds":["e1"]},"action":{"text":"May apply to RSZ for an amicable payment plan; RSZ may grant one (a discretionary power of RSZ, not an entitlement of the employer).","evidenceIds":["e1"]},"conditions":[{"text":"The request must concern the total overdue debt on the date of the request, or a future debt whose contribution amount RSZ knows.","evidenceIds":["e7"]},{"text":"Twenty-four instalments only if the employer shows, with documents RSZ asks for, that it is the only way to clear the debt given the viability of the enterprise.","evidenceIds":["e4"]}],"exceptions":[{"text":"Debts already subject to legal action or a writ of execution by RSZ are excluded (the decree bases this on art. 40bis of the Act of 27 June 1969, whose entry into force Justel marks as undetermined).","evidenceIds":["e2","e9"]}],"timing":[{"text":"First payment within ten days of the expected receipt of the plan; in force since 1 November 2016.","evidenceIds":["e5","e6"]},{"text":"The plan is sent by registered letter and takes effect on the third working day after sending, unless the addressee proves later receipt.","evidenceIds":["e8"]}],"quantities":[{"text":"At most 12 monthly instalments, extendable to 24.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passages p-1a03987f0fcd1779cbad0fe0 (art. 43octies) and p-bb6fb816db3882f98639f59a (art. 43decies).","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: no product relevance; social debts matter for main-contractor withholding (existing propositions on art. 30bis) but Flie does not track them.","LR5 improvement 2026-12-11: the action was rephrased as a request to a discretionary RSZ power, and the total-debt condition (e7) and the registered-letter effect of art. 43decies para. 3 (e8) were added. Art. 40bis of the Act of 27 June 1969, on which the exclusion of debts under legal action rests, is archived; Justel marks its entry into force as 'onbepaald' (undetermined) (e9). What that means for the exclusion was not analysed and stays unknown.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-11-01","evidenceIds":["e6","e10"],"note":"Royal decree of 28 November 1969, arts. 43octies and 43decies, on payment plans granted by the RSZ: the markers of the royal decree of 1 December 2016 (arts. 1 and 3) are in force from 1 November 2016. Art. 40bis of the Act of 27 June 1969, which the record also mentions, is marked as entering into force on a date not yet fixed; the date here is that of the decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8141b1c7-7adf-4832-88bc-77251c81cc7a

- inputSha256: `b4b10fa66001f00f9429a90e0c31c9f3f7beb2985de084bc934f11e75a2bc188`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-4d79049d3254b2f748d06979 (context), rsz-royal-decree-1969/p-105cdcc27d1557d8fa0ea296 (cited), rsz-royal-decree-1969/p-a038692009c04d63cc8e40c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8141b1c7-7adf-4832-88bc-77251c81cc7a","kind":"deadline","title":"RSZ royal decree 1969 art. 35bis: contributions on termination indemnities counted as wage are declared and paid by the end of the month after the quarter in which they are due (or, for a period wholly or partly past, in the month after the right was recognised); contributions on wage arrears in the month after recognition, at the rates of the quarters concerned","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op het bedrag van (de door artikel 19,"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"ten laatste aangegeven en betaald worden, de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"Op die achterstallen worden de bijdragepercentages en, in voorkomend geval, de loongrenzen toegepast die golden voor de kwartalen waarop de achterstallen betrekking hebben."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"(1)<KB 2026-04-14/05, art. 5, 259; Inwerkingtreding : 02-05-2026>"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"zijn deze in voege op het ogenblik dat de werkgever, een einde stelde aan de dienstbetrekking van de werknemer"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"indien ze een periode dekken die geheel of gedeeltelijk voorbij is."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid."}],"actor":{"text":"Employer that owes termination indemnities counted as wage or pays wage arrears.","evidenceIds":["e1","e3"]},"action":{"text":"Declares and pays the contributions on these indemnities and arrears within the art. 35bis terms instead of the ordinary quarterly terms.","evidenceIds":["e2","e3"]},"conditions":[{"text":"For indemnities, the rates and ceilings are those in force when the employer ended the employment; for arrears, those of the quarters the arrears relate to.","evidenceIds":["e4","e6"]}],"timing":[{"text":"Indemnities: by the last day of the month after the quarter in which they are due (future period), or, for a period wholly or partly past, in the month after the right was recognised by the employer or a final decision; arrears: in the month after the right was recognised by the employer or a final judgment. Cross-references amended by royal decree of 14 April 2026, in force 2 May 2026.","evidenceIds":["e2","e3","e5","e7"]},{"text":"For recognised social secretariats, the 14 and 6 working-day terms (indemnities) and the 14 working-day term (arrears) run from the expiry of these deadlines.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-105cdcc27d1557d8fa0ea296 is art. 35bis. The first quote stops before a U+FFFD paragraph sign.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: a correction that creates wage arrears (for example a late-approved time correction) changes the payroll file; the contribution deadline is the payroll provider's task.","LR5 improvement 2026-12-11: the past-period branch for indemnities (e7) and the social-secretariat terms (e8, e9) were added to timing.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-02","evidenceIds":["e5"],"note":"Royal decree of 28 November 1969, art. 35bis, on contributions due on severance pay and pay arrears: the latest amendment marker (royal decree of 14 April 2026, art. 5) is in force from 2 May 2026. The substance is older; that amendment changed references and wording on the time limits, so an earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab

- inputSha256: `b8d8e31052784226a6cb8c02aeeb7b07aef620a78fc02c468cb22e57fcf31998`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (context), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (cited), rsz-royal-decree-1969/p-bc2c13f68cc4a54755c32192 (cited), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), income-tax-code-art-178-income-2026/p-29ce69903a2d0c7516f60a93 (context), income-tax-code-art-178-income-2026/p-25a8179ba551549e9cd8cd68 (cited), income-tax-code-art-178-income-2026/p-fd51554872b45db48da56b40 (context), fisconet-automatic-indexation-aj-2026/p-0199aad19163c6614d95807b (cited), fisconet-automatic-indexation-aj-2026/p-5794288d503f8f3ac665604d (context), fisconet-automatic-indexation-aj-2026/p-4591ba88d07092af0e49ed14 (context), fisconet-automatic-indexation-aj-2026/p-8a29e578759fe9b9f38cadd1 (cited), fisconet-automatic-indexation-aj-2026/p-d2db1b50ed3d7f50825df1ca (context), fisconet-automatic-indexation-aj-2027/p-3beb6097257dd149d3c9ea06 (cited), fisconet-automatic-indexation-aj-2027/p-85728979ba2f46c1af71b3eb (context), fisconet-automatic-indexation-aj-2027/p-909059acb16fef56bcf922da (context), fisconet-automatic-indexation-aj-2027/p-12bb1b8457a9f93db05595e8 (cited), fisconet-automatic-indexation-aj-2027/p-a4902f63c0f6fbe86f680de8 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab","kind":"threshold","title":"RSZ royal decree 1969 art. 19 para. 2, 16deg and 23deg: a kilometre allowance for home-to-work trips with a vehicle referred to in Income Tax Code art. 38 para. 1, 14deg a) is not wage up to a base amount of EUR 0.178 per km and the part above a base amount of EUR 1,795 a year (from 1 January 2024) is wage, both base amounts being indexed with the Income Tax Code art. 178 para. 3 coefficient; a company bicycle benefit is not wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"23"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"het voordeel bedoeld in artikel 38, "},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de co"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"afgerond tot het hogere of lagere veelvoud van 10 euro"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"met behulp van een vervoermiddel bedoeld in artikel 38,"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3,"},{"id":"e14","sourceId":"income-tax-code-art-178-income-2026","passageId":"p-25a8179ba551549e9cd8cd68","quote":"2° voor de aanslagjaren 2000 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat"},{"id":"e15","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-0199aad19163c6614d95807b","quote":"De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,0096"},{"id":"e16","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)"},{"id":"e17","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"- per kilometer: 0,177 0,36"},{"id":"e18","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"- per belastbaar tijdperk: 1.795 3.610"},{"id":"e19","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-3beb6097257dd149d3c9ea06","quote":"bedraagt voor het aanslagjaar 2027 2,0592"},{"id":"e20","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-12bb1b8457a9f93db05595e8","quote":"- per kilometer (cf. artikel 19/1, KB/WIB 92): 0,178 0,37"},{"id":"e21","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-12bb1b8457a9f93db05595e8","quote":"- per belastbaar tijdperk: 1.795 3.700"},{"id":"e22","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"dat wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"dat wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, "}],"actor":{"text":"Employer that pays a bicycle allowance for home-to-work trips or provides a company bicycle.","evidenceIds":["e1","e6"]},"action":{"text":"Does not count the kilometre allowance as wage up to the indexed per-km amount (base EUR 0.178) and the indexed annual amount (base EUR 1,795); declares the excess as wage.","evidenceIds":["e2","e3","e9"]},"conditions":[{"text":"The trips are between home and workplace with a means of transport referred to in Income Tax Code art. 38 para. 1, first paragraph, 14deg a) (the FPS Finance notices describe the matching tax exemption as covering a bicycle, motorised bicycle or speed pedelec; the Code's own text is not archived).","evidenceIds":["e1","e11","e16"]}],"exceptions":[{"text":"The allowance is wage when granted to replace or convert wage, premiums, benefits in kind or any other advantage.","evidenceIds":["e4"]},{"text":"23deg (company bicycle benefit under the Income Tax Code art. 38 para. 1, first paragraph, 14deg b) is also not wage; granted to a worker with a mobility budget (Act of 17 March 2019) it is wage, except in the case of art. 10 para. 3 of that Act.","evidenceIds":["e5","e6","e24"]},{"text":"16deg: the kilometre allowance paid to a worker with a mobility budget (Act of 17 March 2019) is wage, except in the case of art. 10 para. 3 of that Act.","evidenceIds":["e13"]},{"text":"16deg and 23deg still print the same carve-out for a worker with a mobility allowance under the Act of 30 March 2018 ('cash for car': wage, except in the case of art. 9 para. 3 of that Act); it must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e12","e23","e22"]}],"timing":[{"text":"Annual cap applies from 1 January 2024 (royal decrees of 31 January 2024 and 21 March 2024, in force 1 January 2024).","evidenceIds":["e3","e7","e8"]}],"quantities":[{"text":"Base amounts: EUR 0.178 per km, indexed with the coefficient of Income Tax Code art. 178 para. 3, first paragraph, 2deg and rounded to the cent; EUR 1,795 per calendar year, indexed with the same coefficient and rounded to EUR 10. No archived RSZ source states the indexed amounts that apply for social-security contributions, nor which assessment year's coefficient applies to a given calendar year: unknown.","evidenceIds":["e2","e3","e9","e10","e14"]},{"text":"Context only (FPS Finance tax guidance, not an RSZ amount): the coefficient of art. 178 para. 3, first paragraph, 2deg is 2.0096 for assessment year 2026 and 2.0592 for assessment year 2027; the indexed income-tax exemption for the bicycle allowance is EUR 0.36 per km (base 0.177) and EUR 3,610 a year for assessment year 2026, and EUR 0.37 per km (base 0.178) and EUR 3,700 a year for assessment year 2027.","evidenceIds":["e15","e17","e18","e19","e20","e21"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035 (16deg) and rq-b1d9200b9f5cc1461b1c30b99479f34b (23deg). Passage p-7c6c2126877ad1e46e68d0f9 holds 16deg; p-bc2c13f68cc4a54755c32192 holds 23deg; footnotes 27 and 28 are in p-99e3eef37f1c437e07ceb8fe (context). The quotes '23' and 'het voordeel bedoeld in artikel 38, ' are kept short because the paragraph sign is U+FFFD.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Existing propositions on CAO 164 and the PC 124 bicycle allowance (lk-05d3cb71-2149-4869-a045-a379854792ff, lk-1983b488-67dc-458e-af80-61a4e74a59df) set the sector rate: from 1 September 2023 the amount per km of art. 6 of CAO 164, and from 1 October 2026 EUR 0.32 per km or the CAO 164 amount where that is higher (agreement of 5 February 2026, 198496/CO/124; no royal decree making it generally binding is archived). Whether that rate stays within the indexed RSZ amount is not stated by any archived RSZ source; the indexed income-tax amounts in the FPS Finance notices (EUR 0.36 and 0.37 per km) are higher, but they are tax guidance, and the indexed RSZ amount remains unknown here.","For Flie: payroll-export context only.","LR5 improvement 2026-12-11: EUR 0.178/km and EUR 1,795 are base amounts that 16deg itself indexes, so the PC 124 rate of EUR 0.32/km cannot be compared with the unindexed base; the indexed FPS Finance tax amounts are recorded as context only (e15-e21), and the social-security indexed amount stays unknown. Income Tax Code art. 38 is not archived; art. 178 para. 3 is (e14).","Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (arts. 7 and 9) confirms the annulment only in its references to arts. 32 and 34 of the 2018 Act; Justel's text of art. 19 does not mark it.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7","e8"],"note":"Royal decree of 28 November 1969, art. 19, on the commuting mileage allowance: the markers for the current amounts (royal decrees of 31 January 2024 and 21 March 2024) are in force from 1 January 2024. The tax amounts quoted in the record belong to assessment years 2026 and 2027 and are labelled with their own year; they do not run from 1 January 2024. Earlier amounts applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the amounts are indexed. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d5518bd-6606-4cc6-afa6-7e339410cca4

- inputSha256: `2e58baba4724252517bbf52bb46ba852d87168fe72bf705dceac8fea718e9515`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-a23de48b22f3a18cfcd429b6 (context), rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (cited), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (context), programme-act-2026/p-b485fbe809305ad90009620b (context), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (cited), programme-act-2026/p-e04c0f424e46edc771aba694 (context), rsz-royal-decree-1969/p-4d79049d3254b2f748d06979 (context), rsz-royal-decree-1969/p-105cdcc27d1557d8fa0ea296 (cited), rsz-royal-decree-1969/p-a038692009c04d63cc8e40c1 (cited), rsz-royal-decree-1969/p-b82033424c8310bedcc9efd9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5518bd-6606-4cc6-afa6-7e339410cca4","kind":"deadline","title":"RSZ royal decree 1969 art. 33: the employer files the quarterly declaration (DmfA) by the last day of the month after each calendar quarter (social secretariats 14 more working days), keeps copies for five years and reports a full quarter without staff by the same deadline; art. 35bis sets its own, usually shorter, term for wage arrears and termination indemnities","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"kent aan iedere bijdrageplichtige werkgever een inschrijvingsnummer toe dat hem wordt meegedeeld binnen acht dagen"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"De werkgever bezorgt het in artikel 21 van de wet bedoelde aangifteformulier aan de Rijksdienst voor maatschappelijke zekerheid uiterlijk de laatste dag van de maand na elk kalenderkwartaal, waarop de aangifte betrekking heeft."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"De erkende sociale secretariaten van werkgevers beschikken over een termijn van [1 veertien]1 werkdagen"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"De werkgever moet (vijf jaar) lang een afschrift van zijn aangiften bewaren."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"(1)<KB 2012-07-02/01, art. 1, 156; Inwerkingtreding : 01-06-2012>"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-cee52ea1793b1cc34be5cfd7","quote":"onverminderd de kwartaalaangifte in uitvoering van artikel 21"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben, of in de maand die volgt op deze gedurende welke het recht van de werknemer op deze vergoedingen werd erkend door de werkgever of door een in kracht van gewijsde gegane beslissing , indien ze een periode dekken die geheel of gedeeltelijk voorbij is."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"waarover de erkende sociale secretariaten van werkgevers beschikken om de bijdragen die op deze achterstallen verschuldigd zijn, aan te geven en te betalen een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid."},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"waarover de erkende sociale secretariaten van werkgevers beschikken om de [1 bijdragen]1 die op deze vergoedingen verschuldigd zijn, aan te geven en te betalen, een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"(1)<KB 2026-04-14/05, art. 5, 259; Inwerkingtreding : 02-05-2026>"}],"actor":{"text":"Employer liable for social security contributions.","evidenceIds":["e1","e2"]},"action":{"text":"Sends the quarterly declaration to RSZ by the last day of the month after each calendar quarter (subject to the exceptions below) and keeps a copy for five years.","evidenceIds":["e2","e4"]},"exceptions":[{"text":"Approved social secretariats have fourteen extra working days after that deadline to file their affiliates' declarations; for the arrears and indemnities of art. 35bis these days run from the end of the art. 35bis term.","evidenceIds":["e3","e10","e11"]},{"text":"Wage arrears and termination indemnities (art. 35bis of the same decree, by derogation from art. 33, § 2, first paragraph): contributions on wage arrears are declared and paid at the latest in the month after the month in which the employer, or a final court decision, recognised the worker's right to them. The same term applies to termination indemnities counted as wage that cover a period wholly or partly past; for indemnities relating to a future period the term is the last day of the month after the quarter in which they are due. See lk-8141b1c7-7adf-4832-88bc-77251c81cc7a.","evidenceIds":["e8","e9"]},{"text":"Part of the wage paid through a third party (art. 36 of the same decree): that third party, not the employer, declares that part, unless it gives the employer in time all data needed to declare it and passes on the deductions. See lk-d6771400-87e6-4406-bcc4-d9912ae73007.","evidenceIds":["e12"]}],"timing":[{"text":"Declaration due by the last day of the month after the quarter, except where art. 35bis sets another term (see the exceptions; for example, for arrears recognised on 10 January the term ends at the end of February, not on 30 April); a quarter with no staff is reported by the last day of the following month; the fourteen-day term dates from 1 June 2012.","evidenceIds":["e2","e5","e6","e8","e9"]},{"text":"From 1 January 2027 the monthly wage-data transmission of new art. 21/2 of the Act of 27 June 1969 (optional from 1 January 2027, mandatory from 1 January 2028) applies without prejudice to the quarterly declaration under art. 21, so this quarterly deadline stays (Programme Act 2026, art. 115).","evidenceIds":["e7"]}],"quantities":[{"text":"Fourteen working days; five years.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-0189465e4133c72be59aba2c is art. 33. The Act of 27 June 1969 art. 21 (existing proposition lk-f94c098d-3b39-4c9e-93ba-138f5b78125b) sets the duty to declare; this article sets the terms.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","The existing proposition lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f covers a separate monthly wage-data transmission from 2027; the new art. 21/2 makes it 'onverminderd de kwartaalaangifte in uitvoering van artikel 21' (Programme Act 2026 art. 115, p-cee52ea1793b1cc34be5cfd7), so the quarterly deadline of this article stays.","For Flie: the payroll export must be ready well before the quarterly deadline; Flie does not file DmfA and must never claim a declaration was filed.","LR5 improvement 2026-12-11: context, not a condition: RSZ gives each employer liable for contributions a registration number within eight days of the registered request (art. 33, e1); this is an RSZ duty, so it was moved out of the conditions and quantities. The interaction with the monthly transmission is now stated from Programme Act 2026 art. 115.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-02","evidenceIds":["e13","e6"],"note":"Latest start of the parts stated: art. 35bis of the royal decree of 28 November 1969, on arrears and termination indemnities, in its wording of 2 May 2026, which includes the fourteen working days for social secretariats. The quarterly deadline of art. 33 is older; its fourteen days date from 1 June 2012. An earlier wording of art. 35bis applied before. The monthly data transmission from 1 January 2027 applies without prejudice to the quarterly declaration, so it does not end this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657

- inputSha256: `bb80c1d1b86e059b4c9d0605e689522c0a1c7498e67b655683568da907693a20`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context), rsz-royal-decree-1969/p-140429cdeb48216b26b267fa (context), rsz-royal-decree-1969/p-45c406120bd821f8a5a285e7 (cited), rsz-royal-decree-1969/p-56327097837bd227fe17f9d8 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657","kind":"financial","title":"RSZ royal decree 1969 art. 19 para. 1: the part of holiday pay matching normal pay for holiday days is wage; for manual workers paid by the holiday fund it is set at a flat 8% of the other wage and declared each quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"wordt het gedeelte van het vakantiegeld dat overeenstemt met het normaal loon voor de vakantiedagen als loon beschouwd."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"Het gedeelte van het vakantiegeld dat betaald wordt door de Rijksdienst voor jaarlijkse vakantie of door een bijzonder vakantiefonds"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"wordt forfaitair vastgesteld op 8 pct. van de andere sommen en voordelen die het loon vormen. Het wordt elk kwartaal aangegeven, samen met deze sommen en voordelen."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"<KB 10-07-1973, art. 1>"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"<KB 28-03-1975, art. 1>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-45c406120bd821f8a5a285e7","quote":"bedoelde percentage wordt, hetzij elk kwartaal, hetzij op het ogenblik dat de vergoeding is verschuldigd, gevoegd bij de bedragen en voordelen die het loon uitmaken."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-45c406120bd821f8a5a285e7","quote":"Art. 21. <KB 2001-06-10/60, art. 4, 098; Inwerkingtreding : 01-01-2003>"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer of workers whose holiday pay is paid by the National Holiday Office or a special holiday fund (manual workers).","evidenceIds":["e2"]},"action":{"text":"Declares each quarter, together with the other wage, a flat 8% of the other wage as the part of holiday pay subject to contributions.","evidenceIds":["e2","e3"]},"conditions":[{"text":"General rule: the part of holiday pay corresponding to normal pay for holiday days is wage for social security.","evidenceIds":["e1"]}],"timing":[{"text":"Each quarter, with the other wage. The first sentence of para. 1 as inserted by royal decree of 10 July 1973 and the 8% sentence as inserted by royal decree of 28 March 1975 (markers in the consolidated text, effective dates not shown); the decree itself in force since 1 January 1970.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Art. 21, third paragraph (in its current wording since 1 January 2003): the percentage of art. 19, para. 1, second sub-paragraph, is added to the sums and benefits forming the wage either each quarter or at the moment the indemnity is due.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"8% of the other sums and benefits forming the wage.","evidenceIds":["e3"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-52573a8ddf3aefc1ef19bf42 is art. 19 para. 1 and the start of para. 2. Rules for white-collar holiday pay, supplementary double holiday pay and non-compete indemnities in the same paragraph are not covered.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: PC 124 manual workers' holiday pay is paid by the holiday fund; Flie's payroll file passes days and hours, not contributions.","LR5 improvement 2026-12-11: timing no longer dates the rule to 1 January 1970: the two sentences carry the markers of the royal decrees of 10 July 1973 and 28 March 1975.","LR5 improvement 2026-12-11: art. 21, third paragraph (p-45c406120bd821f8a5a285e7) added to timing: the 8% may be added each quarter or when the indemnity is due.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e9"],"note":"Royal decree of 28 November 1969, art. 19 § 1: the latest marker on the first sentence, which this record uses (royal decree of 14 February 2022, art. 2), is in force from 1 January 2022 and changed a reference in it. The 8% rule itself is older, but the archived text gives no start date for it; an earlier wording applied before 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3b40283-fe16-4362-945e-4a141fbf269f

- inputSha256: `163792f844060d9ac1f2a5eafb5317489554d61e7656f9fa7f741ed168cea5d1`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-baae330effe622dcc1d59cd0 (context), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (cited), rsz-royal-decree-1969/p-07b3d2990cf0800dbe7b6f71 (cited), rsz-royal-decree-1969/p-24bfc322aa12f17f5075c825 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-6ba1728f2a5eda621a63fb89 (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-cdd8aad6fcd5f27157c0497b (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-1fa3e03fc7828621cdb9f92b (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-72626e88560c1320dd710dba (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-078bc36012699945ab3a048e (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-c8c41ec594c56cff3fc5e8f4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-f1edbaaf037d1fddbc033c6c (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-784379ba8348ceafc2de85bc (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-15d3e96dc609065281927e5f (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-ba66c865b45a030a31288ab4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-3eb9b22483b791b64c14a430 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3b40283-fe16-4362-945e-4a141fbf269f","kind":"threshold","title":"RSZ royal decree 1969 art. 19quater: electronic eco-cheques are not wage only if they meet all cumulative conditions of para. 2 at the same time: granted by a sector or company collective agreement (a written individual agreement only where no such agreement can be concluded, not above the amount of a collective agreement in the same undertaking), at most EUR 10 per cheque and EUR 250 a year per worker, in the worker's name, valid 24 months, usable only for ecological products on the CAO 98 list (the 98/12 list from 1 June 2026), not exchangeable for cash, shown on the pay slip, issued by an approved issuer and free of cost to the worker; eco-cheques replacing wage or other benefits remain wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De ecocheque wordt op naam van de werknemer afgeleverd;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;"},{"id":"e10","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e11","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques."},{"id":"e12","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-0ba72f00b8fe57a147ab554b","quote":"(Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)"},{"id":"e13","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-1fa3e03fc7828621cdb9f92b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026"},{"id":"e14","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Publicatie: 1 april 2026"},{"id":"e15","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-15d3e96dc609065281927e5f","quote":"wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst."},{"id":"e16","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026."},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid"},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn."},{"id":"e22","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;"},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;"},{"id":"e25","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken"},{"id":"e26","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies"},{"id":"e27","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro."},{"id":"e28","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd."},{"id":"e29","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering."},{"id":"e30","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden."},{"id":"e31","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>"},{"id":"e32","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>"},{"id":"e33","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen."}],"actor":{"text":"Employer that grants eco-cheques.","evidenceIds":["e1"]},"action":{"text":"Excludes electronic eco-cheques from wage only when all the art. 19quater para. 2 conditions are met at the same time; eco-cheques that fail any of them are wage.","evidenceIds":["e1","e17","e28"]},"conditions":[{"text":"Granted by a sector or company collective agreement. Only where such an agreement cannot be concluded for lack of a union delegation, or for a staff category not usually covered by such agreements, may a written individual agreement regulate the grant, and its eco-cheque amount may not exceed that of a collective agreement in the same undertaking. The agreement sets the highest face value (at most EUR 10) and the frequency per calendar year. Eco-cheques granted without, or under a non-conforming, collective or written individual agreement are wage.","evidenceIds":["e2","e18","e3","e19"]},{"text":"Issued in the worker's name; valid 24 months; usable only for ecological products and services on the list annexed to national CAO no. 98, which since 1 June 2026 is the list of CAO 98/12.","evidenceIds":["e4","e5","e6","e11","e15","e16"]},{"text":"The total amount of eco-cheques granted by the employer may not exceed EUR 250 per year and per worker; the King may adjust that amount on a unanimous advice of the National Labour Council.","evidenceIds":["e8","e9"]},{"text":"Also cumulative: not exchangeable for cash, wholly or partly (5°); gross amount shown on the pay slip under art. 15, first paragraph, of the Wage Protection Act of 12 April 1965 (7°); the worker can check balance and validity before use (8°); made available only by an issuer jointly approved by the ministers for Social Affairs, Work, the Self-employed and Economic Affairs (9°); use costs the worker nothing except on theft or loss, under conditions set by collective agreement or, for an individual agreement, the work rules, with the replacement-medium cost capped (EUR 5 where only electronic eco-cheques are granted) (10°).","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"exceptions":[{"text":"Para. 2 does not apply, so the eco-cheque remains wage, when it is granted to replace or convert wage, premiums, benefits in kind or any other benefit or supplement, whether or not subject to contributions; para. 2 does apply to eco-cheques replacing meal vouchers that are not subject to contributions (counter-exception in force from 1 October 2011).","evidenceIds":["e1","e20","e21","e31"]}],"timing":[{"text":"Electronic-only wording in force since 1 January 2022 (royal decree of 31 March 2022).","evidenceIds":["e7"]},{"text":"National CAO no. 98 of 20 February 2009, whose list art. 19quater refers to, was made generally binding by royal decree of 28 June 2009 (Official Gazette 13 July 2009), which reproduces it as registered 28 May 2009 under 92235/CO/300.","evidenceIds":["e10","e11","e12"]},{"text":"The list art. 19quater refers to has been replaced eleven times; the list in force since 1 June 2026 is that of CAO 98/12 of 24 February 2026, made generally binding by royal decree of 22 March 2026 (Gazette 1 April 2026). The binding decrees of all amendments are recorded in lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13 and the 98/12 changes in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Within three months after expiry the worker may ask the issuer once ('eenmalig') to reactivate the eco-cheques; the first request is free whatever the number of cheques, and any later requests may cost the worker at most EUR 5, unless the worker proves force majeure. Reactivated eco-cheques are valid for three months (in force from 1 December 2022).","evidenceIds":["e29","e30","e32","e33"]}],"quantities":[{"text":"At most EUR 10 per eco-cheque and EUR 250 per year per worker; validity 24 months; reactivation request within three months of expiry, reactivated cheques valid three months, first request free, any later request at most EUR 5; replacement medium at most EUR 5 where only electronic eco-cheques are granted.","evidenceIds":["e3","e5","e8","e27","e29","e30","e33"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-2a2eaf8e54e41145fe7ae473 holds art. 19quater; footnote 8 is in p-07b3d2990cf0800dbe7b6f71 (context). The yearly maximum of EUR 250 per worker is in this article, § 2, 6° (same passage, inside amendment marker [8]), adjustable by the King on a unanimous NAR advice; it is not in CAO 98.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For employers bound by agreement 199088/CO/124 of 19 March 2026, the PC 124 sector eco-cheques ended on 31 March 2026, with a last grant in May 2026 and meal vouchers instead from 1 April 2026 (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa, lk-ed9c1317-4a97-4e9a-b129-df522db1d617; deposit notice lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e); for other PC 124 employers the end is unknown, because the 2023 agreement is generally binding by royal decree of 12 September 2024 and no repeal of that decree is archived. PC 200 white-collar staff have sector eco-cheques of EUR 250 a year for full-time work, with lower bands for part-time work below 4/5, unless the company converted them in time (amounts confirmed only up to 31 May 2026, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a); and lk-c8bd5893-1177-4075-94ac-944be24cb219 covers the penalty for not granting due eco-cheques.","For Flie: out of scope; payroll context only.","National CAO no. 98 of 20 February 2009 sets the list of products and services, the information duties (arts. 5 and 5bis, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61), the minimum pro rata calculation for part-year workers, changes of staff category and suspension (art. 6, lk-80e0eba0-01d0-41d6-871e-47eb74b488ea) and the option to pay amounts below EUR 10 as pay plus 50% (art. 6bis, lk-94e7144e-621f-4435-9685-b63fd5a5b392); it does not set the yearly cap, the validity or the electronic form, which are in this article. CAO 98 was made generally binding by royal decree of 28 June 2009 (Official Gazette 13 July 2009, numac 2009202707; nar-cao-98-binding-royal-decree-2009-06-28), and every amendment 98bis to 98/12 by its own royal decree, all now archived and read (lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13). The NAR coordinated text (nar-cao-98-eco-cheques-coordinated) stops at 98/11 (list in force 15 July 2025) and is therefore outdated for the list from 1 June 2026. FOD WASO's eco-cheque page (fod-waso-eco-cheques, guidance) states the same EUR 10 and EUR 250 limits.","LR5 improvement 2026-12-11: the individual-agreement route is limited to cases where no collective agreement can be concluded (no union delegation, or a staff category not usually covered) and capped at the amount of a collective agreement in the same undertaking (§ 2, 1°); the substitution rule of § 1, second paragraph, with its meal-voucher counter-exception, is now an exception; conditions 5° and 7° to 10° and the one-time reactivation (footnote 9) are added; the title now states that all para. 2 conditions are cumulative.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e16"],"note":"Collective agreement no. 98/12 of the National Labour Council, which replaces the list of eco-cheque products and services, enters into force on 1 June 2026. The other conditions, in art. 19quater of the royal decree of 28 November 1969, are older; before 1 June 2026 the same conditions referred to an earlier list."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e29db205-87ed-497b-b1dc-45c80714fc41

- inputSha256: `1a005748880c78402d85f0a111d758d8d5c46f63c9cdbe181f145b786baa360f`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-72248895191518327206ee67 (context), rsz-royal-decree-1969/p-3436fe5c8bfbd526be0c314a (cited), rsz-royal-decree-1969/p-2c2bea17a663b6ab564b6d45 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context), rsz-royal-decree-1969/p-a11574d2149afa86f0c4430f (context), rsz-royal-decree-1969/p-e7ec5903e267bdeccab0c18c (cited), rsz-royal-decree-1969/p-698cba040adab6341618b842 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e29db205-87ed-497b-b1dc-45c80714fc41","kind":"definition","title":"RSZ royal decree 1969 art. 3: social security is extended to temporary agency workers and their agencies, home workers working alone or with at most four helpers, carriers of goods using vehicles they do not own or that the principal finances, and students under a student employment contract (who are, however, withdrawn from the Act for up to 650 declared hours a year during periods of non-compulsory attendance at educational institutions, if the employer declared them under art. 7 of the royal decree of 5 November 2002, art. 17bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"De toepassing van de wet wordt verruimd tot:"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"bij derden aan het werk gesteld worden alsook tot de personen die hen aan het werk gesteld hebben en hen bezoldigden;"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"en die alleen werken of gewoonlijk ten hoogste vier helpers tewerkstellen, alsmede tot die handelaars."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"door middel van voertuigen waarvan zij geen eigenaar zijn of waarvan de aankoop gefinancierd of de financiering gewaarborgd wordt door de ondernemer, alsmede tot die ondernemer."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"op een door hen gekozen plaats in gelijkaardige voorwaarden als die van een arbeidsovereenkomst grondstoffen of gedeeltelijk afgewerkte produkten bewerken"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"en die niet krachtens een arbeidsovereenkomst arbeid verrichten"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten, bedoeld bij titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen en op voorwaarde dat hun werkgevers hen hebben aangegeven overeenkomstig artikel 7 van het koninklijk besluit van 5 november 2002"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"zijn de student en de werkgever bij wie hij tewerkgesteld is op het moment van de overschrijding, onderworpen aan de wet vanaf het [7 651e]7 uur van tewerkstelling voor zover de werkgever de student correct heeft aangegeven"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"(7)<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The temporary-work agency that puts temporary workers to work with third parties and pays them (3°), the trader that entrusts work to home workers (4°), the undertaking that entrusts goods transport (5°) and the employer of students under a student employment contract (8°), which art. 3 brings under the Act together with these persons.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Treats these persons, and the agency, trader or principal named in art. 3, as falling under employee social security even without an ordinary employment contract.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Home workers are covered when they process materials entrusted by traders at a place of their choice, in conditions similar to those of an employment contract, alone or with usually at most four helpers.","evidenceIds":["e3","e7"]},{"text":"Goods carriers are covered when the vehicles are not theirs or their purchase is financed or its financing guaranteed by the principal.","evidenceIds":["e4"]},{"text":"Students are covered when employed under a student employment contract and not working under an employment contract.","evidenceIds":["e5","e8"]}],"exceptions":[{"text":"Art. 17bis, § 1: students under a student employment contract are withdrawn from the Act for 650 declared hours of student work per calendar year during periods of non-compulsory attendance at educational institutions, provided the employer declared them under art. 7 of the royal decree of 5 November 2002 (Dimona). Beyond the maximum, the student and the employer at the moment it is exceeded fall under the Act from the 651st hour, provided the student was correctly declared (§ 3). 650 hours in force from 1 January 2025.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Decree in force since 1 January 1970; individual points carry their own amendment dates.","evidenceIds":["e6"]}],"quantities":[{"text":"At most four helpers for home workers.","evidenceIds":["e3"]},{"text":"650 declared hours of student work per calendar year withdrawn from the Act (art. 17bis); subject from the 651st hour.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-3436fe5c8bfbd526be0c314a is art. 3 (points 1deg to 11deg); this proposition covers only points 3deg, 4deg, 5deg and 8deg. Points on associations, taxi drivers, childminders and personal assistants are outside Flie's audience.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: subcontracted drivers and agency workers may appear on sites; Flie does not decide their social security status.","LR5 improvement 2026-12-11: art. 17bis (p-e7ec5903e267bdeccab0c18c) read: the student extension of 8° is subject to the withdrawal for 650 declared hours a year, now stated as an exception; § 2 (combination with art. 17, at most 190 hours) and any solidarity contribution on student work were not analysed here. The actor now names the agency, trader, principal and student employer, not the user enterprise; the home-worker condition now includes 'conditions similar to an employment contract'.","LR5 improvement 2026-12-11: the title now states the two conditions of art. 17bis, § 1 (periods of non-compulsory attendance; declaration under art. 7 of the royal decree of 5 November 2002), as the exception already did.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11"],"note":"Royal decree of 28 November 1969, art. 17bis: the marker for the current number of student hours (Act of 10 April 2025, art. 2) is in force from 1 January 2025. The extension of the social security scheme in art. 3 of the decree is older; a different number of hours applied before 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248

- inputSha256: `9355f7383a51b3f425bf180df6cadfa2214a014e2af0eed8298e10ffef7dafe6`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-overview/p-6f0d61f2a8e00db11d22a19e (context), rsz-withholding-overview/p-bd351af719a370b01b85c3c9 (cited), rsz-withholding-overview/p-86c00c41618dffb79526fc1d (context), rsz-withholding-overview/p-66f6339d9ef92c4c4a52dab9 (context), rsz-withholding-overview/p-b2539731b4a7b85ab392e8a0 (cited), rsz-withholding-overview/p-41e4c0f75b643f196b2721e6 (context), rsz-withholding-contractors-clients-notice/p-de56f64b3b46d3c02beff2d6 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (cited), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-27d3370f8a41abf19cc4e381 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-6fed2588a6f6b5177ef4b467 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-d8a6a5ee0f7fb3907eebd075 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-8af355c9f039f379825978e6 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (context), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (context), royal-decree-2019-12-20/p-acdb6aca85fc273087f0f1d7 (context), royal-decree-2019-12-20/p-dbdfa269947dca0a504f4077 (cited), royal-decree-2019-12-20/p-481fa43f0a11ad55bb956bfc (context), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248","kind":"threshold","title":"Withholding percentages: tax 15%, social 35% (RSZ/funds) and 15% (RSVZ), each of the amount owed at the payment excluding VAT","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"35%: statuut RSZ (en/of PDOK/FZBZ)\n15%: statuut RSVZ\n50%: som van bovengenoemde statuten"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-bd351af719a370b01b85c3c9","quote":"Fiscaal luik FOD Financiën 15% Het bedrag van de inhouding op een factuur (excl. btw) is beperkt tot maximaal 50% voor beide luiken."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-b2539731b4a7b85ab392e8a0","quote":"moet een inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw)"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"Fiscaal luik FOD Financiën 15% Het bedrag van de"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"RSVZ 15% luiken."},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"maximaal 50% voor beide"},{"id":"e8","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity"},{"id":"e9","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation obligation 15  35"},{"id":"e10","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation noObligation 0  50"},{"id":"e11","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-d8a6a5ee0f7fb3907eebd075","quote":"noObligation obligation obligation 15  15"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e16","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e22","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e23","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e24","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e26","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e27","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e28","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e29","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e30","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e31","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e32","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e33","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e34","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e35","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft."},{"id":"e36","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."},{"id":"e37","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e38","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e39","sourceId":"royal-decree-2019-12-20","passageId":"p-dbdfa269947dca0a504f4077","quote":"Het attest bedoeld in artikel 55, § 5, tweede lid van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen is geldig gedurende twintig dagen volgend op de uitreiking ervan door de bevoegde ontvanger."},{"id":"e40","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e41","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"De inhoudingsplicht treedt eind oktober in werking."}],"actor":{"text":"Payer applying the withholding.","evidenceIds":["e1"]},"action":{"text":"Applies the percentage the law sets and RSZ's status shows: tax part 15%; social part 35% for RSZ and/or fund status, 15% for RSVZ status, or 50% for both social statuses (RSZ guidance for the combined figure).","evidenceIds":["e1","e2","e12","e13","e14"]},"exceptions":[{"text":"The RSZ and tax withholdings are limited, where applicable, to the payee's debts at the moment of payment (art. 30bis, § 4, third paragraph; Recovery Code art. 55, § 3). Art. 15/1, § 6 of royal decree no. 38 has no such limitation for the RSVZ 15%.","evidenceIds":["e15","e16","e14"]},{"text":"Where the payer establishes from the public database of RSZ or of FOD Financiën that it must withhold and the invoice is EUR 7,143 or more, it invites the co-contractor to provide a certificate of the debt (art. 30bis, § 4, sixth paragraph; Recovery Code art. 55, § 5); the certificate route limits the part concerned to the certified debt, only where that debt is lower than the withholding and only while the certificate is valid: twenty days after its issue (RSZ part: art. 23, second paragraph, of the royal decree of 27 December 2007, lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9; tax part: art. 5 of the royal decree of 20 December 2019). An older certificate, for example one received for an earlier progress invoice, no longer counts. If the co-contractor confirms that the debts exceed the withholding, or gives no certificate within a month of the request, the payer withholds 35% of the invoice amount (RSZ part) or 15% of the amount it owes, excluding VAT (tax part).","evidenceIds":["e17","e15","e16","e37","e35","e36","e38","e39"]},{"text":"The art. 30bis, § 4 withholdings do not apply to a payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and whose workers all hold a valid posting certificate.","evidenceIds":["e18"]},{"text":"Self-employed debts are not 'social debts' for the RSVZ 15% to the extent that the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (royal decree no. 38, art. 15/1, § 1, 5°, fourth indent); read with 'en' as requiring both, the RSVZ 15% then does not add to 35% + 15%.","evidenceIds":["e19","e20","e21"]},{"text":"Tax part: sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e22"]},{"text":"RSZ part: debts under a payment plan obtained from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a final court decision, are not taken into account in the RSZ databases if the debtor proves that the instalments are strictly respected (Act of 27 June 1969, art. 12, § 3, second paragraph). When an employer is not regarded as a debtor towards RSZ or a fund is in lk-78ea0afe-fcec-4587-8031-63462a9dc683.","evidenceIds":["e23","e24"]},{"text":"RSVZ part: also not counted as social debts (royal decree no. 38, art. 15/1, § 1, 5°, first to third indents): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, and amounts under a correctly observed payment plan.","evidenceIds":["e19","e25","e26","e27","e28","e29","e30","e31"]},{"text":"None of the three withholdings applies to a principal who is a natural person having the works carried out exclusively (tax part: 'louter') for private purposes (art. 30bis, § 10; Recovery Code art. 58; art. 15/1, § 7, of royal decree no. 38).","evidenceIds":["e32","e33","e34"]}],"quantities":[{"text":"Law: 35% (Act of 27 June 1969, art. 30bis, § 4), 15% (Recovery Code art. 55, § 1) and 15% (royal decree no. 38, art. 15/1, § 6), each of the amount the payer owes at that payment ('van het door hem verschuldigde bedrag'), excluding VAT, withheld at that payment.","evidenceIds":["e12","e13","e14"]},{"text":"RSZ guidance: tax 15% of the invoice excl. VAT; social 35%, 15% or 50%; total withholding on an invoice (excl. VAT) capped at 50% for both parts together. RSZ's notice to contractors and principals has the same table (tax 15%, RSZ and/or funds 35%, RSVZ 15%, capped at 50% for both parts).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"RSZ's BillRetainment test scenarios v2.1 (INSTRUCTION, simulation data of 13 March 2026), columns RSZ, RSVZ, FOD Financiën, fiscal %, social %: with obligations towards all three the result is 15% fiscal and 35% social, the RSVZ 15% not being shown; RSZ and RSVZ without tax debts give 0% and 50%; RSVZ and tax debts without RSZ debts give 15% and 15%.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["The RSZ guidance quoted here is an archived web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The 50% cap is RSZ's wording; no statutory text read sets a joint cap. Art. 15/1, § 1, 5°, fourth indent of royal decree no. 38 (e19 to e21) gives the same result: with debts towards RSZ (or a fund) and the tax authority, the self-employed debts do not count for the RSVZ withholding, so the total stays at 35% + 15%; with RSZ and RSVZ debts only it is 35% + 15%. Whether that indent needs both debts (literal 'en') or one is not settled by the text (see lk-581d76b9); the test scenarios v2.1 match the literal reading. Register Q-e694eb3e conflict 56 records 'no joint cap' in law; the owner may wish to revisit it in the light of this indent.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","RSZ's notice and the BillRetainment test scenarios v2.1 are guidance sources for the percentages, the cap and the combined results; no legal source for the 50% cap was found in them.","The percentages, their base (the amount owed at the payment, excluding VAT) and the statutory limits are cited from the statutes; the RSZ figures and the 50% cap are guidance. Art. 30ter is not cited here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e40","e41","e29","e30","e31"],"note":"Latest legal start among the parts the record uses: the present wording of art. 15/1, § 6, of royal decree no. 38 (RSVZ 15%, for contractors listed in the public database of § 4), set by the Act of 30 May 2026, art. 142, in force 11 June 2026. The RSVZ 15% itself has been in the law since 1 July 2024, the index fraction for 2026 since 1 January 2026, and the RSZ 35% and tax 15% are older. Uncertain: RSVZ guidance (not law) says that its withholding is only applied in practice from the end of October 2026; no archived legal instrument sets that later date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The 2026 threshold of EUR 2,647 holds for 2026 only and is adjusted each 1 January. The archived consolidation also prints a version of art. 30bis and art. 12 of the Act of 27 June 1969 that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071

- inputSha256: `f6439266eeb2492c93f537c060c3398fedda47ca5b1d3aca8597dff715841780`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d8c3fa188694fac07a8deabd (context), rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (cited), rsz-withholding-overview/p-69258e4b53712e762acc1313 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969-fr/p-d494e57133babfae7c465f8c (context), social-security-act-1969-fr/p-22bc64a23a8a803ded8ca268 (cited), social-security-act-1969-fr/p-4e3441964cd608d79c95acdb (context), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (context), rsz-withholding-contractors-clients-notice/p-40118ea9112b643eccb7f27c (cited), rsz-withholding-contractors-clients-notice/p-4d540439c55de1e1be1a926c (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071","kind":"financial","title":"Social-part sanction: surcharge equal to the unpaid withholding; the law allows a 'vermindering tot 20 procent' (two readings) or full exemption, RSZ guidance a full or 50% exemption","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"is de opdrachtgever of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is."},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de inhouding te wijten is aan uitzonderlijke omstandigheden."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag."},{"id":"e6","sourceId":"social-security-act-1969-fr","passageId":"p-22bc64a23a8a803ded8ca268","quote":"20 pourcent du montant originel de la majoration"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-40118ea9112b643eccb7f27c","quote":"De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-40118ea9112b643eccb7f27c","quote":"Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag."},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>"}],"actor":{"text":"Principal or contractor that did not pay over the social withholding.","evidenceIds":["e1"]},"action":{"text":"Owes RSZ the withholding amount plus a surcharge equal to the sum to be paid (law, art. 30bis § 5; the RSZ guidance says the same).","evidenceIds":["e1","e9"]},"exceptions":[{"text":"RSZ guidance only (conflicts with the law, register Q-e694eb3e conflict 38): RSZ may grant full exemption from the surcharge if the co-contractor owes no social security contributions.","evidenceIds":["e2","e7"]},{"text":"RSZ guidance only (conflicts with the law, conflict 38): a 50% exemption may be granted if non-payment is due to exceptional circumstances. RSZ's notice to contractors and principals (INSTRUCTION, a second guidance document) repeats this. The law in force has no 50% exemption.","evidenceIds":["e3","e8"]},{"text":"Law in force (art. 30bis § 5 of the Act of 27 June 1969): RSZ may, depending on the file, grant a 'vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag' (French: 'réduction jusqu'à 20 pourcent du montant originel de la majoration'), and may grant full exemption in case of force majeure or where the parties have no social debts when the surcharge is applied. Register Q-e694eb3e conflict 38 records that both language versions allow two readings of the reduction: reduced to 20% of the original surcharge, or reduced by at most 20%. Both readings are shown; neither is settled here.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"The principal or contractor may submit defences within thirty days of notification of RSZ's decision.","evidenceIds":["e10"]},{"text":"An appeal against RSZ's decision must be lodged within three months of notification of the decision, on pain of forfeiture.","evidenceIds":["e11"]}],"quantities":[{"text":"Surcharge equal to the amount to be paid over (law and guidance).","evidenceIds":["e1","e9"]},{"text":"Law in force: reduction 'tot 20 procent' of the original surcharge (two readings, conflict 38: to 20%, or by at most 20%), or full exemption for force majeure or no social debts of the parties when the surcharge is applied. RSZ guidance (outdated, conflict 38): full exemption or 50% exemption. The law is the default; the guidance does not set it.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Second-reader check 2026-12-08: conflict between guidance and law recorded with the law text (e4, e5), replacing the vague note that the register mentions a 20% reduction. The archived art. 30bis § 5 (social-security-act-1969, Justel text to 2 July 2026; wording by the Act of 28 February 2022, art. 20, in force 12 November 2020 per the Justel note) provides a 'vermindering tot 20 procent' of the surcharge (read here only as a reduction to 20%; that single reading is withdrawn, see conflict 38 and the LR5 note below) and full exemption for force majeure or absence of social debts; it has no 50% exemption for exceptional circumstances. Art. 28 of the royal decree of 27 December 2007, which held the rules the RSZ page still describes, is shown as repealed from 12 November 2020 in royal-decree-2007-12-27. The RSZ page (e1 to e3) therefore appears outdated on the exemptions; the law governs. The art. 30ter version was not compared.","Follow-up 2026-12-10: two new texts read. (1) The French art. 30bis, § 5 (`social-security-act-1969-fr`, LEGISLATION) reads 'une réduction jusqu'à 20 pourcent du montant originel de la majoration appliquée', with the same wording as the Dutch 'vermindering tot 20 procent' (read here only as a reduction down to 20%; that single reading is withdrawn: conflict 38 records that both versions allow 'reduced to 20%' and 'reduced by at most 20%'). The two language versions agree in wording, and neither version has a 50% exemption. (2) RSZ's notice to contractors and principals (`rsz-withholding-contractors-clients-notice`, INSTRUCTION, undated, written after the Act of 15 May 2024 that it cites) repeats the full exemption where the co-contractor owes no contributions and the 50% exemption for exceptional circumstances. Guidance still conflicts with the law, which governs; conflict 38 stays documentation only, because Flie computes no surcharge. Claims unchanged apart from the added evidence.","LR5 improvement 2026-12-11: the quantities no longer state the guidance's 100%/50% exemption as the amount: the law in force (art. 30bis § 5) is shown as the default and the guidance as a conflicting reading (D-047877e9, Q-e694eb3e conflict 38). The 2026-12-08 and 2026-12-10 notes read 'vermindering tot 20 procent' only as 'down to 20%' and said the French text agrees; that single reading is withdrawn: conflict 38 records that both language versions allow 'reduced to 20%' and 'reduced by at most 20%', and both are now shown. Added the law's 30-day defence period and three-month appeal period (e10, e11) and the law's surcharge wording (e9). Flie computes no surcharge; conflict 38 stays documentation only.","LR5 improvement 2026-12-11 (review of package lp-c8c004d0689797e7702721b1): the single-reading sentences of the 2026-12-08 and 2026-12-10 notes are marked withdrawn in place, so that only the two readings of conflict 38 (reduced to 20%, or reduced by at most 20%) read as current. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-12","evidenceIds":["e4","e12"],"note":"Start of the relief and appeal rules of art. 30bis, § 5 of the Act of 27 June 1969 (reduction 'tot 20 procent', full exemption, defences within thirty days, appeal within three months), inserted by the Act of 28 February 2022, art. 20, which works back to 12 November 2020 (Justel marker 13). The surcharge itself is older. The exemptions in the RSZ guidance have no start date in the archive; the record shows them as conflicting with the law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-11d64c79-134a-466e-877c-cc60acf721e9

- inputSha256: `22c02b8c0c4e1eacf21e129acd830e34412874443c4a7a73b5142fd201bec388`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (context), rsz-withholding-overview/p-69258e4b53712e762acc1313 (cited), rsz-withholding-overview/p-1142618fc5f8ec7f8ab0642e (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), income-tax-code-art-393/p-b55a2e2c2d639a2d1ab69421 (context), income-tax-code-art-393/p-356c3025394cc8e9456234bb (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context), recovery-code-art-54/p-5998899fe58a59894274c8f7 (cited), recovery-code-art-54/p-c321c4a3656fc2aa98f03ac8 (context), recovery-code-art-54/p-1155ca601a8191ea7a48d4f6 (context), recovery-code-art-54/p-f0ba965b5ddf336a82b0af03 (cited), recovery-code-art-54/p-d22328da3ac76e998785adc9 (context), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (cited), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), income-tax-decree-art-210/p-5517aa0011f42106a332a01e (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-11d64c79-134a-466e-877c-cc60acf721e9","kind":"financial","title":"Tax-part sanctions: fine of double the amount not withheld and joint liability","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-69258e4b53712e762acc1313","quote":"administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-69258e4b53712e762acc1313","quote":"hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Opdrachtgevers, aannemers en onderaannemers riskeren:\neen administratieve boete;"},{"id":"e4","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder."},{"id":"e5","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd."},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-5998899fe58a59894274c8f7","quote":"een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-f0ba965b5ddf336a82b0af03","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde."},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-ee3900eb7aca95b2eaf67fd9","quote":"De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e12","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had"},{"id":"e13","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;\n2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd."},{"id":"e14","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"Art. 210 treedt in werking op 01.01.2020"},{"id":"e15","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e16","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e17","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."},{"id":"e18","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020"}],"actor":{"text":"Principals, contractors and subcontractors that do not apply the tax withholding.","evidenceIds":["e3"]},"action":{"text":"Risk an administrative fine equal to double the amount that should have been paid over (law: art. 393 § 2 ITC 1992, where the art. 55 Recovery Code payments were not made) and joint liability for the co-contractor's tax and non-tax debts existing when the contract is concluded and arising during its performance (law: Recovery Code art. 54 §§ 1, 2 and 6).","evidenceIds":["e1","e2","e3","e4","e6","e8"]},"exceptions":[{"text":"The joint liability is not applied where the withholding and payment were correctly made at each payment to a co-contractor that had tax or non-tax debts at the moment of that payment (Recovery Code art. 55 § 4).","evidenceIds":["e9"]},{"text":"The tax joint liability of the principal or contractor does not apply where the social joint liability of art. 30bis § 3 or art. 30ter § 2 of the Act of 27 June 1969 has already been applied to the same principal or contractor (Recovery Code art. 54 § 7).","evidenceIds":["e10"]},{"text":"Recovery Code arts. 54 and 55 (joint liability and withholding, and so the fine for not paying over) do not apply to a principal who is a natural person, to the extent that this person has the works carried out purely for private purposes (Recovery Code art. 58).","evidenceIds":["e15"]},{"text":"Sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e16"]}],"quantities":[{"text":"Fine of twice the amount that should have been withheld and paid over; the King may set conditions for reducing it (art. 393 § 2 ITC 1992).","evidenceIds":["e1","e4","e5"]},{"text":"Reduced fine (art. 210 of the royal decree implementing the ITC 1992, in force 1 January 2020): for at most three infringements the fine is reduced to one eighth (first), one quarter (second) or one half (third), on condition that the contractor engaged had no tax or non-tax debts when the contract was concluded and that, when the infringement is established, that contractor either no longer has such debts, or still has them and the party that did not pay over has, at the administration's request, made the required payment within the period it set and proof of the payment is submitted.","evidenceIds":["e12","e13","e14"]},{"text":"Joint liability capped at 35% of the total price of the works excl. VAT (Recovery Code art. 54 § 4).","evidenceIds":["e7"]},{"text":"Where the withholding and payment were not correctly made at each payment, any amounts paid over are deducted from the amount for which the principal or contractor is held jointly liable (Recovery Code art. 55 § 4, second paragraph).","evidenceIds":["e11"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: added the archived law, which confirms the guidance: art. 393 § 2 ITC 1992 (in force 1 January 2020) doubles the amount not paid over as an administrative fine and lets the King set reductions; Recovery Code art. 54 (§§ 1, 2, 4, 6) gives the joint liability, capped at 35% of the price excl. VAT; art. 55 § 4 disapplies it where the withholding was correctly made at each payment. The earlier note that the 35% cap was only 'per the register' is replaced. The reductions of the fine are in art. 210 of the royal decree implementing the ITC 1992 (income-tax-decree-art-210).","LR5 improvement 2026-12-11: added the exception of Recovery Code art. 54 § 7 (no tax joint liability where the social joint liability of art. 30bis § 3 or art. 30ter § 2 was already applied to the same principal or contractor) and the deduction of amounts paid over of art. 55 § 4, second paragraph. The cascade of art. 54 § 8 and the assessment period of art. 354 ITC 1992 (not archived) are not modelled."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e17","e18"],"note":"Recovery code art. 53, which defines the works, was amended by the Act of 20 December 2021 from 7 January 2022; the fine and exemption rules (income tax code art. 393, decree art. 210) and recovery code arts. 54 and 58 start on 1 January 2020. The later date is used; an earlier wording applied from 1 January 2020. The amendment of 2026 to art. 54, § 3, only changes a Civil Code reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-177442f5-965f-49d0-8615-f2000ddd5676

- inputSha256: `6bfd4db6a15fb1f42241ae664dea69c036382cf34dc06c492277dcd89f632252`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (context), rsz-withholding-overview/p-82748d2754e0597e53edb95b (cited), rsz-withholding-overview/p-f4cb9a08f36715be585e07a5 (context), rsz-withholding-faq-invoice/p-7cd56ef9fff3f91ac7a313ec (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (cited), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (cited), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (context), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-177442f5-965f-49d0-8615-f2000ddd5676","kind":"obligation","title":"Invoice withholding for social and tax debts: at each payment, withhold and pay over where the co-contractor has debts at the moment of payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden."},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren."},{"id":"e4","sourceId":"rsz-withholding-faq-invoice","passageId":"p-7e97c5d518e9031e741e504a","quote":"Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e7","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten."},{"id":"e8","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek\ntoegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-a8382f1f93e77579d87b517e","quote":"kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in\nparagraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit\nartikel."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de"},{"id":"e12","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55."},{"id":"e13","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e17","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e22","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e23","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e24","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e26","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e27","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e28","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e29","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"actor":{"text":"A principal paying a contractor, or a contractor paying a subcontractor, part or all of the price for the covered works (RSZ guidance: principals, contractors and subcontractors carrying out or having carried out the covered activities).","evidenceIds":["e1","e5","e7","e9"]},"action":{"text":"Law: at each payment of part or all of the price, withhold and pay over a percentage of the amount owed, excluding VAT, where the co-contractor has debts at the moment of that payment: 35% for social debts, paid to RSZ (art. 30bis § 4 of the Act of 27 June 1969); 15% for tax and non-tax debts, paid to the official designated by the King (Recovery Code art. 55 §§ 1-2); 15% for self-employed social debts established at the moment of payment from RSVZ's public database, paid to RSVZ (art. 15/1 § 6 of royal decree no. 38). The public databases of RSZ and FOD Financiën have probative force (art. 30bis § 4; Recovery Code art. 55 § 5); the RSVZ text says the payer 'kan ... op elk moment nagaan'. No separate statutory duty to check was found in the archived law texts: the RSZ guidance's 'moeten nagaan' (must check) is guidance wording. RSZ guidance names the accounts: FOD Financiën's account (tax) and 'Retenue Sociale Inhoudingen' (social; see conflict 24 for the RSVZ part).","evidenceIds":["e1","e2","e5","e7","e9","e10","e11","e12"]},"conditions":[{"text":"The co-contractor has social debts (RSZ or Fund), tax and non-tax debts, or self-employed social debts at the moment of the payment; for the RSVZ part, established at that moment from RSVZ's public database. Some sums do not count as debts (see the exceptions).","evidenceIds":["e2","e5","e7","e9"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person having the works carried out exclusively (tax part: 'louter') for private purposes (art. 30bis § 10; Recovery Code art. 58; art. 15/1 § 7 of royal decree no. 38; the RSZ guidance says the same).","evidenceIds":["e3","e4","e13","e14","e15"]},{"text":"Social withholding (35%) only: not applicable to the payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and all of whose workers hold a valid posting certificate (art. 30bis § 4).","evidenceIds":["e16"]},{"text":"Tax part: sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e17"]},{"text":"RSZ part: debts under a payment plan obtained from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a final court decision, are not taken into account in the RSZ databases if the debtor proves that the instalments are strictly respected (Act of 27 June 1969, art. 12, § 3, second paragraph). When an employer is not regarded as a debtor towards RSZ or a fund is in lk-78ea0afe-fcec-4587-8031-63462a9dc683.","evidenceIds":["e18","e19"]},{"text":"RSVZ part: not counted as social debts (royal decree no. 38, art. 15/1, § 1, 5°): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, amounts under a correctly observed payment plan, and amounts where the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (see lk-581d76b9 for the reading of 'en').","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"timing":[{"text":"The withholding and payment are made at ('bij') each payment of part or all of the price; the debt test is the moment of that payment.","evidenceIds":["e5","e7","e9"]}],"quantities":[{"text":"35% (social, RSZ), 15% (tax and non-tax) and 15% (self-employed social, RSVZ) of the amount owed excluding VAT; the RSZ and tax withholdings are limited to the co-contractor's debts at the moment of payment.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["The RSZ guidance quoted here is an archived web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The RSZ guidance quoted here sends the whole social part, including the RSVZ 15%, to RSZ's 'Retenue Sociale Inhoudingen' account; art. 53bis/2 of the royal decree of 17 July 2024 (royal-decree-2024-07-17) says the RSVZ amount is paid only by transfer to RSVZ's bank account. Law and guidance conflict; recorded in Q-e694eb3e (conflict 24). The company settles which account it uses; Flie makes no payment.","The obligation rests on the archived law: art. 30bis § 4 of the Act of 27 June 1969 (current version), arts. 55 and 58 of the Recovery Code (in force 1 January 2020) and art. 15/1 §§ 5-7 of royal decree no. 38 (consolidated text, royal-decree-38-1967; inserted by the Programme Act of 22 December 2023, in force 1 July 2024, §§ 5-6 as amended by the Act of 30 May 2026, in force 11 June 2026). The action states the law's trigger (debts at the moment of each payment, register Q-f4b4d169) and marks 'must check' as guidance wording, not a statutory duty. The scope of 'covered works' (art. 30bis § 1; Recovery Code art. 53, 1°) is not restated here. Flie computes no withholding and makes no payment.","The limitation of the withholding to the debts interacts with the debt-certificate mechanism for invoices of EUR 7,143 or more (art. 30bis § 4 of the Act of 27 June 1969; Recovery Code art. 55 § 5): where the co-contractor confirms higher debts or presents no certificate within the month, the payer withholds 35% of the invoice amount (social) or 15% of the amount owed excl. VAT (tax). That mechanism is stated in lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94 and lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, not here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e29"],"note":"Start of the latest wording of art. 15/1 of royal decree no. 38 of 27 July 1967 that the record relies on: footnote (2), amendment by art. 142 of the Act of 30 May 2026, in force 11 June 2026. Art. 15/1 itself has been in force since 1 July 2024, so an earlier wording applied from then. The social security (art. 30bis) and tax (recovery code) parts are older. The RSVZ guidance that withholdings start on 30 October 2026 is not a legal start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-1f4813a4-8299-4f50-bc48-7816f878108e

- inputSha256: `e02ec46e1111a84e3c39e583e50a4cac4f1e975c519bf58ef383cb056708fa12`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (context), rsz-withholding-overview/p-82748d2754e0597e53edb95b (cited), rsz-withholding-overview/p-f4cb9a08f36715be585e07a5 (context), rsz-withholding-contractors-clients-notice/p-f65e2c724b361ed10522c2c9 (context), rsz-withholding-contractors-clients-notice/p-f95d6ca468b7c394cc827a0a (cited), rsz-withholding-contractors-clients-notice/p-5db32d1792ae9049d88c4cdb (context), rsz-withholding-contractors-clients-notice/p-33970e9d69e24ef0ef666a39 (cited), rsz-withholding-contractors-clients-notice/p-c64116fc750852c466d7bd44 (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-b93fb53b5a53c168e799bf4d (context), social-security-act-1969/p-8c9f78a1be2ed37592eeb856 (cited), social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f4813a4-8299-4f50-bc48-7816f878108e","kind":"definition","title":"Withholding guidance: who is a principal (opdrachtgever) and a contractor (aannemer)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer."},{"id":"e3","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"Onder opdrachtgever dient te worden verstaan eenieder die opdracht geeft om tegen een prijs"},{"id":"e4","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"natuurlijke persoon uitsluitend voor privédoeleinden handelt noch onder de bepalingen van artikel 30bis"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-33970e9d69e24ef0ef666a39","quote":"b. voor wat de inhoudingen op facturen betreft, is het tevens elke onderaannemer ten opzichte van de"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-33970e9d69e24ef0ef666a39","quote":"Onder onderaannemer dient te worden verstaan eenieder die zich ertoe verbindt om, hetzij rechtstreeks,"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"iedere onderaannemer ten overstaan van de na hem komende onderaannemers"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-8c9f78a1be2ed37592eeb856","quote":"(1)<Hersteld bij W 2012-03-29/08, art. 62, 044; Inwerkingtreding : 16-04-2012>"}],"actor":{"text":"RSZ (as stated in its guidance).","evidenceIds":["e1"]},"action":{"text":"Treats as principal anyone who orders works to be carried out for a price, and as contractor anyone who undertakes for a price to carry out works for a principal, including each subcontractor in relation to the next subcontractor.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"RSZ's notice (INSTRUCTION) adds that a subcontractor is anyone who undertakes, directly or indirectly, at any stage, for a price to carry out the work entrusted to the contractor or part of it, or to make workers available for it.","evidenceIds":["e6"]},{"text":"Law (art. 30bis, § 1, 2° to 4° of the Act of 27 June 1969): principal is anyone who orders works to be carried out for a price; contractor includes each subcontractor towards the subcontractors after it; subcontractor is anyone who undertakes, directly or indirectly, at any stage, to carry out the entrusted work.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Law (art. 30bis, § 10): the article does not apply to a natural-person principal having the works done exclusively for private purposes. RSZ's notice (INSTRUCTION) says, more softly ('in het algemeen'), that such a natural person is covered by neither art. 30bis nor art. 30ter.","evidenceIds":["e10","e4"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Compared on 10 December 2026 with art. 30bis, § 1 of the Act of 27 June 1969 (`social-security-act-1969`, current Justel version): the guidance matches the law in substance. Two differences in wording: the law's principal orders 'werken', the guidance's 'werkzaamheden'; and the law counts each subcontractor as contractor towards later subcontractors for the whole article, while the notice says so 'voor wat de inhoudingen op facturen betreft'. The notice's 'in het algemeen' for private principals is softer than § 10, which excludes them outright for art. 30bis. Art. 30ter's own definitions were not compared.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Follow-up 2026-12-10: RSZ's notice to contractors and principals (`rsz-withholding-contractors-clients-notice`, INSTRUCTION) and the statutory definitions were added; the limitation that said the statute was not compared is replaced by the comparison. Claims unchanged; two conditions added.","LR5 improvement 2026-12-11: the exclusion of a natural-person principal acting exclusively for private purposes (art. 30bis, § 10, and the notice's wording) is moved from the conditions to the exceptions; it is not a prerequisite of the definitions. Wording unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-16","evidenceIds":["e11","e12"],"note":"The guidance follows the law. The definitions and the private-client exclusion of art. 30bis of the Act of 27 June 1969 apply since 1 January 2008 and show no later amendment mark; the art. 30ter named in the exception was restored on 16 April 2012, the latest part used. The guidance pages themselves have no start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2

- inputSha256: `d626081e11bce901889e0e8e3e5a687694619240da830beba3013176046ce962`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d8c3fa188694fac07a8deabd (context), rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (cited), rsz-withholding-overview/p-69258e4b53712e762acc1313 (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), rsvz-withholding/p-5f368046fac871b02eed15f9 (context), rsvz-withholding/p-cad576cd9653848a9dc1675c (cited), rsvz-withholding/p-58f81968a90bdee165ffc20f (context), dlpa-withholding-self-employed-2026-10-01/p-234261845802ecc2b5a7d0f5 (context), dlpa-withholding-self-employed-2026-10-01/p-7c1d5dff22339172a4742dfb (cited), dlpa-withholding-self-employed-2026-10-01/p-abdb076a6b6c468fc4aefdd8 (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2","kind":"financial","title":"RSVZ part: administrative fine for not applying withholding, possibly leading to own withholding status","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de (onder)aannemer die de inhouding op factuur niet heeft toegepast."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"Deze boete kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be Nieuw venster wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht."},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of\naannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e5","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e6","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld\nin dit besluit of in zijn uitvoeringsbesluit;"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"wordt als schuldenaar van sociale schulden opgenomen in een voor het\npubliek toegankelijke gegevensbank"},{"id":"e9","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren)"},{"id":"e10","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur"},{"id":"e11","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-7c1d5dff22339172a4742dfb","quote":"Bij herhaalde niet-naleving wordt deze geldboete verdubbeld, ditmaal zonder wettelijk plafond."},{"id":"e12","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-7c1d5dff22339172a4742dfb","quote":"Behoort de opdrachtgever zelf tot de bouw- of schoonmaaksector en blijft de opgelegde boete onbetaald, dan kan hij op zijn beurt met een rode status op de webapplicatie worden geconfronteerd."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een\nadministratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §\n1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag."},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of\ngedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen."},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve\ngeldboete heeft opgelegd aan de betrokkene."},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer\nof onderaannemer sociale schulden heeft"},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"actor":{"text":"Principal or (sub)contractor that did not apply the RSVZ withholding; in law, the principal or contractor that did not make the art. 15/1 § 6 transfer to RSVZ.","evidenceIds":["e1","e3"]},"action":{"text":"May be fined administratively; the fine can cause it to be shown on checkinhoudingsplicht.be as itself subject to withholding. In law the fine equals the art. 15/1 § 6 amount per infringement, capped; an unpaid fine is itself a social debt under art. 15/1 § 1, 5°. Listing in the public database after notice and fifteen calendar days (art. 15/1 § 4) applies only to a contractor or subcontractor, so only where the fined party is itself a contractor or subcontractor within art. 15/1 § 1, and only where the threshold and exclusions of art. 15/1 § 1 do not take the amounts out.","evidenceIds":["e1","e2","e3","e7","e8","e19"]},"conditions":[{"text":"The infringement is established by a competent RSVZ official.","evidenceIds":["e3","e15"]},{"text":"SECONDARY (DLPA article, not law): a principal that itself belongs to the construction or cleaning sector and leaves the fine unpaid can in turn be shown in red.","evidenceIds":["e12"]}],"exceptions":[{"text":"Law (art. 17bis § 2): where mitigating circumstances exist, the art. 17ter official may impose a fine below the § 1quinquies amount, but not below 40% of it; in the same decision the official may suspend payment of the fine in whole or in part, which is possible only if the official imposed no other administrative fine on the person in the reference period (five years in the consolidated text).","evidenceIds":["e16","e17","e18"]},{"text":"Law (art. 15/1 § 7): art. 15/1 does not apply to a principal who is a natural person having the works carried out exclusively for private purposes, so such a principal has no § 6 transfer to make and the fine for not making it does not apply.","evidenceIds":["e20","e3"]}],"quantities":[{"text":"Law: the art. 15/1 § 6 amount (15% of the amount owed excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14 § 1 index and adjusted on 1 January.","evidenceIds":["e3","e4"]},{"text":"2026 art. 14 § 1 fraction: 676,50/142,75, in force 1 January 2026.","evidenceIds":["e5","e6"]},{"text":"RSVZ guidance (not law): 15% of the total invoice amount, capped at EUR 10,578.23 for 2026.","evidenceIds":["e9","e10"]},{"text":"Law (art. 17bis § 2/1, fourth paragraph): on a repeat within the year following notice of the decision imposing the § 1quinquies fine, a fine of double the art. 15/1 § 6 amount may be imposed; the paragraph does not repeat the EUR 2,232.14 cap.","evidenceIds":["e13","e14"]},{"text":"SECONDARY (DLPA article, not law): on repeated non-compliance the fine is doubled, without a statutory cap.","evidenceIds":["e11"]}],"limitations":["e1, e2, e9 and e10 are RSZ and RSVZ guidance pages, not legislation; e11 and e12 are a DLPA law-firm article (SECONDARY commentary, not law and not official guidance); e3, e4, e7, e8 and e13 to e20 are royal decree no. 38 (royal-decree-38-1967, Justel consolidation to amendments published by 1 June 2026; § 1quinquies in force 1 July 2024) and e5 and e6 the royal decree of 25 November 2025 (rsvz-index-royal-decree-2025-11-25).","Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name.","Wording differences (guidance vs legislation): RSVZ guidance bases the fine on '15% van het totaalbedrag van de factuur' and names the subcontractor too; the law refers to the § 6 amount (15% of the amount owed, excluding VAT) and to the principal or contractor that did not make the transfer (a subcontractor paying its own subcontractor is a contractor under art. 15/1 § 1, 3°). Whether a red status follows a fine depends on the threshold and exclusions of art. 15/1 § 1 and the § 4 notice; the guidance's 'kan' is consistent with that, but no text links the fine to a status directly.","Repeat fine checked 2026-12-08 against royal-decree-38-1967 art. 17bis § 2/1 (Justel consolidation to 1 June 2026): the law says a doubled fine 'kan' be imposed for a repeat within one year of the notice of the first fine decision; DLPA (SECONDARY) says it 'wordt verdubbeld' and omits the one-year window. The law's wording governs. Reading the doubled amount as uncapped follows from the paragraph's text, which names only 'het dubbele van het bedrag bedoeld in artikel 15/1, § 6'; no archived decision or guidance confirms how RSVZ applies it. DLPA's red-status condition (sector principal, unpaid fine) is consistent with the fine being a social debt under art. 15/1 § 1, 5° but is not stated in any law. Secondary sources name no legal text for the start date or phasing.","The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: added the art. 17bis § 2 mitigation (not below 40% of the § 1quinquies amount) and suspension of payment as an exception (e16 to e18, passage p-072f5b1e24ca60449d04edec), and limited the public-database listing to a fined party that is itself a contractor or subcontractor, as art. 15/1 § 4 names only those (e19). The labour courts' power on appeal in the same paragraph refers to the art. 17bis minimum amount and is not applied here.","The condition that a competent RSVZ official establishes the infringement rests on art. 17bis § 1quinquies (e15). The law's own wording is 'loopt een administratieve geldboete ... op' (incurs), where the RSZ and RSVZ pages say a fine 'kan' be imposed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e21"],"note":"Start of the latest wording of art. 15/1 of royal decree no. 38 of 27 July 1967 that the record relies on: footnote (2), amendment by art. 142 of the Act of 30 May 2026, in force 11 June 2026. Art. 15/1 itself has been in force since 1 July 2024, so an earlier wording applied from then. The fine itself has applied since 1 July 2024. The RSVZ guidance that withholdings start on 30 October 2026 is not a legal start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50

- inputSha256: `e4702479b869e548ac1295ea01104b46aa4c7be52f8b4f409b4392c2d11092d2`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-b2539731b4a7b85ab392e8a0 (context), rsz-withholding-overview/p-41e4c0f75b643f196b2721e6 (cited), rsz-withholding-overview/p-d8c3fa188694fac07a8deabd (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50","kind":"exception","title":"Debts under a respected payment plan are not counted for the withholding (law); RSZ guidance words it as a possible exemption with different conditions","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-41e4c0f75b643f196b2721e6","quote":"Een onderneming met sociale of fiscale schulden kan worden vrijgesteld van de verplichting tot inhouding op factuur voor sociale of fiscale schulden wanneer die\nuitstel van betaling heeft gekregen zonder gerechtelijke procedure, of\nde opgelegde termijnen strikt naleeft bij een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-41e4c0f75b643f196b2721e6","quote":"uitstel van betaling heeft gekregen zonder gerechtelijke procedure, of"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-41e4c0f75b643f196b2721e6","quote":"de opgelegde termijnen strikt naleeft bij een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e5","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang,"},{"id":"e7","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Inwerkingtreding op 07.01.2022."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"An undertaking (contractor or subcontractor) with social or tax debts.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Law: the debts covered by the conditions below are not taken into account to decide whether debts exist (social part, art. 12 § 3 of the Act of 27 June 1969) or are not debts within the meaning of arts. 54 to 59 (tax part, Recovery Code art. 53). RSZ guidance words this as 'kan worden vrijgesteld' (can be exempted) from the withholding obligation.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Social part, law in force (art. 12 § 3, second paragraph): the debtor obtained a payment plan from RSZ or a Fund for security of subsistence without court proceedings and without a writ ('dwangbevel'), or by a final court decision, and proves that the imposed terms are strictly respected. This case applies besides the cases set by the King, taking account of the specific legal bases or legitimate interest ('Naast de gevallen bepaald door de Koning'); the King's list of such cases was not read and stays unknown.","evidenceIds":["e4","e6"]},{"text":"Tax part, law in force (Recovery Code art. 53, last paragraph after 5°): sums for which a correctly respected payment plan exists, and debts suspended during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V).","evidenceIds":["e5"]},{"text":"RSZ guidance reading (both parts): a payment deferral obtained without court proceedings, or strict respect of the terms imposed by a final court decision. Compared with the law it omits the writ exclusion and the proof of strict respect for the plan obtained without court proceedings (social part), and the judicial-reorganisation case (tax part). The law in force is the default; the guidance does not set it. This difference is recorded in the open-question register Q-e694eb3e, row 64 (documentation only; default: the law reading).","evidenceIds":["e1","e2","e3"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The exemption is reflected in the published status; a payer cannot apply it on its own judgment. Who grants the exemption is not stated here.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the claim rested only on RSZ guidance, which differs from the archived law. Added art. 12 § 3, second paragraph, of the Act of 27 June 1969 (current version; the version in force from 1 January 2027 has the same wording) and art. 53 of the Recovery Code (in force 1 January 2020, amended from 7 January 2022) as the law in force, stated the law's conditions separately from the guidance's, and replaced the 'can be exempted' wording by the law's 'not taken into account / not debts'. Both readings are shown; a register row is needed for the difference. The RSVZ part (art. 15/1 § 4 of royal decree no. 38, as replaced from 11 June 2026: listed if within fifteen days the debts are neither settled nor covered by a payment plan concluded with the social insurance fund) was not assessed here. Flie reads the published status and decides nothing.","LR5 improvement 2026-12-11 (review of package lp-c8c004d0689797e7702721b1): the note that a register row is still needed is stale; Q-e694eb3e row 64 (payment plans in the social and tax withholding, added 11 December 2026) records the difference, documentation only, with the law reading as default. Added that art. 12 § 3, second paragraph, applies the payment-plan case besides the cases set by the King, whose list was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e7","e8"],"note":"Recovery Code, art. 53: the version quoted is in force from 7 January 2022. The social security part, art. 12 of the Act of 27 June 1969, has its latest relevant marker on 1 January 2017. The date covers these two legal rules; the RSZ guidance wording that the record sets beside them has no start date in the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The archive also holds a version of art. 53 of the Recovery Code from 1 January 2027 with the same wording on this point. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### rsz-royal-decree-1969 p-2a31a584f4573ce60e450b40 (context by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 43septies. (opgeheven) <KB 20-03-1979>
Afdeling 4. Minnelijke invordering. <Ingevoegd bij KB 2007-07-13/62, art. 1; Inwerkingtreding : 01-01-2007>
Onderafdeling 1. - Voorwaarden. <Ingevoegd bij KB 2007-07-13/62, art. 1; Inwerkingtreding : 01-01-2007>
```

### rsz-royal-decree-1969 p-1a03987f0fcd1779cbad0fe0 (cited by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 43octies.[1 De Rijksdienst kan een of meer afbetalingsplan(nen) verlenen, bestaande uit minnelijke afbetalingstermijnen verleend aan werkgevers-schuldenaars die hiertoe een aanvraag doen, voor zover deze betrekking heeft op de totale vervallen schuld op de datum waarop het verzoek wordt ingediend, of op een te vervallen schuld waarvan de RSZ het bedrag in bijdragen kent.
Overeenkomstig artikel 40bis van de wet van 27 juni 1969 en in afwijking van het eerste lid, zijn de vervallen schulden die reeds het voorwerp uitmaken van rechtsvervolgingen of invordering door middel van dwangbevel door de Rijksdienst echter uitgesloten uit de mogelijkheid om een afbetalingsplan te verkrijgen.]1
----------
(1)<KB 2016-12-01/28, art. 1, 186; Inwerkingtreding : 01-11-2016>
```

### rsz-royal-decree-1969 p-61fa96a73ab94f3a3e1a2c40 (context by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 43nonies.
<Opgeheven bij KB 2016-12-01/28, art. 2, 186; Inwerkingtreding : 01-11-2016>
Onderafdeling 2. - Modaliteiten. <Ingevoegd bij KB 2007-07-13/62, art. 1; Inwerkingtreding : 01-01-2007>
```

### rsz-royal-decree-1969 p-bb6fb816db3882f98639f59a (cited by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 43decies.[1 § 1. Het afbetalingsplan bedoeld in artikel 43octies overschrijdt niet twaalf maandelijkse afbetalingen.
Ze kunnen nochtans worden uitgebreid tot vierentwintig maandelijkse afbetalingen wanneer de werkgever aantoont met behulp van alle elementen en/of documenten gevraagd door de Rijksdienst dat het toestaan van een termijn van meer dan twaalf maandelijke afbetalingen het enige middel is om zijn schuld te kunnen aanzuiveren met betrekking tot van de levensvatbaarheid van de onderneming.
In de hypothese bedoeld in het tweede lid, maakt het verzoek van de werkgever het voorwerp uit van een diepgaande financiële analyse op basis van boekhoudkundige en financiële documenten van de onderneming alsook op basis van enig ander bewijsstuk met betrekking tot de levensvatbaarheid van deze werkgever.
§ 2. De Rijksdienst berekent de maandelijkse betalingen op een schuld die bepaald is rekening houdend met de toepasselijke burgerrechtelijke sancties en een berekening van de interesten, op een hele euro naar boven afgerond, waarbij wordt vooruitgelopen op de in het afbetalingsplan voorziene vereffening van de bijdrageschuld.
Het plan voorziet steeds in een eerste onmiddellijke betaling, ten laatste binnen de tien dagen na de vermoedelijke datum van ontvangst van het afbetalingsplan.
Het toezicht op de naleving van het afbetalingsplan door de werkgever vindt een keer per maand plaats en houdt rekening met overeengekomen vervaldata.
§ 3. Het afbetalingsplan wordt verzonden bij aangetekende brief en heeft uitwerking de derde werkdag na de datum van verzending, tenzij de geadresseerde het bewijs levert van het feit dat hij de aangetekende brief na deze termijn van 3 dagen heeft ontvangen in welk geval deze nieuwe datum in aanmerking wordt genomen.]1
----------
(1)<KB 2016-12-01/28, art. 3, 186; Inwerkingtreding : 01-11-2016>
Afdeling 5. - [1 Ambtshalve afhouding]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 4, 189; Inwerkingtreding : 01-01-2017>
```

### rsz-royal-decree-1969 p-2a97b94481197ca328fd9bbf (context by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 43undecies. [1 Onverminderd het koninklijk besluit nr. 201 van 25 juli 1983 houdende maatregelen om op correcte wijze de inning te verzekeren van de bedrijfsvoorheffing, is de Rijksdienst voor Sociale Zekerheid gemachtigd om ambtshalve bij Belfius Bank, Bank BNP Paribas Fortis, Bpost bank en de Nationale Bank van België het opeisbaar bedrag van zijn schuldvordering ten opzichte van de provinciale en plaatselijke besturen geheel of ten dele af te houden.
Alvorens de afhouding ambtshalve te verrichten, maant de Rijksdienst voor Sociale Zekerheid het provinciaal of plaatselijk bestuur per aangetekende brief aan, om uiterlijk de 10e dag na ontvangst van de aanmaning ofwel zijn schuld te voldoen, ofwel zijn bezwaar te doen kennen in verband met de gegrondheid van de vordering.
Het bezwaar dient bij aangetekende brief ingediend te worden bij de administrateur-generaal van de Rijksdienst voor Sociale Zekerheid.
Binnen de 60 dagen na ontvangst ervan beslist het Beheerscomité van de Rijksdienst voor Sociale Zekerheid over de ontvankelijkheid en gegrondheid van het bezwaar.]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 5, 189; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-ab360744cde6dabfbacd7038 (context by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
- naam, voornamen, rijksregisternummer, geboortedatum, geboorteplaats, geslacht, burgerlijke stand, huwelijksvermogensstel, beroep, samenstelling van het gezin, contactgegevens (e-mail, telefoon,...), woonplaats en verblijfplaats, bankrekeningnummer van de schuldenaar of van een derde-beslagene, van een revindicant, van een erfgenaam of een mede-eigenaar, mede-beslaglegger, lasthebber, vennoot;
- de uitvoerbare titels verkregen door de RSZ;
- de gerechtsdeurwaardersakten;
- de roerende of onroerende, lichamelijke of onlichamelijke beslagbare goederen beschreven door de gerechtsdeurwaarder;
- de gegevens die opgenomen moeten zijn in de gerechtsdeurwaardersakten zoals bepaald in het Gerechtelijk Wetboek;
- het bedrag en de aard van de sociale schulden;
- de gegevens uitgewisseld om de uitvoering van de uitvoerbare titels te verzekeren;
- het uittreksel van het bestand van beslagberichten;
- de staat van de gerechtelijke procedures betreffende de lopende beslagen.
De betreffende gegevens worden behandeld met inachtneming van de beginselen als bedoeld [2 in de regelgeving inzake de verwerking van persoonsgegevens]2.
De Rijksdienst voor Sociale Zekerheid is de verantwoordelijke voor de verwerking van deze persoonlijke gegevens. Hij is bevoegd om deze persoonlijke gegevens mede te delen aan de concessiehouder en aan de gerechtsdeurwaarders, met het oog op de behandeling ervan met respect voor de wettelijke doelstellingen bepaald in het derde lid.
De concessiehouder mag deze niet langer bewaren dan de termijn noodzakelijk om de invorderingsprocedure tot een einde te brengen, met name tot de betaling van de schuld of de verklaring van niet-invorderbaarheid en de beëindiging van de tussenkomst van de gerechtsdeurwaarder in de betreffende procedure.]1
(NOTA : bij arrest nr.49/2019 van 04-04-2019 (B.St. 10-05-2019, p. 45369), heeft het Grondwettelijk Hof vernietigd : artikel 40, § 5, tweede lid, van dezelfde wet van 27 juni 1969, zoals het werd vervangen bij artikel 4 van de voormelde wet van 1 december 2016, in zoverre het niet toelaat dat het verzet tegen een dwangbevel wordt gedaan door middel van een verzoekschrift op tegenspraak en in zoverre het bepaalt dat dat verzet moet worden gedaan binnen vijftien dagen te rekenen vanaf de betekening van het dwangbevel;)
----------
(1)<W 2016-12-01/22, art. 4, 065; Inwerkingtreding : 01-01-2017>(NOTA : bij arrest nr.49/2019 van 04-04-2019 (B.St. 10-05-2019, p. 45369), heeft het Grondwettelijk Hof dit artikel vernietigd, zoals het werd vervangen bij artikel 4 van de wet van 1 december 2016 « tot wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en tot opheffing van hoofdstuk III, afdeling 3, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wat betreft de invordering door middel van dwangbevel door de Rijksdienst voor Sociale Zekerheid en tot wijziging van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid », in zoverre het niet voorziet in een procedure die voorafgaat aan het verlenen van een dwangbevel en die de in B.20.2 opgesomde waarborgen bevat;)
(2)<W 2018-12-21/49, art. 52, 072; Inwerkingtreding : 01-10-2018>
(3)<W 2019-05-26/09, art. 8, 074; Inwerkingtreding : 17-06-2019>
```

### social-security-act-1969 p-924ca065a71c2eff464a7f86 (cited by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 40bis. <Ingevoegd bij W 2005-07-03/46, art. 43; Inwerkingtreding : onbepaald > De Rijksdienst kan aan zijn schuldenaars op minnelijke wijze afbetalingstermijnen toestaan, volgens de voorwaarden en modaliteiten vastgelegd door de Koning na het advies van de Beheerscomité, vooraleer tot een dagvaarding voor de rechter over te gaan of door middel van een dwangbevel tewerk te gaan.
```

### social-security-act-1969 p-1db650a292943829f78b95a8 (context by lk-47b5a245-85d7-4b93-bd9f-6cc4c5332ea0)

```text
Art. 40ter. <ingevoegd bij W 2006-07-20/38, art. 60; Inwerkingtreding : 01-07-2006> De inningsinstelling van de sociale zekerheidsbijdragen kan de gegevens van klanten en derden, evenals de nog openstaande sommen die klanten en derden nog verschuldigd zijn, aan de werkgevers die schulden hebben tegenover haar, op eenvoudig verzoek opvragen vanaf het ogenblik dat de werkgever de sociale bijdragen van twee opeisbare kwartalen in de voorbije twaalf maanden niet betaald heeft en hiervoor geen minnelijke aanzuiveringregeling heeft die stipt nageleefd wordt.
De Koning stelt specifieke regels vast met betrekking tot de inhoud van de mededeling, de aard en de inhoud van de te verstrekken inlichtingen en de over te leggen stukken, alsmede de termijnen waarbinnen het doen van de mededeling, het verstrekken van de stukken dienen te geschieden. De Koning kan eveneens de modaliteiten bepalen voor de overbrenging van de mededeling.
Indien de door de Koning vastgelegde voorwaarden niet worden nageleefd of indien de overgemaakte gegevens onjuist zijn, kan de inningsinstelling de bestuurder of de bestuurders van de vennootschap of van de rechtspersoon bedoeld in artikel 17, § 3, van de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk, en de stichtingen, die belast is of zijn met de dagelijkse leiding van de vennootschap of van de rechtspersoon persoonlijk en hoofdelijk aansprakelijk stellen voor het geheel of een deel van de verschuldigde sociale bijdragen, bijdrageopslagen, verwijlinteresten en de forfaitaire vergoeding bedoeld in (artikel 54ter) van het koninklijk besluit van 28 november 1969 tot uitvoering van deze wet. <W 2006-12-27/32, art. 90, 029; Inwerkingtreding : 01-01-2007>
Deze persoonlijke en hoofdelijke aansprakelijkheid kan worden uitgebreid naar de andere bestuurders van de vennootschap of van de rechtspersoon indien in hunnen hoofde een fout wordt aangetoond die heeft bijgedragen tot de in het vorige lid bedoelde tekortkoming.
De inningsinstelling stelt hiertoe de vordering inzake persoonlijke en hoofdelijke aansprakelijkheid van de in de vorige leden bedoelde bestuurders in bij de bevoegde rechtbank.
De inningsinstelling kan voor de invordering van deze verschuldigde sommen gebruik maken van de invorderingsmodaliteiten zoals voorzien in artikel 40.
```

### rsz-royal-decree-1969 p-4d79049d3254b2f748d06979 (context by lk-8141b1c7-7adf-4832-88bc-77251c81cc7a, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 35.De door de werkgevers verschuldigde bedragen worden op [2 de Staatsrekening van de Rijksdienst voor Sociale Zekerheid]2 gestort.
[1 In afwijking van het vorige lid worden de door de provinciale en plaatselijke besturen verschuldigde bedragen gestort op de rekening van de Rijksdienst voor Sociale Zekerheid bij Belfius Bank.]1
----------
(1)<KB 2017-03-15/07, art. 3, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2026-02-04/02, art. 2, 258; Inwerkingtreding : 15-12-2025>
```

### rsz-royal-decree-1969 p-105cdcc27d1557d8fa0ea296 (cited by lk-8141b1c7-7adf-4832-88bc-77251c81cc7a, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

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

### rsz-royal-decree-1969 p-a038692009c04d63cc8e40c1 (cited by lk-8141b1c7-7adf-4832-88bc-77251c81cc7a, lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

```text
Art. 36.[1 § 1.]1 Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon welke op die werkgever rusten in toepassing van dit besluit. Deze bepaling vindt geen toepassing op het gedeelte van het loon dat bestaat uit fooien en bedieningsgeld, en op het loon voor de wettelijke feestdagen dat de Rijksverlofkas voor de diamantnijverheid betaalt aan de werknemers van de ' diamantnijverheid.
Voor de berekening van de bijdragen, wordt dit loon beperkt overeenkomstig het bepaalde bij het tweede hoofdstuk zonder dat er met het rechtstreeks door de werkgever toegekende loon rekening wordt gehouden.
De derde wordt van zijn verplichtingen die uit de voorgaande bepalingen voortvloeien ontlast, op voorwaarde dat hij aan de werkgever alle inlichtingen verschaft, welke vereist zijn om hem deze loonaangifte mogelijk te maken binnen de reglementaire termijn, en dat hij het bedrag v n de op dat loon verrichte inhoudingen doorgeeft, van zodra zij gedaan zijn.
(Zo de derde geen gebruik maakt van deze mogelijkheid tot ontlasting deelt hij aan de werkgever, onmiddellijk na de uitbetaling, het brutobedrag mee van het gedeelte van de lonen die door zijn tussenkomst werden betaald.) <KB 1994-03-31/30, art. 5, 0053; Inwerkingtreding : 01-04-1994>
[1 § 2. § 1 is niet van toepassing op de personen bedoeld bij artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]1
----------
(1)<KB 2014-03-26/14, art. 7, 170; Inwerkingtreding : 01-01-2014>
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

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

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen 
[... 5166 characters after]
```

### rsz-royal-decree-1969 p-bc2c13f68cc4a54755c32192 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
d) de vergoeding voor de werknemer die overgaat van een voltijdse naar een 4/5de tewerkstelling, is enkel vrijgesteld van sociale zekerheidsbijdragen indien de werknemer de leeftijd van 60 jaar heeft bereikt;
e) het bedrag van de vergoeding mag niet hoger zijn dan het loonverlies dat de werknemer heeft geleden ingevolge de maatregelen in het kader van de verlichting van de werklast en niet tot gevolg hebben dat het nettoloon van de werknemer hoger is dan voor de verlichting van de werklast;
f) deze vergoeding wordt geïndexeerd volgens het algemeen geldende indexeringsmechanisme dat binnen die onderneming van toepassing is. Het aldus berekende bedrag wordt op de hogere euro afgerond;]7
[8 23° het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992).]8
[10 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2° van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
24° [19 de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 52, § § 1 en 2, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie;]19
[20 25° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 12 december 2021 tot uitvoering van het sociaal akkoord in het kader van de interprofessionele onderhandelingen voor de periode 2021-2022.
De bijkomende gepresteerde overuren in toepassing van artikel 52, § 1, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie, tijdens de periode van 1 januari 2021 tot en met 30 september 2021, die niet worden aangemerkt als loon in toepassing van 24° van deze paragraaf, worden in mindering gebracht op de bijkomende overuren die niet worden aangemerkt als loon in toepassing van het eerste lid, voor wat betreft de periode van 1 januari 2021 tot en met 31 december 2021;]20
[24 26° het bedrag van de vergoeding voortkomende uit:
- de overdracht of de verlening van een licentie door de oorspronkelijke rechthebbende van auteursrechten en naburige rechten, alsook van de wettelijke en verplichte licenties die bij wet zijn geregeld, bedoeld in boek XI, titel 5, van het Wetboek van economisch recht of in analoge bepalingen van buitenlands recht;
- die betrekking hebben op originele werken van letterkunde of kunst zoals bedoeld in artikel XI.165 van het Wetboek van economisch recht of op prestaties van uitvoerende kunstenaars zoals bedoeld in artikel XI.205 van hetzelfde Wetboek;
- met het oog op de exploitatie of het daadwerkelijk gebruik van deze rechten, behalve in het geval van een gebeurtenis veroorzaakt buiten de wil van de overeenkomstsluitende partijen, overeenkomstig de eerlijke beroepsgebruiken, door de verkrijger, de licentiehouder of een derde;
- op voorwaarde dat de voormelde oorspronkelijke rechthebbende beschikt over een kunstwerkattest als bedoeld in artikel 6 van de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, of in analoge bepalingen of met gelijkaardige gevolgen heeft genomen door een andere lidstaat van de Europese Economische Ruimte; of
- bij gebrek daaraan, dat de rechthebbende in het kader van de overdracht of de verlening van een licentie in overeenstemming met de eerste drie streepjes deze rechten overdraagt of in licentie geeft aan een derde voor mededeling aan het publiek, voor openbare uitvoering of opvoering, of voor reproductie.
Volgende voorwaarden zijn van toepassing op de in het eerste lid vermelde vergoeding:
a) tijdens de periode van de vier kwartalen van het kalenderjaar, mag het bedrag van de toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten, ten hoogste 30 pct. bedragen van de som van:
- het totaalbedrag van het loon onderworpen aan socialezekerheidsbijdragen waarop de werknemer recht heeft;
- het totaalbedrag van de door de werkgever aan de betrokken werknemer toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten;
indien het bedrag van de toegekende vergoedingen meer bedraagt dan 30 pct. van de bovenvermelde som, dan wordt het bedrag dat deze 30 pct. overschrijdt onderworpen aan socialezekerheidsbijdragen;
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### income-tax-code-art-178-income-2026 p-29ce69903a2d0c7516f60a93 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 2. De aanpassing gebeurt met behulp van de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat te delen door het gemiddelde van de indexcijfers van het jaar 1988.
Bij de berekening van de coëfficiënt worden de volgende afrondingen toegepast:
1° het gemiddelde van de indexcijfers wordt afgerond tot het hogere of lagere honderdste van een punt naargelang het cijfer van de duizendsten van een punt al of niet 5 bereikt;
2° de coëfficiënt wordt afgerond tot het hogere of lagere tienduizendste naargelang het cijfer van de honderdduizendsten al of niet 5 bereikt.
Na de toepassing van de coëfficiënt worden de bedragen, met uitzondering van die vermeld in de artikelen 21, eerste lid, 14°, 66bis, derde lid, 14535, zesde lid, van het in artikel 38, § 1, eerste lid, 14°, a, vermelde bedrag van de kilometervergoeding en van de in artikel 147 vermelde bedragen van de verminderingen, afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. Het bedrag van de kilometervergoeding vermeld in artikel 38, § 1, eerste lid 14°, a, het bedrag vermeld in artikel 66bis, derde lid, en de in artikel 147 vermelde bedragen van de verminderingen worden afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt. Het in artikel 14535, zesde lid, vermelde bedrag wordt afgerond tot op het hogere of lagere veelvoud van 10 cent naargelang het cijfer van de honderdsten al dan niet 5 bereikt. Het in artikel 21, eerste lid, 14°, vermelde bedrag, wordt afgerond tot de hogere of lagere euro naargelang het cijfer van de centen al dan niet 50 bereikt.
§ 2/1. In afwijking van paragraaf 2, eerste lid, wordt, wat de in artikel 132, eerste lid, en 133, eerste en derde lid vermelde bedragen van de toeslagen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2027 tot 2030 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 te delen door het gemiddelde van de indexcijfers van het jaar 1988;
2° voor de aanslagjaren 2031 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2028 en 2024.
```

### income-tax-code-art-178-income-2026 p-25a8179ba551549e9cd8cd68 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 3. In afwijking van § 2, eerste lid, wordt, behoudens wat de in de artikelen 131 tot 133, 134, §§ 3 en 4, 136 en 141 tot 143 vermelde bedragen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 1994 tot 1999 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 1991 te delen door het gemiddelde van de indexcijfers van het jaar 1988;
2° voor de aanslagjaren 2000 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
In afwijking van het eerste lid, 2°, wordt wat de in de artikelen 21, 1456 tot 1458, en 14533, vermelde bedragen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2015 tot 2018 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2012 te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991;
2° voor de aanslagjaren 2019 en 2020 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012.
3° voor de aanslagjaren 2021 tot 2024 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2018, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012;
4° voor de aanslagjaren 2025 tot 2030 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2023 te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991, de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012 en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 en 2018.
5° voor de aanslagjaren 2031 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991, de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012, de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 en 2018 en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2028 en 2023.
In afwijking van het eerste lid, 2°, wordt wat het in artikel 38, § 1, eerste lid, 9, c, bedoelde bedrag betreft, de aanpassing vanaf het aanslagjaar 2026 verwezenlijkt met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 en 2023.
In afwijking van het eerste lid, 2°, wordt wat de in de artikelen 87, tweede lid, en 88, eerste en tweede lid, vermelde bedragen betreft, de aanpassing voor de aanslagjaren 2027 en volgende verwezenlijkt met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
In afwijking van het eerste lid, 2°, wordt wat de in de artikelen 147 en 151 tot 152 vermelde bedragen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2015 tot 2018 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2012, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991;
2° voor de aanslagjaren 2019 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012.
In afwijking van het tweede lid, 3°, worden de in artikel 1458, § 1, tweede lid en derde lid, vermelde bedragen voor het aanslagjaar 2021 aangepast aan het indexcijfer van de consumptieprijzen van het Rijk overeenkomstig het vijfde lid, 2°. De aldus geïndexeerde bedragen gelden eveneens voor de aanslagjaren 2022 tot 2024.
In afwijking van het tweede lid, 4°, worden de in artikel 1458, § 1, tweede lid en derde lid, bedoelde bedragen voor het aanslagjaar 2026 aangepast aan het indexcijfer van de consumptieprijzen van het Rijk rekening houdende met het gemiddelde van de indexcijfers van het jaar 2024 in plaats van het jaar 2023. De aldus geïndexeerde bedragen gelden eveneens voor de aanslagjaren 2027 tot 2030.
```

### income-tax-code-art-178-income-2026 p-fd51554872b45db48da56b40 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 4. In afwijking van § 2, eerste lid, zijn de in artikel 38, § 4, vermelde bedragen gekoppeld aan het gezondheidsindexcijfer van de maand december 2021. Op 1 januari van elk jaar worden de bedragen aangepast overeenkomstig de volgende formule: het basisbedrag wordt vermenigvuldigd met het gezondheidsindexcijfer van de maand september van het jaar voorafgaand aan het jaar tijdens welk het nieuwe bedrag van toepassing zal zijn en gedeeld door het gezondheidsindexcijfer van de maand december 2021.
Uiterlijk in de loop van de maand december van elk jaar worden de bedragen toepasselijk tijdens het volgende kalenderjaar in het Belgisch Staatsblad gepubliceerd. De Federale Overheidsdienst Financiën vermeldt die inlichting eveneens op zijn webstek.
```

### fisconet-automatic-indexation-aj-2026 p-0199aad19163c6614d95807b (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Dit indexeringsbericht bevat de aanpassingen die voortvloeien uit de wet van 18 december 2025 houdende diverse bepalingen.
Federale Overheidsdienst FINANCIEN
Algemene Administratie voor Beleidsexpertise- en ondersteuning
Dienst Reglementering
Bericht in verband met de automatische indexering
inzake inkomstenbelastingen – Aanslagjaar 2026
Indexeringsregels
A. De coëfficiënt bedoeld in artikel 178, § 2, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,2793, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2024 (132,04) en het gemiddelde van de indexcijfers van 1988 (57,93).
De tabel onder I hierna bevat de basisbedragen uit het genoemde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
B. De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
In afwijking daarvan, bedraagt de coëfficiënt bedoeld in artikel 178, § 3, derde lid, van het Wetboek van de inkomstenbelastingen 1992 voor het aanslagjaar 2026 1,9484, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 (132,04) en 2023 (128,02).
De tabellen onder II, A tot F, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënten worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026 en voor het aanslagjaar 2025 wat de bedragen inzake bedrijfsvoorheffing en roerende voorheffing betreft.
C. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 1,6837, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
De tabellen onder III, A tot C, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
C. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 1,6325, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2023 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
In afwijking van C en overeenkomstig artikel 178, § 3, zesde lid, van het Wetboek van de inkomstenbelastingen 1992, worden de in artikel 1458, § 1, tweede lid en derde lid, bedoelde bedragen aangepast aan het indexcijfer van de consumptieprijzen van het Rijk rekening houdende met het gemiddelde van de indexcijfers van het jaar 2024 (132,04) in plaats van het jaar 2023 (128,02), zijnde een coëfficiënt van 1,6837 voor het aanslagjaar 2026.
De tabellen onder III, A tot C, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënten worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
D. De coëfficiënt bedoeld in artikel 178, § 3, derde lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026, 1,9316, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9).
De tabel onder IV, hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
E. In afwijking van A tot D hierboven worden de volgende bedragen met een bijzondere coëfficiënt geïndexeerd:
```

### fisconet-automatic-indexation-aj-2026 p-5794288d503f8f3ac665604d (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab; excerpt; retrieve the complete passage with source.passages)

```text
1° de in artikel 38, § 4, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2026 geïndexeerd overeenkomstig artikel 178, § 4, eerste lid, van hetzelfde Wetboek, en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het gezondheids-indexcijfer van de maand september 2024 (132,41) en gedeeld door het gezondheidsindexcijfer van de maand december 2021 (115,6);
2° het in artikel 38, § 1, eerste lid, 24°, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor aanslagjaar 2026 geïndexeerd overeenkomstig artikel 178, § 6, van hetzelfde Wetboek en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het afgevlakte gezondheidsindexcijfer van de maand november 2024 (157,27 - basis 2004) en gedeeld door het afgevlakte gezondheidsindexcijfer van de maand november 2012 (119,7 - basis 2004);
3° de in artikel 14546ter, § 2, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2026 geïndexeerd overeenkomstig artikel 178, § 6bis, van hetzelfde Wetboek, en hoofdstuk VII van het decreet van de Waalse overheidsdienst betreffende de toekenning van een fiscaal voordeel voor de aankoop van de eigen woning van 20 juli 2016, zijnde de vermenigvuldiging van het basisbedrag met de gezondheidsindex van de maand november 2024 (133,22) en gedeeld door de gezondheidsindex van november 2015 (102,28);
4° het in artikel 2755, § 5, eerste lid, 3de gedachtestreepje en tweede lid van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2025 geïndexeerd overeenkomstig artikel 2755, § 5, zevende lid van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2024 (129,88 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2017 (103,42 - basis 1996);
5° het in artikel 27513, § 3, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2025 geïndexeerd overeenkomstig artikel 27513, § 5, van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2024 (129,88 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2023 (125,35 - basis 2013).
De tabellen onder V, VI en VII hierna bevatten de basisbedragen uit het genoemde Wetboek en de geïndexeerde bedragen voor het aanslagjaar 2026 en voor het aanslagjaar 2025 wat de bedrijfsvoorheffing betreft.
F. De in de artikelen 4, eerste lid, 1°, en 18, § 3, 4°, KB/WIB 92 vermelde bedragen worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder VIII hierna bevat de basisbedragen uit het genoemde KB/WIB 92 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
G. De bedragen bedoeld in artikel 70, § 2, tweede lid, van de Programmawet van 10 augustus 2015 worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder IX hierna bevat de basisbedragen uit het genoemde artikel 70 van de Programmawet van 10 augustus 2015 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
H. De coëfficiënt bedoeld in artikel 518 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het inkomstenjaar 2025 2,2446, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2024 (132,04) door het gemiddelde van de indexcijfers van de jaren 1988 en 1989 (58,825; gemiddelde van de indexcijfers van 1988: 57,93 - gemiddelde van de indexcijfers van 1989: 59,72).
Voor de toepassing van artikel 255 van hetzelfde Wetboek valt het inkomstenjaar 2025 samen met het aanslagjaar 2025 en voor de toepassing van de artikelen 7 tot 11, 221,1°, 222, 2°, 234, eerste lid, 1°, van dat Wetboek valt dit inkomstenjaar samen met aanslagjaar 2026.
I. In afwijking van A tot H hierboven wordt het in artikel 342, § 4, eerste lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 342, § 4, derde lid van hetzelfde Wetboek, volgens de regels van artikel 178, § 2, met dien verstande dat het bedrag eerst wordt gedeeld door de indexeringscoëfficiënt die van toepassing is voor aanslagjaar 2020 (1,8512).
De tabel onder X hierna bevat het basisbedrag uit het genoemde Wetboek en het geïndexeerde bedrag voor het aanslagjaar 2026.
J. De coëfficiënt bedoeld in artikel 13 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het aanslagjaar 2026 1,33, zijnde het resultaat van de deling van het gezondheidsindexcijfer van de maand december 2024 (133,73 – basis 2013) door dat van de maand december 2013 (100,36 – basis 2013), afgerond tot het hogere of lagere honderdste van een punt naargelang het cijfer van de duizendsten van een punt al of niet 5 bereikt.
De tabel onder XI, hierna bevat de basiscoëfficiënt uit datzelfde Wetboek die volgens de vermelde coëfficiënt wordt geïndexeerd
[... 267 more characters]
```

### fisconet-automatic-indexation-aj-2026 p-4591ba88d07092af0e49ed14 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 38,
```

### fisconet-automatic-indexation-aj-2026 p-8a29e578759fe9b9f38cadd1 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 1,
1ste lid,
9°, c Vrijgesteld bedrag van de vergoedingen door de werkgever toegekend als terugbetaling of betaling van reiskosten van de woonplaats naar de plaats van tewerkstelling voor zover de werknemer, die aanspraak maakt op de forfaitaire beroepskosten, de verplaatsing maakt met een ander vervoermiddel dan het openbaar gemeenschappelijk vervoer of het georganiseerd gemeenschappelijk vervoer van personeelsleden: 250 500
Geïndexeerd bedrag - Aj. 2026 na eenmalige bevriezing 250 490
*Nieuwe specifieke indexeringsregel, voorzien door de wet van 18 december 2025 houdende diverse bepalingen (zie art. 178, § 3, derde lid, WIB 92: 1,9484)
12° Vrijgesteld bedrag van de vergoeding van de vrijwilligers van de openbare brandweerkorpsen, van de vrijwillige ambulanciers en van de Civiele Bescherming: 3.750 7.540
14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)
- per kilometer: 0,177 0,36
- per belastbaar tijdperk: 1.795 3.610
17° Maximumbedrag per belastbaar tijdperk van de tussenkomsten van de werkgever in de door de werknemer betaalde aankoopprijs in nieuwe staat van een PC al dan niet met randapparatuur, internetaansluiting en internetabonnement: 550 1.110
Inkomensgrens: 21.600 43.410
29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden):
*Gewijzigd bij de wet van 18 december 2025 houdende diverse bepalingen 8.955 18.000
34° Maximumbedrag vrijstelling opleidingspremies die door een gewest of de Duitstalige gemeenschap worden toegekend en die voldoen aan de in artikel 38, § 7, bedoelde voorwaarden: 420 840
```

### fisconet-automatic-indexation-aj-2026 p-d2db1b50ed3d7f50825df1ca (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 51,
2de lid, 4° voor baten: 3.750 7.540
7.450 14.970
12.400 24.920
3de lid Maximumbedrag van de forfaitaire beroepskosten:
Bezoldigingen van werknemers en winst: 2.950,00 5.930
Bezoldigingen van bedrijfsleiders: 1.555,50 3.130
Bezoldigingen van medewerkende echtgenoten en baten: 2.592,50 5.210
```

### fisconet-automatic-indexation-aj-2027 p-3beb6097257dd149d3c9ea06 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Federale Overheidsdienst FINANCIEN
Algemene Administratie voor Beleidsexpertise- en ondersteuning
Dienst Reglementering
Bericht in verband met de automatische indexering
inzake inkomstenbelastingen – Aanslagjaar 2027
Belangrijke opmerking: dit bericht werd aangepast overeenkomstig de wetswijzigingen die werden doorgevoerd tot en met de wet van 15 juli 2026 tot hervorming van de personenbelasting. De wijzigingen ten opzichte van het vorige bericht worden door middel van markering aangeduid.
Indexeringsregels
A. De coëfficiënt bedoeld in artikel 178, § 2, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027 2,3356, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2025 (135,30) en het gemiddelde van de indexcijfers van 1988 (57,93).
De tabel onder I hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
B. De coëfficiënt bedoeld in artikel 178, § 2/1, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor aanslagjaar 2027 2,2793, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 (132,04) te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93).
De tabel onder II hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
B C. De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027 2,0592, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabellen onder II III, A tot F A tot E , hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027 en voor het aanslagjaar 2026 wat de bedragen inzake bedrijfsvoorheffing en roerende voorheffing betreft.
C D. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027 1,6325, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2023 (128,02) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
De tabellen onder IIIIV, A en B, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
E. De coëfficiënt bedoeld in artikel 178, § 3, vierde lid, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor aanslagjaar 2027 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 (132,04) te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93), vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder V hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
D F. De coëfficiënt bedoeld in artikel 178, § 3, vierde lid vijfde lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027, 1,9793, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9).
De tabel onder IV VI, hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
E G. In afwijking van A tot D A tot F hierboven worden de volgende bedragen met een bijzondere coëfficiënt geïndexeerd:
```

### fisconet-automatic-indexation-aj-2027 p-85728979ba2f46c1af71b3eb (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab; excerpt; retrieve the complete passage with source.passages)

```text
1° het in artikel 38, § 1, eerste lid, 9°, c, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 3, derde lid, van hetzelfde Wetboek, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 (132,04) en 2023 (128,02) (1,9965 voor het aanslagjaar 2027);
2° de in artikel 1458, § 1, tweede en derde lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 3, zesde zevende lid, van hetzelfde Wetboek, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24) (1,6837 voor het aanslagjaar 2027);
3° de in artikel 38, § 4, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 4, eerste lid, van hetzelfde Wetboek, en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het gezondheidsindexcijfer van de maand september 2025 (135,26) en gedeeld door het gezondheidsindexcijfer van de maand december 2021 (115,6);
4° het in artikel 38, § 1, eerste lid, 24°, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 6, van hetzelfde Wetboek en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het afgevlakte gezondheidsindexcijfer van de maand november 2025 (160,71 - basis 2004) en gedeeld door het afgevlakte gezondheidsindexcijfer van de maand november 2012 (119,7 - basis 2004);
5° de in artikel 14546ter, § 2, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 6bis, van hetzelfde Wetboek, en hoofdstuk VII van het decreet van het Waalse Gewest betreffende de toekenning van een fiscaal voordeel voor de aankoop van de eigen woning van 20 juli 2016, zijnde de vermenigvuldiging van het basisbedrag met de gezondheidsindex van de maand november 2025 (136,49) en gedeeld door de gezondheidsindex van november 2015 (102,28);
6° het in artikel 2755, § 5, eerste lid, derde gedachtestreepje en tweede lid van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 2755, § 5, zevende lid van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2025 (132,68 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2017 (103,42 - basis 1996);
7° het in artikel 27513, § 3, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 27513, § 5, van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2025 (132,68 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2025 (132,68 - basis 2013).
De tabellen onder V VII, A tot F A tot G, hierna bevatten de basisbedragen uit datzelfde Wetboek en de geïndexeerde bedragen voor het aanslagjaar 2027 en voor het aanslagjaar 2026 wat de bedrijfsvoorheffing betreft.
F H. De in de artikelen 4, eerste lid, 1°, en 18, § 3, 4°, KB/WIB 92 vermelde bedragen worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2027 2,0592, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder VIII hierna bevat de basisbedragen uit het genoemde KB/WIB 92 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
G I. De bedragen bedoeld in artikel 70, § 2, tweede lid, van de Programmawet van 10 augustus 2015 worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2027 2,0592, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder IX hierna bevat de basisbedragen uit het genoemde artikel 70 van de Programmawet van 10 augustus 2015 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
H J. De coëfficiënt bedoeld in artikel 518 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het inkomstenjaar 2026 2,3000, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2025 (135,30) door het gemiddelde van de indexcijfers van de jaren 1988 en 1989 (58,825; gemiddelde van de indexcijfers van 1988: 57,93 - ge
[... 2165 more characters]
```

### fisconet-automatic-indexation-aj-2027 p-909059acb16fef56bcf922da (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 38,
```

### fisconet-automatic-indexation-aj-2027 p-12bb1b8457a9f93db05595e8 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 1,
1ste lid,
12° Vrijgesteld bedrag van de vergoeding van de vrijwilligers van de openbare brandweerkorpsen, van de vrijwillige ambulanciers en van de Civiele Bescherming: 3.750 7.720
14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)
- per kilometer (cf. artikel 19/1, KB/WIB 92): 0,178 0,37
- per belastbaar tijdperk: 1.795 3.700
29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden): 8.955 18.440
34° Maximumbedrag vrijstelling opleidingspremies die door een gewest of de Duitstalige gemeenschap worden toegekend en die voldoen aan de in artikel 38, § 7, bedoelde voorwaarden: 420 860
```

### fisconet-automatic-indexation-aj-2027 p-a4902f63c0f6fbe86f680de8 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 51,
2de lid, 4° voor baten: 3.750 7.720
7.450 15.340
12.400 25.530
3de lid Maximumbedrag van de forfaitaire beroepskosten:
Bezoldigingen van werknemers en winst: 2.950,00 6.070
Bezoldigingen van bedrijfsleiders: 1.555,50 3.200
Bezoldigingen van medewerkende echtgenoten en baten: 2.592,50 5.340
```

### mobility-greening-act-2021-11-25 p-018485cf419ac2523ea4167c (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 6.In artikel 223 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een bepaling onder 6°, luidende:
"6° de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen, aangekocht, geleased of gehuurd vanaf 1 januari 2026, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
2° het eerste lid wordt aangevuld met een bepaling onder 7°, luidende:
"7° een bedrag gelijk aan 5 pct. van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten en die zijn aangekocht, geleased of gehuurd in 2027.";
3° het eerste lid, 7°, dat door de bepaling onder 2° is ingevoegd, wordt vervangen als volgt:
"7° een bedrag gelijk aan het hieronder bedoelde percentage van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten:
- 5 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 10 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
4° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 17,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
5° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 25 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
6° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 32,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.";
7° [1 het artikel wordt aangevuld met een lid, luidende:
"Wanneer het in het eerste lid, 6°, bedoelde voertuig ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, omvatten de in het eerste lid, 6°, bedoelde kosten niet het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig;]1
[1 8° in het vijfde lid, dat door de bepaling onder 7° is ingevoegd, worden de woorden "eerste lid, 6° " telkens vervangen door de woorden "eerste lid, 6° en 7° ".]1
----------
(1)<W 2022-07-05/03, art. 45, 003; Inwerkingtreding : 25-07-2022>
```

### mobility-greening-act-2021-11-25 p-de5a66fa3c69a475fe8e2525 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 7. In artikel 225, tweede lid, 5°, van hetzelfde Wetboek, vervangen bij de wet van 28 december 2011 en laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof, worden de volgende wijzigingen aangebracht:
1° de woorden "en op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen" worden vervangen door de woorden ", op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen en op de in artikel 223, eerste lid, 6°, bedoelde kosten";
2° de woorden "artikel 223, eerste lid, 4° en 5° " worden vervangen door de woorden "artikel 223, eerste lid, 4°, 5° en 7° ".
```

### mobility-greening-act-2021-11-25 p-e55712f5b967297c1dacfa0d (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 8.In artikel 234, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzingen aangebracht:
1° het eerste lid wordt aangevuld met een bepaling onder 1°, luidende:
"8° op de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen, aangekocht, geleased of gehuurd vanaf 1 januari 2026, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
2° het eerste lid wordt aangevuld met een bepaling onder 9°, luidende:
"9° op een bedrag gelijk aan 5 pct. van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten en die zijn aangekocht, geleased of gehuurd in 2027.";
3° het eerste lid, 9°, dat door de bepaling onder 2° is ingevoegd, wordt vervangen als volgt:
"9° op een bedrag gelijk aan het hieronder bedoelde percentage van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten:
- 5 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 10 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
4° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 17,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
5° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 25 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
6° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 32,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.";
7° [1 het artikel wordt aangevuld met een lid, luidende:
"Wanneer het in het eerste lid, 8°, bedoelde voertuig ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, omvatten de in het eerste lid, 8°, bedoelde kosten niet het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig;]1
[1 8° in het derde lid, dat door de bepaling onder 7° is ingevoegd, worden de woorden "eerste lid, 8° " telkens vervangen door de woorden "eerste lid, 8° en 9° ".]1
----------
(1)<W 2022-07-05/03, art. 46, 003; Inwerkingtreding : 25-07-2022>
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

### rsz-royal-decree-1969 p-0189465e4133c72be59aba2c (cited by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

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

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (context by lk-9d5518bd-6606-4cc6-afa6-7e339410cca4)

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

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19.§ 1. [Met afwijking van artikel 2, derde lid, 1° [21 , a)]21, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt het gedeelte van het vakantiegeld dat overeenstemt met het normaal loon voor de vakantiedagen als loon beschouwd.] <KB 10-07-1973, art. 1>
[Het gedeelte van het vakantiegeld dat betaald wordt door de Rijksdienst voor jaarlijkse vakantie of door een bijzonder vakantiefonds, en dat aanleiding geeft tot de inning van bijdragen bij toepassing van het voorgaande lid , wordt forfaitair vastgesteld op 8 pct. van de andere sommen en voordelen die het loon vormen. Het wordt elk kwartaal aangegeven, samen met deze sommen en voordelen.] <KB 28-03-1975, art. 1>
[Wat de hoofdarbeiders betreft voor wie de aftrek werd verricht, bedoeld bij de artikelen 48, 49, 57 of 58 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie der loonarbeiders, zijnde verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, berekend overeenkomstig de artikelen 38, 39, 53 of 53bis van hetzelfde besluit [, verminderd met het bedrag waarop reeds bijdragen zijn betaald bij toepassing van het voorgaand lid].] <KB 29-09-1978, art. 1> <KB 2001-08-10/68, art. 1; Inwerkingtreding : 01-01-1998>
[31 Met afwijking van artikel 2, derde lid, 1°, a), van voornoemde wet van 12 april 1965, wordt eveneens als loon beschouwd, het normale loon zoals bedoeld in artikel 67, tweede lid, 1°, van het voornoemde koninklijk besluit van 30 maart 1967, in toepassing van hetzij artikel 67, hetzij artikel 67bis van hetzelfde besluit.]31
[21 Met afwijking van artikel 2, derde lid, 1°, c), van voornoemde wet van 12 april 1965, worden eveneens als loon beschouwd, de als aanvulling bij het wettelijk dubbel vakantiegeld uitbetaalde bedragen, met uitzondering van de aanvullende bedragen die bepaald zijn bij nationale collectieve arbeidsovereenkomsten die voor 31 december 1974 in paritair comité zijn gesloten, en de bedragen die betaald worden aan de begunstigden bedoeld in de collectieve arbeidsovereenkomst van 7 juni 2006, afgesloten in het nationaal paritair comité voor de sport, betr
[... 4895 characters after]
```

### rsz-royal-decree-1969 p-e5b4ea8013efe96c543edc68 (context by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657, lk-e29db205-87ed-497b-b1dc-45c80714fc41)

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
Dossiernummer : 1969112801
Naar boven
Naar boven
```

### rsz-royal-decree-1969 p-31eb33aa4714c070f7f2c9a4 (cited by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657, lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
Titel
1969112813
28 NOVEMBER 1969. - Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. (NOTA : Raadpleging van vroegere versies vanaf 27-01-1984 en tekstbijwerking tot 17-07-2026)
Publicatie: 5 december 1969
Nummer: 1969112813
bladzijde: 11753
Dossiernummer: 1969-11-28/01
Inwerkingtreding : 1 januari 1970
Erratum :Publicatie van 22 december 1970, nummer 1969112812, ERRATUM
Deze tekst wijzigt de volgende tekst:
1969112813
259 gearchiveerde versies
268 uitvoeringbesluiten
```

### rsz-royal-decree-1969 p-eaa01d816f871706b590a854 (context by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657, lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
Inhoudstafel
```

### rsz-royal-decree-1969 p-140429cdeb48216b26b267fa (context by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

```text
Art. 20.<KB 2004-04-27/31, art. 1, 120; Inwerkingtreding : 01-01-2003> § 1. De voordelen in natura worden geschat tegen een in euro uitgedrukt bedrag dat met hun courante waarde overeenstemt.
§ 2. Er wordt evenwel afgeweken van § 1 voor de hiernavolgende voordelen in natura :
1° kost en, wanneer de werknemer niet over een huis of verschillende woonvertrekken beschikt, inwoning worden als volgt geschat :
Eerste maaltijd (ontbijt) : 0,55 euro;
Tweede maaltijd (hoofdmaaltijd) : 1,09 euro;
Derde maaltijd (avondmaal) : 0,84 euro;
Inwoning (per dag) : 0,74 euro.
2° [1 het voordeel van het persoonlijk gebruik van een kosteloos ter beschikking gestelde vaste of mobiele PC, tablet, vaste of mobiele internetaansluiting, mobiele telefoon of vast of mobiel telefoonabonnement wordt forfaitair vastgesteld op :
a) 72 EUR per jaar voor een kosteloos ter beschikking gestelde vaste of mobiele PC;
b) 36 EUR per jaar voor een kosteloos ter beschikking gestelde tablet of een mobiele telefoon;
c) 60 EUR per jaar voor een kosteloos ter beschikking gestelde vaste of mobiele internetaansluiting; indien er meerdere abonnementen zijn, wordt dit bedrag slechts éénmaal in rekening gebracht;
d) 48 EUR per jaar voor een kosteloos ter beschikking gesteld vast of mobiel telefoonabonnement.]1
----------
(1)<KB 2018-02-07/07, art. 1, 198; Inwerkingtreding : 01-01-2018>
```

### rsz-royal-decree-1969 p-45c406120bd821f8a5a285e7 (cited by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

```text
Art. 21. <KB 2001-06-10/60, art. 4, 098; Inwerkingtreding : 01-01-2003> Het loon is gekoppeld aan de periode waarop het betrekking heeft. De sommen die betaald worden bij het verstrijken van een semester of van een jaar en waarvan het bedrag geen 20 pct. van de andere lonen voor dat semester of dat jaar te boven gaat, worden evenwel gekoppeld aan het kwartaal gedurende welke zij betaald worden of aan het laatste kwartaal waarin arbeidsdagen voorkomen.
De door artikel 19, § 2, 2°, als loon beschouwde vergoedingen worden gekoppeld aan de door deze vergoedingen gedekte periode. De vergoeding bedoeld bij artikel 19, § 2, 2°, c), wordt geacht een periode te dekken die ingaat onmiddellijk na het verstrijken van de opzeggingstermijn of van de periode die wordt gedekt door de vergoeding bedoeld bij artikel 19, § 2, 2°, a). De vergoeding bedoeld bij artikel 19, § 2, 2°, d), wordt, vanaf de datum van de beëindiging van de dienstbetrekking geacht een periode te dekken gelijk aan het quotiënt van de deling met als deeltal het totaal bedrag van de vergoeding betaald door de werkgever en als deler het normaal bedrag van het loon van de laatste volledige maand waarin arbeidsdagen voorkomen.
Het in artikel 19, § 1, tweede lid, bedoelde percentage wordt, hetzij elk kwartaal, hetzij op het ogenblik dat de vergoeding is verschuldigd, gevoegd bij de bedragen en voordelen die het loon uitmaken.
Het loon voor de prestaties bedoeld in de artikelen 14 en 15 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels is gekoppeld aan de dag waarop de inhaalrust genomen wordt.
```

### rsz-royal-decree-1969 p-56327097837bd227fe17f9d8 (context by lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657)

```text
Art. 22. Wanneer de loongrenzen vastgesteld bij artikel 15 van de wet verhoogd of verlaagd worden, overeenkomstig de bepalingen van artikel 16 van bedoelde wet, en dat de verhoogde of verminderde bedragen niet deelbaar zijn door 25, worden die bedragen, in geval van verhoging, gebracht tot de onmiddellijk hogere bedragen die deelbaar zijn door 25, of in geval van vermindering, teruggebracht tot de onmiddellijk lager gelegen bedragen die deelbaar zijn door 25.
```

### rsz-royal-decree-1969 p-baae330effe622dcc1d59cd0 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
5° de elektronische sport/cultuurcheques kunnen enkel ter beschikking gesteld worden door een erkende uitgever, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
6° het gebruik van de elektronische sport/cultuurcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van elektronische sport/cultuurcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische sport/cultuurcheques worden toegekend. Indien in de onderneming echter enkel elektronische sport/cultuurcheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.
Alle elektronische sport/cultuurcheques die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden, worden als loon beschouwd.
Elektronische sport/cultuurcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]5
----------
(1)<KB 2013-12-11/02, art. 63, 164; Inwerkingtreding : 01-01-2014>
(2)<KB 2020-05-20/10, art. 3, 211; Inwerkingtreding : 01-03-2020>
(3)<KB 2020-12-22/17, art. 3, 216; Inwerkingtreding : 01-11-2020>
(4)<KB 2021-11-28/06, art. 1, 222; Inwerkingtreding : 30-09-2021>
(5)<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-07b3d2990cf0800dbe7b6f71 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
8° Vóór het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;
9° De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
10° Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer [10 de toekenning van elektronische ecocheques]10 geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische ecocheques worden toegekend. Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.]8
[8 Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd.
Ecocheques in een elektronische vorm, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]8
[3 § 3. [8 ...]8]3
----------
(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>
(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>
(3)<KB 2015-12-16/16, art. 1, 181; Inwerkingtreding : 01-01-2016>
(4)<KB 2020-05-20/10, art. 4, 211; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-20/09, art. 56, 215; Inwerkingtreding : 30-12-2020>
(6)<KB 2020-12-22/17, art. 4, 216; Inwerkingtreding : 01-11-2020>
(7)<W 2021-12-27/01, art. 152, 225; Inwerkingtreding : 31-12-2021>
(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>
(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>
(10)<KB 2024-06-02/05, art. 3, 252; Inwerkingtreding : 01-07-2024>
(11)<W 2024-03-29/20, art. 7, 253; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-24bfc322aa12f17f5075c825 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 19quinquies.[1 § 1. Het voordeel toegekend onder de vorm van een consumptiecheque wordt als loon beschouwd.
Indien een consumptiecheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten consumptiecheques [2 afgeleverd op papieren drager of in een elektronische vorm]2 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de consumptiecheques moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de consumptiecheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming. Voor de openbare sector moet de toekenning van de consumptiecheque het voorwerp hebben uitgemaakt van een onderhandeling in het daarvoor bevoegde onderhandelingscomité.
Alle consumptiecheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, of die voor wat betreft de openbare sector niet werden onderhandeld in het onderhandelingscomité, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst of de reglementaire handeling die onderhandeld werd in het bevoegde onderhandelingscomité, bepaalt de hoogste nominale waarde van de consumptiecheque, met een maximum van 10 euro per consumptiecheque;
[2 2°/1 De consumptiecheques in elektronische vorm worden geacht te zijn toegekend aan de werknemer op het moment waarop diens consumptiechequerekening wordt gecrediteerd. De consumptiechequerekening is een databank waarop voor een werknemer een aantal elektronische consumptiecheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10;]2
3° De consumptiecheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en [2 het totale bedrag aan consumptiecheques]2 voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle consumptiecheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [2 Op de consumptiecheque op papieren drager staat duidelijk vermeld dat hij geldig is tot [3 31 december 2021]3. De consumptiecheque op papieren drager vermeld ook de datum waarop hij werd uitgereikt. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque op papieren drager vermeld tevens dat hij slechts mag besteed worden :
a) [8 ter betaling van een eetmaal of voor de aankoop van verbruiksklare voeding, of;]8
b) [8 voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]8
c) [8 ...]8
[4 d) [8 ...]8]4
Alle consumptiecheques op papieren drager waar deze informatie niet op voorkomt, worden als loon beschouwd.
Indien de consumptiecheque een elektronische vorm heeft, is hij geldig tot [3 [4 31 december 2022]4]3. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque in elektronische vorm mag enkel worden besteed in de inrichtingen of verenigingen vermeld in het eerste lid;]2
[3 De geldigheidsduur van de consumptiecheque op papieren drager waarop vermeld staat dat hij geldig is tot 7 juni 2021, wordt verlengd tot en met [4 31 december 2022]4.
In afwijking van het eerste en derde lid, mag de consumptiecheque, op papieren drager of in elektronische vorm, uitgereikt worden tot en met 30 juni 2021 in de sectoren die beslist hebben over de toekenning van een consumptiecheque na een financieringsbeslissing van de subsidiërende federale overheid of gefedereerde entiteit in de periode van 1 november 2020 tot en met 31 december 2020.]3
[4 De consumptiecheques op papieren drager, die geldig zijn tot en met 31 december 2021, worden verlengd tot en met 31 december 2022.]4
[7 Binnen drie maanden na de vervaldatum van de comsumptiecheques kan de werknemer de uitgever van de comsumptiecheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal comsumptiecheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal comsumptiecheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde comsumptiecheques hebben een geldigheidsduur van drie maanden. De uitgevers van de consumptiecheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van bovenvermeld koninklijk besluit van 12 oktober 2010;]7
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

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
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-6ba1728f2a5eda621a63fb89 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
- de nationale middenstandsorganisaties erkend overeenkomstig de wetten betreffende de organisatie van de Middenstand, gecoördineerd op 28 mei 1979;
- de Boerenbond;
- "la Fédération wallonne de l'Agriculture";
- het Algemeen Christelijk Vakverbond van België;
- het Algemeen Belgisch Vakverbond;
- de Algemene Centrale der Liberale Vakbonden van België,
op 20 februari 2009 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I. - Onderwerp en toepassingsgebied
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-cdd8aad6fcd5f27157c0497b (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Tekst
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-1fa3e03fc7828621cdb9f92b (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-72626e88560c1320dd710dba (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage.
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300, de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300 en de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024, nr. 2.452 van 15 juli 2025 en nr. 2.479 van 24 februari 2026;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
Overwegende dat de lijst van de producten en diensten die met ecocheques aangekocht kunnen worden, exhaustief en limitatief is en transparant, duidelijk en makkelijk toepasbaar moet zijn;
Overwegende dat de stabiliteit van de lijst, die voortaan in principe om de twee jaar in de even jaren wordt geëvalueerd, moet worden gewaarborgd;
Overwegende dat de sociale gesprekspartners evenwel zijn overeengekomen dat toekomstige evaluaties van de lijst, als daar reden toe is, op kortere termijn kunnen worden opgestart;
Overwegende dat de sociale gesprekspartners zich er in het advies nr. 2.452 van 15 juli 2025 toe hebben verbonden de rubriek "Energievriendelijke elektro" van de lijst te herzien, op basis van de resultaten van een grondige analyse van de gegevens over de beschikbaarheid op de Belgische markt, per energieklasse, van elektrische apparaten met het Europese energielabel;
Overwegende dat bij die analyse rekening werd gehouden met zowel de EPREL-gegevens van de FOD Economie als met de resultaten van een grondig onderzoek door de Nationale Arbeidsraad naar zowel de beschikbaarheid in een aantal winkels (aantal modellen) als de prijzen van bepaalde elektrische apparaten, uitgesplitst per energieklasse;
Overwegende dat de sociale gesprekspartners de lijst bovendien evalueren rekening houdend met opvallende evoluties van bepaalde ecologische opvattingen, met name op het gebied van duurzame consumptie en productie;
Overwegende de evaluatiecriteria die door de sociale gesprekspartners zijn ontwikkeld in het advies nr. 1.928 van 24 maart 2015 en in hun daaropvolgende adviezen, waaronder het advies nr. 2.479 van 24 februari 2026, voor het al dan niet opnemen van labels in de lijst;
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-078bc36012699945ab3a048e (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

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
Dossiernummer : 2026032203
Naar boven
Naar boven
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-c8c41ec594c56cff3fc5e8f4 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Titel
2026002149
22 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 april 2026
Nummer: 2026002149
bladzijde: 19635
Dossiernummer: 2026-03-22/03
Inwerkingtreding : 1 juni 2026
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-f1edbaaf037d1fddbc033c6c (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Inhoudstafel
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-784379ba8348ceafc2de85bc (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
- het Verbond van Belgische Ondernemingen;
- de organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Ondernemingen;
- De Boerenbond;
- "la Fédération wallonne de l'Agriculture";
- de Unie van socialprofitondernemingen;
- het Algemeen Christelijk Vakverbond van België;
- het Algemeen Belgisch Vakverbond;
- de Algemene Centrale der Liberale Vakbonden van België,
op 24 februari 2026 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-15d3e96dc609065281927e5f (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-ba66c865b45a030a31288ab4 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
(Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638)(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-3eb9b22483b791b64c14a430 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Handtekening
Gegeven te Brussel, 22 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### rsz-royal-decree-1969 p-72248895191518327206ee67 (context by lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
Art. 2. De toepassing van de wet wordt verruimd en beperkt overeenkomstig het bepaalde in (de afdelingen 1, 2 en 2bis) van dit hoofdstuk. Dienovereenkomstig wordt eveneens verruimd of beperkt het toepassingsgebied van alle of de in de betrokken artikelen aangewezen regelen die in artikel 5 van de wet zijn opgesomd. <KB 18-3-1983, art. 1>
Afdeling 1. - Bepalingen betreffende personen die in de private sector tewerkgesteld worden.
```

### rsz-royal-decree-1969 p-3436fe5c8bfbd526be0c314a (cited by lk-e29db205-87ed-497b-b1dc-45c80714fc41; excerpt; retrieve the complete passage with source.passages)

```text
Art. 3.De toepassing van de wet wordt verruimd tot:
1° de personen die, in hoedanigheid van lasthebbers en tegen een ander loon dan kost en inwoning, hun voornaamste bedrijvigheid wijden aan het dagelijks beheers of aan de dagelijkse leiding van verenigingen en organisaties die geen industriële of handelsverrichtingen uitvoeren en die er niet naar streven hun leden een materieel voordeel te verschaffen, alsmede tot die verenigingen en organisaties. Bedoeld worden inzonderheid de ziekenfondsen , verbonden en landsbonden die erkend en gemachtigd zijn voor het verlenen van prestaties van vrijwillige en verplichte verzekering in geval van ziekte of invaliditeit en de organisaties van werkgevers, van werknemers en van zelfstandigen, de coöperatieve vennootschappen die voldoen aan de voorwaarden bepaald bij artikel 5 van de wet van 20 juli 1955 houdende instelling van een Nationale Raad voor de coöperatie en haar uitvoeringsbesluiten en de verenigingen zonder winstoogmerk;
2° (...); <W 2002-12-24/31, art. 171, 112; Inwerkingtreding : 01-07-2003>
3° de personen die, in hoedanigheid van interimarissen , bij derden aan het werk gesteld worden alsook tot de personen die hen aan het werk gesteld hebben en hen bezoldigden;
4° (de personen die, op een door hen gekozen plaats in gelijkaardige voorwaarden als die van een arbeidsovereenkomst grondstoffen of gedeeltelijk afgewerkte produkten bewerken die een of verschillende handelaars hun hebben toevertrouwd en die alleen werken of gewoonlijk ten hoogste vier helpers tewerkstellen, alsmede tot die handelaars.) <KB 15-06-1970, art. 1. 1°>
5° de personen die vervoer van (...) goederen verrichten dat hun door een onderneming opgedragen wordt, door middel van voertuigen waarvan zij geen eigenaar zijn of waarvan de aankoop gefinancierd of de financiering gewaarborgd wordt door de ondernemer, alsmede tot die ondernemer. <KB 15-06-1970>
5°bis (de personen die vervoer van personen, verrichten dat hun wordt toevertrouwd door een onderneming, door middel van voertuigen waarvan zij geen eigenaar zijn of waarvan de aankoop gefinancierd of de financiering gewaarborgd wordt door een ondernemer, of aan wie een onderneming diensten verleent in verband met het hun opgedragen vervoer, alsmede tot die ondernemers.) <KB 15-06-1970, art. 1, 3°>
(Het eerste lid is niet van toepassing op de taxibestuurders bedoeld in 5°ter.) <KB 2001-12-13/52, art. 1, 103; Inwerkingtreding : 01-04-2002>
(5°ter. De taxibestuurders en de ondernemers die hen tewerkstellen, behalve indien het gaat om :
1° taxibestuurders die houder zijn van een door de bevoegde overheid afgeleverde exploitatievergunning voor een taxidienst en die eigenaar zijn van het voertuig of de voertuigen waarmee ze handel drijven, of die er over beschikken ingevolge een afbetalingsovereenkomst die niet gefinancierd is of waarvan de financiering niet gewaarborgd is door de ondernemer;
2° taxibestuurders die mandatarissen zijn van de vennootschap, zoals bedoeld in artikel 3, § 1, vierde lid, van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen, die met het voertuig handel drijft en die over de exploitatievergunning beschikt;
Voor de toepassing van het eerste lid, wordt onder " taxibestuurders " verstaan de bestuurders van voertuigen behorend tot een taxidienst zoals bepaald door de bevoegde overheid.) <KB 2001-12-13/52, art. 2, 103; Inwerkingtreding : 01-04-2002>
6° [1 ...]1
7°[1 ...]1
8° (de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten, bedoeld bij (titel VIi) van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en die niet krachtens een arbeidsovereenkomst arbeid verrichten). <KB 23-04-1979, art. 10> <KB 1998-06-02/47, art. 1, 075; Inwerkingtreding : 01-03-1997>
9° (de natuurlijke personen die instaan voor de opvang van kinderen in een woning voor de opvang in gezinsverband en die aangesloten zijn bij een dienst waarmee zij niet zijn verbonden door een arbeidsovereenkomst, dienst die daartoe werd erkend door de terzake bevoegde instelling krachtens ofwel het besluit van de Regering van de Franse Gemeenschap van 29 maart 1993 houdende algemene reglementering inzake opvangvoorzieningen gesubsidieerd door de "Office de la Naissance et de l'Enfance" (Dienst voor Geboorte en Kinderwelzijn), ofwel het besluit van de Vlaamse Regering van 23 februari 2001 houdende de voorwaarden inzake erkenning en subsidiëring van kinderdagverblijven en diensten voor opvanggezinnen, ofwel het besluit van de Regering van de Duitstalige Gemeenschap van 24 juni 1999 betreffende de opvang van jonge kinderen. Voormelde erkende opvangdienst wordt als hun werkgever beschouwd.) <KB 2003-03-18/32, art. 1, 113; Inwerkingtreding : 01-04-2003>
(10°[2 de personen die, in de zin van artikel 16 van het decreet van 7 mei 2004 tot oprichting van het intern verzelfstandigd agentschap met rechtspersoonlijkheid Vlaams Agentschap voor Personen met een Handicap, zoals van kracht op 31 maart 2016, of in de zin van artikel 19/2 van het voormeld decreet, arbeid verrichten als persoonlijke assistent ten voordele van een familielid dat tot de tweede graad verwant is of van een persoon die deel 
[... 1140 characters after]
```

### rsz-royal-decree-1969 p-2c2bea17a663b6ab564b6d45 (context by lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
(2)<KB 2017-11-12/16, art. 1,1°, 194; Inwerkingtreding : 01-04-2016>
(3)<KB 2017-11-12/16, art. 1,2°, 194; Inwerkingtreding : 01-09-2016>
```

### rsz-royal-decree-1969 p-a11574d2149afa86f0c4430f (context by lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
(2)<KB 2010-09-03/08, art. 2, 149; Inwerkingtreding : 08-10-2010>
(3)<KB 2017-03-06/05, art. 1, 188; Inwerkingtreding : 31-03-2017>
(4)<KB 2021-05-20/08, art. 1, 219; Inwerkingtreding : 01-01-2021>
(5)<KB 2021-12-23/09, art. 1, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-02-14/05, art. 1, 228; Inwerkingtreding : 01-01-2022>
(7)<KB 2022-08-31/03, art. 1, 233; Inwerkingtreding : 01-10-2022>
(8)<KB 2023-03-13/03, art. 29, 243; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-e7ec5903e267bdeccab0c18c (cited by lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
Art. 17bis.[1 § 1. [4 Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten, bedoeld bij titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen en op voorwaarde dat hun werkgevers hen hebben aangegeven overeenkomstig artikel 7 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]4
§ 2. [5 Worden eveneens aan de toepassing van de wet onttrokken, de studenten die de voorwaarden vervullen bedoeld in § 1 en aan de toepassing van de wet onttrokken werden met toepassing van artikel 17 op voorwaarde dat ze, tijdens hetzelfde kalenderjaar, maximum 190 uren werken in een tewerkstelling bedoeld in artikel 17 en maximum [7 650]7 uren in een tewerkstelling bedoeld in § 1. De driemaandelijkse maxima van artikel 17, § 1, derde lid, zijn van toepassing.]5
§ 3. [4 Bij een overschrijding van het maximum aantal arbeidsuren, zoals gespecifieerd in § 1, zijn de student en de werkgever bij wie hij tewerkgesteld is op het moment van de overschrijding, onderworpen aan de wet vanaf het [7 651e]7 uur van tewerkstelling voor zover de werkgever de student correct heeft aangegeven overeenkomstig artikel 7 van het voornoemde besluit van 5 november 2002.]4]1
[6 § 4. [7 ...]7]6
----------
(1)<KB 2011-09-12/19, art. 1, 151; Inwerkingtreding : 01-01-2012>
(4)<KB 2016-12-13/02, art. 1, 185; Inwerkingtreding : 01-01-2017>
(5)<KB 2021-12-23/09, art. 2, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-12-19/07, art. 1, 237; Inwerkingtreding : 01-01-2023>
(7)<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>
```

### rsz-royal-decree-1969 p-698cba040adab6341618b842 (context by lk-e29db205-87ed-497b-b1dc-45c80714fc41)

```text
Art. 17ter. <KB 1994-04-11/44, art. 1, 055; Inwerkingtreding : 01-01-1994> (§ 1. Aan de toepassing van de wet worden onttrokken de werknemers die tewerkgesteld zijn bij :
1° het aanleggen van hopplanten en het plukken van hop,
2° het plukken van tabak,
3° het kuisen en sorteren van teenwilgen,
en die manuele en occasionele arbeid verrichten voor zover deze tewerkstelling in de loop van een kalenderjaar vijfentwintig arbeidsdagen niet overschrijdt en deze werknemers niet aan de wet onderworpen zijn of geweest zijn om reden van een activiteit in dezelfde sectoren in de loop van datzelfde kalenderjaar, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
De periodes waarin de tewerkstelling zonder onderwerping aan de wet zoals bedoeld in vorig lid kan gebeuren, worden voor ieder van de betrokken sectoren als volgt vastgesteld :
- aanleggen en plukken van hop : respectievelijk vanaf 1 april tot 1 juni en vanaf 25 augustus tot 10 oktober, voor zover deze tewerkstelling in de loop van de eerstgenoemde periode acht arbeidsdagen niet overschrijdt;
- plukken van tabak : vanaf 10 juli tot 10 september;
- kuisen en sorteren van teenwilgen : vanaf 1 januari tot 28 februari en vanaf 5 november tot 31 december.) <KB 1999-02-15/37, art. 1, 080; Inwerkingtreding : 01-04-1999>
§ 2. Van 1 januari 1994 tot 30 juni 1994 worden eveneens onttrokken aan de toepassing van de wet, de werknemers die tewerkgesteld worden bij een werkgever die ressorteert onder het Paritair Comité voor het tuinbouwbedrijf en dit in het kader van een seizoen- of gelegenheidsgebonden piekperiode die vijfentwintig dagen per jaar niet mag overschrijden, evenals hun werkgever.
Deze onttrekking aan onderwerping geldt uitsluitend voor het seizoen- of gelegenheidspersoneel dat niet als regelmatig werknemer in de land- of tuinbouwsector tewerkgesteld is en voor zover de tewerkstelling bij één of meerdere werkgevers die ressorteren onder het Paritair Comité voor het tuinbedrijf per kalenderjaar niet meer bedraagt dan vijfentwintig arbeidsdagen.
De werkgever die zich op deze onttrekking beroept, moet de bij hem in dit verband tewerkgestelde werknemers vermelden in het enig sociaal document in het tuinbouwbedrijf, bedoeld in het koninklijk besluit van 30 december 1991 tot instelling van een enig sociaal document in het tuinbouwbedrijf.
Op eenvoudige aanvraag van de Rijksdienst voor sociale zekerheid aan de werkgever moeten, desgevallend schriftelijk, de gegevens vermeld in het enig sociaal document hem medegedeeld worden.
De werkgever die het enig sociaal document niet of niet volledig bijhoudt voor de bij hem in het raam van dit artikel tewerkgestelde werknemers, verliest het voordeel van de onttrekking.
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9)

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

### rsz-withholding-overview p-66f6339d9ef92c4c4a52dab9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Sociaal luik
Wanneer u de onlinedienst CheckInhoudingsplicht Nieuw venster of de webservice Billretainment consulteert ter verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde mededeling.
Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk gestort worden op de rekening ‘Retenue Sociale Inhoudingen’: BE76 6790 0001 9295; BIC: GEBABEBB.
De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-Box Enterprise of per post een melding van uw inhouding op factuur.
```

### rsz-withholding-overview p-b2539731b4a7b85ab392e8a0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

```text
Fiscaal luik
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering, Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van fiscale schulden kan u terugvinden op de website van de FOD Financiën Nieuw venster. Gebruik de mededeling vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
```

### rsz-withholding-overview p-41e4c0f75b643f196b2721e6 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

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

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### rsz-withholding-billretainment-test-scenarios-v2-1 p-8af355c9f039f379825978e6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e; excerpt; retrieve the complete passage with source.passages)

```text
[... 514 characters before]
g zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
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

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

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

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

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

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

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

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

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

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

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

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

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

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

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

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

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

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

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

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### rsz-withholding-overview p-d8c3fa188694fac07a8deabd (context by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

```text
Sancties
```

### rsz-withholding-overview p-4510cd41d374c3d56a5f88c7 (cited by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Sociaal luik
Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de (onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be Nieuw venster wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht.
Hoofdelijke aansprakelijkheid
De opdrachtgever die voor de bedoelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de bedoelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of van de aannemer is echter beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief btw. Deze is bovendien beperkt tot 65 % van de totale prijs van de werken exclusief btw wanneer de hoofdelijke aansprakelijkheid bedoeld in artikel 402, § 4 van het Wetboek van de inkomstenbelastingen 1992 toegepast is in hoofde van dezelfde opdrachtgever of aannemer.
```

### rsz-withholding-overview p-69258e4b53712e762acc1313 (cited by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Fiscaal luik
administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;
hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant.
Voor meer informatie: MyMinfin Nieuw venster (pagina 'Interactieve diensten').
```

### social-security-act-1969-fr p-d494e57133babfae7c465f8c (context by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071; excerpt; retrieve the complete passage with source.passages)

```text
Est considéré, pour l'application de cette même disposition, comme n'étant pas débiteur auprès d'un Fonds de sécurité d'existence, l'employeur :
- qui ressortit à la commission paritaire de la construction (CP 124);
- pour lequel toutes les données relatives aux rémunérations brutes des travailleurs jusque et y compris l'avant dernier trimestre écoulé sont à disposition de l'Office patronal d'organisation et de contrôle des régimes de sécurité d'existence (OPOC) soit du fait même que ces données sont à disposition via la Banque-carrefour de la sécurité sociale après qu'elles aient été transmises par l'employeur à l'O.N.S.S. via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait que l'employeur, non soumis à la déclaration multifonctionnelle, ait transmis à l'OPOC les déclarations exigées;
- qui n'est pas redevable de plus de 70,00 EUR de cotisations dues dans le régime des timbres fidélité et intempéries.]11
[5 [11 § 3/2.]11 Lorsque le paiement des sommes réclamées auprès d'un sous-traitant en application de la responsabilité solidaire visée au § 3, alinéa 1er et 2, n'a pas ou pas totalement été effectué, [8 le donneur d'ordre,]8 l'entrepreneur visé au § 7, alinéa 1er, ainsi que chaque sous-traitant intervenant sont solidairement responsables de celui-ci.
La responsabilité solidaire s'exerce d'abord dans le chef de l'entrepreneur qui a fait appel au sous-traitant qui n'a pas ou pas totalement payé les sommes exigées de lui en application du § 3, alinéas 1er et 2.
Elle s'exerce ensuite successivement, à l'égard des entrepreneurs intervenant à un stade précédent [8 et en dernier lieu à l'égard du donneur d'ordre]8, lorsque l'entrepreneur visé à l'alinéa précédent s'est abstenu d'acquitter les sommes qui lui sont réclamées, dans les trente jours [6 de l'envoi d'une mise en demeure recommandée]6.]5
§ 4. Le [9 donneur d'ordre]9 qui effectue le paiement de tout ou partie du prix des travaux visés au § 1er, à un entrepreneur qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 p.c. du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
L'entrepreneur qui effectue le paiement de tout ou partie du prix des travaux visés au § 1er, à un sous-traitant qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 p.c. du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
Le cas échéant, les retenues et versements visés au présent paragraphe sont limités au montant des dettes de l'entrepreneur ou sous-traitant au moment du paiement.
Lorsque la retenue et le versement visés au présent paragraphe ont été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, la responsabilité solidaire visée au § 3 n'est pas appliquée.
Lorsque la retenue et le versement visés au présent paragraphe n'ont pas été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, les montants éventuellement versés sont déduits, lors de l'application de la responsabilité solidaire visée au § 3, du montant pour lequel le [9 donneur d'ordre]9 ou l'entrepreneur est rendu responsable.
Lorsque le [9 donneur d'ordre]9 ou l'entrepreneur constate, à l'aide de la banque de données accessible au public, qui est créée par l'Office national de sécurité sociale et qui a force probante pour l'application des §§ 3 et 4, qu'il est dans l'obligation de faire des retenues sur les factures présentées par son cocontractant, et que le montant de la facture qui lui est présentée est supérieur ou égal à 7 143,00 euros, il invite son cocontractant à lui produire une attestation établissant le montant de sa dette en cotisations, majorations de cotisations, sanctions civiles, intérêts de retard et frais judiciaires. L'attestation en question tient compte de la dette à la date du jour à laquelle elle est établie. Le Roi détermine la durée de validité de ladite attestation. Si son cocontractant affirme que les dettes sont supérieures aux retenues à effectuer ou ne lui produit pas l'attestation en question dans le mois de la demande, le [9 donneur d'ordre]9 ou l'entrepreneur retient et verse à l'Office national précité 35 p.c. du montant de la facture.
Le Roi peut adapter le montant de 7 143 euros visé à l'alinéa précédent.
Lorsque l'entrepreneur est un employeur non établi en Belgique, qui n'a pas de dettes sociales en Belgique et dont tous les travailleurs sont en possession d'un certificat de détachement valable, les retenues, visées au présent paragraphe, ne s'appliquent pas au paiement qui lui est dû.
Le Roi détermine le contenu et les conditions et modalités d'envoi des renseignements que doivent fournir les personnes visées au présent paragraphe à l'Office national précité.
Le Roi fixe les modalités selon lesquelles l'Office national précité répartit les montants versés en application des alinéas 1er et 2, afin de payer à l'Office national ou à un Fonds de sécurité d'existence au sens de la loi du 7 janvier 1958 concernant les Fonds de sécurité d'existence, les cotisations, les majorations de cotisations, les sanctions civiles, les intérêts de retard et les frais judiciaires dus par le cocontractant à quelque stade que ce soit.
Le Roi détermine le délai dans lequel ce montant peut être imputé, ainsi que les modalités de remboursement ou d'affectation du solde éventuel.
Le Roi détermine le délai dans lequel le cocontractant récupère le montant versé dans la mesure où les versements dépasseraient le montant des dettes.
§ 5. [9 Le]9 [9 donneur d'ordre]9 qui n'a pas effectué le versement visé au § 4, alinéa 1er, est redevab
[... 101 more characters]
```

### social-security-act-1969-fr p-22bc64a23a8a803ded8ca268 (cited by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071)

```text
[9 L']9 entrepreneur qui n'a pas effectué le versement visé au § 4, alinéa 2, est redevable à l'Office national précité, outre le montant à verser, d'une majoration égale au montant à payer.
[13 Le donneur d'ordre visé au premier alinéa ou l'entrepreneur visé au deuxième alinéa peut faire part de ses moyens de défense dans les trente jours de la notification de la décision.
L'Office national de sécurité sociale peut, sur la base des éléments du dossier, accorder une réduction jusqu'à 20 pourcent du montant originel de la majoration appliquée.
L'Office national de sécurité sociale peut accorder une exonération totale de la majoration en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.]13
§ 6. Les associés d'une société momentanée, d'une société interne ou d'une société de droit commun sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société de droit commun est redevable en exécution de cet article.
§ 7. Avant de commencer les travaux, l'entrepreneur, à qui le [9 donneur d'ordre]9 a fait appel, doit communiquer, selon les modalités à fixer par le Roi, à l'Office national précité toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le [9 donneur d'ordre]9 et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si au cours de l'exécution des travaux d'autres sous-traitants interviennent, cet entrepreneur doit, au préalable, en avertir l'Office national précité.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes necessaires destinées à l'Office national précité telles que définies par le Roi.
[1 L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.]1
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité [1 ...]1.
[7 Pour l'application du présent paragraphe, est assimilé à l'entrepreneur :
a) tout entrepreneur qui est son propre [9 donneur d'ordre]9, c'est-à-dire qui effectue ou fait effectuer pour son propre compte des travaux visés au § 1er, 1°, a), afin d'aliéner ensuite en tout ou en partie ce bien immobilier;
b) tout entrepreneur [14 à l'exception de l'Etat, des établissements d'utilité public fédéraux, des Régions, des Communautés, des provinces, des communes, et des institutions publiques de sécurité sociale et d'autres personnes morales de droit public qui n'exercent aucune activité économique,]14 qui effectue pour son propre compte des travaux visés au § 1er, 1°, a) [14 , à l'exception des activités de nettoyage et/ou d'entretien au sens de l'article 1er, § 1er, alinéa 6, de l'arrêté royal du 9 février 1971 instituant certaines commissions paritaires et fixant leur dénomination et leur compétence, qui constituent aussi un travail immobilier au sens de l'article 19, § 2, 2°, troisième alinéa, du Code de la taxe sur la valeur ajoutée]14;
c) pour les travaux visés au § 1er, 1°, b), la personne qui doit faire une déclaration préalable en vue de protéger la sécurité et la santé des travailleurs en vertu de la loi précitée du 4 août 1996.]7
L'Office national précité met une copie électronique des déclarations reçues à la disposition du service compétent du Service public fédéral des Finances.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'[2 article 16, 1°, du Code pénal social]2, qui le demandent.
§ 8. L'entrepreneur ou celui qui y est assimilé qui ne se conforme pas aux obligations du § 7, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 p.c. du montant total des travaux, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarés à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa suivant.
Le sous-traitant qui ne se conforme pas aux dispositions du § 7, alinéa 2, est redevable à l'Office national d'une somme égale à 5 p.c. du montant total des travaux, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitants.
[1 ...]1
§ 9. [7 Le Roi peut limiter l'application des §§ 7 et 8 aux travaux dont le montant total dépasse une limite qu'Il détermine et pour lesquels il n'a pas été fait appel à un sous-traitant.
```

### social-security-act-1969-fr p-4e3441964cd608d79c95acdb (context by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071)

```text
De même le Roi peut limiter l'application des §§ 7 et 8 aux travaux dont le montant total dépasse une limite qu'Il détermine et pour lesquels il a été fait appel à un seul sous-traitant.
Les limitations visées aux alinéas 1er et 2 ne sont pas d'application pour les travaux visés au § 1er, 1°, b), qui doivent faire l'objet d'une déclaration préalable en vue de protéger la sécurité et la santé des travailleurs en vertu de la loi précitée du 4 août 1996.
Le Roi peut déterminer sous quelles conditions la somme due en vertu du § 8 peut être réduite ou l'exonération du paiement de la somme peut être accordée.]7 [9 Le recours contre la décision concernant la réduction ou l'exonération doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.]9
§ 10. Le présent article n'est pas applicable au [9 donneur d'ordre]9-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1798 du Code Civil [3 ...]3.
----------
(1)<L 2009-12-23/04, art. 67, 039; En vigueur : 01-04-2014, voir AR 2014-02-11/05, art. 18, L1>
(2)<L 2010-06-06/06, art. 51, 041; En vigueur : 01-07-2011>
(3)<L 2013-05-27/15, art. 47, 047; En vigueur : 01-08-2013>
(4)<L 2011-11-07/02, art. 19, 043; En vigueur : 01-09-2012>
(5)<L 2012-03-29/08, art. 61, 044; En vigueur : 16-04-2012>
(6)<L 2012-12-27/06, art. 38, 046; En vigueur : 10-01-2013>
(7)<L 2013-12-08/07, art. 2, 049; En vigueur : 01-01-2014>
(8)<L 2015-08-10/03, art. 18, 057; En vigueur : 28-08-2015>
(9)<L 2015-07-20/13, art. 7, 058; En vigueur : 01-09-2015; voir aussi L 2015-07-20/13, art. 9>
(10)<L 2016-12-01/22, art. 3, 065; En vigueur : 01-01-2017>
(11)<L 2018-12-21/49, art. 45, 072; En vigueur : 01-04-2019>
(12)<L 2019-04-13/09, art. 125, 075; En vigueur : 01-01-2020>
(13)<L 2022-02-28/04, art. 20, 081; En vigueur : 12-11-2020>
(14)<L 2024-05-15/19, art. 205, 092; En vigueur : 01-04-2022>
```

### rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266 (context by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071)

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

### rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c (cited by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071)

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

### rsz-withholding-contractors-clients-notice p-4d540439c55de1e1be1a926c (context by lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071)

```text
schulden van zijn medecontractant.
• De aannemer die voor de bedoelde werken (activiteiten vermeld in bijlagen) een beroep
doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten
van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden
van zijn medecontractant.
• De hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of van de aannemer is
echter beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of
onderaannemer exclusief btw. Deze is bovendien beperkt tot 65 % van de totale prijs van
de werken exclusief btw, wanneer de hoofdelijke aansprakelijkheid bedoeld in artikel 402,
```

### rsz-withholding-overview p-1142618fc5f8ec7f8ab0642e (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Contact
Heeft u verder nog vragen inzake de inhouding op factuur, dan kan u de FAQ op deze website raadplegen of contact opnemen met de verschillende organisaties. U vindt hun contactgegevens hieronder.
```

### income-tax-code-art-393 p-b55a2e2c2d639a2d1ab69421 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 1. De ambtenaren van de administratie van de Federale Overheidsdienst Financiën belast met de vestiging van de inkomstenbelastingen gaan na of de inhoudings- en stortingsplicht bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen wordt nageleefd door de opdrachtgever en de aannemer.
```

### income-tax-code-art-393 p-356c3025394cc8e9456234bb (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 2. Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder.
De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd.
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-c321c4a3656fc2aa98f03ac8 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-1155ca601a8191ea7a48d4f6 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid.
```

### recovery-code-art-54 p-f0ba965b5ddf336a82b0af03 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
Zij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging.
```

### recovery-code-art-54 p-d22328da3ac76e998785adc9 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### income-tax-decree-art-210 p-5517aa0011f42106a332a01e (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Art. 210 treedt in werking op 01.01.2020 (art. 38 en 44, KB 09.12.2019 - B.S. 16.12.2019; Numac: 2019042701​)
Wanneer de in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen opgelegde storting niet is verricht, wordt de in artikel 393 van het Wetboek van de inkomstenbelastingen 1992 bedoelde administratieve boete, voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had, en dat die aannemer op het ogenblik van de vaststelling van de overtreding:
1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;
2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd.​
```

### recovery-code-art-53 p-efde5a5d86f4272bc982dfee (context by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

```text
Art. 53 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-53 p-8e32324d6420a081a27645cc (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-ac6abf37-43f5-46e0-8ab2-c676aa24bb50)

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

### recovery-code-art-54 p-1f5aee173bfe0139abf7b3ce (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Artikel 54, Wetboek Invordering
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (context by lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### rsz-withholding-overview p-f4cb9a08f36715be585e07a5 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Toepassingsgebieden
De reglementering inzake de verplichting tot inhouding op factuur voor sociale en fiscale schulden heeft betrekking op:
werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;
de levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en
werken in de vleessector.
Juridische bronnen:
Art.30bis/ter van de wet van 27 juni 1969;
```

### rsz-withholding-faq-invoice p-7cd56ef9fff3f91ac7a313ec (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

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

### rsz-withholding-contractors-clients-notice p-f65e2c724b361ed10522c2c9 (context by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
art. 30bis (L27/06/1969) :
• De uitvoering, voor een opdrachtgever (bouwheer), van activiteiten beoogd bij artikel 20, § 2 van het
koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de
belasting over de toegevoegde waarde (zie bijlage 1), hetzij elk onroerend werk.
• Voor de toepassing van de §§ 7 tot 9 van art. 30bis, de “andere werken die het voorwerp moeten zijn
van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid
van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk". Het begrip “andere werken” betreft gevaarlijke werken in niet-
onroerende staat. Ook al moeten ze gemeld worden via de informaticatoepassing die de RSZ ter
beschikking stelt, toch zijn ze als dusdanig niet het voorwerp van inhoudingen op facturen of van de
hoofdelijke aansprakelijkheid.1
• De levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje van het
koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de
bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden
ervan.
• Een aantal activiteiten uit de land- , tuin- en bosbouw worden expliciet uitgesloten van het
toepassingsgebied.2
```

### rsz-withholding-contractors-clients-notice p-f95d6ca468b7c394cc827a0a (cited by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
art. 30ter (L27/06/1969):
• KB van 27/12/2007 zoals gewijzigd bij het KB van 17/07/2013: de uitvoering, voor een opdrachtgever,
van activiteiten en diensten beschreven in het koninklijk besluit van 7 november 1983 houdende
oprichting van het Paritair Comité voor de bewakingsdiensten.
• KB van 27/12/2007 zoals gewijzigd bij het KB van 22/10/2013: de uitvoering voor een opdrachtgever met
activiteiten in de vleessector in de uitsnijderijen, activiteiten i.v.m. vleesbereidingen en vleesproducten,
het slachten van hoefdieren, gevogelte en konijnen.
2. Opdrachtgever
Onder opdrachtgever dient te worden verstaan eenieder die opdracht geeft om tegen een prijs
werkzaamheden uit te voeren of te laten uitvoeren; in het algemeen valt de opdrachtgever die als
natuurlijke persoon uitsluitend voor privédoeleinden handelt noch onder de bepalingen van artikel 30bis
noch onder de bepalingen van artikel 30ter.
1 Wet van 8 december 2013 (BS van 20/12/2013).
2 Artikel 30bis van de Wet van 27 juni 1969, zoals gewijzigd bij artikel 45 van de Wet houdende diverse bepalingen inzake sociale zaken van 21 december 2018
(B.S. 17/01/2019): “(…) met uitzondering van de volgende werkzaamheden: 1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende
zaden; 2) teelt van rijst; 3) teelt van groenten, meloenen en wortel- en knolgewassen; 4) teelt van suikerriet; 5) teelt van tabak; 6) teelt van vezelgewassen; 7)
teelt van bloemen; 8) teelt van andere eenjarige gewassen; 9) teelt van druiven; 10) teelt van tropisch en subtropisch fruit; 11) teelt van citrusvruchten; 12) teelt
van pit- en steenvruchten; 13) teelt van andere boomvruchten, kleinfruit en noten; 14) teelt van oliehoudende vruchten; 15) teelt van gewassen bestemd voor
de vervaardiging van dranken; 16) teelt van specerijgewassen en van aromatische en medicinale gewassen; 17) teelt van andere meerjarige gewassen; 18)
boomkwekerijen, met uitzondering van bosboomkwekerijen; 19) overige plantenvermeerdering; 20) ondersteunende activiteiten in verband met de teelt van
```

### rsz-withholding-contractors-clients-notice p-5db32d1792ae9049d88c4cdb (context by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
gewassen; 21) voorbereiden van landbouwvelden; 22) opzetten van een teelt; 23) besproeien van gewassen ook vanuit de lucht; 24) snoeien van fruitbomen
en van wijnstokken; 25) overplanten van rijst en uitdunnen van bieten; 26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel; 27)
ongediertebestrijding (ook konijnen) met betrekking tot de landbouw; 28) exploitatie van irrigatiesystemen voor de landbouw; 29) bosbouw en andere
bosbouwactiviteiten; 30) exploitatie van bossen; 31) verzamelen van in het wild groeiende producten met uitzondering van hout; 32) ondersteunende diensten
in verband met de bosbouw; 33) landschapsverzorging.”
1
3. Aannemer
Onder aannemer dient te worden verstaan:
a. eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een
opdrachtgever; het komt aan deze aannemer toe om de werkmeldingen te doen.
De Wet van 8 december 2013 (MB 20/12/2013) preciseert het volgende:
"wordt met de aannemer gelijkgesteld:
• Iedere aannemer die zijn eigen opdrachtgever is, m.a.w. die voor eigen rekening geviseerde werken
(werken in onroerende staat) zelf uitvoert of laat uitvoeren om daarna dat onroerend goed geheel of
gedeeltelijk te vervreemden;
• Iedere aannemer3 (uitgezonderd de Staat, federale instellingen van openbaar nut, de Gewesten, de
Gemeenschappen, de Provincies, de Gemeenten, de openbare instellingen voor sociale zekerheid en
andere publiekrechtelijke rechtspersonen die geen economische activiteit uitoefenen) die voor eigen
rekening geviseerde werken uitvoert, zoals bedoeld in § 1, 1°, a) met uitzondering van schoonmaak-
en/of onderhoudsactiviteiten in de zin van artikel 1, § 1, lid 6, van het koninklijk besluit van 9 februari
```

### rsz-withholding-contractors-clients-notice p-33970e9d69e24ef0ef666a39 (cited by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
1971.
b. voor wat de inhoudingen op facturen betreft, is het tevens elke onderaannemer ten opzichte van de
volgende onderaannemers.
4. Onderaannemer
Onder onderaannemer dient te worden verstaan eenieder die zich ertoe verbindt om, hetzij rechtstreeks,
hetzij onrechtstreeks, in eender welk stadium, tegen een prijs het aan de aannemer toevertrouwde werk of
een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
II. Verplichting tot melding van werken
1. Principes
De aannemer, op wie de opdrachtgever een beroep heeft gedaan, moet alvorens alle bedoelde werken
aan te vatten aan de Rijksdienst voor Sociale Zekerheid (RSZ), alle inlichtingen verstrekken die nodig zijn om
de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in eender
welk stadium, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere
onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de RSZ hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer,
voorafgaandelijk de aannemer hiervan schriftelijk in kennis stellen.
De werkmeldingen moeten elektronisch gebeuren.
Voor de sectoren die door artikel 30ter geïntegreerd werden (bewaking en/of toezicht en vlees), moeten
alle overeenkomsten/werken die onder het toepassingsgebied vallen, gemeld worden (ongeacht het
bedrag).
```

### rsz-withholding-contractors-clients-notice p-c64116fc750852c466d7bd44 (context by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Uitzondering voor art. 30bis: Vanaf 1 januari 2014 is de verplichting om de werken te melden niet van
toepassing op de aannemers die geen beroep doen op een onderaannemer, voor de werken die aan hen
zijn toevertrouwd en waarvoor het totale bedrag (exclusief btw) lager is dan 30.000,00 euro. Deze
verplichting is ook niet van toepassing op de aannemers die een beroep doen op één en slechts één
onderaannemer, voor werken waarvan het bedrag (exclusief btw) lager ligt dan 5.000,00 euro.
2. Correcte inlichtingen
Datum van einde van de werken: de datum waarop de aanwezigheid van aannemers en eventuele
onderaannemers op de werf niet langer gerechtvaardigd is. De bestelde werkzaamheden zijn beëindigd,
op de werf is er geen reden meer voor de aanwezigheid van het materiaal en de werknemers van de
betrokken aannemer(s), en de werf is opgeruimd.
Datum van begin van de tussenkomst van een onderaannemer: de datum waarop deze voor het eerst
fysiek aanwezig is op de werkplaats om de uitvoering van het contract met de aannemer aan te vatten.
Datum van einde van de tussenkomst van een onderaannemer: datum waarop de aanwezigheid van deze
onderaannemer niet langer gerechtvaardigd is op de werkplaats. De bestelde werkzaamheden zijn
beëindigd, op de werf is er geen reden meer voor de aanwezigheid van het materiaal en de werknemers
van de betrokken onderaannemer(s), en de werf is opgeruimd.
3 15 mei 2024 – Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen (1)
2
3. Praktische bepalingen
Het is belangrijk om er steeds rekening mee te houden dat niet alleen diegene die werken uitvoert, maar
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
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
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (cited by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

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

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-b93fb53b5a53c168e799bf4d (context by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. De opdrachtgever die de storting bedoeld in § 4, eerste lid, niet verricht heeft, is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag.
De aannemer die de storting bedoeld in § 4, tweede lid, niet verricht heeft, is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
[7 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]7
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. In de sectoren en voor de activiteiten bepaald door de Koning moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, alvorens de activiteiten aan te vatten, volgens de door de Koning bepaalde modaliteiten aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de activiteiten te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de activiteiten andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. [4 Wanneer de Koning gebruik heeft gemaakt van de delegatie als bedoeld in § 1, 2°, rust de verplichting tot melding op de met de opdrachtgever gelijkgestelde aannemer.]4
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde dienst van de Federale Overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 9. De Koning kan de toepassing van de §§ 7 en 8 beperken tot de activiteiten waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijgesteld. [3 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]3
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde activiteiten uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering of een procedure van gerechtelijke reorganisatie.]1
```

### social-security-act-1969 p-8c9f78a1be2ed37592eeb856 (cited by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
----------
(1)<Hersteld bij W 2012-03-29/08, art. 62, 044; Inwerkingtreding : 16-04-2012>
(2)<W 2012-12-27/06, art. 39, 046; Inwerkingtreding : 10-01-2013>
(3)<W 2015-07-20/13, art. 8, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(4)<W 2015-11-16/05, art. 39, 059; Inwerkingtreding : 01-07-2015>
(5)<W 2018-12-21/49, art. 46, 072; Inwerkingtreding : 01-04-2019>
(6)<W 2019-04-13/09, art. 126, 075; Inwerkingtreding : 01-01-2020>
(7)<W 2022-02-28/04, art. 21, 081; Inwerkingtreding : 12-11-2020>
```

### social-security-act-1969 p-be8ae4754fdba27d0e122e9f (context by lk-1f4813a4-8299-4f50-bc48-7816f878108e)

```text
Art. 30quater. <W 1990-12-29/30, art. 14, 006; Inwerkingtreding : onbepaald > § 1. Onverminderd de verplichtingen die door deze wet worden opgelegd aan elke werkgever, is de persoon die, met het oog op het ontsnappen aan de sociale zekerheidswetgeving voor werknemers, in de hoedanigheid van werkend vennoot van een coöperatieve vennootschap ten onrechte is toegetreden tot het sociaal statuut der zelfstandigen ingericht door het koninklijk besluit nr. 38 van 27 juli 1967, hoofdelijk aansprakelijk voor de betaling van het werknemersaandeel in de sociale-zekerheidsbijdragen, verhoogd met de bijdrageopslagen en de intresten die betrekking hebben op de door hem uitgeoefende activiteiten vanaf de toetreding tot het voormeld sociaal statuut voor zelfstandigen.
§ 2. De Koning kan bepaalde categorieën van personen uitsluiten uit het toepassingsgebied van § 1.
§ 3. De Koning bepaalt de datum van inwerkingtreding van deze bepaling.
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### rsvz-withholding p-5f368046fac871b02eed15f9 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Webservice Inhoudingsplicht
Wil je de beslissingen over de inhoudingsplicht voor sociale schulden voor een reeks ondernemingen nagaan? Dan bestaat er een beveiligde webservice Billretainment. Met die webservice kan je ook de betalingen voorbereiden als er een inhouding op een factuur van toepassing is.
Meer informatie?
Mail dan naar mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### rsvz-withholding p-cad576cd9653848a9dc1675c (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Zijn er sancties als je de inhoudingsplicht niet naleeft?
Het RSVZ staat in voor het toezicht op de naleving van deze nieuwe verplichting.
Bij niet-naleving van de inhoudingsplicht, kan een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur opgelegd worden aan de opdrachtgever, aannemer of onderaannemer die de inhouding niet heeft toegepast op de factuur, met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren).
Deze boete kan er voor zorgen dat je onderneming in het rood verschijnt op de website www.checkinhoudingsplicht.be.
```

### rsvz-withholding p-58f81968a90bdee165ffc20f (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Wat moet ik doen als mijn medecontractant al sociale schulden heeft bij de RSZ en/of fiscale schulden bij de FOD Financiën?
Een onderneming kan niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen aangeduid worden, indien zij al gelijktijdig is aangeduid als schuldenaar van sociale schulden ten aanzien van de RSZ en/of de fondsen (PDOK/FBZB) en fiscale schulden bij de FOD Financiën.
Als er al een inhoudingsplicht verschuldigd is bij de RSZ en bij de FOD Financiën, dan zal de inhoudingsplicht in het sociaal statuut van de zelfstandigen niet toegepast worden. Je kan in dat geval het ingehouden bedrag van de factuur enkel overmaken aan de RSZ en aan de FOD Financiën.
Opgelet! Als je medecontractant niet langer in het rood verschijnt voor de inhoudingsplicht bij de RSZ en/of bij de FOD FIN, dan kan de inhoudingsplicht in het sociaal statuut van de zelfstandigen worden geactiveerd.
```

### dlpa-withholding-self-employed-2026-10-01 p-234261845802ecc2b5a7d0f5 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
bedragen verschuldigd in de hoedanigheid van ‘hoofdelijke aansprakelijke’;
de jaarlijkse forfaitaire bijdrage (evenals de aanhorigheden die de vennootschap verschuldigd is).
Uitzonderingen op de inhoudingsplicht
De inhoudingsplicht voor sociale bijdrageschulden in het sociaal statuut van zelfstandigen is niet van toepassing in een aantal gevallen:
de opdrachtgever is een particulier;
de betalingstermijn voor de sociale bijdragen is nog niet verstreken;
er werd een afbetalingsplan afgesloten dat correct wordt nageleefd;
de betrokken bedragen worden betwist voor de rechtbank;
er zijn eveneens RSZ-schulden of fiscale schulden vastgesteld, in welk geval de hierboven vermelde percentages van toepassing zijn.
Bedrag van de inhouding
Als er wordt vastgesteld dat een (onder)aannemer een sociale bijdrageschuld heeft boven een bepaalde drempel (voor 2026 vastgesteld op 2.647,00 EUR), dan wordt 15% van het factuurbedrag, excl. btw, ingehouden en doorgestort aan het RSVZ.
Heeft de (onder)aannemer daarnaast ook schulden bij de RSZ of de fiscus, dan gelden afwijkende percentages. Onderstaand overzicht geeft de toepasselijke regels weer:
Opgelet: een onderneming zal niet als schuldenaar van sociale bijdrageschulden (RSVZ) in het sociaal statuut van zelfstandigen worden aangeduid als de onderneming al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ én als schuldenaar van fiscale schulden bij de FOD Financiën.
De totale inhouding op de factuur (alle stelsels samen) kan aldus nooit meer bedragen dan 50% van het factuurbedrag (excl. BTW).
Controle van de inhoudingsplicht
Voorafgaand aan de betaling van een factuur, dient te worden nagegaan of er een inhouding op de factuur van de (onder)aannemer moet worden uitgevoerd.
Dat kan via de webapplicatie www.checkinhoudingsplicht.be door het ondernemingsnummer of de identificatiegegevens van de (buitenlandse) (onder)aannemer in te voeren.
De (onder)aannemer wordt vervolgens aangeduid met een groene dan wel een rode status.
Een groene status betekent dat er geen inhouding vereist is. Bij een rode status berekent de webapplicatie automatisch het toepasselijke percentage en worden het rekeningnummer en de mededeling voor de doorstorting meegedeeld.
Opgelet: het is steeds belangrijk eerst de inhouding door te storten en pas nadien het saldo van de factuur te betalen aan de (onder)aannemer. Wanneer geen inhouding vereist is, kan een controleattest worden gedownload en als bewijs worden bewaard, op voorwaarde dat de factuur wordt betaald vóór het verstrijken van de geldigheidsduur ervan.
```

### dlpa-withholding-self-employed-2026-10-01 p-7c1d5dff22339172a4742dfb (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Sancties bij niet-naleving van de inhoudingsplicht
Wie de inhoudingsplicht niet naleeft, riskeert een administratieve geldboete gelijk aan 15% van het factuurbedrag, met een wettelijk plafond (voor 2026 vastgesteld op 10.578,23 EUR). Bij herhaalde niet-naleving wordt deze geldboete verdubbeld, ditmaal zonder wettelijk plafond. Behoort de opdrachtgever zelf tot de bouw- of schoonmaaksector en blijft de opgelegde boete onbetaald, dan kan hij op zijn beurt met een rode status op de webapplicatie worden geconfronteerd.
Daarnaast kan een opdrachtgever die de inhoudingsplicht niet toepast, mee verantwoordelijk worden gesteld voor de schulden van de betrokken (onder)aannemer.
Inwerkingtreding
De invoering van de nieuwe inhoudingsplicht voor sociale bijdrageschulden bij het RSVZ was oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld en zal uiteindelijk vanaf 1 oktober 2026 in werking treden: vanaf die datum wordt het systeem operationeel en verstuurt het RSVZ de eerste aanmaningsbrieven. De eerste effectieve inhoudingen op facturen kunnen worden toegepast vanaf 30 oktober 2026.
Professionele opdrachtgevers en aannemers doen er goed aan zich tijdig voor te bereiden op de nieuwe bepalingen, aangezien deze een aangepaste werkwijze en bijkomende controlemaatregelen zullen vereisen ten aanzien van hun (onder)aannemers.
Wil je weten welke concrete gevolgen dit heeft voor jouw onderneming? Neem contact op met ons team.
DELEN:
Contactpersonen
Matthias Dhaene
Marjoline Muylle
Schrijf u hier in op onze nieuwsbrief
```

### dlpa-withholding-self-employed-2026-10-01 p-abdb076a6b6c468fc4aefdd8 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Recent nieuws
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

