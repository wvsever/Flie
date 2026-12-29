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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 }
]
```

## lk-de593022-dac8-4286-97ca-44c8d7b64efb

- inputSha256: `98bdd920038a9543670a5024af10dea32d555269f95a03bea42c1edfef1e64e9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-7797da723d6d5eb727650178 (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (cited), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","kind":"deadline","title":"Student contract copy to the designated official within seven days unless the data were declared to social security; consequences of a missing contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"<W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen,","id":"e8"}],"actor":{"text":"Employer of a student.","evidenceIds":["e1"]},"action":{"text":"Sends a copy of the contract and the receipt for the work rules to the official designated by the King within seven days after work starts.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Exempt if the employer communicated the data set by the King under art. 38 of the Act of 26 July 1996 to the social-security collecting institution.","evidenceIds":["e2"]}],"timing":[{"text":"Within seven days after the start of the contract.","evidenceIds":["e1"]}],"quantities":[{"text":"No written contract, or missing start/end dates or working schedule: the employer is bound as under an indefinite contract, unless it proves the missing schedule caused no harm.","evidenceIds":["e4","e5"]},{"text":"Version of the first paragraph of article 126 tied to the social-security declaration: where there is no writing under articles 123 and 124, or the data set by the King were not communicated to the social-security collecting institution, the student may end the contract at any time without notice or indemnity; this version's entry into force is marked 'onbepaald'.","evidenceIds":["e3","e6","e8"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 125 and 126. Which data the King set under art. 38 of the 1996 Act (Dimona) was not read; the archived first paragraph of art. 126 has an undetermined entry into force.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The duty to send the copy of the receipt for the work rules together with the contract is quoted separately (e7).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-e0ee7ef8-7827-41a5-baa3-666cf6022180

- inputSha256: `11b331af9e5b189050876cdeb7a2a9fe3ab80a61e996fda534535c859fbcc47e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (context), employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (cited), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0ee7ef8-7827-41a5-baa3-666cf6022180","kind":"deadline","title":"White-collar economic suspension: registered notice to the RVA unemployment office at least fourteen days before first use, copy to works council","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-25e94b8840417e58ae3334f7","quote":"Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-25e94b8840417e58ae3334f7","quote":"De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-25e94b8840417e58ae3334f7","quote":"Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-25e94b8840417e58ae3334f7","quote":"<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer intending to apply article 77/4 to white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Notifies the ministerial-model form by registered letter to the RVA unemployment office where the undertaking is established, proving it meets article 77/1.","evidenceIds":["e1"]},"conditions":[{"text":"When relying on the turnover/production criterion, attaches the VAT returns of the quarters concerned.","evidenceIds":["e3"]}],"timing":[{"text":"At least fourteen days before article 77/4 can be applied.","evidenceIds":["e1"]},{"text":"Same day: copy to the works council or, failing that, the union delegation.","evidenceIds":["e2"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/3. Flie must not claim this notice was sent or accepted; any filing is the employer's or its social secretariat's act. Current RVA form and electronic channel not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0

- inputSha256: `709aa85cb8201c0ca74acb692cc91095a4846453ebf9fb22f6cae7a372f850b8`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-6f52595bd97801c2af40b214 (cited), rva-infoblad-e21-construction-economic/p-01cf067b73faa0c2a08d2e3b (cited), rva-infoblad-e21-construction-economic/p-ee2db0e5cc7af81b70ab3567 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-24ff689884090c6293b2da58 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-c3624729bfc897cf1b9fdc2a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-e1284fecd2c3c20e13fb78f6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-f43e47e11619447b8acc12d6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-6ae2e016edb0232bc65faaac (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-infoblad-e21-construction-economic/p-c36f097ca6fb5f13213b3db0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0","kind":"financial","title":"Act of 3 July 1978 art. 51, § 7, third paragraph, with royal decree of 3 May 1999 art. 1: an employer that does not make the monthly electronic communication of the first day of actual economic suspension must pay the normal wage for the days actually suspended (seven days normal wage, then normal wage capped at the unemployment-benefit wage ceiling); if it communicates late, that is after the time limit of art. 1ter of the royal decree of 14 November 2011 (first day of actual suspension or the next working day), only for the period before the communication; RVA E21's limit to the current month and its late-communication start date are guidance","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*)."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e7","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-4d16087473c60ef80c6e9091","quote":"Laatste update : 1.09.2026"},{"id":"e8","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e9","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-e1284fecd2c3c20e13fb78f6","quote":"Laatste update : 01.02.2025"},{"id":"e10","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-f43e47e11619447b8acc12d6","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand"},{"id":"e11","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e12","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."},{"id":"e15","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e17","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht"},{"id":"e20","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51,"},{"id":"e21","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e22","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e23","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1"},{"id":"e25","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling."},{"id":"e26","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA."},{"id":"e27","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*)."},{"id":"e28","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen."},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."}],"actor":{"text":"Employer (including a PC 124 construction employer) that does not make, or makes late, the monthly electronic communication to the RVA of the first day of actual suspension of a manual worker's contract for economic reasons required by art. 51, § 3quater, first paragraph, of the Act.","evidenceIds":["e5","e6"]},"action":{"text":"Must pay the worker the normal wage for the days on which the contract is actually suspended under art. 51; where the communication is made late, this applies only to the period before the communication.","evidenceIds":["e6","e13","e29"]},"conditions":[{"text":"The § 3quater duty: the employer must communicate the first day of actual suspension under art. 51 in each calendar month immediately and electronically to the RVA; the King sets the details and the conditions under which a registered letter or a fax may replace the electronic communication.","evidenceIds":["e5","e19"]},{"text":"Time limit set by the King (royal decree of 14 November 2011, art. 1ter, first paragraph, wording in force from 23 March 2014): the § 3quater communication must be made on the first day of actual suspension for economic reasons in each calendar month or on the working day that follows it, or, if the employer knows for certain that the contract will actually be suspended, at the earliest on the fifth working day before that first day. A communication made after the working day following the first day of actual suspension does not meet the time limit and is, on this record's reading, the late communication to which § 7, third paragraph, applies.","evidenceIds":["e20","e21","e5","e19"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): a premature communication counts as none and must be cancelled if sent by mistake; the decree only permits cancellation (royal decree of 14 November 2011, art. 1ter, third paragraph).","evidenceIds":["e4","e17"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the wage is due from the first day of actual suspension until the end of the current month.","evidenceIds":["e1"]}],"exceptions":[{"text":"The employer is exempt from the monthly communication if, during the calendar month, a communication was already made for the worker concerned under art. 49, § 2, first paragraph, or art. 50, third paragraph (§ 3quater, last paragraph). On this record's reading, an exempt employer does not fail to comply with § 3quater for that month, so the § 7, third-paragraph wage duty does not arise from the absence of a separate communication; no text says so expressly.","evidenceIds":["e18"]}],"timing":[{"text":"The duty arises for each calendar month in which the first-day communication is not made, as the communication is due in each calendar month; leaflet E21 (guidance) says the same.","evidenceIds":["e5","e3"]},{"text":"§ 3quater and the § 7, third-paragraph sanction were introduced by art. 125 of the Act of 26 March 1999, in force 1 January 1999 per the archived annotation; the current first paragraph of § 3quater (immediate electronic communication, details set by the King) results from art. 12 of the Act of 22 June 2012, in force 1 October 2012 (royal decree of 20 September 2012, art. 7, 1°, per the archived annotation). Art. 1ter of the royal decree of 14 November 2011 was inserted by the royal decree of 20 September 2012 (in force 1 October 2012) and its first paragraph replaced by the royal decree of 3 February 2014 (in force 23 March 2014). The royal decree of 3 May 1999 defining the normal wage is in force from 1 October 1999 (art. 3).","evidenceIds":["e16","e24","e22","e23","e15"]},{"text":"RVA practice for a late communication, guidance only (leaflet E21, INSTRUCTION, update of 18 March 2025; not law): the RVA accepts the temporary unemployment from the working day before the sending, and the leaflet tells the employer to pay wage from the first day of actual suspension up to the day before that accepted start, the first 7 days at normal wage and the following days at a capped wage. The Act's wage duty runs for 'the period before the communication', so the two counts differ by the day before the sending. That difference is conflict 37 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, recorded there as documentation only. The default is the Act's wording; no executable wage-start calculation follows from this record.","evidenceIds":["e25","e26","e27","e29","e21"]}],"quantities":[{"text":"Normal wage for this purpose, as the King defines it (royal decree of 3 May 1999, art. 1): the normal wage under art. 56 of the Act for seven days from the first day of actual suspension, then, for the days actually suspended, the normal wage capped at the ceiling up to which wages count for calculating unemployment benefits.","evidenceIds":["e14","e11","e12"]},{"text":"RVA guidance (leaflet E21, not law): normal wage for the first 7 days, then a capped wage for the remaining unemployment days limited to the current month.","evidenceIds":["e2"]},{"text":"Guidance figures only, not law and not for calculation: RVA sheet T66 gives the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026; EUR 3,432.38 in its version of 1 February 2025); leaflet E21 gives the capped wage after a late communication as EUR 3,500.99 a month, a figure matching neither T66 version and of unknown source. The binding ceiling is the one used under the unemployment regulations; its authoritative indexed amount was not verified here.","evidenceIds":["e7","e8","e9","e10","e28"]}],"limitations":["Binding text leads: art. 51, § 3quater, first paragraph, and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, Justel consolidated text updated to 15 June 2026) and art. 1 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03). RVA/ONEM leaflet E21 (update of 18 March 2025) and sheet T66 are guidance and are labelled as such.","Law and guidance differ on the end of the wage duty: the Act and the decree speak of the days actually suspended (and, on late compliance, the period before the communication), without a month-end limit; E21 limits it to the current month. The instrument in force is the default; the month limit stays RVA guidance. Comparable conflicts are recorded in open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (rows 36 and 37 for economic unemployment, row 41 for the bad-weather twin); Flie computes no wage, so this is documentation only.","That a premature communication counts as none was found in no law text read (see lk-b87ee22f-7f5d-447c-acac-074a01f82725); E21's instruction to cancel goes beyond art. 1ter, third paragraph, which only permits cancellation.","Where both the notice formalities and the monthly communication are missing, art. 2 of the royal decree of 3 May 1999 (seven plus seven days of normal wage, then the capped wage) applies instead; not claimed here (open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 36).","The capped-wage amount of EUR 3,500.99 gross per month in the archived leaflet is now cited in the guidance quantity of this record (from the merged late-communication record lk-a01e8745-ac82-4101-b703-db2c69ea38d9); the current figure in RVA guidance is EUR 3,571.18 a month from 1 September 2026 (T66).","Follow-up 2026-12-09: legal basis added as evidence: art. 51, § 3quater and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived). The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026). The Act speaks of the days actually suspended under art. 51; the leaflet's limit to the current month, its split into seven days of normal wage and a capped wage, and the treatment of a premature communication as none are not in the Act and remain RVA practice or the King's definition of 'normaal loon', which was not identified or read.","Follow-up 2026-12-10: RVA sheet T66 (rva-infosheet-t66-temporary-unemployment-benefit-amount, guidance, update of 1 September 2026) and its archive copy of 13 June 2025 (rva-t66-temporary-unemployment-amount-archive-2025-06-13, update of 1 February 2025) are now archived and read. They give the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026) and, in the version of 1 February 2025, EUR 3,432.38 a month; neither gives EUR 3,500.99, whose source stays unknown (register row 36; row 46 compares T66 with the RVA amounts page). All three figures are guidance; the royal decree of 3 May 1999 caps the wage at that ceiling without a euro amount. The King's definition of 'normaal loon' that the earlier follow-up calls unidentified is art. 1 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, Justel, in force 1 October 1999), now cited; it does not limit the capped wage to the current month, which stays the leaflet's statement.","Correction 2026-12-10: the follow-up said T66 gave EUR 3,432.38 'before that', which would make it the amount right before 1 September 2026; the archive copy only shows it for the version of 1 February 2025, and leaflet E21 of 18 March 2025 gives EUR 3,500.99, so the wording now names the version date. Claims unchanged.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Art. 1ter of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation; the paragraph of § 3quater before its exemption (whether the employer has a training plan under art. 51ter) was inserted by the Act of 27 December 2012 with undetermined entry into force and is not part of this rule, so the exemption is cited as the last paragraph. The art. 1ter communication duty itself is recorded in lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90 and lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35.","LR5 improvement 2026-12-16: lk-a01e8745-ac82-4101-b703-db2c69ea38d9 (late communication) stated the same art. 51, § 7, third paragraph, rule and normal-wage definition as this record. Merged: this record is the survivor and carries over the duplicate's § 3quater details and art. 1ter time limit with the lateness reading (conditions), the § 3quater exemption (exception), the amendment dates (timing), the E21 late-communication practice with conflict 37 and the E21 figure of EUR 3,500.99 (labelled guidance); quotes re-checked against the archived passages; MERGED_FROM edge added. Quotations e18 to e29 were re-checked against their passages, and the text marks the consequence of the exemption for the wage duty as a reading, which the earlier draft of this merge stated as fact.","LR5 improvement 2026-12-16: action rebuilt on the binding text: leaflet E21 had led the action although art. 51, § 7, third paragraph, of the Act and art. 1 of the royal decree of 3 May 1999 are archived. Actor and action now rest on the Act, including the late-compliance limit to the period before the communication; the King's definition of normal wage leads the quantities; the month-end limit, 'premature counts as none' and 'must cancel' stay labelled RVA guidance; the earlier limitations that the law was not re-read, that the King's definition was not identified and that later versions were not verified are removed as stale; the follow-up of 9 December 2026 is kept as history, and its statements that the King's definition was not identified and that the seven-day split is not in law are superseded by the follow-up of 10 December 2026 and this improvement.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"MERGED_FROM","target":"lk-a01e8745-ac82-4101-b703-db2c69ea38d9","evidenceIds":["e6","e13","e21"],"note":"The merged record stated the same art. 51, § 7, third paragraph, rule for a late communication with the same normal-wage definition; its art. 1ter lateness reading, § 3quater exemption, amendment dates and E21 late-communication guidance are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e8","e15","e23","e24"],"note":"The record states the unemployment wage ceiling of EUR 3,571.18, which RVA sheet T66 (guidance) gives as indexed on 1 September 2026; that is the latest start among the parts stated. The binding rule is older: the Royal Decree of 3 May 1999 from 1 October 1999, the current § 3quater wording from 1 October 2012 and art. 1ter of the Royal Decree of 14 November 2011 from 23 March 2014. For earlier periods the rule applied with a lower ceiling."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The wage ceiling of EUR 3,571.18 changes with each indexation; the next date is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-e53ded3a-6476-4e41-b038-181dc63802c4

- inputSha256: `9297321481251b7aa106e5da8f81d24b807c5a24e5ba18604b73acf8456a1856`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (context), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e53ded3a-6476-4e41-b038-181dc63802c4","kind":"threshold","title":"Student contract: first three working days are probation; successive probation periods in the same function are prohibited","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer and student.","evidenceIds":["e1"]},"action":{"text":"Either party may end the contract without notice or indemnity during the first three working days.","evidenceIds":["e1"]},"exceptions":[{"text":"Successive probation periods are prohibited when the student is employed in the same function under successive student contracts.","evidenceIds":["e2"]}],"quantities":[{"text":"Three working days.","evidenceIds":["e1"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 127 (replaced 2013; second paragraph Act of 7 October 2022, in force 10 November 2022).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 127. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e723b887-29ed-403b-a23e-b5db1349fd5f

- inputSha256: `15a8ca762baad323c077c499be9783af24ebd7cbe5a9ae922b9b16dde7f414c2`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e723b887-29ed-403b-a23e-b5db1349fd5f","kind":"financial","title":"White-collar economic suspension: normal wage owed when notice formalities, duration limits or monthly reporting are not respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"actor":{"text":"Employer applying article 77/4 to white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Owes the employee the normal wage as a sanction for failures in the suspension formalities.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Notice formalities of § 1 not followed: normal wage for seven days from the first day of actual suspension.","evidenceIds":["e1"]},{"text":"Duration limits exceeded: normal wage for the period beyond the limits.","evidenceIds":["e2"]},{"text":"Monthly report (§ 1/1) missing: normal wage for the days actually suspended; if late, only for the period before the report.","evidenceIds":["e3","e4"]},{"text":"Combined failures: seven days' normal wage and then a normal wage as defined by the King under art. 51 § 7 for the following suspended days.","evidenceIds":["e5"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4 § 6. The King's definition of normal wage for art. 51 § 7 is in a separate royal decree not read here.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e6"],"note":"Art. 77/4, § 6, of the Act of 3 July 1978: the sanctions for a missing monthly report and for combined failures come from art. 13 of the Act of 22 June 2012, in force 1 October 2012. That is the latest start among the parts stated. The sanctions on notice and duration apply from 1 January 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8c907e8-8307-4523-9b11-335a2990ac17

- inputSha256: `bb14197e3c9f302fa1358f64436e0c720ff6ea32fb435646c88a59670b697e22`
- dependencyDigests: `{"lk-b17259fe-1183-4441-9840-0b82273009de": "7d6581e5aeab0df4e0abf564c44f1442cc9136bbddc5dd0af378042b4e71b34d"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-6518e7ffcbf5dd66faa275b1 (context), employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (cited), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (cited), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (cited), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8c907e8-8307-4523-9b11-335a2990ac17","kind":"deadline","title":"Company plan for white-collar economic suspension (Act of 3 July 1978, art. 77/1, §§ 3 and 5): the undertaking sends the plan with a reasoned request and the proof that it is in difficulty (art. 77/3 form and annexes) by registered letter to the Director-General Collective Labour Relations, who submits it at once to the 'Company plans' Commission; the Commission takes a reasoned decision within two weeks of receipt on three criteria (undertaking in difficulty, plan meets § 2, the plan avoids dismissals), and the decision is sent to the undertaking and the RVA","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Het ondernemingsplan bedoeld in § 2, eerste lid, 2° en 3°, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie \" Ondernemingsplannen \""},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van § 4;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- het ondernemingsplan voldoet aan de bepalingen van § 2;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden zoals bepaald in § 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in § 3."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>"}],"actor":{"text":"Undertaking relying on a company plan under art. 77/1, § 2, first paragraph, 2° or 3°; the Director-General Collective Labour Relations of the FPS Employment and the 'Company plans' Commission.","evidenceIds":["e1","e2"]},"action":{"text":"The undertaking sends the company plan together with a reasoned request by registered letter to the Director-General; the Director-General submits it immediately to the 'Company plans' Commission; the Commission takes a reasoned decision within two weeks of receiving the plan.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The Commission decides on three criteria: the undertaking meets the conditions to be recognised as an undertaking in difficulty under § 4; the plan meets the requirements of § 2; it is shown that applying the scheme of the plan avoids dismissals.","evidenceIds":["e3","e4","e5","e6"]},{"text":"When sending the plan, the undertaking must prove that it meets one of the § 4 criteria using the art. 77/3 form and its annexes; where it relies on the manual-worker economic-unemployment criterion (§ 4, 2°) it proves it by a declaration on honour on that form; these documents and forms are attached to the request (§ 5).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Commission decision within two weeks of receipt of the plan. The Director-General sends the reasoned decisions to the undertakings concerned and, since the Act of 6 March 2020 (in force 1 May 2020), also to the RVA.","evidenceIds":["e3","e7","e11"]},{"text":"Art. 77/1 inserted by art. 17 of the Act of 12 April 2011, in force 1 January 2012.","evidenceIds":["e12"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-90154822-981e-45d2-9d0f-77e692284e3f, which joined the § 2 scope restriction, the § 3 company-plan procedure and the § 6 supplement derogation of art. 77/1. This successor states the company-plan procedure of § 3 with the proof rules of § 5; the eligibility cascade is in lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the § 6 derogation in lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef.","Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION), text updated to 15 June 2026.","The consequence of a decision later than two weeks is not stated in art. 77/1 and stays unknown. The Commission's composition and working rules (chapter 3 of title 1 of the Act of 1 February 2011) were not read. The separate notice to the RVA at least fourteen days before applying art. 77/4 (art. 77/3, lk-e0ee7ef8-7827-41a5-baa3-666cf6022180) is a different step with its own clock and is not this decision.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-90154822-981e-45d2-9d0f-77e692284e3f","evidenceIds":["e1"],"note":"Atomic successor: art. 77/1, §§ 3 and 5 (company-plan submission, Commission decision and proof)."},{"type":"DEPENDS_ON","target":"lk-b17259fe-1183-4441-9840-0b82273009de","evidenceIds":["e4","e8"],"note":"The Commission checks, and the undertaking proves, the art. 77/1, § 4 criteria defined in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `5feb926a9699ca30acd47a73ad22829d8d02b256b64e7ff317b80560f4691c7d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), employment-contracts-act-1978-recopy-2026-12/p-af4ca1b32dee560937cf9513 (cited), employment-contracts-act-1978-recopy-2026-12/p-c306b6652645cb47a4c6b43f (cited), employment-contracts-act-1978-recopy-2026-12/p-f95308f099429ce76abbbfe9 (cited), employment-contracts-act-1978-recopy-2026-12/p-5c884887b5315d44bf1efc03 (cited), employment-contracts-act-1978-recopy-2026-12/p-4a9aa5e6674561305fbb1866 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"1° het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5c884887b5315d44bf1efc03","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e25","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e26","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;"},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). Between EUR 16,100 and EUR 32,200 (base amounts; EUR 44,447 and EUR 88,895 from 1 January 2026): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (base amount; EUR 88,895 from 1 January 2026): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. The last amounts in the archived text of the Act itself are EUR 33,221 and EUR 66,441, from 1 January 2016.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16","e25","e26","e27","e28"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity.","evidenceIds":["e6"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 65 (passages p-3658082d… and p-e7e3fe1d…). The FOD WASO page names the non-compete clause of blue-collar and white-collar workers but not the articles; that EUR 44,447 and EUR 88,895 are the indexed amounts of the EUR 16,100 and EUR 32,200 of art. 65 follows from their size and from the single indexation rule of art. 131. The Gazette notice of 13 November 2025 was not checked. Reported by secondary sources, not verified in the archive: a payroll service provider (website checked on 24 December 2026) states EUR 45,692 and EUR 91,384 from 1 January 2027.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record. The rule that the clause has no effect in the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 18 and 112). An earlier wording applied before this date. The indexed amounts have their own yearly start dates (see the first condition)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f412646f-964f-4f50-bfb7-511af6a0f6c9

- inputSha256: `1a5c5b9b763beeb9cacdddd680983eba8384ff29de0415a232795b25f14b2203`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f94c109ffb2fe6078d1224d1 (context), employment-contracts-act-1978-recopy-2026-12/p-e33397b285a082a8d15ca88a (cited), employment-contracts-act-1978-recopy-2026-12/p-e19da00ead5601826ec17fb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f412646f-964f-4f50-bfb7-511af6a0f6c9","kind":"obligation","title":"Employee duties: careful work at agreed time and place, follow instructions, confidentiality, safety, return tools","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"zowel gedurende de overeenkomst als na het beëindigen daarvan, zich ervan te onthouden:"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e33397b285a082a8d15ca88a","quote":"een bedrijfsgeheim in de zin van artikel I.17/1, 1°, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;"}],"actor":{"text":"The employee.","evidenceIds":["e1"]},"action":{"text":"Must work carefully, honestly and accurately at the agreed time, place and manner; follow the employer's instructions; during and after the contract, refrain from unlawfully acquiring, using or disclosing trade secrets, from disclosing secrets on personal or confidential matters learned at work, and from unfair competition or taking part in it; avoid harm to own and others' safety; return tools and unused materials in good condition.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: 'on time and at the agreed place' underlies attendance records, but this article gives no recording obligation.","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc92807d-2576-445a-a9fe-c919678c198a

- inputSha256: `32aed95384e33451983f19958985d52483228f0bb018227ef31c3d5b8a4b4790`
- dependencyDigests: `{"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb": "a22a62f66c6d14e07d248cc78755700bb43b5bef9dea442fd27fd1f7de7ccd31", "lk-7823248d-f82c-451b-a357-277e5dd9182c": "82e172c5dc09aec06f344e71b7770da394374769c3d5b80b3b0d748566efc488"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc92807d-2576-445a-a9fe-c919678c198a","kind":"financial","title":"Technical disruption: if the employer does not make, or makes late, the monthly first-day communication of art. 49, section 2, the seventh paragraph of section 1 applies, so the worker's wage stays with the employer for the whole suspension (Employment Contracts Act art. 49, section 2, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"1, zevende lid, van toepassing."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e15","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of a manual worker whose contract is actually suspended for a technical disruption under art. 49 and that has to communicate the first day of actual suspension in each calendar month (art. 49, section 2, first paragraph).","evidenceIds":["e1","e9"]},"action":{"text":"If the employer does not comply with the monthly first-day communication duty, or complies late, the provisions of art. 49, section 1, seventh paragraph, apply: the worker's wage remains payable by the employer for the whole duration of the suspension of the contract.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e9","e10","e11","e15"]},{"text":"The duty sanctioned is the communication, immediately and electronically, to the RVA of the first day of actual suspension under art. 49 in each calendar month (section 2, first paragraph); its day, window and content are set by art. 1 of the royal decree of 14 November 2011 (record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e1","e6"]},{"text":"Paragraph count: section 1 reads (1) suspension and seven days' wage, (2) interrupted day, (3) refusal of replacement work, (4) first-working-day communication with points 1° and 2°, (5) six-day list, (6) director's refusal, (7) 'In dat geval blijft het loon ... voor de volledige duur van de schorsing', (8) six-day sanction, (9) works council, (10) registered letter. The eighth paragraph itself calls the two communications the fourth and fifth paragraphs, which confirms this count; the reference therefore imports the seventh paragraph's consequence, not the six-day sanction.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"No monthly communication (and so no sanction for its absence) is due for a worker for whom a communication was already made in that calendar month under art. 50, third paragraph, or art. 51, section 3quater, first paragraph (art. 49, section 2, exemption paragraph).","evidenceIds":["e7"]}],"timing":[{"text":"Section 2 was inserted by the Act of 22 June 2012, in force 1 October 2012.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","The opening words of the seventh paragraph ('In dat geval') refer to the director's refusal; the cross-reference is read as importing only the consequence. The Belgian Official Gazette text of the Act of 22 June 2012 and its preparatory works are not archived; reading the reference as a drafting slip meaning the six-day sanction has no basis in the archived text. Art. 50 and art. 51, section 3quater, likewise sanction a missing monthly communication with wage for the days actually suspended.","The sentence of section 2 requiring the employer to state in the communication whether it has a training plan under art. 51ter (Act of 27 December 2012) is shown in the consolidation with an undetermined entry into force ('onbepaald') and is not stated here as in force.","The consequence itself is stated in record lk-7823248d-f82c-451b-a357-277e5dd9182c (art. 49, section 1, seventh paragraph).","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the wage consequence of a missing or late monthly first-day communication under section 2.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 49, section 2, last paragraph, with the exemption of section 2."},{"type":"DEPENDS_ON","target":"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb","evidenceIds":["e1","e6"],"note":"Royal decree of 14 November 2011, art. 1, implementing section 2 ('De Koning bepaalt de nadere regels betreffende deze mededeling'): day and window of the monthly communication whose absence is sanctioned (target record)."},{"type":"DEPENDS_ON","target":"lk-7823248d-f82c-451b-a357-277e5dd9182c","evidenceIds":["e2","e3","e4"],"note":"The sanction applies the consequence of art. 49, section 1, seventh paragraph (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ff95a101-97b7-423b-ac4e-0a917e9acce0

- inputSha256: `a727243a159d08f12a7e98d233ce6cd723a110b7edf4f5e0fc6dae8846cfad1d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-84cb47c1f964c71563711595 (context), employment-contracts-act-1978-recopy-2026-12/p-1479940fe2896f923ad29af6 (cited), employment-contracts-act-1978-recopy-2026-12/p-35846d3fa7b5fd11dd394afa (cited), employment-contracts-act-1978-recopy-2026-12/p-7797da723d6d5eb727650178 (cited), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), work-transparency-directive-transposition-act-2022-10-07/p-51f4c5cacf85efa13a070620 (context), work-transparency-directive-transposition-act-2022-10-07/p-8962ebd4a678fda9be6a8c55 (cited), work-transparency-directive-transposition-act-2022-10-07/p-a21c27dd65474446768b1376 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff95a101-97b7-423b-ac4e-0a917e9acce0","kind":"obligation","title":"Student employment contract in writing per student by the start of work, with mandatory particulars including hours, wage and first-aid information","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1479940fe2896f923ad29af6","quote":"De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-35846d3fa7b5fd11dd394afa","quote":"2° de datum van het begin en het einde van de uitvoering van de overeenkomst;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-35846d3fa7b5fd11dd394afa","quote":"(5°) de arbeidsduur per dag en per week;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-35846d3fa7b5fd11dd394afa","quote":"(7°) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-35846d3fa7b5fd11dd394afa","quote":"(12° de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-35846d3fa7b5fd11dd394afa","quote":"13° de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7797da723d6d5eb727650178","quote":"[3 20° de duur en de nadere regels betreffende de proeftijd.]3"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7797da723d6d5eb727650178","quote":"Wanneer de in de nummers 12° tot 19° bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-35846d3fa7b5fd11dd394afa","quote":"(11°) het bevoegde paritair comité."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7797da723d6d5eb727650178","quote":"<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e12","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-8962ebd4a678fda9be6a8c55","quote":"De bepalingen van hoofdstuk 2 zijn slechts van toepassing op de arbeidsrelaties die worden aangegaan vanaf de datum van inwerkingtreding van deze wet."}],"actor":{"text":"Employer of a student under title VII.","evidenceIds":["e1"]},"action":{"text":"Records each student's contract separately in writing at the latest when the student starts, with the particulars listed in article 124.","evidenceIds":["e1"]},"conditions":[{"text":"Particulars include start and end dates, place, function, daily and weekly working time, wage, payment time, joint committee, start and end of the normal working day and breaks, first-aid contact and kit location, representatives, occupational health service, inspection address, and probation terms.","evidenceIds":["e2","e3","e4","e9","e5","e6","e7"]}],"exceptions":[{"text":"For items 12° to 19°, an express reference to the work rules suffices when they contain them.","evidenceIds":["e8"]}],"timing":[{"text":"Written at the latest when the student enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 123 and 124 (item 20° added by Act of 7 October 2022, in force 10 November 2022). Students in construction have sector rules (PC 124 agreements on Saturday work and safety training) recorded under the employment register entry; not read here.","The particulars include personal data (identity, birth date, residence) of the student; Flie templates must use only synthetic data.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e10","e11","e12"],"note":"Start of the full list quoted in this record. Only item 20 (duration and rules of the probation period) dates from 10 November 2022 (Act of 7 October 2022, art. 10); under art. 47 of that Act it applies only to employment relationships entered into from that day. The duty to have a written contract and the other quoted items applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffd44207-075e-4225-85eb-2c519d82b381

- inputSha256: `42aee042fdd4962d42b5da1617df30a99363f070f9293846825f261819e3b653`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9140e9aa2f60ee217c371b38 (context), working-time-definitions-royal-decree-2001/p-45625552f7df22d516941265 (cited), working-time-definitions-royal-decree-2001/p-6f3af85f22f83b110646401b (context), working-time-definitions-royal-decree-2001/p-f9f8e881c92a8b86d322a4b0 (context), working-time-definitions-royal-decree-2001/p-ef00b64a8c9a60772b1f4775 (cited), working-time-definitions-royal-decree-2001/p-7eb2119fa33bdadfc8a5719e (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffd44207-075e-4225-85eb-2c519d82b381","kind":"definition","title":"Royal decree of 10 June 2001 art. 53: temporary unemployment for technical breakdown under art. 49 of the Employment Contracts Act, excluding the period in which the manual worker keeps the normal wage (art. 36)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-45625552f7df22d516941265","quote":"Onder \" tijdelijke werkloosheid ingevolge technische stoornis \" wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 49 van de wet van 3 juli 1978"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-45625552f7df22d516941265","quote":"met uitzondering van de periode waarbinnen de werkman het recht op normaal loon behoudt."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ef00b64a8c9a60772b1f4775","quote":"Onder \" technische stoornis in de onderneming \" wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon in toepassing van artikel 49"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"niet ten laste kan worden genomen door de werkloosheidsverzekering."},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" tijdelijke werkloosheid ingevolge technische stoornis \" (artikel 53)"},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"wanneer hij weigert elk vervangingswerk te aanvaarden"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"}],"actor":{"text":"Employers whose workers' contracts are suspended for a technical breakdown in the company.","evidenceIds":["e1"]},"action":{"text":"Temporary unemployment for technical breakdown means the absence under art. 49 of the Employment Contracts Act after the period in which the manual worker keeps the normal wage; the paid period itself is technical breakdown with normal wage, defined separately in art. 36.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"According to the Report, temporary unemployment under arts. 51 to 60 (including art. 53) can be borne by unemployment insurance and its declaration lets the sector decide on the benefit, whereas the paid technical-breakdown absence of art. 36 cannot.","evidenceIds":["e4","e5","e6"]},{"text":"Under art. 49 of the Employment Contracts Act the manual worker keeps the normal wage for seven days from the date of the technical breakdown; the working day interrupted by the breakdown and paid under art. 27 counts as the first of the seven days. The worker loses that wage by refusing suitable replacement work.","evidenceIds":["e7","e8","e9"]},{"text":"The employer notifies the National Employment Office (RVA) electronically of the date and nature of the breakdown and the start of the suspension at the latest on the first working day after the breakdown, and sends the list of the workers concerned within six days; an employer who does not, or does so late, owes the normal wage for six days from the first day of unemployment (art. 49).","evidenceIds":["e10","e11","e12"]}],"quantities":[{"text":"Seven days of normal wage from the date of the breakdown; notification by the first working day after it and list of workers within six days; six days of normal wage as the sanction for a missing or late notification (art. 49 of the Employment Contracts Act).","evidenceIds":["e7","e10","e11","e12"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-45625552f7df22d516941265). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, p-ebf5eac054d4e8cd8e2d0e45, report on arts. 35 to 60). Art. 36 (p-ef00b64a8c9a60772b1f4775) lies outside the packages and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 49 of the Employment Contracts Act (employment-contracts-act-1978) was read and its paid period and notifications are now in the claims. The King's detailed rules for the electronic notification, and the director's refusal to recognise a breakdown (in which case the wage stays due for the whole suspension), were not read further. PC 124 rules on recovering allowances for technical, weather and economic unemployment are covered by the P1-040 propositions on the supplementary unemployment CAO.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a site stop for a breakdown could be recorded with its own reason so that paid days and temporary-unemployment days can be separated in the export; Flie must not file the unemployment declaration.","Research proposition compared with the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the action was reworded from an instruction (\"Declare as ...\") to the definition art. 53 gives; the art. 49 duties in the conditions repeat lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055 for context and are left unchanged.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e15","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 49, § 1 of the Employment Contracts Act and of Art. 53 and Art. 36 of the royal decree of 10 June 2001. The footnote of 1 October 2012 concerns Art. 49, § 2, which this record does not state. The other quotes from the royal decree come from the Report to the King, which was published with it. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-7797da723d6d5eb727650178 (cited by lk-de593022-dac8-4286-97ca-44c8d7b64efb, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
[3 20° de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12° tot 19° bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (cited by lk-de593022-dac8-4286-97ca-44c8d7b64efb, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-de593022-dac8-4286-97ca-44c8d7b64efb, lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (cited by lk-de593022-dac8-4286-97ca-44c8d7b64efb, lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-80661a834de5d1381d0c9210 (context by lk-e0ee7ef8-7827-41a5-baa3-666cf6022180, lk-e8c907e8-8307-4523-9b11-335a2990ac17)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (cited by lk-e0ee7ef8-7827-41a5-baa3-666cf6022180, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-e0ee7ef8-7827-41a5-baa3-666cf6022180, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/4.[1 § 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 § 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
§ 2. Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
§ 3. [4 ...]4
§ 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven.
§ 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
§ 6. De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid.
```

### rva-infoblad-e21-construction-economic p-6f52595bd97801c2af40b214 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling.
In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA.
Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u verstuurt op vrijdag 28 februari een mededeling voor een eerste effectieve werkloosheidsdag op maandag 24 februari. Deze mededeling is laattijdig. De RVA aanvaardt de tijdelijke werkloosheid vanaf donderdag 27 februari en u moet loon betalen van maandag 24 februari tot en met woensdag 26 februari.
```

### rva-infoblad-e21-construction-economic p-01cf067b73faa0c2a08d2e3b (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Voortijdige mededeling of geen mededelingvan de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand. Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft.
Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren. Een mededeling wordt beschouwd als voortijdig indien ze meer dan 5 werkdagen vóór de eerste effectieve werkloosheidsdag plaatsvindt (zie hierboven ‘Wanneer moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?’).
```

### rva-infoblad-e21-construction-economic p-ee2db0e5cc7af81b70ab3567 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Geen voorafgaandelijke mededeling en geen mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de voorziene werkloosheid niet meedeelt en u de 1ste effectieve werkloosheidsdag niet of voortijdig meedeelt, moet u:
voor de eerste 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;
voor de volgende 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;
voor de rest van de maand: het begrensd loon betalen (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u stelt een arbeider tijdelijk werkloos vanaf maandag 01.10. Er is geen mededeling gedaan aan de RVA van de voorziene werkloosheid én geen mededeling van de eerste effectieve werkloosheidsdag. Van maandag 01.10 tot en met zondag 14.10 moet u het normale loon betalen (7 dagen loon voor het ontbreken van de mededeling van de voorziene werkloosheid én 7 dagen loon voor het ontbreken van de mededeling van de eerste effectieve werkloosheidsdag). Vanaf 15.10 tot het einde van de maand moet u het begrensd loon betalen.
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(§ 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(§ 3ter. Na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(§ 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
§ 4. [5 ...]5
§ 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven.
§ 5bis. [2 ...]2.
§ 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen vóór het verstrijken van de bij of krachtens § 1, § 2, eerste lid en § 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (§ 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke 
[... 472 characters after]
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-24ff689884090c6293b2da58 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-c3624729bfc897cf1b9fdc2a (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-e1284fecd2c3c20e13fb78f6 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Inhoud van deze pagina
T66
Laatste update : 01.02.2025
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-f43e47e11619447b8acc12d6 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand. Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32). Dit infoblad kunt u krijgen bij uw uitbetalingsinstelling of bij het werkloosheidsbureau van de RVA of downloaden van de website www.rva.be). Indien u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling (de vakbond of de Hulpkas voor werkloosheidsuitkeringen) nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Indien u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-6ae2e016edb0232bc65faaac (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-infoblad-e21-construction-economic p-c36f097ca6fb5f13213b3db0 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag (en tijdige voorafgaandelijke mededeling) of geen mededeling van de 1ste effectieve werkloosheidsdag?
```

### employment-contracts-act-1978-recopy-2026-12 p-90c710bf01982876c4d3850a (context by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-6518e7ffcbf5dd66faa275b1 (context by lk-e8c907e8-8307-4523-9b11-335a2990ac17)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden vóór de in artikel 28, 2°, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-b8186e39b9cebdb0b56a2cce (cited by lk-e8c907e8-8307-4523-9b11-335a2990ac17)

```text
Art. 77/1.[1 § 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :
1° een collectieve arbeidsovereenkomst, gesloten in het paritair comité en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
3° bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
4° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2° en 3° bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1° tot 4° moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, § 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
§ 3. Het ondernemingsplan bedoeld in § 2, eerste lid, 2° en 3°, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van § 4;
- het ondernemingsplan voldoet aan de bepalingen van § 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978-recopy-2026-12 p-8c20bda94e5e192d46478809 (cited by lk-e8c907e8-8307-4523-9b11-335a2990ac17)

```text
§ 4. Onder onderneming in moeilijkheden wordt begrepen :
1° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van minimum 10 % van de omzet of de productie in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substantiële daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2° de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van de bestellingen van minimum 10 % in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4° de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substantiële daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substantiële daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
§ 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden zoals bepaald in § 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in § 4, eerste lid, 2°, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in § 3.
§ 6. De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978-recopy-2026-12 p-e2afb4d9bf3a8d3fc3bc6b72 (cited by lk-e8c907e8-8307-4523-9b11-335a2990ac17)

```text
1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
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

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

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

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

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

### employment-contracts-act-1978-recopy-2026-12 p-045c7c94a290f9f00d18b0c7 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-3efe4ea3dd606134099805c9 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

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

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### employment-contracts-act-1978-recopy-2026-12 p-f94c109ffb2fe6078d1224d1 (context by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 16. Werkgever en werknemer zijn elkander eerbied en achting verschuldigd.
Gedurende de uitvoering van de overeenkomst moeten zij de welvoeglijkheid en de goede zeden in acht nemen en doen in acht nemen.
```

### employment-contracts-act-1978-recopy-2026-12 p-e33397b285a082a8d15ca88a (cited by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 17.De werknemer is verplicht :
1° zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2° te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3° [1 zowel gedurende de overeenkomst als na het beëindigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1°, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4° zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5° het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-e19da00ead5601826ec17fb6 (context by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de geïntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-04f6c8284be252cc71db278d (context by lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-d493bc2161fbf74de7a68238 (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 49.[2 § 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de beëindiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1° de datum en de aard van de technische stoornis;
2° de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 § 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, § 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van § 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-145d86fa06a41355bf2f0453 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-5e90c29e78d79bc7187961fe (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978-recopy-2026-12 p-93a6aa025365ae55f007b75f (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978-recopy-2026-12 p-33761c146c9f54f6f45484a7 (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-92278fa94c3197b996434662 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-4e5463d1eae91163b8291f2c (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### employment-contracts-act-1978-recopy-2026-12 p-84cb47c1f964c71563711595 (context by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comités, op voorstel van de Nationale Arbeidsraad, sommige categorieën studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978-recopy-2026-12 p-1479940fe2896f923ad29af6 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978-recopy-2026-12 p-35846d3fa7b5fd11dd394afa (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1° de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2° de datum van het begin en het einde van de uitvoering van de overeenkomst;
3° de plaats van de uitvoering van de overeenkomst;
(4° een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5°) de arbeidsduur per dag en per week;
(6°) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7°) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8°) het tijdstip waarop het loon wordt uitbetaald;
(9°) [2 ...]2
(10°) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11°) het bevoegde paritair comité.
(12° de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13° de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15° in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16° in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comité [1 voor preventie en bescherming op het werk]1;
17° in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18° het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19° het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
```

### work-transparency-directive-transposition-act-2022-10-07 p-51f4c5cacf85efa13a070620 (context by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 46. In boek 1, hoofdstuk 7, afdeling 6, van hetzelfde Wetboek, wordt een artikel 203/1 ingevoegd, luidende:
"Art. 203/1. De wijzigingen van het arbeidsreglement
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 8 april 1965 tot instelling van de arbeidsreglementen, in geval van wijziging van het arbeidsreglement de door de wet voorziene procedure voor het opstellen of het wijzigen van het reglement niet nageleefd heeft of geen afschrift van dit gewijzigde reglement aan de werknemer gegeven heeft.".
Hoofdstuk VII. - Overgangsbepalingen en inwerkingtreding
```

### work-transparency-directive-transposition-act-2022-10-07 p-8962ebd4a678fda9be6a8c55 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 47. De bepalingen van hoofdstuk 2 zijn slechts van toepassing op de arbeidsrelaties die worden aangegaan vanaf de datum van inwerkingtreding van deze wet.
Wat betreft de arbeidsrelaties die al bestonden op de datum van inwerkingtreding van deze wet, bezorgt de werkgever de documenten en de informatie bedoeld in hoofdstuk 2 aan de werknemer binnen de termijn voorzien door voormeld hoofdstuk, wanneer de werknemer er uitdrukkelijk om verzoekt. Voor de toepassing van dit lid, vangt deze termijn aan op de dag van het verzoek van de werknemer.
```

### work-transparency-directive-transposition-act-2022-10-07 p-a21c27dd65474446768b1376 (context by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 55 2811/ (2021/2022): 001: Wetsontwerp. 002: Amendement. 003: Verslag van de eerste lezing. 004: Artikelen aangenomen in eerste lezing. 005: Amendementen. 006: Verslag van de tweede lezing. 007: Tekst aangenomen in tweede lezing. 008: Amendement. 009: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 29 september 2022
```

### working-time-definitions-royal-decree-2001 p-9140e9aa2f60ee217c371b38 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 52. Onder " tijdelijke werkloosheid ingevolge medische overmacht " wordt verstaan :
1° de afwezigheid van het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst in geval de werknemer in toepassing van de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen als arbeidsgeschikt werd verklaard doch deze beslissing betwist voor de bevoegde rechtsmacht;
2° de afwezigheid van het werk ingevolge het advies van een arbeidsgeneesheer of een door het werkloosheidsbureau erkende geneesheer volgens hetwelk de werknemer tijdelijk arbeidsongeschikt is voor de overeengekomen functie.
```

### working-time-definitions-royal-decree-2001 p-45625552f7df22d516941265 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 53. Onder " tijdelijke werkloosheid ingevolge technische stoornis " wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 49 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten met uitzondering van de periode waarbinnen de werkman het recht op normaal loon behoudt.
```

### working-time-definitions-royal-decree-2001 p-6f3af85f22f83b110646401b (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 54. Onder " tijdelijke werkloosheid ingevolge slecht weer " wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst ingevolge ongunstige weersomstandigheden die de uitvoering van het werk volledig onmogelijk maken met toepassing van artikel 50 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-f9f8e881c92a8b86d322a4b0 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 35. Onder " kort verzuim " wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon door of krachtens de bepalingen van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van de werklieden, de dienstboden, de bedienden en de werknemers aangeworven voor de dienst op binnenschepen, ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten.
```

### working-time-definitions-royal-decree-2001 p-ef00b64a8c9a60772b1f4775 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 36. Onder " technische stoornis in de onderneming " wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon in toepassing van artikel 49 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-7eb2119fa33bdadfc8a5719e (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 37. Onder " dwingende redenen met behoud van loon " wordt verstaan de afwezigheid op het werk met behoud van het normaal loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-9300d3f67fbf3c5461be9250 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 29 bepaalt wat begrepen wordt onder " arbeidsongeschiktheid met arbeidsongevallenvergoeding in toepassing van artikel 54 van de Arbeidsongevallenwet ".
```

### working-time-definitions-royal-decree-2001 p-6ee9a9d11cedd3aa16bafe17 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 54 Arbeidsongevallenwet laat toe dat de statuten van een gemeenschappelijke kas bepalen dat de vergoedingen wegens tijdelijke arbeidsongeschiktheid voor een periode van ten hoogste 6 maanden rechtstreeks aan de getroffene worden betaald door de werkgever voor rekening van een gemeenschappelijke kas.
In dit geval moet de vergoeding ten laste van de werkgever worden gezien als een voorschot op een sociale zekerheidsuitkering die door de verzekeraar aan de werkgever terugbetaald wordt.
Aangezien de afrekening tussen de werkgever en de verzekeraar slechts na verloop van tijd gebeurt en de sector arbeidsongevallen deze informatie slechts laattijdig aan het netwerk kan aanbieden, wordt deze informatie in eerste instantie bij de werkgever opgevraagd.
" Afwezigheden zonder behoud van loon wegens arbeidsongeschiktheid of ingevolge profylactisch verlof " worden gedefinieerd in artikel 30. Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering.
Artikelen 31 tot 34
Deze artikelen betreffen arbeidstijd die geheel of gedeeltelijk ten laste kan worden genomen door de verplichte ziekte- en invaliditeitsverzekering of de beroepsziekteverzekering : nl. de " volledige werkverwijdering als maatregel van moederschapsbescherming " (artikel 31), " aangepaste arbeid met loonverlies " (artikel 32), " moederschapsrust " (artikel 33) en " vaderschapsverlof " (artikel 34).
Anders dan de in artikelen 25 tot 30 gedefinieerde afwezigheden betreft het hier arbeidstijd die ingevolge de wet van 22 december 1989 en de wet van 4 augustus 1996 niet meer kan beschouwd worden als zijnde " arbeidsongeschiktheid ".
Het moederschaps- en vaderschapsverlof zijn dagen die ten laste genomen worden door de sector geneeskundige verzorging en uitkeringen.
De arbeidstijd overeenstemmende met volledige werkverwijdering of aangepaste arbeid met loonverlies, betreft arbeidstijd die naargelang de situatie, door de sector geneeskundige verzorging en uitkeringen, door de sector arbeidsongevallen of door de sector beroepsziekten ten laste kan worden genomen.
De aangifte van deze arbeidstijd door de werkgever onder een tweetal codes moet de sector die deze ten laste kan nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van uitkeringen.
Wat betreft de " aangepaste arbeid met loonverlies " wordt een onderscheid gemaakt tussen deze in het kader van een maatregel van moederschapsbescherming en overige aangepaste arbeid met loonverlies.
Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen.
In geval van moederschapsbescherming daarentegen dient de informatie wel aan de werkgever gevraagd te worden aangezien de maatregel uitgaat van de werkgever.
Artikelen 35 tot 38
De voormelde artikelen betreffen afwezigheden op het werk met behoud van loon om een andere reden dan wegens jaarlijkse vakantie, arbeidsongeschiktheid, moederschap, beëindiging van de arbeidsovereenkomst of inhaalrust.
Hieronder wordt o.a. begrepen : " kort verzuim " (artikel 35), " technische stoornis in de onderneming " (artikel 36), " dwingende redenen met behoud van loon " (artikel 37) en " sluiting van de onderneming ter bescherming van het leefmilieu " (artikel 38).
Afwezigheden om dwingende redenen met behoud van loon worden afzonderlijk gedefinieerd ten behoeve van de sector geneeskundige verzorging en uitkeringen met het oog op de verlenging van de nabevallingsrust.
Er wordt opgemerkt dat de afwezigheid om reden van " sluiting van de onderneming ter bescherming van het leefmilieu " of " technische stoornis in de onderneming " - anders dan de in artikelen 51 en 53 gedefinieerde arbeidstijd - niet ten laste kan worden genomen door de werkloosheidsverzekering.
Artikelen 39 tot 50
Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid.
```

### working-time-definitions-royal-decree-2001 p-ebf5eac054d4e8cd8e2d0e45 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Hieronder wordt o.a. begrepen : " burgerplichten zonder behoud van loon " (artikel 39), " functie van rechter in sociale zaken " (artikel 40), " syndicale opdracht " (artikel 41), " staking " (artikel 42), " lock-out " (artikel 43), " sociale promotie " (artikel 44), " militieverplichtingen " (artikel 45), " verlof om dwingende redenen zonder behoud van loon " (artikel 46), " openbaar mandaat " (artikel 47), " verlof zonder wedde " (artikel 48) en " voorlopige hechtenis " (artikel 49) en " vrijheidsberoving " (artikel 50).
Er wordt opgemerkt dat de afwezigheid om reden van " staking " of " lock-out " deze betreft welke - anders dan de in artikel 56 gedefinieerde arbeidstijd - niet ten laste wordt genomen door de werkloosheidsverzekering.
Wat betreft de definiëring van het begrip " staking " in artikel 42 is dezelfde graad van precisie behouden als in de huidige reglementering.
Wat betreft de notie " militieverplichtingen " wordt geen onderscheid gemaakt naargelang de aard van de militaire verplichting (oproeping, wederoproeping, civiele bescherming,...) aangezien de werkgever hiervan niet de authentieke bron van informatie is.
De afwezigheid op het werk om reden van verblijf in een recruterings- en selectiecentrum wordt niet begrepen onder de in artikel 45 bedoelde " militieverplichtingen ". Deze afwezigheid wordt in dit besluit gekwalificeerd als " kort verzuim " zoals gedefinieerd in artikel 35.
Artikelen 51 tot 67
Het betreft hier arbeidstijd waarvoor de werknemer een werkloosheids- of onderbrekingsuitkering kan ontvangen.
De artikelen 51 tot 60 definiëren de arbeidstijd die ten laste kan worden genomen door de werkloosheidsverzekering : nl. " tijdelijke werkloosheid ingevolge overmacht " (artikel 51), " tijdelijke werkloosheid ingevolge medische overmacht " (artikel 52), " tijdelijke werkloosheid ingevolge technische stoornis " (artikel 53), " tijdelijke werkloosheid ingevolge slecht weer " (artikel 54), " tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen " (artikel 55), " tijdelijke werkloosheid ingevolge staking of lock-out " (artikel 56), " tijdelijke werkloosheid in geval van ontslag van beschermde werknemers " (artikel 57), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens jaarlijkse vakantie " (artikel 58), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst " (artikel 59), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens inhaalrust in het kader van een arbeidsduurvermindering " (artikel 60).
De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan.
De artikelen 61 en 62 definiëren de arbeidstijd die niet ten laste is van de werkloosheidsverzekering, maar waarvoor een onderbrekingsuitkering kan toegekend worden : " volledige beroepsloopbaanonderbreking " (artikel 61), " gedeeltelijke beroepsloopbaanonderbreking " (artikel 62).
Artikelen 64 tot 68
Deze artikelen definiëren deze arbeidstijd gedurende dewelke de werknemer ten laste is van de werkgever in geval van beëindiging van de arbeidsovereenkomst door opzegging of verbreking : nl. " opzeggingstermijn " (artikel 64), " beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord " (artikel 65), " onregelmatige beëindiging van de arbeidsovereenkomst " (artikel 66), " eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden " (artikel 67) en " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " (artikel 68).
Ofschoon een vijftal definities voorzien worden voor arbeidstijd n.a.v. beëindiging van de arbeidsovereenkomst, volstaat het dat de werkgever deze aangeeft onder twee codes.
Er wordt in de aangifte geen onderscheid gemaakt binnen de in artikelen 65, 66, 67 en 68 gedefinieerde arbeidstijd aangezien de sectoren deze op dezelfde wijze behandelen.
Er wordt opgemerkt dat de in artikel 68 bedoelde periode geacht wordt onmiddellijk in te gaan na het verstrijken van de in artikel 64 of 65 bedoelde periode.
De periodes gedekt door loon of door een vergoeding wegens onregelmatige verbreking van de arbeidsovereenkomst kunnen dus niet meer overlappen met de periode die wordt gedekt door een vergoeding aan beschermde werknemers.
```

### working-time-definitions-royal-decree-2001 p-44ecc03c887f0a7defe74706 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 69
Dit artikel bepaalt dat de in dit besluit gedefinieerde arbeidstijdgegevens van rechtswege vervangen worden in de regelingen opgenomen in artikel 1.
De Raad van State wijst op de rechtsonzekerheid die deze bepaling kan meebrengen aangezien het niet altijd even duidelijk zal zijn welk begrip in de plaats komt van een ander.
De begrippen opgenomen in onderstaand besluit worden geacht een multifunctioneel karakter te hebben en zijn zodanig gedefinieerd dat ze inhoudelijk een minimum lading dekken.
Het is dus in principe uitgesloten dat een begrip dat gedefinieerd wordt in onderstaand koninklijk besluit, in een sectoriële regeling in meer beperkte of ruime betekenis gehanteerd wordt, tenzij in de basisreglementering een afwijking of een mogelijkheid tot afwijken van het begrippenapparaat opgenomen wordt.
De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen zijn slechts toegelaten na een met redenen omkleed advies van de Nationale Arbeidsraad en van het Algemeen Coördinatiecomité bij de Kruispuntbank, het orgaan waarin in onderling overleg tussen vertegenwoordigers van instellingen van sociale zekerheid de organisatie en de uitbouw van het netwerk wordt voorbereid en een oplossing gezocht wordt voor alle ermee verwante problemen.
De Raad van State merkt op dat de Koning in geen geval bevoegd is om af te wijken van het begrippenkader o.b.v. de respectievelijke sectoriële wettelijke machtigingen.
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

