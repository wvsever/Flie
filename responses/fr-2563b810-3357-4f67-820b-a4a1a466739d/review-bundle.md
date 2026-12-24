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
  "seconds": 16.6,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49

- inputSha256: `5c4fe11c3daaeb2aabbcf7e2d13478f5e2b76d87661e653d063363d41037de38`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-94235bf4282dcf0d15e378cb (context), wellbeing-at-work-code-2017/p-b93863a4c6610e11b24b0bfb (cited), wellbeing-at-work-code-2017/p-e53b2216b60bd7b29b66a89a (context), wellbeing-at-work-code-2017/p-bd4276514c0e53ab906bef52 (cited), wellbeing-at-work-code-2017/p-9280169f87544978bea6bd0a (cited), wellbeing-at-work-code-2017/p-93b29b1ac408c019e32cf90d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49","kind":"obligation","title":"Where a risk is found for a pregnant or breastfeeding worker, the employer takes one of the measures of Labour Act art. 42 § 1 suited to her case, immediately where the risk analysis shows exposure to the agents or conditions of annex X.5-2 section A (pregnancy) or B (breastfeeding); the worker is placed under health surveillance, a request, on a medical certificate, to do no night work leads to an immediate examination, and the assessment form justifies suspension or exemption from work (Codex arts. X.5-7, X.5-9 and X.5-10)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de risicoanalyse"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"n van die maatregelen moet onmiddellijk worden toegepast indien :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"de zwangere werkneemster een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling A bedoelde agentia of arbeidsomstandigheden"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"de werkneemster die borstvoeding geeft een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling B bedoelde agentia"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9280169f87544978bea6bd0a","quote":"vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"van de werkneemster of haar kind in gevaar brengt"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"De werkneemster die met toepassing van artikel 43,"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"a) gedurende andere periodes tijdens de zwangerschap;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de be"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"gedurende een periode van acht weken v"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :"}],"actor":{"text":"Employer of a pregnant or breastfeeding worker; the occupational physician.","evidenceIds":["e1","e6"]},"action":{"text":"Take one of the measures of art. 42 § 1 of the Labour Act adapted to the worker, considering the risk analysis; put a worker to whom arts. 42 to 43bis apply under health surveillance; a worker who asks not to do night work on presentation of a medical certificate (Labour Act art. 43 § 1, first paragraph, 2°: in other periods of the pregnancy than the last eight weeks before the expected birth, or for at most four weeks right after maternity leave) is examined without delay and the physician states on the assessment form her (un)fitness for night or day work or sick leave; the assessment form is the justification for suspending the contract or exempting her from work.","evidenceIds":["e1","e5","e6","e7","e8","e13","e14","e15","e16","e17"]},"conditions":[{"text":"A measure must be applied immediately when the risk analysis shows exposure to agents or working conditions of annex X.5-2 section A (pregnant worker) or section B (breastfeeding worker) that endanger the well-being of the worker or her child.","evidenceIds":["e2","e3","e4","e9"]},{"text":"The immediate examination of art. X.5-9, second paragraph, concerns only the request on a medical certificate. During the eight weeks before the expected date of birth the worker cannot be obliged to do night work, and the Labour Act asks no certificate for that period (art. 43 § 1, first paragraph, 1°).","evidenceIds":["e13","e18","e17","e14"]}],"timing":[{"text":"Immediately in the annex X.5-2 cases; the examination after a certificate-based night-work request without delay.","evidenceIds":["e2","e6","e13","e14"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-b93863a4c6610e11b24b0bfb, p-bd4276514c0e53ab906bef52, p-9280169f87544978bea6bd0a.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Labour Act arts. 41 to 43bis were read in the archived Justel consolidation (labour-act-1971); art. 43 § 1 prints 'maximum vier werken' where weeks ('weken') are meant. Annex X.5-2 (which lists, among others, agents common on construction sites) was not read. The assessment form is the justification for suspension or exemption; Flie should store at most a reference and dates, not medical content.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.5-7, Art. X.5-9, Art. X.5-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52

- inputSha256: `dfd1e44eeafd03dd11ff29d4ae376cdfa6aefe14911f63522b225e4789e9eb63`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (context), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (cited), working-time-definitions-royal-decree-2001/p-515e720f7f4f9fc6d97859a3 (context), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), working-time-definitions-royal-decree-2001/p-9bd427fcd0d3fead26eb1c77 (cited), working-time-definitions-royal-decree-2001/p-8c3f8bee1a54d24470a2503d (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), rsz-dmfa-working-time-codification/p-0d3b82aeb947f93f35941e04 (cited), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1fb56fdf832ee502b54b5b18 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-29a693436467980c32bf0ae8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a8853fa094cd01972aa43f72 (context), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (context), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (cited), pc124-stamps-cao-binding-2019-06-23/p-f46e3b0039289c694e3cc7de (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52","kind":"definition","title":"Royal decree of 10 June 2001 art. 23: absences with guaranteed day wage (incapacity, other reasons) and the construction 'first day of bad weather' paid at half the normal wage under the royal decree of 16 December 1981","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"\"afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid\" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"\"afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid\" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"\"afwezigheid eerste dag wegens slecht weer bouwbedrijf\" : de afwezigheid op het werk waarvoor aan de werknemer"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9bd427fcd0d3fead26eb1c77","quote":"De \" afwezigheid eerste dag wegens slecht weer bouwbedrijf \" wordt als dusdanig gedefinieerd aangezien voor deze dagen een onvolledig loon betaald wordt."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9bd427fcd0d3fead26eb1c77","quote":"Ofschoon arbeidsrechtelijk geen onderscheid gemaakt wordt naargelang de reden van afwezigheid waarvoor het gewaarborgd dagloon verschuldigd is, worden ten behoeve van de sociale zekerheid een drietal soorten"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e11","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e12","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen."},{"id":"e13","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-29a693436467980c32bf0ae8","quote":"toekenning van de weerverletzegels aan hun"},{"id":"e14","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-29a693436467980c32bf0ae8","quote":"2,10 %, waarvan 2% bestemd is voor de"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van"},{"id":"e16","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"buitenlandse werkgever blijft wel gehouden de"},{"id":"e17","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toekenning van een volledig gewaarborgd dagloon"},{"id":"e18","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"garanderen bij onderbreking van de arbeidsdag"},{"id":"e19","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comit"},{"id":"e20","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"ressorteren met de volgende normale activiteit:"},{"id":"e21","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken"},{"id":"e22","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e23","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e24","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van"},{"id":"e25","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"12 september 2013 wordt vervangen door de"},{"id":"e26","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e27","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e28","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e29","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e30","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-c2837441aa5b614180ada3f4","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019"},{"id":"e31","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019"},{"id":"e32","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e33","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers declaring absences covered by the guaranteed day wage; for the construction bad-weather half wage, employers and workers of undertakings under joint committee 124 whose normal activity is one listed in art. 1 of the royal decree of 16 December 1981.","evidenceIds":["e1","e4","e19","e20"]},"action":{"text":"Distinguish three kinds: guaranteed day wage for incapacity (illness or accident), guaranteed day wage for another reason (not starting or continuing work, or not in time), both paid under art. 27 of the Employment Contracts Act as if the day's task had been completed, and the construction 'first day of bad weather', for which half the normal wage is paid under art. 2 of the royal decree of 16 December 1981 when the worker cannot continue the work he was doing.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"According to the Report, labour law makes no distinction by reason, but social security does; the bad-weather first day is defined separately because an incomplete wage is paid.","evidenceIds":["e6","e7"]},{"text":"Under art. 1bis of the royal decree of 16 December 1981, a worker who is fit for work when leaving for work and finds on arriving at the site that he can start his normal task, but who, except in case of strike, cannot continue the work he was doing because of bad weather, is entitled to the wage he would have earned had he completed his day's task. Under art. 2 the employer may pay half the normal wage for the hours not worked only if the Construction Workers' Subsistence Fund pays the complement. The employer or his delegate decides whether the bad weather suspends the work (art. 3).","evidenceIds":["e21","e22","e9","e10","e11"]},{"text":"RSZ guidance (DmfA instructions 2026/4, not law): code 4 'afwezigheid eerste dag wegens slecht weer bouwbedrijf' may be used only for days on which the work had already started.","evidenceIds":["e12"]},{"text":"PC 124 agreements (CAO): employers in category A, construction code 024, or category B, code 054, owe the Construction Workers' Subsistence Fund a contribution of 2.10 pct., of which 2 pct. serves to grant bad-weather stamps ('weerverletzegels') to their workers (agreement of 12 September 2013, art. 3). The rules on the payment of contributions and the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium; such an employer stays bound by the general Belgian statutory provisions that guarantee a full guaranteed day wage when the working day is interrupted by bad weather (art. 1, § 2 of the agreement of 12 September 2013, as replaced by art. 2 of the agreement of 14 February 2019). The agreement of 12 September 2013 (117345/CO/124) was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014) and the amendment of 14 February 2019 (151099/CO/124) by the royal decree of 23 June 2019 (Belgian Official Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 each is generally binding from its entry into force, on 1 September 2013 and 1 January 2019, less than a year before publication.","evidenceIds":["e14","e13","e15","e16","e17","e18","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35"]}],"exceptions":[{"text":"The construction bad-weather first day derogates from art. 27 of the Employment Contracts Act.","evidenceIds":["e8","e5"]},{"text":"The employer is released from the art. 2 payment when, on the day concerned, the worker fails to follow the instructions given to him on stopping work, resuming work, remaining at the employer's disposal or carrying out the tasks referred to in art. 3, second paragraph (art. 4 of the royal decree of 16 December 1981).","evidenceIds":["e23"]}],"quantities":[{"text":"Half the normal wage for the construction bad-weather first day.","evidenceIds":["e5"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-0a65b2d00d68638a4ec1e2ac, p-9bd427fcd0d3fead26eb1c77).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the royal decree of 16 December 1981 (bad-weather-wages-royal-decree-1981) was read. Its art. 2 covers the hours lost on a day on which work had begun and could not be continued; the decree itself does not use the words 'first day', which appear only in the 2001 label. The RSZ instruction for code 4 reads the same way (guidance, not law). So 'first day' is the day on which the work is interrupted; later whole days without work fall under temporary unemployment for bad weather (art. 50 of the Employment Contracts Act), not under this definition.","9 December 2026, archived texts: the PC 124 agreement of 12 September 2013 on loyalty and bad-weather stamps (pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps) and its amendment of 14 February 2019 (pc124-cao-2019-02-14-stamps) were read; both are two-column scans, so the quotes are short Dutch line fragments. The royal decrees that make them generally binding are archived with the agreements annexed (pc124-stamps-cao-binding-2014-04-28 and pc124-stamps-cao-binding-2019-06-23). No saved agreement says in terms that the bad-weather stamp is the 'complement' of art. 2 of the royal decree of 16 December 1981; the 2019 clause points that way, since an employer outside the stamp scheme owes the full day wage for the interrupted day. Whether the 2013 agreement is still in force unchanged, and the value of the stamp for a worker, were not established. The agreement of 5 February 2026 on supplementary unemployment allowances (pc124-cao-2026-02-05-supplementary-unemployment-allowances), which the download list names for this point, concerns another payment: its 'wettelijke vergoeding' is the supplement of art. 51, § 8 of the Employment Contracts Act for days of temporary unemployment (EUR 2 a day, arts. 13 and 14, p-9746cc2ea87a082b13778d73 and neighbouring passages), not the half wage of the interrupted day.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a bad-weather stop on site could be recorded as its own absence type for the payroll export; Flie must not decide whether the weather made work impossible (the employer decides) or compute the half wage.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the actor now carries the scope of art. 1 of the royal decree of 16 December 1981 (e19, e20); the second condition adds the worker's right to the full day wage under its art. 1bis (e21, e22); art. 4 (employer released from the art. 2 payment when the worker disregards instructions) is added as an exception (e23); the foreign-employer clause is cited as art. 1, § 2 of the agreement of 12 September 2013 as replaced by art. 2 of the agreement of 14 February 2019 (e24, e25) and limited to the bad-weather stamp rules."]}
```

## lk-3207f2db-aa03-433b-9a2d-46a343529e03

- inputSha256: `22fafe7f7c4273560dc3cd666119888d2ed4262c6ab41a29d8d9c9bf2aecef99`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (context), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (cited), wellbeing-at-work-code-2017/p-edfe05816aedea4d060a41fa (context), wellbeing-at-work-code-2017/p-b22f32fe7feb1573585ff89a (cited), wellbeing-at-work-code-2017/p-358d534f264d2e6bf245f868 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-99eee061294d1ca3cbfbc025 (context), wellbeing-at-work-code-2017/p-fa4e8f1464556d357cdbae32 (cited), wellbeing-at-work-code-2017/p-756750023d19028d94712db4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3207f2db-aa03-433b-9a2d-46a343529e03","kind":"obligation","title":"For trainees (pupils or students working with an employer under a school learning programme) the employer analyses the risks as for young workers and sets prevention measures; before putting a trainee on a post needing health surveillance it gives the trainee and the school a document on the post, prevention measures, the specific risk, the trainee's obligations and any training, kept available to the inspector (Codex arts. X.4-2, X.4-3 and X.4-5)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a285b3ee1871242eaedecc3d","quote":"De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"Vooraleer een stagiair te werk te stellen op een werkpost of aan een activiteit waarvoor een type van gezondheidstoezicht noodzakelijk is, verstrekt de werkgever aan de stagiair en aan de onderwijsinstelling waar deze stagiair is ingeschreven, een document"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"alle toe te passen preventiemaatregelen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"de verplichtingen die de stagiair moet naleven in verband met de risico's eigen aan de werkpost of de activiteit;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"Dit document wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"met het oog op het opdoen van beroepservaring;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a285b3ee1871242eaedecc3d","quote":"Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10,"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"de beschrijving van de werkpost of de activiteit die een passend gezondheidstoezicht vereist;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"de aard van het risico dat een specifiek gezondheidstoezicht vereist;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"in voorkomend geval, de aangepaste opleiding met het oog op de toepassing van de preventiemaatregelen."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa4e8f1464556d357cdbae32","quote":"<Opgeheven bij KB 2019-05-22/18, art. 2, 009; Inwerkingtreding : 30-06-2019>"}],"actor":{"text":"Employer taking on a trainee (stagiair): a pupil or student who actually works for the employer under a learning programme of an educational institution, in conditions similar to its workers, to gain professional experience.","evidenceIds":["e1","e7","e12"]},"action":{"text":"Analyse the trainee's risks as under art. X.3-3 and set prevention measures, applying arts. X.3-4, X.3-8 and X.3-10 § 2 (the young-worker prevention measures, ban on dangerous work and its exception for training; art. X.4-3 also still cites art. X.3-9, which was repealed from 30 June 2019); before putting the trainee on a post or activity requiring health surveillance, give the trainee and the school a document describing the post, all prevention measures, the risk requiring specific surveillance, the trainee's obligations and any adapted training; keep it available to the inspector.","evidenceIds":["e2","e3","e4","e5","e6","e8","e9","e10","e11","e14"]},"timing":[{"text":"The document is given before the trainee starts on such a post.","evidenceIds":["e3"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-56cafdfa486867570ea6d84a, p-a285b3ee1871242eaedecc3d, p-b22f32fe7feb1573585ff89a.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Vocational training under art. 2 § 1 of the Welfare Act is excluded from \"educational institution\"; that law was not read here.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.4-2, Art. X.4-3, Art. X.4-5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-569ee0e7-91c7-4100-8451-1561735bebb5

- inputSha256: `6fbe877cd10e71a787c74e30cfa4ce7f8272f3c7d991be53d5fa640cbd31bfc7`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (context), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (cited), wage-protection-act-1965/p-3787094b89ac0bdcc1e5c932 (cited), wage-protection-act-1965/p-989e2e86baeb06045556e5a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-569ee0e7-91c7-4100-8451-1561735bebb5","kind":"threshold","title":"Wage Protection Act art. 6: part of the wage may be paid in kind only where customary or desirable in the sector or occupation, estimated in writing at hiring, capped at one fifth (two fifths with housing), limited to listed benefits and without profit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Het mag een vijfde van het totale bruto-loon niet overschrijden."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Als loon in natura mogen alleen worden verstrekt:"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Bij de betaling in natura mag de werkgever geen winst nastreven."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"die in geen geval meer dan de normale handelswaarde mag bedragen."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-3787094b89ac0bdcc1e5c932","quote":"of van de Nationale Arbeidsraad kan de Koning voor bepaalde categorie"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid."},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-3df9d7196edbf56881f4aee1","quote":"Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May pay part of the wage in kind where that is customary or desirable given the sector or occupation, estimating it in writing and informing the worker at hiring.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only listed benefits may be given in kind (housing; gas, electricity, water, heating, fuel; use of land; food at the workplace; tools and work clothing and their upkeep where no law obliges the employer to provide them; materials the worker must bear), never spirits or harmful products.","evidenceIds":["e5","e6","e7"]},{"text":"No profit: utilities, tools and work clothing, and materials (§ 2, 2°, 5° and 6°) are valued at cost, never above normal market value; food and housing other than a house or flat are valued at the flat-rate amounts used for social-security contributions. Except for that food and housing, the employer bears the burden of proof.","evidenceIds":["e8","e9","e12","e13","e10"]}],"exceptions":[{"text":"Context (art. 6 § 4): on a joint committee's or the National Labour Council's proposal the King may derogate from the caps and the list for certain categories or established occupational customs.","evidenceIds":["e11"]}],"quantities":[{"text":"At most one fifth of total gross wage; two fifths where the employer provides a house or flat; one half for domestic staff, caretakers and apprentices or trainees who are fully housed and fed by the employer.","evidenceIds":["e3","e4","e14"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-3787094b89ac0bdcc1e5c932, p-3df9d7196edbf56881f4aee1; p-3787094b89ac0bdcc1e5c932 is context.","Art. 6 § 4 is in context passage p-3787094b89ac0bdcc1e5c932; no derogating royal decree was checked.","9 December 2026, later saved texts: the PC 124 collective agreement of 12 June 2014 on various working conditions (registration 123026/CO/124; pc124-cao-2014-06-12-board-lodging, deposited text) was read. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015; pc124-cao-binding-2015-04-10-working-conditions-123026, p-c2885f53596d5e439543c582), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 (collective-agreements-act-1968, p-0bdd4ed71d11f396d4bbc92d) the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. Its art. 4 obliges the employer to provide proper board and lodging to a worker whose workplace is too far from home to return daily, and its art. 5 lets the employer pay a lodging allowance (EUR 12.47) and a board allowance (EUR 26.11) per working day instead, amounts of 1 July 2014 that are indexed quarterly. The agreement does not call this board and lodging a wage in kind and does not refer to art. 6; whether art. 6 and its caps apply to it was not established. No derogating royal decree under art. 6, § 4 was found in the later saved texts.","For Flie: work clothing and tools that the employer must provide under safety law cannot be counted as wage in kind; Flie does not value benefits.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac

- inputSha256: `2dda8a5aeeb56e6e9b08c9244789c27aec2d41efcdc8713394369b9f4d123a18`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-70c79e3e4807ca3e0aedd08a (context), work-rules-act-1965/p-6351960701595729fabbfa77 (cited), work-rules-act-1965/p-a063ae74e768efe03f789929 (context), labour-act-2026-05-18/p-d7136951964ac595320683ee (context), labour-act-2026-05-18/p-1b288f306174d95be2235327 (cited), labour-act-2026-05-18/p-01bfd71e158239e41c9a7a2a (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (cited), work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (cited), work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (context), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (cited), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (cited), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-01ba7b6a12d3087cc7c7d0ba (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (cited), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), diverse-provisions-act-2006-12-27-i/p-672dc2c672910a1c08ea2a29 (context), diverse-provisions-act-2006-12-27-i/p-788a66f170b4c1bff6b79ec1 (cited), diverse-provisions-act-2006-12-27-i/p-dca3684febf459b6d397ca07 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac","kind":"deadline","title":"Work Rules Act art. 11: with a works council, drafts of work rules are posted and discussed 15 to 30 days later; agreed rules take effect 15 days after agreement unless another date is set (derogating routes listed as exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Ingeval er een ondernemingsraad bestaat, stelt deze het reglement op en brengt de wijzigingen in een bestaand reglement aan."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Deze ontwerpen worden door de werkgever aan elk lid van de ondernemingsraad medegedeeld."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Zij worden bovendien tegelijk ter kennis van de werknemers gebracht door aanplakking op een zichtbare en toegankelijke plaats binnen de onderneming."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"ten vroegste vijftien dagen en uiterlijk dertig dagen na de dag van de aanplakking wordt bijeengeroepen."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"wordt het desbetreffende geschil uiterlijk vijftien dagen na de dag van de vergadering van de ondernemingsraad"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Indien het daarin niet slaagt, wordt het geschil door het paritair comit"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"treedt vijftien dagen na de datum van het akkoord of van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"(1)<W 2026-05-18/10, art. 3, 032; Inwerkingtreding : 01-06-2026>"},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-1b288f306174d95be2235327","quote":"In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-1b288f306174d95be2235327","quote":"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Zijn beslissing is enkel geldig wanneer zij ten minste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen."},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen"},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet"},{"id":"e23","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e44","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8f4ee4c3eddcd42a66f77c33","quote":"arbeidsweek is een alternatief voor de regeling die"},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"gebruiken het ad hoc-toetredingsformulier met het"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel-"},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"over de aanvragen tôt goedkeuring van de toetre-"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"geen beslissing wordt genomen, wordt de toetre-"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"dingsovereenkomst of -akte als goedgekeurd be-"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Artikel 47 § 1. De werkgever voegt de uurroosters"},{"id":"e52","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"bij zijn arbeidsreglement. Die toevoeging brengt,"},{"id":"e53","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"tijdens de toepassingsduur, van rechtswege de"},{"id":"e54","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"wijziging van het arbeidsreglement mee."},{"id":"e55","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"aanplakking in de gebouwen van de onderneming"},{"id":"e56","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"of op de bouwplaatsen, ingelicht over het"},{"id":"e57","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"Artikel 7. § 1. Onder voorbehoud van de bijzonde-"},{"id":"e58","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"eenkomstig de wet van 8 april 1965 tôt instelling"},{"id":"e59","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e60","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij"},{"id":"e61","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e62","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-788a66f170b4c1bff6b79ec1","quote":"In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten in uitvoering van en conform met de bepalingen van dit hoofdstuk, die het arbeidsreglement wijzigen, in dit reglement ingeschreven zodra deze collectieve arbeidsovereenkomst werd neergelegd"},{"id":"e63","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e64","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e65","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e66","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e67","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e68","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e69","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e70","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The works council, where one exists, and the employer.","evidenceIds":["e1","e2"]},"action":{"text":"The works council draws up and amends the work rules; the employer communicates every draft to each council member and at the same time posts it in a visible, accessible place in the undertaking.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Disagreements go to the official designated by the King (within 15 days after the meeting), then to the competent joint committee, which decides by a 75 % majority of each side; from 1 June 2026 (Act of 18 May 2026, art. 3, in force under its art. 27) a lighter majority applies to drafts extending the working-time framework or introducing a schedule outside it. Under the lighter rule the votes of all present representatives of one representative employers' organisation and of one representative workers' organisation suffice; it also covers a draft that introduces a schedule where the existing work rules set no framework.","evidenceIds":["e5","e6","e8","e9","e10","e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"Art. 14: the rules of arts. 11 to 13 are not binding (1°) for a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods following a derogation from the general working-time regime, for which the employer instead posts in the premises, at least 24 hours ahead, a dated and signed notice stating the date the change takes effect, and (2°) for changes to the factual entries listed there (see lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb).","evidenceIds":["e16","e60","e61"]},{"text":"Art. 12bis: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing a work regime under NAR collective agreement no. 46 of 23 March 1990 (night work) that amend the work rules are inserted in the work rules from the deposit of that agreement at the registry.","evidenceIds":["e17","e18"]},{"text":"Art. 12ter § 1: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing flexible schedules within the meaning of Labour Act art. 20bis are inserted from its deposit, provided it contains all entries required by art. 6, 1°, fourth paragraph; § 3: if a joint-body agreement does not meet that condition but clearly sets the working time, its calculation and the difference between alternative and normal schedules, the employer may adapt the work rules in derogation from arts. 11 and 12, at the earliest from its deposit; § 4: otherwise a joint-body agreement may lay down its own amendment procedure derogating from arts. 11 and 12.","evidenceIds":["e19","e20","e21","e22"]},{"text":"Art. 12ter/1: in derogation from arts. 11 and 12, the provisions of a collective agreement extending the reference periods of Labour Act art. 26bis and art. 11bis of the Act of 3 July 1978 are inserted in the work rules from its deposit, in so far as needed to comply with art. 6.","evidenceIds":["e23"]},{"text":"Art. 6/1 § 3: in derogation from arts. 11 and 12, the provisions of a company-level collective agreement under Labour Act art. 20ter (flexitime) that amend the work rules are inserted from its deposit, provided it contains all entries of art. 6/1 § 1 (see lk-88434593-6337-457f-91b4-3de21c9dd3c0).","evidenceIds":["e24"]},{"text":"Labour Act art. 20bis/1 § 4: in derogation from arts. 11 and 12 of the Work Rules Act, the provisions of a collective agreement introducing the four-day full-time regime of that article that amend the work rules are inserted from the registration of that agreement.","evidenceIds":["e26","e27"]},{"text":"Labour Act art. 26bis § 2bis: the 91 hours a calendar year worked under Labour Act art. 25 or art. 26 § 1, 3°, that at the worker's request are not counted for the average may be raised to 130 or 143 hours by procedures set by the King, in which the King may allow derogations from arts. 11 and 12 of the Work Rules Act; whether and how any royal decree uses this was not checked.","evidenceIds":["e41","e42","e25"]},{"text":"Act of 27 December 2006 containing various provisions (I), art. 209 (chapter XI, 'Plus Minus Conto'): in derogation from arts. 11 and 12, the provisions of a collective agreement concluded under and in conformity with that chapter that amend the work rules are entered in the work rules as soon as that agreement has been deposited at the registry of the FPS Employment. The chapter applies only to firms meeting the cumulative characteristics of its art. 204 and a sector regime made generally binding (art. 208); whether any construction firm falls within it was not checked.","evidenceIds":["e62"]},{"text":"Labour Act art. 38 § 1 (from 1 June 2026, Act of 18 May 2026, art. 16; Justel footnote 2): a night-work regime is introduced either by a collective agreement concluded between the employer and all organisations represented in the union delegation in the firm, or under arts. 11 and 12 of the Work Rules Act; in derogation from arts. 11 and 12, the provisions of such a collective agreement that amend the work rules are inserted in the work rules from its deposit at the registry. What counts as a night-work regime is set by the King (art. 38 § 4); that decree was not checked.","evidenceIds":["e28","e29","e35"]},{"text":"Labour Act art. 38 § 2 (same date): in firms of the distribution and related sectors, including e-commerce, within the meaning of art. 35 § 2, a night-work regime may be introduced by a collective agreement (not limited to one concluded with all union-delegation organisations) or under arts. 11 and 12; the agreement's provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. In other firms, a night-work regime for logistics and support services connected with e-commerce may be introduced by a collective agreement whose provisions amending the work rules are likewise inserted from its deposit.","evidenceIds":["e30","e31","e32","e33","e35"]},{"text":"Labour Act art. 36, third paragraph (from 1 June 2026, Act of 18 May 2026, art. 14; Justel footnote 1): for logistics and support services connected with e-commerce in movable goods, work between 20:00 and 06:00 that is not a night-work regime under art. 38 may be introduced by a collective agreement whose provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. Outside that route, the hours and schedule of such a 20:00-06:00 regime are set through arts. 11 and 12 (art. 36, first paragraph).","evidenceIds":["e38","e39","e36","e40"]},{"text":"PC 124 collective agreement of 22 December 2005 on working-time organisation (78810/CO/124; in force 1 January 2006, art. 58), for a firm in its scope that adheres to its sector regime of the flexible working week (chapter 4, section 2, which art. 14 calls an alternative to the regime of Labour Act art. 20bis) or of 10 hours a day (chapter 5) (art. 38): adhesion is made with an adhesion act (firms without a union delegation and with fewer than 50 RSZ-declared workers on 30 June of the previous year, after an 8-day observations register, arts. 40 § 2 and 42) or a collective adhesion agreement (art. 40 § 3, art. 43), with a document listing the schedules that may be applied (art. 40 § 4), and is approved by the Restricted Committee or deemed approved if it does not decide within the art. 45 period (arts. 44 to 46). Art. 47 § 1 (sub-section 'Uitvoering') then has the employer join the schedules to its work rules; this addition changes the work rules by right ('van rechtswege') during the application period. Art. 47 § 2 requires the workers to be informed beforehand, by posting in the firm's buildings or on the building sites, of the weekly schedule resulting from the use of the art. 16 or 30 credit. Art. 7 § 1 otherwise makes schedule changes follow the Work Rules Act, subject to the agreement's special provisions. The agreement was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2). Under art. 32 of the Act of 5 December 1968 it is generally binding from its entry into force on 1 January 2006, less than a year before publication, for all PC 124 employers and workers within its scope (art. 31 of that Act). Not established: which Work Rules Act provision (for example art. 12ter § 4) it relies on, since the agreement names none (see lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99).","evidenceIds":["e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e63","e64","e65","e66","e67","e68","e69","e70"]}],"timing":[{"text":"The council meeting is convened at the earliest 15 and at the latest 30 days after the day of posting.","evidenceIds":["e4"]},{"text":"Work rules based on an agreement or a joint committee decision take effect 15 days after the agreement or decision, unless another date is set.","evidenceIds":["e7"]},{"text":"Labour Act art. 36, second paragraph, and art. 38 § 2, third paragraph (from 1 June 2026): where a 20:00-06:00 regime that is not a night-work regime, or, in the distribution and related sectors, a night-work regime, is introduced through arts. 11 and 12 and the official, in the conciliation attempt of art. 11, sixth paragraph (or art. 12, seventh paragraph), finds that it is a lawful regime, he informs the employer and, where applicable, the chair of the works council; the work rules then take effect on the 8th day after that notification, not 15 days after an agreement. How this fits the other steps of art. 11 is not stated in the texts read.","evidenceIds":["e37","e34","e40","e35"]}],"quantities":[{"text":"15 to 30 days after posting; 15 days to entry into force unless another date is set; 8th day after the official's notification under Labour Act arts. 36 and 38 § 2; at least 24 hours' notice under art. 14, 1°; 91 hours (raisable to 130 or 143) under Labour Act art. 26bis § 2bis.","evidenceIds":["e4","e7","e37","e34","e61","e41","e42"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-6351960701595729fabbfa77.","Most PC 124 companies without a works council follow art. 12 instead (see the separate art. 12 proposition).","For Flie: a change of standard working hours or site start times written into the work rules through this art. 11 procedure is not in force until it ends; temporary changes under art. 14 and changes inserted from the deposit or registration of a collective agreement under arts. 6/1 § 3, 12bis, 12ter or 12ter/1 of this Act, Labour Act art. 20bis/1 § 4, art. 36, third paragraph, or art. 38 §§ 1 and 2, or art. 209 of the Act of 27 December 2006 (I) follow their own rules; a night or 20:00-06:00 regime found lawful by the official under Labour Act art. 36 or 38 § 2 takes effect on the 8th day after the official's notification; switching to an alternative schedule already in the work rules under art. 14bis needs a separate 7-day notice; and schedules joined to the work rules after an approved adhesion to a sector regime of the PC 124 agreement of 22 December 2005 change the work rules by right for the application period (art. 47 § 1). These are the routes identified in the archived texts; the list is not complete and a route not listed is not thereby excluded. Flie does not decide which route applies.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-12: the exceptions list was empty although other provisions derogate from art. 11; added with quotes, consistent with the art. 12 record lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, Work Rules Act arts. 14, 12bis, 12ter §§ 1, 3, 4, 12ter/1 and 6/1 § 3, Labour Act arts. 20bis/1 § 4, 26bis § 2bis, 36 and 38 §§ 1-2 (labour-act-1971, Justel text updated to 1 June 2026, arts. 36 and 38 as replaced by the Act of 18 May 2026, arts. 14 and 16, in force 1 June 2026, read only as consolidated by Justel) and the PC 124 agreement of 22 December 2005 adhesion route (arts. 7 § 1, 14, 38, 40, 42 to 47, 58; made generally binding by the royal decree of 24 September 2006, archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24). Also added art. 209 of the Act of 27 December 2006 (I) (Plus Minus Conto), which the art. 12 record does not list. Added the 8th-day entry into force after the official's finding of lawfulness (Labour Act art. 36, second paragraph; art. 38 § 2, third paragraph, which refer to art. 11, sixth paragraph), the art. 14, 1° 24-hour notice and a Flie note; the title now keeps 'unless another date is set'. The prior consultation of Labour Act art. 38 § 3 and the conditions of art. 38 § 5 were not added.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0

- inputSha256: `7fe26a1003359c65b4d8917f07b350f5e3296cd0d149c49cd3ca04b88ff497ec`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-6351960701595729fabbfa77 (context), work-rules-act-1965/p-a063ae74e768efe03f789929 (cited), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (cited), labour-act-2026-05-18/p-1b288f306174d95be2235327 (context), labour-act-2026-05-18/p-01bfd71e158239e41c9a7a2a (cited), labour-act-2026-05-18/p-8ed9b49468cac45d1f9fe135 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (cited), work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (context), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (cited), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (cited), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-01ba7b6a12d3087cc7c7d0ba (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (cited), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0","kind":"deadline","title":"Work Rules Act art. 12: without a works council, draft work rules are posted with a 15-day observations register; without remarks they take effect on the 15th day after posting","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Elke werknemer kan bovendien een afschrift van de tekst van dat ontwerp ontvangen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Gedurende een termijn van vijftien dagen te rekenen van de dag van de aanplakking, houdt de werkgever een register ter beschikking van de werknemers"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Hun naam mag niet medegedeeld of ruchtbaar gemaakt worden."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Zodra die termijn is verstreken, zendt de werkgever het register ter inzage aan de voornoemde ambtenaar."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"doet hij deze binnen vier dagen kennen aan de werkgever, die ze door aanplakking ter kennis van de werknemers brengt. Deze ambtenaar tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Indien hij daarin slaagt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de achtste dag na die van de verzoening in werking."},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"treedt vijftien dagen na de datum van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"(1)<W 2026-05-18/10, art. 4, 032; Inwerkingtreding : 01-06-2026>"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Zijn beslissing is enkel geldig wanneer zij tenminste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-01bfd71e158239e41c9a7a2a","quote":"artikel 12, elfde lid, aangevuld met de volgende zinnen:"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Gedurende dezelfde termijn van vijftien dagen kunnen de werknemers of hun afgevaardigden bedoeld in het vorige lid, hun opmerkingen ook bij een behoorlijk ondertekend schrijven toezenden aan de ambtenaar door de Koning aangewezen krachtens artikel 21."},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"maakt de door de Koning aangewezen ambtenaar de zaak aanhangig bij de Nationale Arbeidsraad."},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Voor de ondernemingen die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht, moet deze ambtenaar in het proces-verbaal van niet-verzoening"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990"},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen"},{"id":"e23","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1"},{"id":"e25","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen"},{"id":"e26","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet"},{"id":"e27","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e28","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids"},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e44","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8f4ee4c3eddcd42a66f77c33","quote":"arbeidsweek is een alternatief voor de regeling die"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"gebruiken het ad hoc-toetredingsformulier met het"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel-"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e52","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"over de aanvragen tôt goedkeuring van de toetre-"},{"id":"e53","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"geen beslissing wordt genomen, wordt de toetre-"},{"id":"e54","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"dingsovereenkomst of -akte als goedgekeurd be-"},{"id":"e55","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Artikel 47 § 1. De werkgever voegt de uurroosters"},{"id":"e56","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"bij zijn arbeidsreglement. Die toevoeging brengt,"},{"id":"e57","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"tijdens de toepassingsduur, van rechtswege de"},{"id":"e58","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"wijziging van het arbeidsreglement mee."},{"id":"e59","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"aanplakking in de gebouwen van de onderneming"},{"id":"e60","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"of op de bouwplaatsen, ingelicht over het"},{"id":"e61","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"Artikel 7. § 1. Onder voorbehoud van de bijzonde-"},{"id":"e62","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"eenkomstig de wet van 8 april 1965 tôt instelling"},{"id":"e63","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e64","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e65","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e66","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e67","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e68","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e69","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e70","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e71","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"An employer without a works council.","evidenceIds":["e1"]},"action":{"text":"Draws up each draft of or amendment to the work rules, posts it for the workers, gives any worker a copy on request, keeps an observations register available for 15 days, then sends the register to the designated official.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Workers or their delegates may also send their observations within the same 15 days by duly signed letter to the official designated by the King under art. 21; their names may not be disclosed.","evidenceIds":["e15","e4"]},{"text":"If there are observations, the official passes them to the employer within four days, the employer posts them, and the official tries to conciliate within 30 days; failing that the dispute goes to the competent joint committee (or, where a sector has no joint committee, the official refers it to the National Labour Council, which designates the joint committee of firms with a similar activity), which makes a last conciliation attempt and otherwise decides. For firms usually employing fewer than 50 workers on average without a union delegation, the official's minutes of non-conciliation on a dispute about the Labour Act art. 20bis derogation or the art. 26bis extension of the reference period must record the employer's reasons and the workers' observations. The joint committee's decision is valid only with at least 75 % of the votes cast by each side; from 1 June 2026 (Act of 18 May 2026, art. 4, in force under its art. 27; Justel footnote 1) a lighter rule applies to a draft amendment of existing work rules that extends the working-time framework of art. 6 § 1, 1°, introduces a schedule outside it or, where the existing rules set no framework, introduces a schedule: the votes of at least all present representatives of one representative employers' organisation and of one representative workers' organisation suffice. The lighter rule is worded only for amendments of existing work rules, not for a first set of work rules.","evidenceIds":["e7","e18","e19","e11","e12","e16","e17","e10","e13","e14"]}],"exceptions":[{"text":"Art. 14: the rules of arts. 11 to 13 are not binding for the temporary changes and factual entries listed there (see lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb).","evidenceIds":["e20"]},{"text":"Art. 12bis: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing a work regime under NAR collective agreement no. 46 of 23 March 1990 (night work) that amend the work rules are inserted in the work rules from the deposit of that agreement at the registry.","evidenceIds":["e21","e22"]},{"text":"Art. 12ter § 1: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing flexible schedules within the meaning of Labour Act art. 20bis are inserted from its deposit, provided it contains all entries required by art. 6, 1°, fourth paragraph; § 3: if a joint-body agreement does not meet that condition but clearly sets the working time, its calculation and the difference between alternative and normal schedules, the employer may adapt the work rules in derogation from arts. 11 and 12, at the earliest from its deposit; § 4: otherwise a joint-body agreement may lay down its own amendment procedure derogating from arts. 11 and 12.","evidenceIds":["e23","e24","e25","e26"]},{"text":"Art. 12ter/1: in derogation from arts. 11 and 12, the provisions of a collective agreement extending the reference periods of Labour Act art. 26bis and art. 11bis of the Act of 3 July 1978 are inserted in the work rules from its deposit, in so far as needed to comply with art. 6.","evidenceIds":["e27"]},{"text":"Art. 6/1 § 3: in derogation from arts. 11 and 12, the provisions of a company-level collective agreement under Labour Act art. 20ter (flexitime) that amend the work rules are inserted from its deposit, provided it contains all entries of art. 6/1 § 1 (see lk-88434593-6337-457f-91b4-3de21c9dd3c0).","evidenceIds":["e28"]},{"text":"Labour Act art. 20bis/1 § 4: in derogation from arts. 11 and 12 of the Work Rules Act, the provisions of a collective agreement introducing the four-day full-time regime of that article that amend the work rules are inserted from the registration of that agreement.","evidenceIds":["e30","e31"]},{"text":"Labour Act art. 26bis § 2bis: the 91 hours a calendar year worked under Labour Act art. 25 or art. 26 § 1, 3°, that at the worker's request are not counted for the average may be raised to 130 or 143 hours by procedures set by the King, in which the King may allow derogations from arts. 11 and 12 of the Work Rules Act; whether and how any royal decree uses this was not checked.","evidenceIds":["e45","e46","e29"]},{"text":"Labour Act art. 38 § 1 (from 1 June 2026, Act of 18 May 2026, art. 16; Justel footnote 2): a night-work regime is introduced either by a collective agreement concluded between the employer and all organisations represented in the union delegation in the firm, or under arts. 11 and 12 of the Work Rules Act; in derogation from arts. 11 and 12, the provisions of such a collective agreement that amend the work rules are inserted in the work rules from its deposit at the registry. What counts as a night-work regime is set by the King (art. 38 § 4); that decree was not checked.","evidenceIds":["e32","e33","e39"]},{"text":"Labour Act art. 38 § 2 (same date): in firms of the distribution and related sectors, including e-commerce, within the meaning of art. 35 § 2, a night-work regime may be introduced by a collective agreement (not limited to one concluded with all union-delegation organisations) or under arts. 11 and 12; the agreement's provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. In other firms, a night-work regime for logistics and support services connected with e-commerce may be introduced by a collective agreement whose provisions amending the work rules are likewise inserted from its deposit.","evidenceIds":["e34","e35","e36","e37","e39"]},{"text":"Labour Act art. 36, third paragraph (from 1 June 2026, Act of 18 May 2026, art. 14; Justel footnote 1): for logistics and support services connected with e-commerce in movable goods, work between 20:00 and 06:00 that is not a night-work regime under art. 38 may be introduced by a collective agreement whose provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. Outside that route, the hours and schedule of such a 20:00-06:00 regime are set through arts. 11 and 12 (art. 36, first paragraph).","evidenceIds":["e42","e43","e40","e44"]},{"text":"PC 124 collective agreement of 22 December 2005 on working-time organisation (78810/CO/124; in force 1 January 2006, art. 58), for a firm in its scope that adheres to its sector regime of the flexible working week (chapter 4, section 2, which art. 14 calls an alternative to the regime of Labour Act art. 20bis) or of 10 hours a day (chapter 5) (art. 38): adhesion is made with an adhesion act (firms without a union delegation and with fewer than 50 RSZ-declared workers on 30 June of the previous year, after an 8-day observations register, arts. 40 § 2 and 42) or a collective adhesion agreement (art. 40 § 3, art. 43), with a document listing the schedules that may be applied (art. 40 § 4), and is approved by the Restricted Committee or deemed approved if it does not decide within the art. 45 period (arts. 44 to 46). Art. 47 § 1 (sub-section 'Uitvoering') then has the employer join the schedules to its work rules; this addition changes the work rules by right ('van rechtswege') during the application period. Art. 47 § 2 requires the workers to be informed beforehand, by posting in the firm's buildings or on the building sites, of the weekly schedule resulting from the use of the art. 16 or 30 credit. Art. 7 § 1 otherwise makes schedule changes follow the Work Rules Act, subject to the agreement's special provisions. The agreement was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2). Under art. 32 of the Act of 5 December 1968 it is generally binding from its entry into force on 1 January 2006, less than a year before publication, for all PC 124 employers and workers within its scope (art. 31 of that Act). Not established: which Work Rules Act provision (for example art. 12ter § 4) it relies on, since the agreement names none (see lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99).","evidenceIds":["e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71"]}],"timing":[{"text":"No observations: the new rules or amendment take effect on the 15th day after posting.","evidenceIds":["e6"]},{"text":"Successful conciliation: in force on the 8th day after conciliation; joint committee decision: 15 days after the decision unless another date is set.","evidenceIds":["e8","e9"]},{"text":"Labour Act art. 36, second paragraph, and art. 38 § 2, third paragraph (from 1 June 2026): where a 20:00-06:00 regime that is not a night-work regime, or, in the distribution and related sectors, a night-work regime, is introduced through arts. 11 and 12 and the official, in the conciliation attempt of art. 12, seventh paragraph (or art. 11, sixth paragraph), finds that it is a lawful regime, he informs the employer (and any works-council chair); the work rules then take effect on the 8th day after that notification. How this relates to the 8th day after a successful conciliation in art. 12 is not stated in the texts read.","evidenceIds":["e41","e38","e44","e39"]}],"quantities":[{"text":"15-day register period; 4 days; 30-day conciliation; 75 % of the votes of each side in the joint committee; 8th day after the official's notification under Labour Act arts. 36 and 38 § 2; 91 hours (raisable to 130 or 143) under Labour Act art. 26bis § 2bis.","evidenceIds":["e3","e7","e11","e41","e38","e45","e46"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-a063ae74e768efe03f789929.","Related: lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6 (PC 124 agreement of 12 June 2014: adhesion-act procedure with an 8-day register for raising the Labour Act art. 26bis § 2bis quota of hours not counted for the average from 91 to at most 143 a year), which follows its own CAO procedure; lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99 (adhesion form and 8-day register under the PC 124 agreement of 22 December 2005 for its sector flexible-week and 10-hour regimes).","For Flie: a change of standard working hours or sites' start times written into the work rules through this art. 12 procedure is not in force until the procedure ends; temporary changes under art. 14 and changes inserted from the deposit or registration of a collective agreement under arts. 6/1 § 3, 12bis, 12ter or 12ter/1 of this Act or Labour Act art. 20bis/1 § 4, art. 36, third paragraph, or art. 38 §§ 1 and 2 follow their own rules, a night or 20:00-06:00 regime found lawful by the official under Labour Act art. 36 or 38 § 2 takes effect on the 8th day after the official's notification, and switching to an alternative schedule already in the work rules under art. 14bis needs a separate 7-day notice, and schedules joined to the work rules after an approved adhesion to a sector regime of the PC 124 agreement of 22 December 2005 change the work rules by right for the application period (art. 47 § 1). These are the routes identified in the archived Work Rules Act, Labour Act and PC 124 working-time agreements; other statutory or sector routes may exist, so the list is not complete and a route not listed here is not thereby excluded. Flie does not decide which route applies.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: the exceptions list was empty although the Act and the Labour Act provide other routes for amending the work rules; arts. 14, 12bis, 12ter §§ 1, 3, 4, 12ter/1 and 6/1 § 3 of this Act and Labour Act arts. 20bis/1 § 4 and 26bis § 2bis (labour-act-1971, Justel text updated to 1 June 2026) were added with quotes, the Flie note was narrowed, the letter route to the official is now quoted, and the 2026 lighter-majority rule is limited to draft amendments of existing work rules as its wording says. The NAR referral and the small-firm minutes content were added. The list of derogations is from the archived texts read; other laws may contain further ones.","LR5 improvement 2026-12-11: added from the archived Labour Act (labour-act-1971, Justel text updated to 1 June 2026, arts. 36 and 38 as replaced by the Act of 18 May 2026, arts. 14 and 16, in force 1 June 2026) the routes that bypass arts. 11 and 12 for night-work regimes (art. 38 § 1, second paragraph, and § 2) and for e-commerce work between 20:00 and 06:00 (art. 36, third paragraph), and the entry into force on the 8th day after the official's notification that the regime is lawful (art. 36, second paragraph; art. 38 § 2, third paragraph); the art. 26bis § 2bis hours are now described as hours worked under art. 25 or 26 § 1, 3°, not as voluntary hours. The prior consultation of art. 38 § 3 and the conditions of art. 38 § 5 were not added here. The Act of 18 May 2026 itself was read only as consolidated by Justel.","LR5 improvement 2026-12-11: added as an exception the route of the PC 124 agreement of 22 December 2005 (pc124-cao-2005-12-22-working-time, arts. 7 § 1, 14, 38, 40, 42 to 47 and 58), under which an approved adhesion's schedules change the work rules by right (art. 47 § 1). The archived amending PC 124 agreements of 8 October 2009 (replaces art. 54), 12 June 2014 (inserts art. 53bis; its own adhesion procedure concerns the art. 26bis § 2bis quota) and 26 June 2023 (replaces art. 53bis, supplements art. 54) do not repeal or amend arts. 38 to 47. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24; the archived royal decree of 13 June 2010 makes the 2009 amending agreement generally binding. The description of lk-41d7f90f was corrected (it concerns the 2014 adhesion for the 143-hour quota, not the 2005 sector regime), and the Flie note now states that the listed routes are those found in the archived texts and may not be complete.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5

- inputSha256: `fc173f3c33a713d12c2a33924c12cf24ccb8b86066522fd908e0ab3ede0ec490`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-adf634ad0669bfbe42c9d5d1 (context), wellbeing-at-work-code-2017/p-faeebbfb9a2b6872ee2d0693 (cited), wellbeing-at-work-code-2017/p-d19da0564681c8f16d35afa8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5","kind":"obligation","title":"Codex on well-being at work art. V.4-24: only divers holding a certificate of professional competence and a fitness certificate may carry out diving work; the certificate follows training by a recognised Belgian or foreign body (military diver certificates count as equivalent, rescue diver certificates only for rescue work), and the fitness certificate is issued by a physician with specific diving experience under sector practice","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Enkel de duikers die beschikken over het getuigschrift van beroepsbekwaamheid en een geschiktheidattest mogen duikwerkzaamheden uitvoeren."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Deze opleiding wordt georganiseerd door een Belgische instelling die hiervoor erkend is volgens de gebruiken eigen aan de sector of door een buitenlandse instelling"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Het getuigschrift van militair duiker wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"De arts die het geschiktheidattest uitreikt moet beschikken over een specifieke ervaring op het vlak van risico's verbonden aan duikwerkzaamheden"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Het getuigschrift van reddingsduiker uitgereikt door een Belgische instelling erkend volgens de gebruiken eigen aan de sector van de brandweer of de civiele bescherming wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid, voor de aspecten die betrekking hebben op reddingswerkzaamheden."}],"actor":{"text":"Employers of divers and the divers themselves.","evidenceIds":["e1"]},"action":{"text":"Let only divers with a certificate of professional competence and a fitness certificate dive.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate follows training by a recognised Belgian body or a foreign body recognised in its country; a military diver certificate is equivalent. A rescue diver certificate issued by a Belgian body recognised under the practice of the fire-service or civil-protection sector is equivalent only for the aspects concerning rescue work.","evidenceIds":["e2","e3","e6"]},{"text":"The fitness certificate is issued by a physician with specific diving experience.","evidenceIds":["e4"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Assigned passages p-faeebbfb9a2b6872ee2d0693.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Rare in small construction companies; recorded for completeness. Sector practice for recognition was not read.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. V.4-24."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-632bb23c-4f0c-40b1-a856-c496d55331f0

- inputSha256: `1be78c928ddc94cdb59bd1cb832b910590bc50f5fba07fc49df109ca714304dc`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fd93665df07f2ffa71b96c27 (context), wellbeing-at-work-code-2017/p-044a3916da8156f99cd36d90 (cited), wellbeing-at-work-code-2017/p-0b1e44420158142497a03921 (context), wellbeing-at-work-code-2017/p-9b508560336bb57d9a463215 (context), wellbeing-at-work-code-2017/p-dbe7859c4c77943f26ecc5cf (cited), wellbeing-at-work-code-2017/p-55be4c39ebfe693b4c5d1199 (context), wellbeing-at-work-code-2017/p-e867783428ce827191b33868 (cited), wellbeing-at-work-code-2017/p-5b3efcbca2017300606e02d5 (cited), wellbeing-at-work-code-2017/p-9bdfe54b7477dce46f54f860 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-632bb23c-4f0c-40b1-a856-c496d55331f0","kind":"obligation","title":"Codex on well-being at work arts. VIII.3-4, VIII.3-7, VIII.3-9 and VIII.3-10: where manual handling cannot be avoided the employer organises workstations for optimal handling conditions and prevents or limits back injury risks; workers get adequate training and precise information on how to handle loads, the risks of incorrect handling and the individual risk factors; workers handling loads with a risk of back injury undergo a health assessment before they are given this work and periodic health assessments afterwards","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"Wanneer niet kan worden voorkomen dat de werknemers lasten manueel moeten hanteren"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"hij richt de werkposten zodanig in dat het hanteren kan gebeuren in optimale voorwaarden"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"worden voorkomen of beperkt door passende maatregelen te treffen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbe7859c4c77943f26ecc5cf","quote":"zorgt de werkgever ervoor dat de werknemers een adequate opleiding krijgen en nauwkeurige inlichtingen ontvangen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbe7859c4c77943f26ecc5cf","quote":"over de manier waarop lasten gehanteerd moeten worden;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5b3efcbca2017300606e02d5","quote":"De werkgever onderwerpt de werknemers die manueel lasten moeten hanteren met risico voor met name rugletsel aan een periodieke gezondheidsbeoordeling."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e867783428ce827191b33868","quote":"Vooraleer hen met dit werk te belasten, onderwerpt de werkgever de werknemers belast met het manueel hanteren van lasten met risico voor met name rugletsel aan een voorafgaande gezondheidsbeoordeling."}],"actor":{"text":"Employers whose workers must handle loads manually.","evidenceIds":["e1"]},"action":{"text":"Organise workstations for optimal handling and limit back-injury risks; train and inform workers; for workers handling loads with a risk of back injury, arrange a health assessment before they are given this work (art. VIII.3-9) and periodic health assessments afterwards (art. VIII.3-10).","evidenceIds":["e2","e3","e4","e5","e6","e9"]},"conditions":[{"text":"Applies where manual handling cannot be avoided (art. VIII.3-3).","evidenceIds":["e1"]}],"timing":[{"text":"The prior health assessment takes place before the worker is given manual handling with a risk of back injury (art. VIII.3-9).","evidenceIds":["e9"]}],"limitations":["Research package rq-cad559b35248e5aa89aa213704c17e54 (wellbeing-at-work-code-2017). Assigned passages p-044a3916da8156f99cd36d90, p-5b3efcbca2017300606e02d5, p-dbe7859c4c77943f26ecc5cf.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The frequency of the periodic health assessment follows book I title 4 (annex I.4-5), covered by existing proposition lk-000ce0a7.","For Flie: a training record (manual handling instruction date) fits the training-record idea; optional only.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VIII.3-4, Art. VIII.3-7, Art. VIII.3-9, Art. VIII.3-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358

- inputSha256: `4f65e222ff6be1e3d7a8bd9363f0c2dbf947489c69aee61df3f466983e4d0e9d`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-dbf1257e00c5cbac6cddcc4e (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-a60b5f46fa429bf26afa7d1b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-57522cf34ed07404e7695a62 (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-ab54ff10f9ee5baae002281b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-0f100c1f45734f48fc8b2d6b (context), walloon-road-works-decree-2009/p-3480c4aefa14aa77c481b5b2 (context), walloon-road-works-decree-2009/p-2f004dccb03670c2ec929bfe (cited), walloon-road-works-decree-2009/p-d4113d48b9b397997514ccfb (context), walloon-road-works-decree-2009/p-0f1a38132ea4009f5c296a5a (context), walloon-road-works-decree-2009/p-f868a229804a9ede7290e89c (cited), walloon-road-works-decree-2009/p-2889c98dd6673639162f3ced (context), walloon-road-works-decree-2009/p-40e96fd45bc9b0f656a38d99 (context), walloon-road-works-decree-2009/p-141e0df94b7c6c6b0fa4d4c0 (cited), walloon-road-works-decree-2009/p-0620ab8c13c49fc2b51e1d28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358","kind":"deadline","title":"Walloon technical regulation of 20 March 2015 arts. 4 and 5, with art. 32 § 2 of the decree of 30 April 2009: urgent works, works under a final court decision and works under a European Commission formal notice are exempt from the prior site-execution authorisation of art. 19 of that decree but must be reported to the road or watercourse manager at the latest on the first working day after the works, and, except in force majeure, persons referred to in art. 8 of the decree must also warn the manager before the works start; openings under 5 m² and at most 5 m long without opening traffic lanes, regional-domain works without opening it (except resurfacing) and ordinary watercourse maintenance must be reported at least five days before the works start; exempt persons are still treated as authorisation holders for the decree's execution rules","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Les chantiers et les types de chantiers visés à l'article 19 du décret sont dispensés de l'autorisation préalable d'exécution de chantier:"},{"id":"e2","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes"},{"id":"e3","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours."},{"id":"e4","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"3° en vertu d'une mise en demeure de la Commission européenne"},{"id":"e5","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Ces chantiers font cependant l'objet d'une information auprès du gestionnaire au plus tard le premier jour ouvrable suivant les travaux."},{"id":"e6","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:"},{"id":"e7","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres"},{"id":"e8","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,"},{"id":"e9","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"b) les travaux ordinaires de curage, d'entretien et de réparation"},{"id":"e10","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-ab54ff10f9ee5baae002281b","quote":"Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-2f004dccb03670c2ec929bfe","quote":"sont dispensés de l'autorisation d'exécution de chantier."},{"id":"e12","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Cette dispense d'autorisation d'exécution de chantier est applicable lorsque les délais imposés dans cette décision ne permettent pas l'obtention d'une autorisation d'exécution de chantier;"},{"id":"e13","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen."},{"id":"e14","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire."},{"id":"e15","sourceId":"walloon-road-works-decree-2009","passageId":"p-f868a229804a9ede7290e89c","quote":"§2. Sauf force majeure, sont également tenues d'avertir le gestionnaire (...), avant le début des travaux, les personnes (...) visées à l'article 8 exécutant un chantier dispensé d'autorisation d'exécution de chantier."},{"id":"e16","sourceId":"walloon-road-works-decree-2009","passageId":"p-141e0df94b7c6c6b0fa4d4c0","quote":"29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018"}],"actor":{"text":"Persons who carry out works under, on or above Walloon roads or watercourses that would otherwise need a site-execution authorisation under art. 19 of the decree.","evidenceIds":["e1","e11"]},"action":{"text":"Urgent works, works ordered by a final court decision whose time limits do not allow obtaining an authorisation, and works under a European Commission formal notice where the coordination procedure (the regulation's wording) makes it impossible to carry out the works within the time required by European law are exempt from the prior site-execution authorisation, but are reported to the manager; except in force majeure, a person referred to in art. 8 of the decree who carries out an exempt site also warns the manager before the works start.","evidenceIds":["e1","e2","e3","e4","e5","e12","e13","e15"]},"conditions":[{"text":"Works without opening traffic lanes with a public-domain opening under 5 m² and at most 5 m long (such as a cabinet, a connection or poles), regional-domain works not requiring opening it (except resurfacing) and ordinary cleaning, maintenance and repair works within the meaning of art. 6 of the law of 28 December 1967, together with all works under, on or above non-navigable watercourses that do not require opening the manager's domain, are reported to the manager in advance.","evidenceIds":["e6","e7","e8","e9","e14"]},{"text":"Exempt persons are still treated as authorisation holders for decree arts. 29, 32 and 34 to 42.","evidenceIds":["e10"]}],"timing":[{"text":"Urgent, court-ordered and Commission-notice works: information to the manager at the latest on the first working day after the works. That information does not replace the warning of art. 32 § 2 of the decree (in force 1 April 2018): except in force majeure, a person referred to in art. 8 of the decree who carries out an exempt site warns the manager before the works start.","evidenceIds":["e5","e15","e16"]},{"text":"Small openings, regional-domain works without opening and ordinary watercourse maintenance: information to the manager at the latest five days before the works start.","evidenceIds":["e6"]}],"quantities":[{"text":"Opening under 5 m², at most 5 m long; information 5 days before (small openings, works without opening, ordinary maintenance); information by the first working day after the works (urgent, court-ordered and Commission-notice works), besides the warning before the start under decree art. 32 § 2.","evidenceIds":["e5","e6","e7","e15"]}],"limitations":["Research package rq-43da623a0aa3e7b7af3b34043315e757 (walloon-site-coordination-exemptions-decree-2015-07-16-fr). Assigned passages p-a60b5f46fa429bf26afa7d1b (art. 4 § 1) and p-57522cf34ed07404e7695a62 (art. 4 § 2); context passages p-ab54ff10f9ee5baae002281b (art. 5) and walloon-road-works-decree-2009 p-2f004dccb03670c2ec929bfe (decree art. 19).","Source: Walloon Government order of 16 July 2015 approving the technical regulation of the Site Coordination Commission of 20 March 2015 on the exemptions of arts. 10, 12 and 19 of the decree of 30 April 2009 (Wallex French text; M.B. 2 September 2015; shown as in force from 12 September 2015 with no end date). Later amendments, and whether a newer regulation replaced it, were not verified. Applies in the Walloon Region only.","Context in walloon-road-works-decree-2009: art. 8 lists the persons who must register (network operators and anyone entitled to use the road or watercourse for works), art. 10 (programming, in force 1 June 2017 per the Wallex note), art. 12 (coordination) and art. 19 (execution authorisation). Registration under art. 8 is covered by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616.","Art. 4 § 2 does not say expressly that its works are exempt from authorisation; it is read here from its place in art. 4 ('cependant') and should be confirmed. Whether 'cinq jours' are calendar or working days is not stated in the passage. Of decree arts. 29 to 42 only art. 32 § 2 is recorded here. Regulation art. 5 treats exempt persons as authorisation holders for the whole of art. 32, whose § 1 requires authorisation holders to warn the manager by sending ('par envoi') at the latest seven days before the works start (p-0f1a38132ea4009f5c296a5a), while § 2 deals specifically with exempt sites and sets no number of days; whether the seven-day period also binds exempt persons is not settled by the texts. No text read says when an exempt urgent, court-ordered or Commission-notice site counts as force majeure.","For Flie: Flie does not file with the Walloon coordination platform (PoWalCo). A Walloon road or watercourse work order could hold the exemption ground chosen by the office and the information deadline as a reminder; the choice of exemption is the company's own and Flie must not claim an information was sent.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7801bf03-6473-42f5-a903-064dd8a2c1dd

- inputSha256: `851f7e0b92c9553e86937c5c11f69906ae009ef9a8a23f01dafa9a506563659a`
- dependencyDigests: `{}`
- passages: withholding-exemption-amendment-royal-decree-2024-12-20/p-937f57b53049c12c6c380756 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-2a18768ecc7480fcd23b5f2e (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-b3345a16e9a0b9bd58730c9c (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-5529f87312fe5b4010a1f939 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-74445ac48c0b5b98a4a41c69 (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-e60bb25d62fcf02b0759836c (context), various-fiscal-provisions-act-2024-05-12/p-18ce0a54a1e4769fa28bdb6b (context), various-fiscal-provisions-act-2024-05-12/p-1a43f4d596ed6eebfcecb89d (cited), various-fiscal-provisions-act-2024-05-12/p-02ad4c95f890cf73374f1ce0 (context), overtime-withholding-royal-decree-2026-07-22/p-056780904c0878de4286d6ae (context), overtime-withholding-royal-decree-2026-07-22/p-04d36f9705bd1ab1fca0244d (cited), overtime-withholding-royal-decree-2026-07-22/p-44c09e65fd94fa4aac29182f (context), overtime-withholding-royal-decree-2026-07-22/p-4db185bab5149d44f46b82c4 (context), overtime-withholding-royal-decree-2026-07-22/p-f8057eeefdf33518ea44b49c (cited), overtime-withholding-royal-decree-2026-07-22/p-d4e1fb73e1584bd41554b6e5 (context), circular-2024-c-6-overtime/p-96ff18537ce9e0515a2e20a0 (context), circular-2024-c-6-overtime/p-82caa5076a80b53bea13fa02 (cited), circular-2024-c-6-overtime/p-6ed6786922d758fdb28c3844 (context), circular-2025-c-53-overtime/p-5e0b9585eccf76116d2ac8ce (context), circular-2025-c-53-overtime/p-64022ffa2d68e2168d9361b5 (cited), circular-2025-c-53-overtime/p-35205d19c03b11b3655a8713 (context), circular-2026-c-40-overtime-road-rail-works/p-54a4292a98469e7f1caf0de4 (context), circular-2026-c-40-overtime-road-rail-works/p-622059d831de21185a08567e (cited), circular-2026-c-40-overtime-road-rail-works/p-c35789d6576604266c7d7b47 (context), circular-2026-c-40-overtime-road-rail-works/p-6020d3f6273baf0bde43375b (context), circular-2026-c-40-overtime-road-rail-works/p-71d51ec4984d0c1bd8aae3db (cited), circular-2026-c-40-overtime-road-rail-works/p-d96ed5a6fd1e310303291a05 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), circular-2025-c-53-overtime/p-5ca3ab2c55771c7ce4a503a5 (context), circular-2025-c-53-overtime/p-8c40651a50904483d3e73b2c (cited), circular-2025-c-53-overtime/p-a780695f01af65c62d75ac6e (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (context), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (context), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (context), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), fin-overtime-immovable-works-page/p-2d62a36f754d2aabe5ce5161 (context), fin-overtime-immovable-works-page/p-4f9183293d5896f9a4b57c65 (cited), fin-overtime-immovable-works-page/p-b992be0994d592688fa8c107 (context), fin-overtime-immovable-works-page/p-dceaefc2d5de6a0ee74fc554 (context), fin-overtime-immovable-works-page/p-6c6316fc57e1164af723150e (cited), fin-overtime-immovable-works-page/p-fa9de019f89d3f1fb77d21ee (context), fin-overtime-immovable-works-page/p-8fc56c2d4632a9cabd5da48f (context), fin-overtime-immovable-works-page/p-05f37d00ace24f299db3e7ed (cited), fin-overtime-immovable-works-page/p-655e2ee3d4fe417a3224b0ed (context), itc-royal-decree-annex-iiibis-historical/p-63318b3a00eec1fbd1b23616 (context), itc-royal-decree-annex-iiibis-historical/p-fdf04d67218e38d0a9377643 (cited), itc-royal-decree-annex-iiibis-historical/p-c6f0ff5b4d0f53e88c0f72a8 (cited), itc-royal-decree-annex-iiibis-historical/p-5c34e9d08aa3fbd1f28ee646 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (cited), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7801bf03-6473-42f5-a903-064dd8a2c1dd","kind":"obligation","title":"KB/WIB 92 annex IIIbis (RD 20 December 2024 art. 2): overtime exemption codes 51/52 (immovable works) and 82/83 (road and rail works), for overtime performed from 1 June 2024 — codes 51/52 historical, repealed for remuneration paid or granted from 1 January 2026; codes 82/83 continue from that date (art. 2751, seventh paragraph), usable only by employers that meet the statutory conditions of the 280-hour ceiling and only if no code 44, 45 or 55 was yet claimed for the worker that year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag"},{"id":"e2","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag"},{"id":"e3","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag"},{"id":"e4","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag"},{"id":"e5","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952"},{"id":"e6","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk"},{"id":"e7","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag"},{"id":"e8","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-74445ac48c0b5b98a4a41c69","quote":"Artikel 2, a) tot g), i) en j) is van toepassing op het overwerk dat vanaf 1 juni 2024 wordt gepresteerd."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e10","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"c) de code 51 wordt opgeheven;"},{"id":"e11","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"d) de code 52 wordt opgeheven;"},{"id":"e12","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 44 worden de woorden \"eerste 130 uren\" vervangen door \"eerste 180 uren\""},{"id":"e13","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"vermelde code '51' van rechtswege omgezet in code"},{"id":"e14","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"vermelde code '52' van rechtswege omgezet in code"},{"id":"e15","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952"},{"id":"e16","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-f8057eeefdf33518ea44b49c","quote":"is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend"},{"id":"e17","sourceId":"circular-2024-c-6-overtime","passageId":"p-82caa5076a80b53bea13fa02","quote":"de codes 51 en/of 52 (voor de bouwsector) vermelden"},{"id":"e18","sourceId":"circular-2024-c-6-overtime","passageId":"p-82caa5076a80b53bea13fa02","quote":"met vermelding van de code 58"},{"id":"e19","sourceId":"circular-2025-c-53-overtime","passageId":"p-64022ffa2d68e2168d9361b5","quote":"de codes 58 en/of 59 gebruiken voor de maanden of trimesters waarin de bijkomende 50 overuren betaald zijn"},{"id":"e20","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing"},{"id":"e21","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend"},{"id":"e22","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Er zijn dan automatisch nalatigheidsintresten verschuldigd"},{"id":"e23","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"elk jaar en per werknemer een keuze moet maken tussen de toepassing van:"},{"id":"e24","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."},{"id":"e25","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend"},{"id":"e26","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd"},{"id":"e27","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e28","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Indien meer dan 130 uren als overwerk zijn gepresteerd"},{"id":"e29","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026"},{"id":"e30","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e31","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"de woorden \"31 december 2024\" worden vervangen door de woorden \"31 december 2025\""},{"id":"e32","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd"},{"id":"e33","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e34","sourceId":"fin-overtime-immovable-works-page","passageId":"p-4f9183293d5896f9a4b57c65","quote":"Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45"},{"id":"e35","sourceId":"fin-overtime-immovable-works-page","passageId":"p-4f9183293d5896f9a4b57c65","quote":"er geen sprake is van twee contingenten van overuren"},{"id":"e36","sourceId":"fin-overtime-immovable-works-page","passageId":"p-6c6316fc57e1164af723150e","quote":"komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%)"},{"id":"e37","sourceId":"fin-overtime-immovable-works-page","passageId":"p-05f37d00ace24f299db3e7ed","quote":"Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging."},{"id":"e38","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-fdf04d67218e38d0a9377643","quote":"Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e39","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-c6f0ff5b4d0f53e88c0f72a8","quote":"51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)"},{"id":"e40","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-c6f0ff5b4d0f53e88c0f72a8","quote":"58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)"},{"id":"e41","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"51 (opgeheven), 52 (opgeheven)"},{"id":"e42","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"},{"id":"e43","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"44 overwerk - eerste 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)"},{"id":"e44","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 82 worden de woorden \"Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92\" vervangen door de woorden \"Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92\""},{"id":"e45","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 83 worden de woorden \"Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92\" vervangen door de woorden \"Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92\""},{"id":"e46","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)"},{"id":"e47","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)"},{"id":"e48","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '44', '45', of '55'."},{"id":"e49","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken"},{"id":"e50","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e51","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e52","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e53","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e54","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e55","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"58 (opgeheven), 59 (opgeheven)"},{"id":"e56","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk"},{"id":"e57","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '44';"},{"id":"e58","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"45 overwerk - eerste 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)"},{"id":"e59","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:"},{"id":"e60","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"}],"actor":{"text":"Employer requesting the overtime withholding-tax exemption (art. 2751 WIB 92) through the second withholding-tax declaration.","evidenceIds":["e5"]},"action":{"text":"Uses code 51 or 52 (overtime on work on immovable property, by overtime premium 50/100% or 20%; repealed for remuneration paid or granted from 1 January 2026) or code 82 or 83 (road or rail works, 20% or 50/100%) in the declaration.","evidenceIds":["e1","e2","e3","e4","e41","e42"]},"conditions":[{"text":"Codes 51/52 serve the 180-hour ceiling for employers doing work on immovable property, available only if they use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996 (overtime from 1 June 2024 to 31 December 2025).","evidenceIds":["e1","e2","e9"]},{"text":"Codes 82/83 serve the 280-hour ceiling, available only to employers that mainly carry out road works (excluding the laying of underground pipes and cables) or rail works for which the authorities impose work at weekends, on public holidays or at night, that use the same electronic presence registration system, and only for workers who actually carried out such road or rail works during all the overtime hours for which the exemption is claimed (art. 2751, eighth paragraph, second dash, WIB 92 for overtime performed from 1 June 2024). For overtime performed from 1 January 2026 the same conditions stand in the seventh paragraph, first dash; the authorities may then impose such work directly or indirectly, and a second dash covers recognised temporary-work agencies for agency workers placed with such employers who did those works during all the overtime hours claimed (see lk-c6fc3274-ffe6-4173-bf07-f28faa5a9f3e and lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7).","evidenceIds":["e3","e4","e49","e50","e51","e52","e53","e54","e24"]},{"text":"Under the 2024 version (overtime performed from 1 June 2024): codes 51, 52, 55, 58 or 59 only once the first 130 overtime hours for that worker in that year were already claimed under code 44 or 45.","evidenceIds":["e5","e7"]},{"text":"From the 2026 rules (remuneration paid or granted from 1 January 2026) codes 51, 52, 58 and 59 are repealed, and code 55 (hotel sector) may be used only once the first 180 overtime hours for that worker in that year were already claimed under code 44.","evidenceIds":["e41","e55","e42","e56","e57"]},{"text":"Under the 2024 version (overtime performed from 1 June 2024): codes 82 or 83 only if no overtime exemption under codes 44, 45, 51, 52, 55, 58 or 59 was yet claimed for that worker in that year.","evidenceIds":["e6"]},{"text":"From the 2026 rules (remuneration paid or granted from 1 January 2026), codes 82 or 83 may be used only if no overtime exemption under codes 44, 45 or 55 was yet claimed for that worker in that year.","evidenceIds":["e15","e48"]},{"text":"Guidance (circulars 2024/C/6 and 2025/C/53): codes 51/52 carried the extra construction hours above the first 130 and codes 58/59 the extra hours of the temporary all-sector increase, for the months or quarters in which those hours were paid.","evidenceIds":["e17","e18","e19"]},{"text":"Guidance (circular 2026/C/40): a road/rail employer chooses each year per worker between the 180-hour route (under the 2024 version, on which the circular comments: codes 44/45, then 51/52) and the 280-hour route (codes 82/83), but may not postpone the second withholding-tax declaration until the year's hours are known; it is in principle filed with the first declaration, within 15 days after the month of payment. A later change of choice is possible by corrective declarations, with automatic late-payment interest where more withholding tax becomes due. For remuneration paid or granted from 1 January 2026 annex IIIbis (legislation) leaves only codes 44/45 for the first 180 hours.","evidenceIds":["e20","e21","e22","e23","e41","e42","e43","e58"]},{"text":"Guidance (undated FOD Financien page on overtime for works in immovable property, INSTRUCTION, 2014 rule; codes 51/52 are repealed for remuneration paid or granted from 1 January 2026): the first 130 hours always go under codes 44 or 45, whether or not they were worked on sites with an electronic presence registration system; only after those 130 hours are used up may up to 50 more hours go under code 51 (50% or 100% premium) or 52 (20% premium), and only for hours worked on sites with such a system and a registered presence; the two are not separate pools that can be used in any order.","evidenceIds":["e34","e35","e36","e37","e41","e42"]}],"timing":[{"text":"Applies to overtime performed from 1 June 2024.","evidenceIds":["e8"]},{"text":"The royal decree of 22 July 2026 repeals codes 51 and 52 (and 58, 59), extends codes 44/45 to the first 180 hours and applies to remuneration paid or granted from 1 January 2026; a code 51 or 52 already filed for overtime performed in 2026 is converted by law into code 44 or 45.","evidenceIds":["e10","e11","e12","e13","e14","e16"]},{"text":"Codes 82 and 83 are not repealed: the royal decree of 22 July 2026 (art. 3 j) and k)) only changes their reference from art. 2751, eighth paragraph, second dash, to art. 2751, seventh paragraph, and corrects 'spoorwerkwerken' to 'spoorwegwerken'; the annex IIIbis version for remuneration paid or granted from 1 January 2026 still lists both codes.","evidenceIds":["e44","e45","e46","e47","e16","e42"]},{"text":"Overtime performed in 2025 and paid in 2026 (open): the Act of 15 July 2026 applies to overtime performed from 1 January 2026; under the earlier text the temporary all-sector 180-hour ceiling (codes 58/59) covered remuneration paid or granted up to 31 December 2025, an end date set in legislation by the Programme Act of 18 July 2025 art. 66 (effect 1 July 2025, art. 69), which also repealed the clause limiting 2025 payments to hours performed in the first half of 2025; the royal decree of 22 July 2026 repeals codes 51/52/58/59 for remuneration paid from 1 January 2026 and converts a filed code 51/52 into 44/45 only for overtime performed in calendar year 2026. No archived text names the code for such hours.","evidenceIds":["e24","e25","e10","e11","e16","e26","e31","e32","e33"]},{"text":"Employee side, legislation (art. 154bis WIB 92): the income-2026 version applies its new ceilings to overtime performed from 1 January 2026; the income-2025 version, which governs earlier overtime, has a 130-hour base, a general 180-hour raise for assessment years up to 2026 only, and a 180-hour immovable-works ceiling with registration that has no end year. This concerns the employee's tax reduction, not the employer's withholding-tax codes.","evidenceIds":["e27","e28","e29","e30"]},{"text":"Different keys for the two versions (legislation, annex IIIbis KB/WIB 92 as consolidated by FisconetPlus): the version of the royal decree of 20 December 2024, with codes 51/52 (immovable works, eighth paragraph, first dash of art. 2751) and 58/59 (temporary raise to 180 hours, seventh paragraph), applies to overtime performed from 1 June 2024; the version of the royal decree of 22 July 2026, which lists 51, 52, 58 and 59 as repealed and 44/45 as 'first 180 hours', applies to remuneration paid or granted from 1 January 2026. For remuneration paid in 2026 for overtime performed in 2025 both versions' application clauses could be read to apply; neither says which prevails, and the 2026 version has no code for hours 131-180 performed in 2025.","evidenceIds":["e38","e39","e40","e41","e42","e43"]}],"quantities":[{"text":"2024 version (overtime performed from 1 June 2024): first 130 overtime hours under codes 44/45 before codes 51/52. 2026 version (remuneration paid or granted from 1 January 2026): first 180 overtime hours under codes 44/45, no codes 51/52.","evidenceIds":["e5","e7","e41","e42","e43","e58"]},{"text":"280-hour ceiling behind codes 82/83 (raised from 130 hours for overtime performed from 1 June 2024, from 180 hours for overtime performed from 1 January 2026).","evidenceIds":["e49","e59","e60","e24"]}],"limitations":["Verified: the condition behind codes 51/52 is in art. 2751, eighth paragraph, WIB 92 as replaced by art. 66 of various-fiscal-provisions-act-2024-05-12 (e9): 180 hours for employers doing work on immovable property that use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996. Correction 2026-12-08: codes 51/52 did not start in 2024; circular 2024/C/6 (guidance, January 2024) already lists them for the permanent construction increase 'net zoals vroeger', and the royal decree of 20 December 2024 changed their headings and added the precedence rules. They are historical: last usable for remuneration paid or granted up to 31 December 2025.","Open point narrowed, not settled (2025 overtime paid in 2026). Legislation: Programme Act of 18 July 2025 art. 66 ends the temporary all-sector paragraph of art. 2751 at remuneration paid or granted up to 31 December 2025; the Act of 15 July 2026 art. 49 applies the new 180-hour text to overtime performed from 1 January 2026; the royal decree of 22 July 2026 repeals codes 51/52/58/59 for remuneration paid or granted from 1 January 2026 and converts a filed 51/52 into 44/45 only for overtime performed in 2026. Read together, hours performed in 2025 and paid in 2026 would fall under the old statute without the temporary paragraph (130 hours base, 180 for immovable works with registration), while the code that carried hours 131-180 (51/52) no longer exists and code 44/45 now reads 'first 180 hours'. This is a reading of the texts, not a stated rule. None of the texts archived on 8 December 2026 names a code for such hours: the Programme Act amends only the statute, the royal decrees of 12 December 2024 and 18 August 2025 concern annex III (withholding-tax calculation rules), not annex IIIbis, and the undated FOD Financien page (guidance) describes the 2014 codes 44/45 and 51/52 without the 2026 changes. Annex IIIbis KB/WIB 92 in the version for remuneration paid or granted from 1 January 2026 is archived (itc-royal-decree-annex-iiibis-income-2026, FisconetPlus) and names no code for such hours either (see the follow-up below); ask the administration or a social secretariat before relying on any code for such hours. On the employee side see the art. 154bis proposition (lk-afe1853b-9049-4d80-aa73-173dbe78ea04); the legal chain of the temporary increase is in lk-dce3d43b-2196-4423-9978-b7db8309f0fb.","Flie could at most supply overtime hour totals per worker, per work type and per month performed and paid; the declaration and code choice remain payroll's. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Unreviewed research proposition, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: annex IIIbis KB/WIB 92 is archived as `itc-royal-decree-annex-iiibis-income-2026` (FisconetPlus, version applying to remuneration paid or granted from 1 January 2026 under the royal decree of 22 July 2026) and was read now. It lists codes 44 and 45 as 'overwerk - eerste 180 uren', codes 51, 52, 58 and 59 as repealed, code 55 for the hotel sector and codes 82 and 83 for road or rail works; its special rules allow 82 or 83 only if no 44, 45 or 55 was yet claimed for that worker in that year, and convert a filed 51 or 52 into 44 or 45 only for overtime performed in calendar year 2026. This confirms the claims on codes 82/83 and on 51/52 being historical. It has no rule or code for overtime performed in 2025 and paid in 2026, so the open point stays open. Claims unchanged.","Follow-up 2026-12-10: read FisconetPlus's historical annex IIIbis (itc-royal-decree-annex-iiibis-historical, LEGISLATION). It confirms the 2024 code list (51/52 for immovable works, 58/59 for the temporary 180 hours) and shows that version keyed to overtime performed from 1 June 2024, whereas the 2026 version is keyed to remuneration paid or granted from 1 January 2026. Title marked historical. The open point (overtime performed in 2025 and paid in 2026) stays open but is sharper: on the 2026 version's own application clause no code 51/52/58/59 is available for such pay, while the 2024 version's clause (overtime performed from 1 June 2024) has no end date in the FisconetPlus note; no text says which applies. Ask the administration or a social secretariat before relying on any code.","LR5 improvement 2026-12-11: codes 82/83 are not historical or repealed from 1 January 2026. Art. 3 c), d), f) and g) of the royal decree of 22 July 2026 repeal only codes 51, 52, 58 and 59; art. 3 j) and k) keep codes 82 and 83 with a new reference (art. 2751, seventh paragraph) and the 2026 annex lists them (e44-e47). The title and timing now separate the two lifecycles, and the precedence conditions name the version they belong to (e48). The record is not split: both code families come from the same annex rule and the same decrees; a separate current record for codes 82/83 remains possible."]}
```

## lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8

- inputSha256: `51a0df2bbc69f9f3db07cd6decf7c2c0c174e238ec8f583b6a91004694938743`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-f6f4b9a26ef103030c9e2bb1 (context), working-time-definitions-royal-decree-2001/p-299dd06ab047d426246b020a (cited), working-time-definitions-royal-decree-2001/p-b5ec3f819ddf83464bb3c20c (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (context), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), nar-cao-103-ter-time-credit-2016/p-9e7b6fa983e68e72bbc3621e (context), nar-cao-103-ter-time-credit-2016/p-6590c246d1289ad4bc439c76 (cited), nar-cao-103-ter-time-credit-2016/p-c09bef9f41c4e620185f7067 (context), nar-cao-103-ter-time-credit-2016/p-b7918bd69837e98f0fb8cee1 (context), nar-cao-103-ter-time-credit-2016/p-bb2392f458b69b0f5e03c7fd (cited), nar-cao-103-ter-time-credit-2016/p-878c7a2f4491f14db9f834b4 (context), nar-cao-103-ter-time-credit-2016/p-c0035d9d8d96efa7e0ce0f83 (cited), nar-cao-103-ter-time-credit-2016/p-96092f50b423e70841d9f9ab (cited), nar-cao-103-ter-time-credit-2016/p-cc612d4201ccec59adf1ebc0 (cited), nar-cao-103-ter-time-credit-2016/p-4a468ba7561632d622f9115d (context), nar-cao-103-ter-time-credit-2016/p-cc90467a45925ffb3c1032ca (cited), nar-cao-103-ter-time-credit-2016/p-1cac6f71d59588c1525e0e37 (context), nar-cao-103-4-time-credit-2018/p-eec6c1dd88caea9bc5a7e7cf (context), nar-cao-103-4-time-credit-2018/p-ca5678f62b5e2a07fbfe4e76 (cited), nar-cao-103-4-time-credit-2018/p-9b73c7bfd9c6ec3c3d235937 (context), nar-cao-103-7-time-credit-2025/p-f47d47ecc07b1fc2c0b46f74 (context), nar-cao-103-7-time-credit-2025/p-32b465a5cd8b5d24dc2b4989 (cited), nar-cao-103-7-time-credit-2025/p-2449bae6abd94feee0f54343 (context), nar-cao-103-7-time-credit-2025/p-e163678376f4b668ef142113 (context), nar-cao-103-7-time-credit-2025/p-911c62e57844221cc6989c19 (cited), nar-cao-103-7-time-credit-2025/p-50a5c30e4fa5c56bda77ad12 (context), nar-cao-103-ter-time-credit-2016/p-f4d6fa10f89883e8a12febf7 (context), nar-cao-103-ter-time-credit-2016/p-43f08295d7bfd743192173f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8","kind":"definition","title":"Royal decree of 10 June 2001 art. 62: partial career break is the temporary reduction of work under the career-break rules of the Recovery Act of 22 January 1985, CAO no. 56 and related decrees, for which an interruption allowance can be paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"Onder \" gedeeltelijke beroepsloopbaanonderbreking \" wordt verstaan de tijdelijke vermindering van de arbeidsprestaties, waarop de werknemer recht heeft krachtens hoofdstuk IV, afdeling V, onderafdeling 3"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"de collectieve arbeidsovereenkomst nr. 56 tot instelling van een beperkt recht op onderbreking van de beroepsloopbaan"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familielid."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"<KB 2002-11-05/43, art. 7, 002; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" gedeeltelijke beroepsloopbaanonderbreking \" (artikel 62)."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"waarvoor een onderbrekingsuitkering kan toegekend worden"},{"id":"e7","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-6590c246d1289ad4bc439c76","quote":"Artikel 3 van de collectieve arbeidsovereenkomst nr. 103 wordt"},{"id":"e8","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-6590c246d1289ad4bc439c76","quote":"trekking tot het ongemotiveerd tijdskrediet van onderhavige collectieve arbeidsovereenkomst"},{"id":"e9","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-bb2392f458b69b0f5e03c7fd","quote":"het recht op uitkeringen, dat geregeld wordt in het koninklijk besluit, en het recht op afwezig-"},{"id":"e10","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-bb2392f458b69b0f5e03c7fd","quote":"heid voor zorgmotieven, dat geregeld wordt bij collectieve arbeidsovereenkomst;"},{"id":"e11","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"vermindering van de arbeidsprestaties ingevolge de herstelwet van 22 januari 1985"},{"id":"e12","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"ties met motief, ingevolge de artikelen 100 en 102 van de herstelwet van 22 januari"},{"id":"e13","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc90467a45925ffb3c1032ca","quote":"de arbeidsprestaties tot een halftijdse betrekking in werking treedt en uiterlijk op 1 april 2017."},{"id":"e14","sourceId":"nar-cao-103-4-time-credit-2018","passageId":"p-ca5678f62b5e2a07fbfe4e76","quote":"voor dat zorgmotief, geregeld door de collectieve arbeidsovereenkomst, in over-"},{"id":"e15","sourceId":"nar-cao-103-4-time-credit-2018","passageId":"p-ca5678f62b5e2a07fbfe4e76","quote":"eenstemming te brengen met het recht op de uitkeringen, geregeld door het koninklijk be-"},{"id":"e16","sourceId":"nar-cao-103-7-time-credit-2025","passageId":"p-32b465a5cd8b5d24dc2b4989","quote":"12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 augustus 2001 betref-"},{"id":"e17","sourceId":"nar-cao-103-7-time-credit-2025","passageId":"p-32b465a5cd8b5d24dc2b4989","quote":"koord, de voorwaarden van het bijkomend recht op onderbrekingsuitkeringen aanpast;"},{"id":"e18","sourceId":"nar-cao-103-7-time-credit-2025","passageId":"p-911c62e57844221cc6989c19","quote":"Zij treedt in werking op 1 januari 2026 voor aanvragen die vanaf 1 januari 2026 bij de werkge-"},{"id":"e19","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-c0035d9d8d96efa7e0ce0f83","quote":"§ 1 Op de maximumduur van de 51 of 36 maanden tijdskrediet met motief als bedoeld in"},{"id":"e20","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"De eerste 12 maanden\nvan het tijdskrediet of loopbaanonderbreking zonder motief dat al werd genomen in vol-\ntijds equivalenten worden niet aangerekend."},{"id":"e21","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"worden proportioneel verrekend."},{"id":"e22","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"den in kalendermaanden verrekend."},{"id":"e23","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"§ 2. Op de maximumduur van 51 of 36 maanden tijdskrediet, als bedoeld in artikel 4, wor-\nden niet in mindering gebracht de perioden van schorsing of vermindering van de ar-\nbeidsprestaties ingevolge:"},{"id":"e24","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"het koninklijk besluit van 22 maart 1995 inzake palliatief verlof"},{"id":"e25","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"de collectieve arbeidsovereenkomst nr. 64 van 29 april 1997 tot instelling van een\nrecht op ouderschapsverlof;"},{"id":"e26","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouder-\nschapsverlof in het kader van de onderbreking van de beroepsloopbaan;"},{"id":"e27","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loop-\nbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familie-\nlid."},{"id":"e28","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"het koninklijk besluit van 29 oktober 1997"}],"actor":{"text":"Employers of a worker who reduces working time under a career-break right.","evidenceIds":["e1"]},"action":{"text":"Declare as partial career break the temporary reduction of work to which the worker is entitled under the listed career-break rules (Recovery Act of 22 January 1985, Act of 26 July 1996, CAO no. 56, parental leave decree of 29 October 1997, decree of 10 August 1998 on care for a seriously ill relative).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"According to the Report, arts. 61 and 62 cover working time not borne by unemployment insurance but for which an interruption allowance can be granted.","evidenceIds":["e5","e6"]},{"text":"Time credit and career reduction under National Labour Council agreement no. 103 rest on two texts: the agreement gives the right to be absent or to reduce work, and the royal decree of 12 December 2001 implementing chapter IV of the Act of 10 August 2001 governs the allowance, which agreement no. 103/7 calls 'onderbrekingsuitkeringen'. Neither that Act nor that decree is among the bases art. 62 lists by name. Agreement no. 103 ter repealed time credit without a reason (art. 3 of no. 103).","evidenceIds":["e1","e2","e3","e9","e10","e14","e15","e16","e17","e7","e8"]},{"text":"Agreement no. 103, in its art. 7 as replaced by no. 103 ter, counts periods of suspension or reduction of work under the Recovery Act of 22 January 1985 (arts. 100 and 102) against the maximum duration of time credit with a reason, as periods under a scheme other than the agreement's own: periods without a reason proportionally, periods with a reason in calendar months. The first 12 months of time credit or career break without a reason, in full-time equivalents, are not counted (§ 1).","evidenceIds":["e11","e12","e19","e20","e21","e22"]},{"text":"Under art. 7, § 2 of agreement no. 103 (as replaced by no. 103 ter) palliative leave (royal decree of 22 March 1995), parental leave (agreement no. 64 and royal decree of 29 October 1997) and leave to assist or care for a seriously ill household or family member (royal decree of 10 August 1998) are not deducted from the maximum duration of time credit. The last two royal decrees are also bases of partial career break under art. 62.","evidenceIds":["e23","e24","e25","e26","e27","e3","e28"]}],"timing":[{"text":"Last amended by royal decree of 5 November 2002 with effect from 1 January 2003.","evidenceIds":["e4"]},{"text":"Agreement no. 103 ter of 20 December 2016 took effect when the amending royal decree did and at the latest on 1 April 2017; no. 103/7 of 21 October 2025 applies to requests submitted to the employer from 1 January 2026.","evidenceIds":["e13","e18"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-299dd06ab047d426246b020a). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-ebf5eac054d4e8cd8e2d0e45, report on arts. 51 to 68).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, later saved texts: National Labour Council agreement no. 103 of 27 June 2012 on time credit, career reduction and landing jobs was read in its coordination with no. 103bis (nar-cao-103-time-credit-coordinated) and in the amending agreements saved later: no. 103 ter of 20 December 2016, no. 103/4 of 29 January 2018, no. 103/5 of 7 October 2020, no. 103/6 of 27 September 2022 (in force 1 October 2022) and no. 103/7 of 21 October 2025 (all CAO, registry VERIFIED; no coordinated text after no. 103bis is saved, so the current wording of an article has to be put together from the amendments). They settle that time credit is a scheme of its own: the right to absence comes from the agreement, the allowance from the royal decree of 12 December 2001 implementing chapter IV of the Act of 10 August 2001, and art. 7 of the agreement (replaced by no. 103 ter; the earlier wording is at p-e81351336c195d8909f87164 of the coordinated text) treats suspension or reduction under arts. 100 and 102 of the Recovery Act as periods under another scheme, and its § 2 leaves palliative leave, parental leave and leave to care for a seriously ill relative out of the deduction. Art. 62 of the decree names the Recovery Act sub-sections 3 and 3bis, the Act of 26 July 1996, agreement no. 56 and two royal decrees; it names neither agreement no. 77bis or no. 103, nor the Act of 10 August 2001 or the decree of 12 December 2001, and its list was last changed in 2002. They do not settle whether a career reduction under agreement no. 103 is nevertheless a 'partial career break' in the sense of art. 62: that depends on whether chapter IV of the Act of 10 August 2001 sits in the Recovery Act sub-sections the article cites, and neither that Act, nor those sub-sections, nor the decree of 12 December 2001 is saved. Art. 62 itself is the definition; the conditions on agreement no. 103 describe that agreement and are context, not part of the definition. The saved RSZ working-time codification (rsz-dmfa-working-time-codification, not law) does not mention time credit, and the RVA information sheet on the C4 certificate (rva-infosheet-e14-c4-unemployment-certificate, guidance, not law) names 'tijdskrediet of loopbaanonderbreking' side by side without saying how a reduction is declared to the RSZ, so the declaration stays open. Agreement no. 103/7 also gives a landing job from 55 with 25 years of career to workers of an employer under the joint committee for construction who hold an occupational physician's certificate that they can no longer continue their activity (new art. 8, § 3, d); this is noted for the construction audience and not analysed here.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a worker on partial career break has fewer planned hours; Flie could hold the reduced schedule but not the allowance.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-836508c8-f8e8-42be-8e75-9408f4a64cda

- inputSha256: `ce2063e1169de6065ed2e006c968c1e380a26d3ccad3b79f42b8a48d408713ab`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5489b82b46e1c1f2f1b16c14 (cited), wellbeing-at-work-code-2017/p-59171ac552a6ae8a1925a868 (cited), wellbeing-at-work-code-2017/p-e4095f4f9745bb80b9ff78af (context), wellbeing-at-work-code-2017/p-b60f8dd16f17b835f1dc5aed (cited), wellbeing-at-work-code-2017/p-ffb802bf85cd77072b2a5626 (context), wellbeing-at-work-code-2017/p-4e08f68b67891d524f4948c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-836508c8-f8e8-42be-8e75-9408f4a64cda","kind":"deadline","title":"Employer asks the occupational physician to assess the work potential of a worker incapacitated for at least 8 weeks; where potential exists, an employer with twenty or more workers must ask for a reintegration pathway at the latest six months after incapacity began (Code art. I.4-73 §§ 1 and 1/1)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"De werkgever vraagt aan de preventieadviseur-arbeidsarts en zijn verpleegkundig personeel om een inschatting te maken van het arbeidspotentieel van een werknemer die sinds minstens 8 weken arbeidsongeschikt is."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"kan de werkgever de preventieadviseur-arbeidsarts verzoeken om de werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting, of om een re-integratietraject op te starten;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"vraagt de werkgever die twintig of meer werknemers tewerkstelt, aan de preventieadviseur-arbeidsarts om een re-integratietraject op te starten uiterlijk zes maanden na het begin van de arbeidsongeschiktheid van de werknemer."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"de werkgever, als de werknemer hiermee instemt of als uit de inschatting bedoeld in"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"De werkgever zorgt ervoor dat de preventieadviseur-arbeidsarts over de nodige informatie beschikt om de arbeidsongeschikte werknemer te kunnen contacteren."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b60f8dd16f17b835f1dc5aed","quote":"<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"sinds minstens 8 weken arbeidsongeschikt is."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5489b82b46e1c1f2f1b16c14","quote":"In geval van een arbeidsongeval of beroepsziekte, kan het re-integratietraject bedoeld in deze afdeling ten vroegste worden opgestart voor de werknemer die het overeengekomen werk niet kan uitoefenen, op het moment waarop de tijdelijke arbeidsongeschiktheid die voortvloeit uit dit arbeidsongeval of deze beroepsziekte een einde heeft genomen in overeenstemming met de arbeidsongevallen- en beroepsziektewetgeving."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5489b82b46e1c1f2f1b16c14","quote":"<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b60f8dd16f17b835f1dc5aed","quote":"<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5489b82b46e1c1f2f1b16c14","quote":"<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Ask for the work-potential assessment; where it shows potential, the employer may ask for a pre-return visit or a reintegration pathway, and an employer of twenty or more workers asks for a pathway.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The employer may itself request a pathway if the worker agrees or the assessment shows work potential; the employer ensures the physician has the information needed to contact the worker.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Where the incapacity results from a work accident or an occupational disease, the reintegration pathway can start at the earliest when the temporary incapacity resulting from that accident or disease has ended under the work-accident and occupational-disease legislation (Code art. I.4-72, third paragraph, inserted by the royal decree of 11 September 2022, in force 1 October 2022). The text read does not say how this affects the six-month request of § 1/1 or the 8-week work-potential assessment, which is not itself a pathway.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Paragraphs 1 and 1/1 as amended by the royal decree of 17 December 2025, in force 1 January 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"At least 8 weeks of incapacity; twenty or more workers; six months after incapacity began.","evidenceIds":["e7","e3"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","How 'twenty or more workers' is counted is not stated in this passage. Whether the 8-week assessment request has its own deadline was not found in the text read. Relevance to Flie: absence records could flag 8 weeks and 6 months of continuous incapacity for the office, without medical content.","Transitional application of § 1/1 is not settled in the archive: the royal decree of 17 December 2025 that inserted it (in force 1 January 2026) is not archived, so whether the 8-week assessment and the six-month request apply to incapacity that began before 1 January 2026 was not verified. Reported by secondary sources, not verified in the archive: the FPS Employment website (guidance, not law; page on reintegration of incapacitated workers, not archived) refers to a transitional provision and says that the assessment must be requested for workers who became incapacitated after 1 January 2026, that the six-month pathway duty of employers with twenty or more workers does not apply to workers already incapacitated before that date, and that for them the employer asks for the assessment only if it wants to start a formal pathway without the worker's agreement. For incapacity resulting from a work accident or occupational disease, a six-month flag in Flie can only be informational.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: added the exception of Code art. I.4-72, third paragraph (pathway after a work accident or occupational disease starts at the earliest when the temporary incapacity under that legislation has ended; evidence e8, e9) and a limitation on the transitional application of § 1/1."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-73, Art. I.4-72. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8

- inputSha256: `e544471d43f6bde7063711b250185d2b12b0383841217830dad8d48554f5865a`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (cited), work-rules-act-1965/p-8ad2e9a4d83318daac06f839 (cited), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (cited), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (context), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8","kind":"obligation","title":"Work Rules Act art. 4: every employer within the Act's scope must draw up work rules; they bind employer and workers but cannot be invoked against a worker who received no copy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-b849f16b65bd55ee87954a50","quote":"Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorie"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"uitsluiten van de toepassing van de bepalingen van de wet."}],"actor":{"text":"Every employer within the Act.","evidenceIds":["e1"]},"action":{"text":"Draws up work rules; their provisions bind both the employer and the workers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The work rules cannot be invoked against a worker to whom the employer gave no copy; amendments cannot be invoked if the statutory amendment procedure was not followed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Without prejudice to statutory rules, the work rules may be departed from in individual cases; the departure must be recorded in writing.","evidenceIds":["e5"]},{"text":"Context (art. 5): separate work rules may be drawn up for different categories of workers and different departments.","evidenceIds":["e7"]},{"text":"Art. 2: the Act does not apply to persons working in a family business where usually only relatives by blood or marriage or foster children work under the sole authority of the father, the mother or the guardian; persons under a contract for domestic servants; workers hired under a PWA employment contract; defence, federal police and local police staff; seagoing staff of fishing businesses and flying staff in air transport; and doctors, dentists, pharmacists and student trainees preparing for those professions.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]},{"text":"Art. 3: the King may, on a proposal of the competent joint committees and after advice of the National Labour Council (or on the proposal of that Council where there is no competent joint committee), extend the Act to the persons of art. 2, with or without adaptations, or exclude persons to whom it applies. Whether any such royal decree exists was not checked.","evidenceIds":["e17","e18"]}],"timing":[{"text":"The copy and amendment-procedure conditions were inserted by the Act of 6 June 2010 with effect from 1 July 2011.","evidenceIds":["e6"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-8ad2e9a4d83318daac06f839, p-b849f16b65bd55ee87954a50; art. 5 (p-b849f16b65bd55ee87954a50) is context.","For Flie: the work rules are a document the company keeps outside Flie; Flie should not present itself as the work rules or claim that a worker has received a copy.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-90f6f82f-df56-4590-9650-c7e870e2037c

- inputSha256: `69ddadb950a1f3b263a1aa6693228979f3cd4ba19df8be68fa6ba8890ec34a3e`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90f6f82f-df56-4590-9650-c7e870e2037c","kind":"obligation","title":"Wage Protection Act art. 5 § 4/1: unpaid wages of an illegally staying third-country national whose postal address and account are unknown to the employer are transferred to the Deposit and Consignment Office","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Transfers the wage that has not yet been paid to the postal cheque account of the Deposit and Consignment Office.","evidenceIds":["e2"]},"conditions":[{"text":"The worker is an illegally staying third-country national within the meaning of the Act of 11 February 2013, and both the postal address and the bank or postal cheque account details are unknown to the employer.","evidenceIds":["e1"]}],"timing":[{"text":"In force since 4 March 2013 (Act of 11 February 2013, art. 11).","evidenceIds":["e3"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. No implementing decree is cited in this record; implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only unpaid wages of an illegally staying worker whose address and account are unknown.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: unpaid wages of an illegally staying worker whose address and account are unknown."}]}
```

## lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0

- inputSha256: `ec97f0bd201d590c543d669a7b70aab8d6e6b9cbd5a819d4355170b3f0d24bd7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b12075effa657f2c5dd53207 (cited), wellbeing-at-work-code-2017/p-ece96dffae6f05f9b430b78f (cited), wellbeing-at-work-code-2017/p-b57b3a900cd2c2a0c40b96af (cited), wellbeing-at-work-code-2017/p-6c6bd9534bb1a7399d8c0c5d (context), wellbeing-at-work-code-2017/p-d88de9cb7024fc39b5582b97 (cited), wellbeing-at-work-code-2017/p-2e7d44936de778a00d4429ea (context), wellbeing-at-work-code-2017/p-a33e5c879520f16e42840ea6 (context), wellbeing-at-work-code-2017/p-67161068c8cbe7479fdfc216 (cited), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-a0fa893b803a4dd5d065b0c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0","kind":"deadline","title":"On a formal psychosocial request of a mainly collective nature, the employer is informed of the risk situation without the requester's identity, consults the Committee or union delegation, and gives a reasoned written decision within three months (six with a specific risk analysis); protective measures the adviser proposes in the meantime, or equivalent ones, are carried out as soon as possible (Code arts. I.3-13, I.3-17 to I.3-20)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"De werkgever neemt een beslissing betreffende de gevolgen die hij aan het verzoek geeft."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"hij vraagt hun advies over de wijze waarop het verzoek zal behandeld worden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"die uitsluitend anonieme gegevens bevatten;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d88de9cb7024fc39b5582b97","quote":"Het verzoek tot formele psychosociale interventie houdt in dat de werknemer aan de werkgever vraagt om de gepaste collectieve en individuele maatregelen te nemen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b12075effa657f2c5dd53207","quote":"van de risicosituatie die beschreven werd door de verzoeker zonder de identiteit van de verzoeker mee te delen;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b12075effa657f2c5dd53207","quote":"van de datum waarop de werkgever zijn beslissing moet treffen betreffende de gevolgen die hij aan het verzoek geeft."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"Binnen een termijn van maximum 3 maanden vanaf de mededeling bedoeld in artikel I.3-17, deelt de werkgever schriftelijk zijn gemotiveerde beslissing mee"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"mag deze termijn verlengd worden met maximum 3 maanden."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"De werkgever voert zo snel mogelijk de maatregelen uit die hij beslist heeft te nemen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"Binnen een termijn van maximum 3 maanden"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b12075effa657f2c5dd53207","quote":"van het feit dat een verzoek tot formele psychosociale interventie met een hoofdzakelijk collectief karakter werd ingediend;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"of een vakbondsafvaardiging bestaat, neemt de werkgever een beslissing overeenkomstig de volgende procedure :"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"hij deelt het document bedoeld in artikel I.3-17, 1"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"hij vraagt hun advies over de gevolgen die aan het verzoek worden gegeven."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-67161068c8cbe7479fdfc216","quote":"voor het verstrijken van de termijn van drie maanden bedoeld in artikel I.3-19, schriftelijk aan de werkgever voorstellen voor preventiemaatregelen mee, die een bewarend karakter kunnen hebben, om te voorkomen dat de gezondheid van de verzoeker ernstig wordt aangetast."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-67161068c8cbe7479fdfc216","quote":"De werkgever voert zo snel mogelijk de maatregelen uit die werden voorgesteld door de preventieadviseur psychosociale aspecten of die een gelijkwaardig beschermingsniveau bieden."}],"actor":{"text":"The employer receiving notice of a formal psychosocial intervention request with a mainly collective character.","evidenceIds":["e1","e11"]},"action":{"text":"Decide on the follow-up of the request; where a Committee or union delegation exists, give it the document describing the risk situation, ask its advice on how the request will be handled and on the follow-up, and share results of any specific risk analysis containing only anonymous data. Carry out the preventive measures that the adviser proposes in writing to prevent serious harm to the requester's health, or measures giving equivalent protection.","evidenceIds":["e2","e3","e12","e13","e14","e16","e17"]},"conditions":[{"text":"A formal request asks the employer to take appropriate collective and individual measures based on an analysis and the adviser's proposals; the adviser informs the employer of the risk situation without the requester's identity and of the date by which the employer must decide.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Within at most three months of the adviser's notice the employer gives its reasoned decision in writing to the adviser, the head of the internal service where the adviser is external, and the Committee or union delegation; extendable by at most three months when it carries out a specific risk analysis; measures decided are carried out as soon as possible.","evidenceIds":["e7","e8","e9"]},{"text":"If necessary, the adviser proposes preventive measures, which may be protective (interim) in nature, to the employer in writing at once and in any case before the three months of art. I.3-19 end, to prevent serious harm to the requester's health; the employer carries out those measures, or measures giving an equivalent level of protection, as soon as possible (art. I.3-20).","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Three months, plus at most three months with a specific risk analysis.","evidenceIds":["e10","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.3-19 was read as context outside the package. Requests concerning violence or harassment follow other subsections (art. I.3-13, § 2) not read here. Arts. I.3-14 (mandatory interview within ten calendar days), I.3-24 (content of the adviser's opinion) and I.3-31 (adviser's individual file) were read and not proposed: they bind the adviser, not the company.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e15"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.3-18, Art. I.3-13, Art. I.3-17, Art. I.3-19, Art. I.3-20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1

- inputSha256: `81f5d460c19929bdec75e5eaeed662fecc164add49a9450dc3b0128e1cd2b154`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-7539432177eda8ac7b5ef42b (context), welfare-act-1996/p-6b449466999ad29f987c99da (cited), welfare-act-1996/p-365f8754641cfcfdd8c6a963 (cited), welfare-act-1996/p-31dc5e51323b004ac8ffea5e (context), wellbeing-at-work-code-2017/p-dbd901170bab64007c05aeb9 (context), wellbeing-at-work-code-2017/p-acca2cf99fb93fa57f759c1e (cited), wellbeing-at-work-code-2017/p-9e7e42fc674cb5de7ebdb21e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1","kind":"threshold","title":"Employers with fewer than 50 workers must use an external service's prevention adviser specialised in psychosocial aspects; a confidential person is mandatory from 50 workers (or below 50 on request of all union delegates or all workers) and at least one confidential person must belong to the employer's own staff from 50 workers, or from 20 workers when the adviser is external; managers may hold neither role (Welfare Act art. 32sexies; Code art. I.3-62)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De werkgever beslist, overeenkomstig de bepalingen vastgesteld in uitvoering van hoofdstuk VI, of de opdrachten die in dit hoofdstuk aan de preventieadviseur worden toegewezen"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"na het voorafgaand akkoord van alle leden vertegenwoordigers van de personeelsleden binnen het comit"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De werkgever duidt"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"of indien de werkgever minder dan 50 werknemers tewerkstelt, doet de werkgever een beroep op een preventieadviseur die gespecialiseerd is inzake de psychosociale aspecten van het werk"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"de werkgever 50 of meer werknemers tewerkstelt;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"de werkgever 20 of meer werknemers tewerkstelt en een beroep doet op een preventieadviseur van een externe dienst voor preventie en bescherming op het werk."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De personen die deel uitmaken van het leidinggevend personeel mogen de functie van gespecialiseerd preventieadviseur niet uitoefenen."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-365f8754641cfcfdd8c6a963","quote":"De personen die deel uitmaken van het leidinggevend personeel mogen evenmin de functie van vertrouwenspersoon uitoefenen."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De vertrouwenspersonen oefenen hun functie volledig autonoom uit en mogen geen nadeel ondervinden van hun activiteiten als vertrouwenspersoon."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"In afwijking van het eerste lid is deze aanduiding niet verplicht voor de werkgever die minder dan 50 werknemers tewerkstelt, tenzij alle leden van de vakbondsafvaardiging, of bij ontstentenis van een vakbondsafvaardiging, alle werknemers, hierom verzoeken."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-365f8754641cfcfdd8c6a963","quote":"<W 2023-11-05/04, art. 10, 048; Inwerkingtreding : 01-12-2023>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"of meerdere vertrouwenspersonen aan, na het voorafgaand akkoord van alle leden-vertegenwoordigers van de personeelsleden binnen het Comit"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-365f8754641cfcfdd8c6a963","quote":"<W 2023-11-05/04, art. 10, 048; Inwerkingtreding : 01-12-2023>"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De vertrouwenspersoon die deel uitmaakt van het personeel van de onderneming waar hij zijn functie uitoefent kan noch werkgevers- noch personeelsafgevaardigde zijn in de ondernemingsraad of in het Comité voor preventie en bescherming op het werk van die onderneming, noch deel uitmaken van de vakbondsafvaardiging."},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De vertrouwenspersoon mag niet tezelfdertijd de functie van preventieadviseur bevoegd voor de arbeidsgeneeskunde uitoefenen."},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De preventieadviseur bedoeld in deze paragraaf mag niet tezelfdertijd de functie van preventieadviseur bevoegd voor de arbeidsgeneeskunde uitoefenen."},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"Indien er geen akkoord wordt bereikt over de aanwijzing van de vertrouwenspersoon of de verwijdering uit zijn functie, vraagt de werkgever, onder de voorwaarden en de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar, vooraleer de beslissing te treffen. Indien hij het advies van deze ambtenaar niet volgt, deelt hij eveneens de redenen hiervoor mee aan het comité."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Entrust the psychosocial prevention adviser tasks to the internal service (with prior agreement of all worker representatives in the Committee) or to an external service; designate one or more confidential persons with the prior agreement of all worker representatives in the Committee or, if no agreement is reached on the confidential person, ask the supervising official's advice before deciding and tell the Committee the reasons if that advice is not followed.","evidenceIds":["e2","e3","e15","e21"]},"conditions":[{"text":"An employer with fewer than 50 workers, or without agreement after the official's advice, uses a specialised prevention adviser of an external service.","evidenceIds":["e4"]},{"text":"At least one confidential person belongs to the employer's staff if the employer has 50 or more workers, or 20 or more workers and uses an external prevention adviser.","evidenceIds":["e5","e6"]},{"text":"Members of the managing staff may not act as specialised prevention adviser or as confidential person. A confidential person who belongs to the undertaking's staff may not be an employer or worker representative in its works council or Committee, nor a member of the union delegation. Neither the specialised prevention adviser nor the confidential person may at the same time be the prevention adviser competent for occupational medicine. The confidential person acts fully autonomously and may suffer no disadvantage.","evidenceIds":["e7","e8","e18","e20","e19","e9"]}],"exceptions":[{"text":"Below 50 workers designating a confidential person is not mandatory unless all union delegates, or failing a delegation all workers, ask for it.","evidenceIds":["e10"]},{"text":"If no confidential person is designated, the prevention adviser heading the internal service performs the confidential person's information tasks, except in firms under 20 workers where the employer is the prevention adviser, or where the person concerned or all union delegates (or all workers) disagree.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The confidential-person thresholds result from the Act of 5 November 2023, in force 1 December 2023; Code art. I.3-62 from the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Thresholds: fewer than 50 workers (external psychosocial adviser; confidential person optional); 50 or more (internal confidential person); 20 or more with an external adviser (internal confidential person).","evidenceIds":["e5","e4","e6","e10"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'De werkgever duidt' is followed in the extraction by a U+FFFD sequence for 'één'. How workers are counted for these thresholds is not stated here. Flie could show the company's designated confidential person and adviser to workers, but holds no legal role in the designation.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.3-62, Art. 32sexies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ab893221-553c-472a-8697-85318077aa24

- inputSha256: `93ab98c051d92e47713fa12c19c044e9094aadb364d1ab907dc2633a0744f42b`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (context), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (cited), work-rules-act-1965/p-920ef5bdbb166703e504bb67 (context), employment-competitiveness-act-1996-07-26/p-329cf198c26aa16203ec8405 (context), employment-competitiveness-act-1996-07-26/p-9b98c5e13ff09d6c2bcaedaa (cited), employment-competitiveness-act-1996-07-26/p-9c613b790b105f0c04bdf611 (cited), employment-competitiveness-act-1996-07-26/p-7d544809b76eb4e626d4b14f (context), employment-competitiveness-act-1996-07-26/p-68543fbab7bba94f9ebd98fb (context), employment-competitiveness-act-1996-07-26/p-4b2195e033e123ece9a7d14a (cited), employment-competitiveness-act-1996-07-26/p-ffbe4d680e14e798b6ddb3ae (context), employment-competitiveness-act-1996-07-26/p-958c1015e01558683561458a (context), employment-competitiveness-act-1996-07-26/p-2a6ddc46e9f1c1d0e452be0a (cited), employment-competitiveness-act-1996-07-26/p-7f52df6beb161628fb21c586 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab893221-553c-472a-8697-85318077aa24","kind":"obligation","title":"Publication of the work rules: notice of where they can be consulted, access for every worker at any time, a copy for each worker, a copy kept at every place of work and a copy to the inspector within eight days (Work Rules Act art. 15)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De werkgever geeft hem bovendien een afschrift ervan"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comit"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis,"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"<W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt."},{"id":"e12","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-9b98c5e13ff09d6c2bcaedaa","quote":"Artikel 15, laatste lid, laatste zin, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, ingevoegd door de wet van 21 december 1994, wordt vervangen door de volgende bepaling :"},{"id":"e13","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-9c613b790b105f0c04bdf611","quote":"De artikelen 37 tot 41 treden in werking zes maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e14","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-4b2195e033e123ece9a7d14a","quote":"De hoofdstukken V tot en met VII treden in werking op de door de Koning bepaalde datum en ten laatste op 1 mei 1997."},{"id":"e15","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-2a6ddc46e9f1c1d0e452be0a","quote":"HOOFDSTUK V. - Annualisering."},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen"}],"actor":{"text":"Employer covered by the Work Rules Act.","evidenceIds":["e3"]},"action":{"text":"Posts a notice stating where the work rules can be consulted, lets every worker consult the final rules and their amendments, gives each worker a copy, keeps a copy at every place where it employs workers and sends a copy to the official designated under art. 21.","evidenceIds":["e1","e2","e3","e5","e7"]},"conditions":[{"text":"The notice is posted in a visible and accessible place; consultation is possible at any moment, without an intermediary, in an easily accessible place.","evidenceIds":["e1","e2"]},{"text":"The notices and the draft rules or draft amendments prescribed by arts. 11 to 14bis are posted at the same place.","evidenceIds":["e11"]},{"text":"If the worker is a student within the meaning of art. 120 of the Employment Contracts Act of 3 July 1978, the employer has the student sign a receipt.","evidenceIds":["e4"]},{"text":"A copy also goes to the chair of the competent joint committee when art. 20bis of the Labour Act (flexible schedules) is applied, or when the work rules are used to extend the reference period of art. 26bis, § 1 of the Labour Act or of art. 11bis of the Employment Contracts Act of 3 July 1978.","evidenceIds":["e8","e9","e16"]},{"text":"The King may set detailed rules for keeping a copy at each place of work.","evidenceIds":["e6"]}],"timing":[{"text":"The copy to the designated official (and, where applicable, to the joint committee chair) is sent within eight days after the rules or their amendments enter into force.","evidenceIds":["e7","e8"]},{"text":"The consolidated text marks an amendment by the Act of 26 July 1996 (art. 41) to this article with entry into force 'onbepaald' (undetermined). That art. 41 replaced only the last sentence of the last paragraph (the copy to the chair of the joint committee). It stands in chapter V of the 1996 Act: arts. 37 to 41 enter into force six months after chapter V, and chapter V on a date set by the King and at the latest on 1 May 1997.","evidenceIds":["e10","e12","e13","e14","e15"]}],"quantities":[{"text":"Eight days.","evidenceIds":["e7"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-7fd53ed5abc9ae7491e10405).","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026, archived texts: the Act of 26 July 1996 promoting employment and safeguarding competitiveness (employment-competitiveness-act-1996-07-26, Justel, text updated to 15 December 2025) was read. Its art. 41 concerns only the sentence on the copy to the chair of the joint committee; the rest of art. 15 is not touched by the 'onbepaald' note. On arts. 42 and 51 that sentence entered into force at the latest six months after 1 May 1997, that is by 1 November 1997 (calculated from the two quoted rules); the royal decree that may have set an earlier date for chapter V is not saved, so the exact date is not established. Justel's 'onbepaald' reflects that the Act itself states no calendar date.","Whether a temporary construction site is a 'place where the employer employs workers' requiring a copy, whether an electronic copy satisfies the copy and consultation duties, and any royal decree under the sixth paragraph were not checked.","For Flie: the work rules could be made viewable in the app as a convenience, but Flie must not present this as meeting the posting, copy or site-copy duties.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-abe9260f-9ebf-4edb-a146-28a8d02c5460

- inputSha256: `119310b86ae3e056bb9c11d3160a431b49688f19e369aa5c11867c2ad5879b12`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-d36f570791911ad6de31d364 (context), welfare-act-1996/p-5e717e14219e1bcf5d6c37db (cited), welfare-act-1996/p-bb4e7f7beed70527d71dfcf8 (context), wellbeing-at-work-code-2017/p-d51a0a5d995708aa67049f5a (context), wellbeing-at-work-code-2017/p-290dd9dc39ebb8138a69925a (cited), wellbeing-at-work-code-2017/p-46964683efc83e029d17e7af (context), welfare-act-1996/p-47d32bb0be6942b3ad2b5560 (context), welfare-act-1996/p-a75689f3439282e2db48e93c (cited), welfare-act-1996/p-7539432177eda8ac7b5ef42b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abe9260f-9ebf-4edb-a146-28a8d02c5460","kind":"obligation","title":"Employer must identify and assess psychosocial risks at work, take prevention measures and set up internal procedures giving workers direct access to an informal or formal psychosocial intervention, agreed with the committee (Welfare Act art. 32/2; Code art. I.3-9)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"De werkgever identificeert de situaties die aanleiding kunnen geven tot psychosociale risico's op het werk en hij bepaalt en evalueert de risico's ervan."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"Hij houdt inzonderheid rekening met situaties die aanleiding kunnen geven tot stress op het werk, geweld, pesterijen of ongewenst seksueel gedrag op het werk."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"stelt de werkgever procedures vast die rechtstreeks toegankelijk zijn voor de werknemer"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"een informele psychosociale interventie kan vragen aan de vertrouwenspersoon of aan de preventieadviseur"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"een formele psychosociale interventie kan vragen aan de preventieadviseur"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"Deze procedures worden vastgesteld, na akkoord van het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"Indien geen akkoord wordt bereikt, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"binnen een termijn van dertig dagen vanaf de kennisgeving"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"en voor zover hij een impact heeft op het gevaar"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"Deze procedures doen geen afbreuk aan de mogelijkheid voor de werknemers om zich rechtstreeks te wenden tot de werkgever"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"<Ingevoegd bij W 2014-02-28/21, art. 9, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"<KB 2024-05-12/20, art. 9, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"<Ingevoegd bij W 2014-02-28/21, art. 9, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"overeenkomstig artikel 32quater, vierde tot zesde lid"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"nog geen akkoord wordt bereikt, de maatregelen treffen, voor zover ten minste twee derden van de leden-vertegenwoordigers van de personeelsleden binnen het comit"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"en neemt een beslissing overeenkomstig artikel 32/2"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Identify situations that can give rise to psychosocial risks (in particular stress, violence, harassment and unwanted sexual behaviour), determine and assess those risks, take prevention measures under the general prevention principles, and set procedures directly accessible to a worker who believes he suffers harm, through which he can ask an informal intervention (confidential person or prevention adviser) or a formal intervention (specialised prevention adviser).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The procedures are set after agreement of the Committee; if no agreement is reached the employer asks the supervising official's advice and informs the Committee of it within thirty days of notification. If there is still no agreement after that advice, the employer may set the procedures only if at least two thirds of the worker representatives in the Committee agree (Welfare Act art. 32quater, sixth paragraph, to which art. 32/2 § 2 refers).","evidenceIds":["e6","e7","e8","e14","e15","e16"]},{"text":"Prevention measures are required only in so far as the employer has an impact on the danger; the procedures do not prevent workers from going directly to the employer, the hierarchical line, a Committee member or the union delegation.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Inserted by the Act of 28 February 2014, in force 1 September 2014.","evidenceIds":["e11"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Where there is no Committee its tasks pass to the union delegation (Welfare Act art. 52) or, for small firms without either, to direct worker participation under the Code (not read). Flie should not host psychosocial requests; this matters only for what an HR feature must not collect.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.3-9, Art. 32/2, Art. 32quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f

- inputSha256: `82735cd87244a35e52fba069a3ed5d55858252402ff5bf31a5898767f0ae3922`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-b1cad0f7818ebb8c9a53a793 (context), working-time-definitions-royal-decree-2001/p-eca7d7ddde11eee40b17c6e8 (cited), working-time-definitions-royal-decree-2001/p-f6e721152312544756299eea (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (context), rsz-dmfa-working-time-codification/p-0d3b82aeb947f93f35941e04 (context), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (cited), rsz-dmfa-working-time-codification/p-65da66fa58cbab6683f4e04a (cited), rsz-dmfa-working-time-codification/p-fd695a8eae795d1f432dd1c3 (context), rsz-dmfa-working-time-codification/p-d5e68ef60a65925295f74e91 (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context), rsz-dmfa-working-time-codification/p-a43dfaf5965ebda9f0d42810 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f","kind":"definition","title":"Royal decree of 10 June 2001 art. 16: catch-up rest, including 'construction catch-up rest' under royal decree no. 213 or a PC 124 working-time reduction agreement, kept apart from other catch-up rest","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"Onder \" inhaalrust \" wordt verstaan :"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"\" inhaalrust bouwbedrijf \" : de afwezigheid van het werk wegens rust bedoeld in het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comit"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"afgesloten collectieve arbeidsovereenkomst met betrekking tot de arbeidsduurvermindering;"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"\" inhaalrust, andere dan inhaalrust bouwbedrijf \" : de afwezigheid van het werk"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"Deze rust wordt toegekend ingevolge de in de artikelen 14 en 15 van dit besluit bedoelde prestaties;"},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"\" inhaalrust in het kader van arbeidsduurvermindering \" : de afwezigheid van het werk wegens rust toegekend in het kader van een regeling van vermindering van de arbeidsduur."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"in de huidige praktijk niet zelden verkeerdelijk als \" vakantiedagen \" gekwalificeerd - worden voortaan gedefinieerd als \" inhaalrust bouwbedrijf \""},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen."},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen."},{"id":"e12","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-86134ec69646b0ed06219fce","quote":"de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden."},{"id":"e14","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"},{"id":"e17","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon."},{"id":"e18","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;"},{"id":"e19","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies."},{"id":"e20","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is."}],"actor":{"text":"Employers declaring absences for catch-up rest, including PC 124 construction employers.","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish three kinds of catch-up rest: catch-up rest other than construction (rest under the Labour Act or the Public Holidays Act granted for extra work under arts. 14 and 15), 'construction catch-up rest' (rest under royal decree no. 213 of 26 September 1983 or a PC 124 working-time reduction agreement) and catch-up rest under a working-time reduction scheme.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"According to the Report, the construction absence days under royal decree no. 213 or a PC 124 agreement, often wrongly called 'holidays', are defined as construction catch-up rest, granted under a working-time reduction scheme.","evidenceIds":["e7","e8"]},{"text":"According to the Report, both the royal-decree and the collective-agreement catch-up rest days are treated as assimilated days in the social-security schemes.","evidenceIds":["e9"]},{"text":"Art. 2 of royal decree no. 213 gives construction workers six rest days for every year after 2000, on dates set by the King after advice of the joint committee, and treats these days as working days for social security.","evidenceIds":["e10","e11","e13"]},{"text":"RSZ guidance (DmfA instructions 2026/4, not law): the construction catch-up rest days granted as working-time reduction are declared under code 12, apart from other catch-up rest that is paid when it is taken (code 1, also for working-time-reduction rest) and from working-time-reduction rest that is not paid when it is taken, but through a raised hourly wage or with partial or full loss of pay (code 20).","evidenceIds":["e12","e14","e17","e18","e19","e20"]}],"quantities":[{"text":"Six rest days a year under art. 2 of royal decree no. 213 (every year after 2000).","evidenceIds":["e10"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-eca7d7ddde11eee40b17c6e8, p-dbe47cd5b70a99de4907cc79).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 2 of royal decree no. 213 (royal-decree-213-1983) was read: six rest days a year, assimilated to working days for social security, which confirms the Report. The further rest days come from PC 124 working-time reduction agreements and the yearly dates from royal decrees (see the PC 124 rest-days propositions of batch P1-040 and pc124-rest-days-royal-decree-2022-05-18); they are not repeated here. The RSZ code is guidance, not law.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: PC 124 collective rest days ('ADV' or 'compensatiedagen') could be recorded as their own absence type rather than as holiday; the label used in payroll exports must be confirmed with the payroll provider.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e15","e16"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 16, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ebfe48db-89f9-4599-bfdc-b71b168c6271

- inputSha256: `11662587e0cb62133da7e46e2bfc7dccebd10f0d2fbc841d20dd2cc5c755c885`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fa4e8f1464556d357cdbae32 (context), wellbeing-at-work-code-2017/p-756750023d19028d94712db4 (cited), wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (cited), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (cited), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebfe48db-89f9-4599-bfdc-b71b168c6271","kind":"exception","title":"The ban on dangerous work for young workers does not apply to 15-18-year-olds of at least 16 who received specific or vocational training, with prevention measures checked by the employer or a line member and work only in the presence of an experienced worker; nor to apprentices, trainees and pupils when the work is indispensable for their training under the same supervision; and to student workers only from 18, in a matching study field, with supervision and the prior advice of the Committee and prevention adviser; the separate ban on student workers operating motorised handling equipment (art. X.3-11/1) remains (Codex arts. X.3-10 and X.3-11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"deze personen zijn tenminste 16 jaar oud;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"de werkgever zorgt ervoor dat deze personen een specifieke en adequate opleiding hebben ontvangen in functie van de sector waarin de activiteit wordt uitgevoerd of ziet er op toe dat zij de nodige beroepsopleiding hebben ontvangen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"vergewist zich ervan dat deze preventiemaatregelen effectief zijn en door een lid van de hi"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"tweede lid enkel kunnen plaats vinden in het bijzijn van een ervaren werknemer."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"tweede lid zijn onontbeerlijk voor hun beroepsopleiding;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen zijn tenminste 18 jaar oud;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2,"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"de werkgever treft de maatregelen bedoeld in"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10,"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2, "},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>"}],"actor":{"text":"Employer of young workers, apprentices, trainees, pupils or student workers.","evidenceIds":["e9"]},"action":{"text":"May let them do work otherwise banned by art. X.3-8 only within these exceptions.","evidenceIds":["e9"]},"conditions":[{"text":"Young workers aged 15-18 (category a): at least 16, specific and adequate sector training or the necessary vocational training, prevention measures whose effectiveness is ensured and checked by the employer or a designated line member, and the banned activities and places only in the presence of an experienced worker.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Apprentices, trainees in a training pathway and pupils/students (categories b, c, d): the activities or places are indispensable for their vocational training, plus the supervision and experienced-worker conditions.","evidenceIds":["e5","e10"]},{"text":"Student workers (category e): at least 18, a study field matching the banned work, the supervision and experienced-worker conditions and the prior advice of the Committee and the competent prevention adviser.","evidenceIds":["e6","e7","e11","e8"]}],"exceptions":[{"text":"Art. X.3-11 lifts only the ban of art. X.3-8. Student workers (category e) remain banned by art. X.3-11/1 from operating motorised equipment for moving, lifting, stacking, storing or de-storing loads or for loading and unloading lorries, in undertakings and warehouses and at places used periodically or temporarily for events. Under the conditions of that article they may operate only a platform truck or pallet truck from 18, or a pedestrian-controlled pallet truck limited to 6 km/h from 16 (see lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a).","evidenceIds":["e14","e15","e16","e17","e18"]}],"quantities":[{"text":"Minimum age 16 (category a) or 18 (student workers).","evidenceIds":["e1","e6"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-756750023d19028d94712db4, p-62176f84d4d93e814357c1a1.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Category letters follow art. X.3-2 (read as context, p-71df9f8316b0b7b1d33e37b7). Art. X.3-4 (prevention measures) was not read.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e12","e13","e18"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.3-11, Art. X.3-10, Art. X.3-11/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895

- inputSha256: `f2a92d8d13b4b4aa1435fb41d198cc3b9491648252675329fe84d6cd469167e7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-46c0052a3dd4d3e67ad3d1b2 (context), wellbeing-at-work-code-2017/p-32946baade452e2bca4537df (cited), wellbeing-at-work-code-2017/p-c198baaab7a8d2f41c387fd3 (cited), wellbeing-at-work-code-2017/p-a198063b42da57dc35ba171e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895","kind":"deadline","title":"Workers in a safety function, heightened-vigilance function or specific-risk activity must undergo a return-to-work examination after at least four consecutive weeks' absence for illness, accident or childbirth, at the earliest on the day of return and at the latest on the tenth working day after (Code arts. I.4-34 and I.4-35)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"worden de werknemers tewerkgesteld aan een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico verplicht aan een onderzoek bij werkhervatting onderworpen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c198baaab7a8d2f41c387fd3","quote":"na te gaan of de werknemer nog steeds geschikt is voor de werkpost die hij voordien bezette"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"Na minstens vier opeenvolgende weken afwezigheid wegens om het even welke ziekte, aandoening of ongeval of wegens bevalling"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"kan het onderzoek bij werkhervatting plaatsvinden na een afwezigheid van kortere duur."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"Dit onderzoek gebeurt ten vroegste op de dag waarop het werk of de dienst wordt hernomen en ten laatste op de tiende werkdag daarna."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"het nodig oordeelt wegens de aard van de ziekte, de aandoening of het ongeval"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c198baaab7a8d2f41c387fd3","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer of a worker in a safety, vigilance or specific-risk function returning after absence.","evidenceIds":["e1"]},"action":{"text":"Have the worker undergo a return-to-work examination, which checks that he is still fit for his former workstation or activity and, if not, leads to adapted measures.","evidenceIds":["e2"]},"conditions":[{"text":"After at least four consecutive weeks of absence because of any illness, ailment or accident or childbirth; it may occur after shorter absence at the worker's request or when the physician deems it necessary because of the nature of the illness, ailment or accident.","evidenceIds":["e3","e4","e6"]}],"timing":[{"text":"At the earliest on the day work resumes and at the latest on the tenth working day after.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.4-34 (passage p-32946baade452e2bca4537df) was read as context outside the package. The heading after art. I.4-35 opens a new section 3/1 on preventing drop-out (art. I.4-36), inserted by the royal decree of 17 December 2025 with effect from 1 January 2026; it does not change arts. I.4-34 and I.4-35, whose only footnote is the royal decree of 14 May 2019. Relevance to Flie: absence records can flag the return-to-work exam window for the office.","LR5 improvement 2026-12-10: the qualifier 'because of the nature of the illness, ailment or accident' for the physician's shorter-absence case was restored (e6). Art. I.4-34 is worded passively ('worden ... verplicht aan een onderzoek bij werkhervatting onderworpen'); naming the employer as actor is a reading of the employer's role in health surveillance, not a quoted duty.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-35, Art. I.4-34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-94235bf4282dcf0d15e378cb (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-6. In de betrokken onderneming of inrichting worden alle in artikel X.5-1 bedoelde werkneemsters ingelicht over de resultaten van de risicoanalyse en over al de te nemen algemene maatregelen bedoeld in artikel 41 van de arbeidswet van 16 maart 1971.
```

### wellbeing-at-work-code-2017 p-b93863a4c6610e11b24b0bfb (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-7.Wanneer er met toepassing van artikel 41 van de arbeidswet van 16 maart 1971 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de risicoanalyse, ��n van de maatregelen bedoeld in artikel 42, � 1 van dezelfde wet en aangepast aan het geval van de betrokken werkneemster.
E�n van die maatregelen moet onmiddellijk worden toegepast indien :
1� de zwangere werkneemster een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling A bedoelde agentia of arbeidsomstandigheden die [1 het welzijn]1 van de werkneemster of haar kind in gevaar brengt;
2� de werkneemster die borstvoeding geeft een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling B bedoelde agentia of arbeidsomstandigheden die [1 het welzijn]1 van de werkneemster of haar kind in gevaar brengt.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e53b2216b60bd7b29b66a89a (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-8.De werkgever brengt de [1 preventieadviseur-arbeidsarts]1 onverwijld op de hoogte van de toestand van de werkneemster, zodra hij ervan in kennis is gesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bd4276514c0e53ab906bef52 (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-9.De werkneemster op wie ��n van de bepalingen van de artikelen 42 tot 43bis van de arbeidswet van 16 maart 1971 wordt toegepast, wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4.
De werkneemster die met toepassing van artikel 43, � 1, eerste lid, 2� van de arbeidswet van 16 maart 1971 verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1 die in het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9280169f87544978bea6bd0a (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-10. Het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid bedoeld in de artikelen 42, � 1, eerste lid, 3� en 43, � 1, tweede lid, 2� van de arbeidswet van 16 maart 1971.
TITEL 6. [1 - Dienstboden en huispersoneel]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
HOOFDSTUK I [1 - Toepassingsgebied en definities]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-93b29b1ac408c019e32cf90d (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.6-1. [1 Deze titel is van toepassing op de werkgevers die dienstboden of huispersoneel tewerkstellen en op de dienstboden en dit huispersoneel.]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49, lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5, lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49, lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5, lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49, lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5, lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-9bdf5f20376c001a03a4afce (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 43. <W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995> § 1. De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :
1° gedurende een periode van acht weken vóór de vermoedelijke datum van de bevalling;
2° op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :
a) gedurende andere periodes tijdens de zwangerschap;
b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de beëindiging van het verlof bedoeld in artikel 39, tweede lid.
In de gevallen bedoeld in het eerste lid neemt de werkgever één van de volgende maatregelen :
1° overplaatsing naar werk overdag;
2° wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenzijdig door de overheid is geregeld vrijgesteld van arbeid.
In afwijking van het tweede lid, 2°, wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week, vóór de vermoedelijke datum van de bevalling.
Onverminderd de bepalingen van artikel 43bis moet de werkneemster zodra de periode waarvoor één van de in deze paragraaf bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden tewerkgesteld.
Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur.
De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van deze paragraaf.
§ 2. De bepalingen van § 1 doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### working-time-definitions-royal-decree-2001 p-58507b0d92d4972d5cb7cae8 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 22. Onder " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " wordt verstaan de in de artikelen 20, 1°, en 21 bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### working-time-definitions-royal-decree-2001 p-515e720f7f4f9fc6d97859a3 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 24.
<Opgeheven bij W 2016-05-16/01, art. 20, 006; Inwerkingtreding : 02-06-2016>
```

### working-time-definitions-royal-decree-2001 p-7d34726c0c99748eabbf6b6f (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Ofschoon deze dagen zich situeren in een periode waarin betrokkene in principe ten laste is van de sociale zekerheid worden voor deze dagen geen uitkeringen toegekend aangezien de werkgever verplicht is loon te betalen voor deze dagen.
De sector werkloosheid en de sector geneeskundige verzorging en uitkeringen brengen deze wel in rekening voor de berekening van de wachttijd.
```

### working-time-definitions-royal-decree-2001 p-9bd427fcd0d3fead26eb1c77 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 23
Ofschoon arbeidsrechtelijk geen onderscheid gemaakt wordt naargelang de reden van afwezigheid waarvoor het gewaarborgd dagloon verschuldigd is, worden ten behoeve van de sociale zekerheid een drietal soorten " afwezigheden gedekt door gewaarborgd dagloon " onderscheiden : " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " (artikel 23, 1°), " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid " (artikel 23, 2°) en " afwezigheid eerste dag wegens slecht weer bouwbedrijf " (artikel 23, 3°).
De Raad van State merkt op dat in artikel 27 van de wet van 3 juli 1978 niet uitgegaan wordt van de hypothese arbeidsongeschiktheid. Voor de toepassing van de sociale zekerheid dient echter een onderscheid gemaakt te worden naargelang de reden waarvoor het gewaarborgd dagloon verschuldigd is.
De " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " wordt als dusdanig gedefinieerd aangezien het arbeidstijd betreft die ten laste kan worden genomen door de arbeidsongevallenverzekering en waarvoor een specifieke terugbetalingsregeling geldt.
Indien de arbeidsongeschiktheid het gevolg is van een arbeidsongeval of een beroepsziekte, dan heeft de betrokkene voor de dag waarop het ongeval zich voordoet recht op een vergoeding gelijk aan het normaal loon (100 %) - in tegenstelling met de dagen die daarop volgen waarvoor de betrokkene recht heeft op een vergoeding gelijk aan 90 %.
De " afwezigheid eerste dag wegens slecht weer bouwbedrijf " wordt als dusdanig gedefinieerd aangezien voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
In artikel 23, 2° wordt bepaald wat begrepen wordt onder " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid ".
In het kader van de verlenging van de nabevallingsrust moet deze afwezigheid gekend zijn ten behoeve van de sector geneeskundige verzorging en uitkeringen. Het volstaat nochtans dat deze aangegeven worden samen met ander afwezigheden die voor deze doelstelling in aanmerking komen.
```

### working-time-definitions-royal-decree-2001 p-8c3f8bee1a54d24470a2503d (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 24
De in artikel 24 bedoelde carensdag wordt als dusdanig gedefinieerd ten behoeve van de sector werkloosheid en de sector geneeskundige verzorging en uitkeringen.
Voor de sector geneeskundige verzorging en uitkeringen is deze dag van belang in de gevallen waar tussenkomst verleend wordt tijdens een periode van arbeidsongeschiktheid van minder dan 14 dagen, bijvoorbeeld in geval van tijdelijke werkloosheid. In dat geval dienen ziekte-uitkeringen te worden toegekend voor alle niet bezoldigde dagen met inbegrip van de carensdag, op voorwaarde dat de sector zelf de carensdag niet toepast.
Binnen de werkloosheidsreglementering moet deze dag kunnen worden onderscheiden van de andere dagen voor de berekening van de inkomensgarantie-uitkering voor deeltijdse werknemers met behoud van rechten.
Artikelen 25 tot 30
Voormelde artikelen bevatten een aantal definities van arbeidstijd overeenstemmende met afwezigheid op het werk wegens arbeidsongeschiktheid.
Een aantal van deze afwezigheden zijn uitsluitend ten laste van de werkgever : " arbeidsongeschiktheid met gewaarborgd loon eerste week " (artikel 25) en " arbeidsongeschiktheid met gewaarborgd maandloon " (artikel 27).
De afwezigheden wegens arbeidsongeschiktheid zoals bepaald in de artikelen 26, 28, 29 en 30, kunnen geheel of gedeeltelijk ten laste worden genomen door de verplichte ziekte- en invaliditeitsverzekering voor werknemers, de arbeidsongevallen- of beroepsziekteverzekering.
De in artikel 26 gedefinieerde " arbeidsongeschiktheid met gewaarborgd loon tweede week " wordt afzonderlijk gedefinieerd omdat voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
Bovendien worden de dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week " in aanmerking genomen voor de opening en het behoud van het recht op arbeidsongeschiktheidsuitkeringen, ofschoon het gewaarborgd loon tweede week niet aan bijdragen onderworpen is.
Wat betreft de " arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. nr. 12bis of nr. 13bis " (artikel 28) wordt in de definiëring geen onderscheid gemaakt naargelang de oorzaak van de arbeidsongeschiktheid (ziekte/ongeval van gemeen recht, arbeidsongeval, beroepsziekte).
De aangifte van deze arbeidstijd door de werkgever moet de sectoren die deze ten laste kunnen nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van arbeidsongeschiktheidsuitkeringen of inzake terugbetaling van het voorschot aan de werkgever.
Deze sectoren hebben uiteraard behoefte aan de juridische kwalificatie van de oorzaak. Het is evenwel niet aangewezen deze oorzaak op te vragen aan de werkgever. De werkgever is van de uiteindelijke kwalificatie niet op de hoogte en medisch gezien is het trouwens niet eenvoudig om te bepalen of de arbeidsongeschiktheid toe te schrijven is aan een arbeidsongeval, een beroepsziekte, een andere oorzaak of aan een combinatie van beide.
Bovendien is mogelijk dat de juridische kwalificatie in de loop van de arbeidsongeschiktheidsperiode gewijzigd wordt.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### rsz-dmfa-working-time-codification p-2acf779e02f5e3d7af1e1f17 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
sluiting van de onderneming ter bescherming van het leefmilieu;
feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;
andere afwezigheid met behoud van normaal loon met RSZ-bijdragen (b.v. toegestane afwezigheid met behoud van loon, politiek verlof, ...);
wettelijke en bijkomende vakantie voor bedienden.
Deze code bevat alle dagen waarvoor er een loon wordt betaald waarop RSZ-bijdragen verschuldigd zijn, en die niet apart moeten worden opgegeven. Elke dag waarvoor u een loon heeft betaald en die u niet onder een andere code kan plaatsen, wordt in deze code gegroepeerd.
Ook de periode waarin het gaat om de verbreking van de arbeidsovereenkomst met betaling van een verbrekingsvergoeding wordt onder deze code aangegeven als volgt:
op de eerste tewerkstellingslijn de dagen die overeenstemmen met de periode van tewerkstelling;
op een tweede tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de verbrekingsvergoeding m.b.t. het kwartaal van de verbreking;
op een volgende tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de vergoeding m.b.t. de overige kwartalen van het lopende kalenderjaar;
enz. voor elk der latere kalenderjaren
De aanduiding van de periode waarop de vergoeding betrekking heeft (d.w.z. de begin- en einddatum van iedere tewerkstellingslijn), gebeurt dus altijd op het moment waarop de vergoeding zelf wordt aangegeven.
De periode gedekt door een verbrekingsvergoeding die in maandelijkse termijnen wordt uitbetaald en de periode gedekt door een inschakelingsvergoeding toegekend in het kader van een herstructurering, worden gespreid aangegeven over de verschillende kwartalen waarin de vergoeding wordt betaald. Indien de vergoeding dus meerdere kwartalen dekt, wordt per volledig kwartaal voor de begin- en einddatum van de tewerkstellingslijn de begin- en einddatum van dit kwartaal vermeld, zodat de begin- en einddatum van de periode gedekt door de verbrekingsvergoeding slechts voorkomen in respectievelijk het eerste en laatste kwartaal van de gedekte periode
Zoals reeds gezegd wordt een feestdag die de werkgever moet betalen en die valt na het einde van de arbeidsovereenkomst, steeds vermeld op de aangifte van het kwartaal waarin de arbeidsovereenkomst eindigt, zelfs als die feestdag in het daaropvolgende kw artaal valt
Wat betreft de afwezigheden met gewaarborgd loon is het belangrijk te noteren dat bij herval na een werkhervatting in geval van een ziekte van gemeen recht of een ongeval dat geen arbeidsongeval is, er slechts opnieuw gewaarborgd loon verschuldigd is indien de herneming ten minste veertien dagen duurt. Bij een arbeidsongeval en bij beroepsziekte daarentegen is er bij herval na een werkhervatting steeds opnieuw gewaarborgd loon verschuldigd
De wettelijke vakantiedagen die een bediende niet heeft kunnen opnemen omwille van arbeidsongeschiktheid, mogen niet onder deze code worden aangegeven. U moet ze aangeven met de indicatieve code voor de arbeidsongeschiktheid.
CODE 101
vaartdagen zeevarenden
Omwille van de bijzondere pensioenregeling van zeevarenden moet de werkgever de vaartdagen aangeven onder deze code en niet onder code 1. De standby-dagen, de bijwerkdagen en de dagen waarvoor een opzeggingsvergoeding verschuldigd is, blijven aangegeven onder prestatiecode 1.
CODE 102
opgenomen vakantiedagen zeevarenden
```

### rsz-dmfa-working-time-codification p-0d3b82aeb947f93f35941e04 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Omdat de vakantieregeling van zeevarenden op een zeer specifieke manier georganiseerd is, worden de opgenomen vakantiedagen aangegeven met een aparte prestatiecode 102. Het betreft slechts enkele aangevers.
CODE 2
wettelijke vakantie voor arbeiders
Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam. Het zijn de dagen gedekt door een vakantiecheque.
CODE 3
bijkomende vakantie voor arbeiders
Onder deze code worden de dagen aangegeven waarop de arbeider vakantie heeft genomen en die niet worden aangegeven onder code 2 of code 12. Het zijn dus door de werkgever betaalde dagen met loon waarop socialezekerheidsbijdragen verschuldigd zijn.
CODE 4
afwezigheid eerste dag wegens slecht weer bouwbedrijf
Het gaat hier om dagen waarvoor een onvolledig loon wordt uitbetaald. U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen.
CODE 5
betaald educatief verlof
Het gaat hier om de dagen waarvoor de werkgever het loon betaalt en waarop de werknemer geniet van de regeling van het betaald educatief verlof. Binnen de wettelijk voorziene regels wordt het loon voor deze dagen door de bevoegde geregionaliseerde entiteit terugbetaald. Vanaf 1 april 2015 zal het contact tussen de werkgevers en de administratie met betrekking tot de aanvragen om terugbetaling nog enkel via deze weg gebeuren. Meer informatie en contactadressen zijn terug te vinden op de website FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Voor opleidingen met startdatum 1 september 2019, treedt het Vlaams equivalent in werking. Voor het Vlaams Opleidingsverlof (VOV) zal in de DmfA eveneens deze code moeten worden gebruikt om een tegemoetkoming te kunnen krijgen.
Vanaf het 1ste kwartaal 2020 moet daarbij ook in de zone 'Aantal uren Vlaams opleidingsverlof' het aantal uren afwezigheid om deze opleiding te volgen, meegegeven worden.
CODE 10
gewaarborgd loon tweede week;
feestdagen en vervangingsdagen tijdens periode van tijdelijke werkloosheid;
schorsing van de arbeidsovereenkomst voor een functie van rechter sociale zaken;
De dagen tijdelijke volledige arbeidsongeschiktheid ingevolge een arbeidsongeval of een beroepsziekte die recht geven op schadeloosstelling zijn niet in deze code vervat, maar worden aangegeven onder een specifieke indicatieve code.
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1fb56fdf832ee502b54b5b18 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 2. De in artikel 1 bedoelde ondernemingen Article 2. Les entreprises et les agences d'intérim
en uitzendkantoren zijn het Fonds voor Bestaans- visées à l'article 1 er sont redevables au Fonds de
zekerheid van de Werklieden uit het Bouwbedrijf sécurité d'existence des ouvriers de la construction
een globale bijdrage van 9,12 % verschuldigd, d'une cotisation globale de 9,12% dont 9% sont
waarvan 9 % bestemd is voor de toekenning van destinés à l'octroi de timbres fidélité à leurs
getrouwheidszegels aan hun arbeiders en 0,12 % ouvriers et 0,12% à couvrir les frais de gestion.
om de beheerskosten te dekken.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-29a693436467980c32bf0ae8 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 3. De ondernemingen die bedoeld zijn Article 3. Les entreprises visées à l'article 1 er,
onder artikel 1, le lid, en die gerangschikt zijn in de alinéa 1, et classées dans la catégorie A, indice-
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries —2
categorie A, kengetal-bouw 024 of in de categorie construction 024 ou dans la catégorie B, indice-
B, kengetal-bouw 054, overeenkomstig artikel 5, 10 construction 054, conformément à l'article 5, 1° et
en 2° van de collectieve arbeidsovereenkomst van 2° de la convention collective de travail du 5 juillet
5 juli 2001 tot vaststelling van het bedrag van de 2001 fixant le montant de la cotisation au Fonds de
bijdrage aan het Fonds voor Bestaanszekerheid sécurité d'existence des ouvriers de la
van de Werklieden uit het Bouwbedrijf, zijn aan dit construction, sont en outre redevables à ce Fonds
Fonds bovendien een bijdrage verschuldigd van d'une cotisation de 2,10%, dont 2% sont destinés à
2,10 %, waarvan 2% bestemd is voor de l'octroi de timbres intempéries à leurs ouvriers et
toekenning van de weerverletzegels aan hun 0,10% à couvrir les frais de gestion.
arbeiders en 0,10% om de beheerskosten te
dekken.
Deze bijdrage is ook verschuldigd door de Cette cotisation est également due par les
uitzendkantoren voor de arbeiders die zij ter agences d'intérim pour les ouvriers qu'elles
beschikking stellen van gebruikers die mettent à la disposition d'utilisateurs classés dans
gerangschikt zijn in de categorie A, kengetal-bouw la catégorie A, indice-construction 024 ou dans la
024 of in de categorie B, kengetal-bouw 054, catégorie B, indice-construction 054, confor-
overeenkomstig artikel 5, 10 en 2° van de mément à l'article 5, 1° et 2° de la convention
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a8853fa094cd01972aa43f72 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
collectieve arbeidsovereenkomst van 5 juli 2001 tot collective de travail du 5 juillet 2001 fixant le
vaststelling van het bedrag van de bijdrage aan het montant de la cotisation au Fonds de sécurité
Fonds voor Bestaanszekerheid van de Werklieden d'existence des ouvriers de la construction.
uit het Bouwbedrijf.
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 3. Artikelivan de voormelde cao van 12 Article 3. L'article 1er de la CCT précitée du 12
september 2013 wordt aangevuld met een § 3 die septembre 2013, est complété avec un § 3 rédigé
als volgt luidt: comme suit:
"Een buitenlandse werkgever is gehouden zich in "Un employeur étranger est tenu de s'inscrire
te schrijven bij het in artikel 6 bedoelde auprès de l'organisme de perception visé à l'article
inningsorganisme. 6.
Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation
aan voormelde verplichting door het verrichten van précitée par le biais de la déclaration Limosa, en
de Limosa-aangifte, in toepassing van Hoofdstuk 8 application du Chapitre 8 du Titre IV de la Loi-
van Titel IV van de Programmawet (I) van 27 programme (I) du 27 décembre 2006, dans
december 2006, waarin "bouw" is aangeduid als laquelle il indique que la "construction" est la
aard van de diensten verricht in het kader van de nature des services effectués dans le cadre du
detachering in België en de vraag beantwoord is of détachement en Belgique et dans laquelle il
aan de arbeider een premie betaald wordt die répond également à la question de savoir si une
vergelijkbaar is met het in deze cao bedoelde prime comparable à l'avantage du timbre fidélité
voordeel van de getrouwheidszegel. visé par la présente CCT est versée à l'ouvrier.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 2
Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime
vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1er. La présente CCT est applicable aux
werkgevers en de arbeiders van de employeurs et aux ouvriers des entreprises qui
ondernemingen die behoren tot het Paritair Comité ressortissent à la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
Deze cao heeft tot doel de cao van 12 september La présente CCT a pour but de modifier la CCT du
2013 betreffende de toekenning van 12 septembre 2013 relative à l'octroi des timbres
getrouwheidszegels en weerverletzegels fidélité et des timbres intempéries (numéro
(registratienummer: 117345/CO/124000) te d'enregistrement: 117345/CO/124000) afin de
wijzigen ten einde te bepalen dat buitenlandse déterminer que des employeurs étrangers satisfont
werkgevers door het verrichten van de Limosa- automatiquement à leur obligation de s'inscrire à
aangifte automatisch voldoen aan hun I'OPOC en faisant la déclaration Limosa.
inschrijvingsplicht bij POOK.
Hoofdstuk 2 ~ Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-f46e3b0039289c694e3cc7de (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 juni 2019.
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
Collectieve arbeidsovereenkomst van 14 februari 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 22 maart 2019 onder het nummer 151099/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2019-06-23 p-63c2236f55a7abc8e29c95ce (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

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
Inhoudstafel van 11 juli 2019
Numac : 2019202458
2019202458
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (context by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-2. Voor de toepassing van deze titel wordt verstaan onder :
1� stagiair : elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring;
2� werkgever : de werkgever die de stagiair tewerkstelt;
3� onderwijsinstelling : elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2, � 1, tweede lid, 1�, b) van de wet;
4� passend gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 1;
5� specifiek gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 2;
6� type van gezondheidstoezicht : het passend gezondheidstoezicht of het specifiek gezondheidstoezicht.
HOOFDSTUK II. - Verplichtingen van de werkgever inzake risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-edfe05816aedea4d060a41fa (context by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-4. De werkgever stelt de onderwijsinstelling in kennis van de resultaten van de risicoanalyse bedoeld in artikel X.4-3.
Die resultaten vermelden inzonderheid, al naargelang het geval :
1� ofwel dat elk type van gezondheidstoezicht overbodig is, in toepassing van artikel I.4-3, � 2;
2� ofwel dat het passend gezondheidstoezicht van toepassing is;
3� ofwel dat het specifiek gezondheidstoezicht van toepassing is;
4� in voorkomend geval, de aard van de verplichte inentingen;
5� de noodzaak onmiddellijk preventiemaatregelen te treffen die verband houden met de moederschapsbescherming.
```

### wellbeing-at-work-code-2017 p-b22f32fe7feb1573585ff89a (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-5. Vooraleer een stagiair te werk te stellen op een werkpost of aan een activiteit waarvoor een type van gezondheidstoezicht noodzakelijk is, verstrekt de werkgever aan de stagiair en aan de onderwijsinstelling waar deze stagiair is ingeschreven, een document dat informatie bevat betreffende :
1� de beschrijving van de werkpost of de activiteit die een passend gezondheidstoezicht vereist;
2� alle toe te passen preventiemaatregelen;
3� de aard van het risico dat een specifiek gezondheidstoezicht vereist;
4� de verplichtingen die de stagiair moet naleven in verband met de risico's eigen aan de werkpost of de activiteit;
5� in voorkomend geval, de aangepaste opleiding met het oog op de toepassing van de preventiemaatregelen.
Dit document wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
```

### wellbeing-at-work-code-2017 p-358d534f264d2e6bf245f868 (context by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-6.� 1. Wanneer uit de risicoanalyse blijkt dat de stagiair wordt tewerkgesteld aan een activiteit waarvoor een type van gezondheidstoezicht van toepassing is, zorgt de werkgever ervoor dat dit type van gezondheidstoezicht wordt uitgevoerd.
Bovendien onderwerpt hij de stagiair, in voorkomend geval, aan de inentingen of aan de dosimetrische controle, indien de stagiair, rekening houdend met het verbod bedoeld in artikel X.3-8, wordt blootgesteld aan ioniserende stralingen.
Elk type van gezondheidstoezicht wordt uitgevoerd door het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst van de werkgever.
� 2. In afwijking van � 1, derde lid, kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de [1 preventieadviseur-arbeidsarts]1 van de interne of externe dienst van de onderwijsinstelling.
Een exemplaar van het formulier voor de gezondheidsbeoordeling afgeleverd door deze [1 preventieadviseur-arbeidsarts]1, wordt aan de onderwijsinstelling bezorgd.
De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-99eee061294d1ca3cbfbc025 (context by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.3-8.Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :
1� welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;
2� waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen, stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;
3� welke blootstelling aan ioniserende straling meebrengen;
4� welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;
5� welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen.
Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :
1� arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia [1 bedoeld in punt A van de bijlage X.3-1]1;
2� [1 ...]1
3� de proc�d�s en werkzaamheden bedoeld in punt B van de bijlage X.3-1;
4� de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1.
----------
(1)<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-fa4e8f1464556d357cdbae32 (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Art. X.3-9.
<Opgeheven bij KB 2019-05-22/18, art. 2, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK IV. - Afwijkingen
```

### wellbeing-at-work-code-2017 p-756750023d19028d94712db4 (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Art. X.3-10. � 1. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, a), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 16 jaar oud;
2� de werkgever zorgt ervoor dat deze personen een specifieke en adequate opleiding hebben ontvangen in functie van de sector waarin de activiteit wordt uitgevoerd of ziet er op toe dat zij de nodige beroepsopleiding hebben ontvangen;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-4, vergewist zich ervan dat deze preventiemaatregelen effectief zijn en door een lid van de hi�rarchische lijn, aangewezen door deze werkgever, of door de werkgever zelf, worden gecontroleerd;
4� de werkgever ziet er op toe dat de activiteiten en de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid enkel kunnen plaats vinden in het bijzijn van een ervaren werknemer.
� 2. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, b), c) en d), indien de volgende voorwaarden worden vervuld :
1� de activiteiten of de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid zijn onontbeerlijk voor hun beroepsopleiding;
2� de werkgever treft de maatregelen bedoeld in � 1, 3� en 4�.
HOOFDSTUK IV/1. [1 - Bijzondere bepalingen van toepassing op de personen bedoeld in artikel X.3-2, 1�, e)]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 3, 009; Inwerkingtreding : 30-06-2019>
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-569ee0e7-91c7-4100-8451-1561735bebb5, lk-90f6f82f-df56-4590-9650-c7e870e2037c)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (cited by lk-569ee0e7-91c7-4100-8451-1561735bebb5, lk-90f6f82f-df56-4590-9650-c7e870e2037c)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### wage-protection-act-1965 p-3787094b89ac0bdcc1e5c932 (cited by lk-569ee0e7-91c7-4100-8451-1561735bebb5)

```text
§ 4. Op voorstel van het bevoegde paritair comité, (...) of van de Nationale Arbeidsraad kan de Koning voor bepaalde categorieën van werknemers of ingevolge de in sommige beroepen gevestigde gewoonten, afwijken van het bepaalde in § 1, derde, vierde en vijfde lid, en in § 2, eerste lid. <KB 1-3-1971, art. 16, 1°>
```

### wage-protection-act-1965 p-989e2e86baeb06045556e5a1 (context by lk-569ee0e7-91c7-4100-8451-1561735bebb5)

```text
Art. 7. De werkgever en zijn aangestelden mogen tegen de werknemer slechts een rechtsvordering tot betaling instellen voor leveringen gedaan of diensten verleend:
1° overeenkomstig de hiernavolgende bepalingen van de wet van 15 mei 1956 betreffende de diensten voor personeelszorg:
a) artikel 1, b), voor de werknemers der openbare diensten;
b) artikel 3, tweede lid, voor de andere werknemers;
2° voor de door de werknemer uitgeoefende handel.
```

### work-rules-act-1965 p-70c79e3e4807ca3e0aedd08a (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 10. (§ 1.) Het arbeidsreglement mag ook alle andere bepalingen bevatten, waarover de werkgever en de werknemers een akkoord gesloten hebben, onverminderd de geldende wettelijke bepalingen. <W 2006-07-20/39, art. 245, 016; Inwerkingtreding : 28-07-2006>
De bepalingen van een arbeidsreglement die de regeling van individuele geschillen aan scheidsrechters toevertrouwen zijn evenwel nietig.). <W 005-12-1968, art. 65>
(§ 2. Het arbeidsreglement kan de periodes vermelden tijdens dewelke de werknemer, op vraag van de werkgever, al dan niet telewerk mag verrichten als bedoeld in de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad of bij reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van de wet van 3 juli 1978 betreffende arbeidsovereenkomsten.) <W 2006-07-20/39, art. 245, 016; Inwerkingtreding : 28-07-2006>
Afdeling 3. - Opstellen en wijzigen van het arbeidsreglement.
```

### work-rules-act-1965 p-6351960701595729fabbfa77 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 11.Ingeval er een ondernemingsraad bestaat, stelt deze het reglement op en brengt de wijzigingen in een bestaand reglement aan.
De leden van de ondernemingsraad hebben het recht, aan de ondernemingsraad ontwerpen van reglement of van wijziging in een bestaand reglement voor te stellen.
Deze ontwerpen worden door de werkgever aan elk lid van de ondernemingsraad medegedeeld.
Zij worden bovendien tegelijk ter kennis van de werknemers gebracht door aanplakking op een zichtbare en toegankelijke plaats binnen de onderneming.
Deze ontwerpen worden door toedoen van de voorzitter op de agenda geplaatst van de ondernemingsraad, die ten vroegste vijftien dagen en uiterlijk dertig dagen na de dag van de aanplakking wordt bijeengeroepen.
Bij gebreke van overeenstemming in de ondernemingsraad over bepalingen van het reglement, wordt het desbetreffende geschil uiterlijk vijftien dagen na de dag van de vergadering van de ondernemingsraad, waarop het gebrek aan overeenstemming definitief is vastgesteld, door de voorzitter ter kennis gebracht van de ambtenaar door de Koning aangewezen krachtens artikel 21. Deze tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin niet slaagt, wordt het geschil binnen vijftien dagen na het proces-verbaal van niet-verzoening, door de voorzitter van de ondernemingsraad bij het bevoegde paritair comité aanhangig gemaakt.
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij ten minste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
Indien er voor een bedrijfstak geen paritair comité bestaat, maakt de Minister, tot wiens bevoegdheid de arbeid behoort en die door de voorzitter van de ondernemingsraad van het geschil in kennis is gesteld, de zaak aanhangig bij de Nationale Arbeidsraad.
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan, waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever en van ieder lid van de ondernemingsraad.
Het arbeidsreglement dat berust op een akkoord of dat eventueel ingevolge een beslissing van het paritair comité gewijzigd is, treedt vijftien dagen na de datum van het akkoord of van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 3, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-a063ae74e768efe03f789929 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 12.Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen.
Elke werknemer kan bovendien een afschrift van de tekst van dat ontwerp ontvangen.
(Gedurende een termijn van vijftien dagen te rekenen van de dag van de aanplakking, houdt de werkgever een register ter beschikking van de werknemers waarin zij, individueel of door toedoen van een personeelsafvaardiging of door toedoen van de vakbondsafvaardiging, hun opmerkingen kunnen optekenen.
Gedurende dezelfde termijn van vijftien dagen kunnen de werknemers of hun afgevaardigden bedoeld in het vorige lid, hun opmerkingen ook bij een behoorlijk ondertekend schrijven toezenden aan de ambtenaar door de Koning aangewezen krachtens artikel 21. Hun naam mag niet medegedeeld of ruchtbaar gemaakt worden.) <W 1994-12-21/31, art. 82, 1°, 008; Inwerkingtreding : 02-01-1995>
Zodra die termijn is verstreken, zendt de werkgever het register ter inzage aan de voornoemde ambtenaar.
Indien hem geen enkele opmerking is medegedeeld en indien in het register geen enkele opmerking voorkomt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking.
Indien hem opmerkingen zijn medegedeeld of indien in het register opmerkingen van de werknemers voorkomen doet hij deze binnen vier dagen kennen aan de werkgever, die ze door aanplakking ter kennis van de werknemers brengt. Deze ambtenaar tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin slaagt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de achtste dag na die van de verzoening in werking.
(Indien hij daarin niet slaagt, zendt de door de Koning aangewezen ambtenaar onmiddellijk een afschrift van het proces-verbaal van niet-verzoening over aan de Voorzitter van het bevoegd paritair comité. Voor de ondernemingen die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht, moet deze ambtenaar in het proces-verbaal van niet-verzoening, indien het geschil betrekking heeft op de toepassing van de afwijking bedoeld in artikel 20bis of op de verlenging van de referentieperiode van een trimester, bedoeld in artikel 26bis van de arbeidswet van 16 maart 1971, melding maken enerzijds van de door de werkgever aangevoerde motieven die de invoering van deze afwijking of van deze verlenging rechtvaardigen en van de door de werkgever vermelde positieve gevolgen voor de werkgelegenheid of voor de vermindering van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regeling van gedeeltelijke arbeid geregeld door of krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomst, en anderzijds van de opmerkingen van de werknemers die hetzij opgetekend zijn in dat register van de opmerkingen, hetzij hem rechtstreeks toegezonden zijn, hetzij gemaakt zijn tijdens de verzoeningspogingen betreffende deze afwijkingen of deze verlenging.) <W 1994-12-21/31, art. 82, 2°, 008; Inwerkingtreding : 02-01-1995>
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij tenminste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
(Indien voor een bedrijfstak geen paritair comité bestaat, maakt de door de Koning aangewezen ambtenaar de zaak aanhangig bij de Nationale Arbeidsraad.) <W 1994-12-21/31, art. 82, 3°, 008; Inwerkingtreding : 02-01-1995>
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever.
Het arbeidsreglement dat eventueel is gewijzigd ingevolge een beslissing van het paritair comité, treedt vijftien dagen na de datum van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 4, 032; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-d7136951964ac595320683ee (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 2. In artikel 6, § 1, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt het eerste lid vervangen als volgt:
"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur."
Onderafdeling 2. - Invoering van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-1b288f306174d95be2235327 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 3. In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
```

### labour-act-2026-05-18 p-01bfd71e158239e41c9a7a2a (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 4. In dezelfde wet wordt wordt artikel 12, elfde lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
Afdeling 2. - Wijziging van de minimale wekelijkse arbeidsduur
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-10d5d216c57db84506d3ed7b (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 12bis. <ingevoegd bij W 1990-12-29/30, art. 136, 005; Inwerkingtreding : 1991-01-19> In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties, alsook voor andere vormen van arbeid met nachtprestaties, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen van het Ministerie van Tewerkstelling en Arbeid.
```

### work-rules-act-1965 p-b02893c9d9d5bcbbfb842842 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 12ter.<ingevoegd bij W 2007-05-17/48, art. 21; Inwerkingtreding : 19-06-2007> § 1. [1 In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg, voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1°, vierde lid opgelegde vermeldingen bevat.]1
§ 2. [1 ...]1
§ 3. [1 Indien de collectieve arbeidsovereenkomst gesloten is in een paritair orgaan en niet voldoet aan de bij § 1 bepaalde voorwaarden, maar duidelijk de arbeidsduur, de berekening ervan en het verschil tussen de alternatieve uurroosters en de gewone uurroosters bepaalt, mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid, en dit ten vroegste vanaf het ogenblik van neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.]1
§ 4. Wanneer aan de [1 voorwaarden vastgelegd in § 1]1 niet is voldaan, mag de collectieve arbeidsovereenkomst, gesloten in een paritair orgaan en waarbij een regeling van flexibele uurroosters wordt ingevoerd zoals bepaald in artikel 20bis van de arbeidswet van 16 maart 1971, een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid van deze wet.
----------
(1)<W 2017-03-05/03, art. 8, 025; Inwerkingtreding : 01-02-2017>
Art. 12ter/1.[1 In afwijking van de artikelen 11 en 12, worden de bepalingen van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de algemene directie Collectieve Arbeidsbetrekkingen van de federale overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, voor zover deze invoeging nodig is ter naleving van het bepaalde in artikel 6.]1
----------
(1)<Ingevoegd bij W 2013-08-17/26, art. 2, 023; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8> >
```

### work-rules-act-1965 p-68d67576153180eaabb523d6 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 12quater. (oud art. 12ter) <Ingevoegd bij W 1994-12-21/31, art. 83; Inwerkingtreding : 02-01-1995> De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die in het kader van de bepalingen van artikel 20bis, § 1, laatste lid, en artikel 26bis, § 1, derde lid, opmerkingen heeft gemaakt in het register bepaald bij artikel 12, derde lid, van deze wet, gedurende een periode van zes maanden die aanvangt op het ogenblik waarop de opmerkingen ingeschreven werden in het register, behalve om redenen die vreemd zijn aan het inschrijven van deze opmerkingen. <W 2007-05-17/48, art. 21, 019; Inwerkingtreding : 19-06-2007>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan he bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever een forfaitaire vergoeding betalen gelijk aan het loon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### work-rules-act-1965 p-6570aad551552c3a6f6946f0 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 6/2. [1 Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971, moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur;
5° de minimale en maximale wekelijkse arbeidsduur.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door de werkgever worden bewaard gedurende een periode van 5 jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid die tijdens de arbeidsregeling, bedoeld in dit artikel, van toepassing zijn. De overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke de arbeidsregeling, bedoeld in dit artikel, wordt toegepast zonder de maximale duur van zes maanden bedoeld in het tweede lid te overschrijden. Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd.
Een afschrift van de overeenkomst bedoeld in het vierde lid wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in het vierde lid, of een afschrift ervan, moet zich, gedurende de periode waarop ze betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de 
[... 332 more characters]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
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
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-6c388900dec589d2c7826aa3 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 13. De sectorale regeling van de flexibele Article 13. Le régime sectoriel de la semaine de
arbeidsweek die door deze collectieve arbeids- travail flexible a pour objectifs de réduire le nombre
overeenkomst wordt geregeld, beoogt de de journées de chômage temporaire et de limiter le
vermindering van het aantal dagen tijdelijke werk- recours aux heures supplémentaires, en
loosheid en de beperking van de overuren, door aménageant les horaires de travail sur une base
een flexibele aanpassing van de uurregelingen. flexible.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-01ba7b6a12d3087cc7c7d0ba (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
artikel 40, paragraaf 2, overhandigt de werkgever l'article 40, paragraphe 2, l'employeur communique
elke arbeider een kopie van de behoorlijk ingevul- à chacun de ses ouvriers une copie de l'acte
de toetredingsakte. d'adhésion dûment complété.
De werkgever bezorgt zijn arbeiders tevens de L'employeur met également à la disposition de ses
tekst van het deel van deze collectieve arbeids- ouvriers le texte de la partie de la présente
overeenkomst dat betrekking heeft op de organisa- convention collective de travail qui se rapporte à
tie van de regeling waartoe de onderneming wenst l'organisation du régime auquel l'entreprise sou-
toe te treden. haite adhérer.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### diverse-provisions-act-2006-12-27-i p-672dc2c672910a1c08ea2a29 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
(1)<W 2017-03-05/03, art. 31, 030; Inwerkingtreding : 01-02-2017>
```

### diverse-provisions-act-2006-12-27-i p-788a66f170b4c1bff6b79ec1 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 209. In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten in uitvoering van en conform met de bepalingen van dit hoofdstuk, die het arbeidsreglement wijzigen, in dit reglement ingeschreven zodra deze collectieve arbeidsovereenkomst werd neergelegd bij de griffie van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Afdeling 3. - Loon.
```

### diverse-provisions-act-2006-12-27-i p-dca3684febf459b6d397ca07 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 210. Ingeval van toepassing van een regime uitgewerkt in het kader van dit hoofdstuk, zal het loon van de werknemers worden betaald overeenkomstig artikel 9ter van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De werknemer zal maandelijks worden geïnformeerd over de staat van zijn prestaties in verhouding tot de gemiddelde wekelijkse arbeidsduur die hij gehouden is te presteren. Het document in uitvoering van deze alinea is een sociaal document in de zin van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten.
De Koning stelt de toepassingsmodaliteiten van dit artikel vast.
Afdeling 4. - Controle en verjaring.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### labour-act-2026-05-18 p-8ed9b49468cac45d1f9fe135 (context by lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 5. In artikel 11bis, vijfde en zesde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 22 december 1989, wordt het woord "derde" telkens vervangen door het woord "tiende".
```

### wellbeing-at-work-code-2017 p-adf634ad0669bfbe42c9d5d1 (context by lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5)

```text
Art. V.4-23. De werkgever vermeldt de volgende aanvullende inlichtingen in het bij artikel V.4-12 bedoelde register voor werkzaamheden in een hyperbare omgeving:
1� het gevolgde duikprofiel: de diepte, de duur, de duikinterval;
2� de druk van de duik, de decompressieprocedure en het eventueel gebruik van zuivere zuurstof tijdens de decompressiefase;
3� het type van de gebruikte duikuitrusting.
Afdeling 3. - Voorwaarden om de activiteit van duiker uit te oefenen
```

### wellbeing-at-work-code-2017 p-faeebbfb9a2b6872ee2d0693 (cited by lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5)

```text
Art. V.4-24.� 1. Enkel de duikers die beschikken over het getuigschrift van beroepsbekwaamheid en een geschiktheidattest mogen duikwerkzaamheden uitvoeren.
� 2. Met het oog op het behalen van het getuigschrift van beroepsbekwaamheid volgen de duikers een passende beroepsopleiding.
[1 Deze beroepsopleiding heeft tot doel ervoor te zorgen dat de duikers de noodzakelijke knowhow verwerven voor de uitoefening van duikwerkzaamheden met lucht en met overmatige zuurstofmengsels met behulp van ademhalingsapparatuur met open omloop en dit zonder risico's voor het welzijn van de werknemers.]1
Ze heeft ten minste betrekking op de volgende materies:
1� de natuurkundige wetten die het duiken beheersen;
2� gassen en ademhalingsmengsels (lucht, nitrox, O);
3� gebruik van duiktafels;
4� risico's te wijten aan de voornaamste onderzeese arbeidsmiddelen;
5� kennis en behandeling van decompressieongevallen en duikongevallen.
Deze opleiding wordt georganiseerd door een Belgische instelling die hiervoor erkend is volgens de gebruiken eigen aan de sector of door een buitenlandse instelling die hiervoor is erkend volgens de wetgeving van het land waar de instelling gevestigd is. Zij zijn bijgevolg gemachtigd het getuigschrift van beroepsbekwaamheid uit te reiken.
Het getuigschrift van militair duiker wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid.
Het getuigschrift van reddingsduiker uitgereikt door een Belgische instelling erkend volgens de gebruiken eigen aan de sector van de brandweer of de civiele bescherming wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid, voor de aspecten die betrekking hebben op reddingswerkzaamheden.
� 3. Het geschiktheidattest bedoeld in � 1 stelt vast dat de duiker fysiek in staat is om te duiken met lucht en met overmatige zuurstofmengsels met behulp van ademhalingsapparatuur met open omloop.
Het wordt uitgereikt onder de voorwaarden en volgens de nadere regels bepaald door de gebruiken eigen aan de sector.
De arts die het geschiktheidattest uitreikt moet beschikken over een specifieke ervaring op het vlak van risico's verbonden aan duikwerkzaamheden, vastgesteld overeenkomstig de gebruiken eigen aan de sector.
----------
(1)<KB 2024-05-12/20, art. 107, 029; Inwerkingtreding : 20-06-2024>
Afdeling 4.
<Opgeheven bij KB 2018-02-07/05, art. 3, 003; Inwerkingtreding : 08-03-2018>
```

### wellbeing-at-work-code-2017 p-d19da0564681c8f16d35afa8 (context by lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5)

```text
Art. V.4-25.
<Opgeheven bij KB 2018-02-07/05, art. 3, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK IV. - Werkzaamheden in persluchtcaissons
Afdeling 1. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-fd93665df07f2ffa71b96c27 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-3. De werkgever is ertoe gehouden passende organisatorische maatregelen te nemen, passende middelen te gebruiken, of zulke middelen aan de werknemers te bezorgen, inzonderheid arbeidsmiddelen voor het heffen van lasten, om te voorkomen dat de werknemers lasten manueel moeten hanteren.
```

### wellbeing-at-work-code-2017 p-044a3916da8156f99cd36d90 (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-4.Wanneer niet kan worden voorkomen dat de werknemers lasten manueel moeten hanteren, treft de werkgever de volgende maatregelen, waarbij hij rekening houdt met de risicoanalyse bedoeld in artikel VIII.3-2:
1� hij richt de werkposten zodanig in dat het hanteren kan gebeuren in optimale voorwaarden betreffende [1 het welzijn]1;
2� hij ziet er op toe dat de risico's voor met name rugletsel, worden voorkomen of beperkt door passende maatregelen te treffen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-0b1e44420158142497a03921 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-5.De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de [1 preventieadviseur-arbeidsarts]1 en dat van het Comit� te hebben ingewonnen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9b508560336bb57d9a463215 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-6. De werkgever informeert de werknemers over alle maatregelen die, in toepassing van deze titel, betreffende het manueel hanteren van lasten worden genomen.
De werknemers ontvangen inzonderheid algemene aanwijzingen en, telkens wanneer het mogelijk is, nauwkeurige inlichtingen betreffende het gewicht van de last en het zwaartepunt of de zwaarste kant, wanneer het gewicht van de inhoud van een verpakking niet over het middelpunt is verdeeld.
```

### wellbeing-at-work-code-2017 p-dbe7859c4c77943f26ecc5cf (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-7. Bovendien zorgt de werkgever ervoor dat de werknemers een adequate opleiding krijgen en nauwkeurige inlichtingen ontvangen :
1� over de manier waarop lasten gehanteerd moeten worden;
2� over de risico's die zij lopen wanneer de werkzaamheden niet op een technisch correcte manier worden uitgevoerd;
3� de risicofactoren bedoeld in artikel VIII.3-2, tweede lid, 5�.
```

### wellbeing-at-work-code-2017 p-55be4c39ebfe693b4c5d1199 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-8. De werkgever treft de nodige maatregelen opdat de werknemers belast met het manueel hanteren van lasten worden onderworpen aan een passend gezondheidstoezicht.
Het gezondheidstoezicht wordt uitgeoefend overeenkomstig de bepalingen van boek I, titel 4.
```

### wellbeing-at-work-code-2017 p-e867783428ce827191b33868 (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-9. Vooraleer hen met dit werk te belasten, onderwerpt de werkgever de werknemers belast met het manueel hanteren van lasten met risico voor met name rugletsel aan een voorafgaande gezondheidsbeoordeling.
Deze beoordeling omvat inzonderheid een onderzoek van het spierstelsel en beendergestel, en een cardiovasculair onderzoek.
```

### wellbeing-at-work-code-2017 p-5b3efcbca2017300606e02d5 (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-10.De werkgever onderwerpt de werknemers die manueel lasten moeten hanteren met risico voor met name rugletsel aan een periodieke gezondheidsbeoordeling.
[1 ...]1
[1 ...]1
----------
(1)<KB 2019-05-14/07, art. 15, 008; Inwerkingtreding : 21-06-2019>
TITEL 4. [1 - Werkzitplaatsen en rustzitplaatsen]1
----------
(1)<KB 2024-03-19/08, art. 3, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-9bdfe54b7477dce46f54f860 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.4-1.� 1. De werkgever is ertoe gehouden voor elke activiteit die staande wordt verricht, een risicoanalyse uit te voeren overeenkomstig artikel I.2 6.
Deze risicoanalyse houdt rekening met het feit of de activiteit aanhoudend of doorgaans staande wordt uitgeoefend, evenals met de duur en de intensiteit van de blootstelling aan de statische belasting, teneinde elk risico voor het welzijn van de werknemers te beoordelen.
� 2. Indien uit de resultaten van de risicoanalyse bedoeld in � 1, blijkt dat er een risico voor het welzijn van de werknemers bestaat, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat elke betrokken werknemer over een rustzitplaats beschikt waarop hij bij tussenpozen of na bepaalde tijdruimten kan gaan zitten.
Wanneer de aard van de activiteiten van de betrokken werknemer niet toelaat een rustzitplaats te gebruiken, organiseert de werkgever de activiteiten op dergelijke wijze dat deze werknemer bij tussenpozen of na bepaalde tijdruimten zittend kan werken op een werkzitplaats.
� 3. De rusttijden of de zittende werktijden moeten ten minste een kwartier tijdens de eerste helft van de arbeidsdag en ten minste een kwartier tijdens de tweede helft van de arbeidsdag bereiken.
Deze rusttijden of deze zittende werktijden moeten genomen worden ten vroegste na anderhalf uur en ten laatste na twee en een half uur prestaties.
De [1 preventieadviseur-arbeidsarts]1 kan, rekening houdend met de risico's waaraan de werknemer wordt blootgesteld of rekening houdend met de resultaten van het gezondheidstoezicht, andere rusttijden of zittende werktijden vaststellen, dan deze bepaald in het eerste en tweede lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-dbf1257e00c5cbac6cddcc4e (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 4.Travaux dispensés de l'autorisation préalable d'exécution de chantiers.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-a60b5f46fa429bf26afa7d1b (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§1 er. Les chantiers et les types de chantiers visés à l'article 19 du décret sont dispensés de l'autorisation préalable d'exécution de chantier:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, l'effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense d'autorisation d'exécution de chantier est applicable lorsque les délais imposés dans cette décision ne permettent pas l'obtention d'une autorisation d'exécution de chantier;
3° en vertu d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen.
Ces chantiers font cependant l'objet d'une information auprès du gestionnaire au plus tard le premier jour ouvrable suivant les travaux.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-57522cf34ed07404e7695a62 (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:
1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: placement armoire, raccordement, poteaux...;
2° en vertu du type de travaux:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,
b) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-ab54ff10f9ee5baae002281b (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 5.Personnes dispensées mais considérées comme bénéficiaires d'autorisation.
Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret.
Vu et annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55941
(Numac : 2015203920)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-0f100c1f45734f48fc8b2d6b (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Accès rapides
Gallilex
```

### walloon-road-works-decree-2009 p-3480c4aefa14aa77c481b5b2 (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 18.
Lorsque le demandeur de coordination visé à l'article 14, §1er, est le gestionnaire concerné par le chantier et qu'il ne reçoit que des réponses négatives ou ne reçoit pas de réponse dans le délai à la demande de coordination visée à l'article 14, §1er, ou lorsque le chantier de ce gestionnaire n'est pas soumis à coordination, il est dispensé de la demande d'autorisation d'exécution.
```

### walloon-road-works-decree-2009 p-2f004dccb03670c2ec929bfe (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 19.
DRW du 28 novembre 2013, art. 19
La Commission approuve, dans un règlement, la liste des chantiers et des types de chantiers qui, en raison notamment de l'urgence, d'une décision des autorités judiciaires qui n'est plus susceptible de recours, d'une mise en demeure de la Commission européenne lorsque la procédure d'autorisation rend impossible l'exécution des travaux dans le délai prescrit par le droit européen ou de leur importance limitée, sont dispensés de l'autorisation d'exécution de chantier. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
(modifié par décret du 28 novembre 2013)
Section 2
Introduction et instruction de la demande
```

### walloon-road-works-decree-2009 p-d4113d48b9b397997514ccfb (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 20.
DRW du 28 novembre 2013, art. 20
Le coordinateur-pilote envoie au gestionnaire compétent au plus tard dans les sept jours à dater de l'expiration des délais visés à l'article 16, §2 , le dossier commun de demande d'autorisation d'exécution de chantier visé à l'article 16.
Dans le cas de l'article 17, alinéa 1er, le demandeur de coordination ou le maître d'ouvrage envoie un dossier simplifié d'exécution de chantier au gestionnaire compétent.
DRW du 28 novembre 2013, art. 21
```

### walloon-road-works-decree-2009 p-0f1a38132ea4009f5c296a5a (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§1er. Au plus tard septjours avant le début des travaux, le bénéficiaire de l'autorisation d'exécution de chantier en avertit, par envoi, le gestionnaire (...) .
DRW du 28 novembre 2013, art. 32, 2°
(...)
```

### walloon-road-works-decree-2009 p-f868a229804a9ede7290e89c (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§2. Sauf force majeure, sont également tenues d'avertir le gestionnaire (...), avant le début des travaux, les personnes (...) visées à l'article 8 exécutant un chantier dispensé d'autorisation d'exécution de chantier.
Chapitre II
Obligations durant l'exécution du chantier
```

### walloon-road-works-decree-2009 p-2889c98dd6673639162f3ced (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 33.
Durant toute la durée du chantier, l'autorisation d'exécution de chantier doit se trouver en permanence à l'endroit où les travaux sont exécutés.
```

### walloon-road-works-decree-2009 p-40e96fd45bc9b0f656a38d99 (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 51.
Le présent décret n'est pas applicable aux notifications de voirie, aux déclarations préalables de travaux, aux demandes d'autorisation ou de permissions de voirie, introduites avant l'entrée en vigueur du présent décret en exécution de:
DRW du 22 juillet 2010, art. 128, 2°
1° (...- décret du 28 novembre 2013)
2° des articles 12 et 14 de la loi du 28 décembre 1967 relative aux coins d'eau non navigables;
3° l'article 1er, alinéas 4 et 5, de la loi du 17 janvier 1938 réglant l'usage par les autorités publiques, associations et communes et concessionnaires de services publics ou d'utilité publique, des domaines publics de l'État, des provinces et des communes, pour l'établissement et l'entretien de canalisations et notamment des canalisations d'eau et de gaz;
4° l'article 19 du décret du 12 avril 2001 relatif à l'organisation du marché régional de l'électricité;
5° l'article 19 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-141e0df94b7c6c6b0fa4d4c0 (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 52.
Les articles 1er, 8, 9, 26, 27, 28, 43 et 44 entrent en vigueur le 1er janvier 2017.
Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017.
Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)
Promulguons le présent décret, ordonnons qu'il soit publié au Moniteur belge .
Namur, le 30 avril 2009.
Le Ministre-Président,
R. DEMOTTE
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Le Ministre du Budget, des Finances et de l'Équipement,
M. DAERDEN
Le Ministre des Affaires intérieures et de la Fonction publique,
Ph. COURARD
Le Ministre de l'Économie, de l'Emploi, du Commerce extérieur et du Patrimoine,
J.-C. MARCOURT
La Ministre de la Recherche, des Technologies nouvelles et des Relations extérieures,
Mme M.-D. SIMONET
Le Ministre de la Formation,
M. TARABELLA
```

### walloon-road-works-decree-2009 p-0620ab8c13c49fc2b51e1d28 (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Le Ministre de la Santé, de l'Action sociale et de l'Égalité des Chances,
D. DONFUT
Le Ministre de l'Agriculture, de la Ruralité, de l'Environnement et du Tourisme,
B. LUTGEN
Conseil d’Etat
M.B. du 18/06/2009, p. 42597
(Numac : 2009202577)
En vigueur du 01/01/2021 au ...
Du 01/01/2021 au ...
Du 09/07/2018 au 31/12/2020
Du 01/07/2018 au 08/07/2018
Du 08/12/2017 au 30/06/2018
Du 20/11/2017 au 07/12/2017
Du 01/01/2017 au 19/11/2017
Informations utiles
Ce décret a été modifié par:
- le décret-programme du 22 juillet 2010
- le décret du 16 juin 2011
- le décret du 18 juillet 2012
- le décret du 19 décembre 2012
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-937f57b53049c12c6c380756 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024 worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, derde lid, 5°, wordt de bepaling onder a) vervangen als volgt:
"a) de in artikel 2755, § 1 of § 1/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;";
b) in paragraaf 1, derde lid, 5°, wordt de bepaling onder c) vervangen als volgt:
"c) de in artikel 2755, § 3 of § 3/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;";
c) in paragraaf 1, derde lid, wordt een bepaling onder 9° /1 ingevoegd, luidende:
"9° /1 de in artikel 2759/1 van hetzelfde Wetboek beoogde werkgevers die getroffen werden door de in artikel 957 bedoelde natuurramp;";
d) in paragraaf 3, enig lid, b), wordt een bepaling onder 4° /2 ingevoegd, luidende:
"4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;";
e) in paragraaf 3, enig lid, c), 7°, wordt de inleidende zin vervangen als volgt:
"7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:";
f) in paragraaf 3, enig lid, c), 7° /2, wordt de inleidende zin vervangen als volgt:
"7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:";
g) in paragraaf 3, enig lid, c), wordt een bepaling onder 10° /1 ingevoegd, luidende:
"10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-2a18768ecc7480fcd23b5f2e (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 2. In bijlage IIIbis, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024 worden de volgende wijzigingen aangebracht:
a) de code "44 overuren (Art. 2751, 4de lid, 2de streepje, en 6de lid, WIB 92)" wordt vervangen door de code "44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)";
b) de code "45 overuren (Art. 2751, 4de lid, 1ste streepje, en 6de lid, WIB 92)" wordt vervangen door de code "45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)";
c) de code "51 overuren (Art. 2751, 4de lid, 2de streepje, en 8e lid, WIB 92)" wordt vervangen door de code "51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)";
d) de code "52 overuren (Art. 2751, 4de lid, 1ste streepje, en 8e lid, WIB 92)" wordt vervangen door de code "52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)";
e) de code "55 horeca (Art. 2751, 4de lid, 2de streepje, en 9e lid, WIB 92)" wordt vervangen door de code "55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)";
f) de code "58 overuren (Art. 2751, 4de lid, 2de streepje, en 7de lid, WIB 92)" wordt vervangen door de code "58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)";
g) de code "59 overuren (Art. 2751, 4de lid, 1e streepje, en 7de lid, WIB 92)" wordt vervangen door de code "59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)";
h) de code "77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)" wordt ingevoegd tussen de code "76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)" en de code "80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (Art. 2758, § 1, zesde lid, WIB 92)";
i) de code "82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92)" en de code "83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92)" worden ingevoegd tussen de code "81 steunzone (Art. 2758, § 1, eerste lid, WIB 92)" en de code "90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (Art. 2759, § 1, zesde lid, WIB 92)";
j) de bijlage wordt aangevuld als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '51', '52', '55', '58' of '59', wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44' of '45';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-b3345a16e9a0b9bd58730c9c (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 3. In bijlage IIIter, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, wordt een bepaling onder VIII/1 ingevoegd, luidende:
"VIII/1. De in artikel 952, § 1, derde lid, 9° /1, bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin voor elke werknemer aan wie een bezoldiging wordt betaald of toegekend waarvan de ingehouden bedrijfsvoorheffing op grond van artikel 2759/1 van het Wetboek van de inkomstenbelastingen 1992 gedeeltelijk niet aan de Schatkist wordt doorgestort:
- de volledige identiteit;
- het nationaal nummer;
- de in de arbeidsovereenkomst voorziene plaats van tewerkstelling;
- de plaats waar de prestaties daadwerkelijk werden geleverd, indien deze afwijkt van de in de arbeidsovereenkomst voorziene plaats van tewerkstelling;
- het bedrag van de in aanmerking komende betaalde of toegekende bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-5529f87312fe5b4010a1f939 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Artikel 1, a), b), e) en f), is van toepassing op de vanaf 1 januari 2021 betaalde of toegekende bezoldigingen.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-74445ac48c0b5b98a4a41c69 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Artikel 2, a) tot g), i) en j) is van toepassing op het overwerk dat vanaf 1 juni 2024 wordt gepresteerd.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-e60bb25d62fcf02b0759836c (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### various-fiscal-provisions-act-2024-05-12 p-18ce0a54a1e4769fa28bdb6b (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 65. Artikel 154bis, vierde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
```

### various-fiscal-provisions-act-2024-05-12 p-1a43f4d596ed6eebfcecb89d (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 66. Artikel 2751, achtste lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje."
```

### various-fiscal-provisions-act-2024-05-12 p-02ad4c95f890cf73374f1ce0 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 67. Deze titel treedt in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.
TITEL 5. - WIJZIGINGEN AAN DE VRIJSTELLING VAN DOORSTORTING VAN BEDRIJFSVOORHEFFING VOOR PLOEGENARBEID
```

### overtime-withholding-royal-decree-2026-07-22 p-056780904c0878de4286d6ae (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 2. In artikel 954/2 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 16 september 2024, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "de in dit artikel bedoelde" vervangen door de woorden "de in deze paragraaf bedoelde";
b) in het tweede lid, inleidende zin, worden in de Franse tekst de woorden "ou incluent dans le contrat commercial" vervangen door de woorden "ou incluent des dispositions dans le contrat commercial", worden in de Franse tekst de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er sont fixées et à la manière dont la preuve doit être apportée" vervangen door de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er et la manière dont la preuve doit être apportée" en worden in de Franse tekst de woorden "Cet accord comporte" vervangen door de woorden "Ce contrat comporte";
c) in het tweede lid, eerste streepje, wordt in de Franse tekst de woorden "dans lequel il est confirmé" vervangen door de woorden "dans laquelle il est confirmé";
d) in het derde lid, worden in de Franse tekst de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont inclus dans le contrat visé à l'alinéa 2" vervangen door de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont reprises dans le contrat visé à l'alinéa 2";
e) het artikel waarvan de bestaande tekst paragraaf 1 zal vormen, wordt aangevuld met een paragraaf 2, luidende:
" § 2. Een onderneming die erkend is voor uitzendarbeid, die één of meerdere uitzendkrachten ter beschikking stelt aan een in artikel 27513, § 1, enig lid, eerste streepje, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever, toont voor de prestatie die door deze uitzendkrachten wordt geleverd aan, dat zij het akkoord hebben verkregen van deze werkgever die de uitzendkrachten tewerkstelt om de in artikel 27513 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing toe te passen wanneer aan de in deze paragraaf bedoelde voorwaarden wordt voldaan.
De in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid en de in artikel 27513, § 1, enig lid, eerste streepje, van hetzelfde Wetboek bedoelde werkgever die de uitzendkracht van deze voormelde onderneming tewerkstelt, sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten, waarin het procedureel kader wordt vastgelegd dat voorziet op welke wijze de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast en op welke wijze het bewijs wordt geleverd dat aan alle toepassingsvoorwaarden van deze vrijstelling wordt voldaan. Deze overeenkomst omvat ten minste de volgende bepalingen:
- er wordt overeengekomen dat de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt waaruit ondubbelzinnig blijkt dat de uitzendkracht voor die prestatie daadwerkelijk als gelegenheidsarbeider in de fruit- of groenteteelt werd tewerkgesteld en waarin wordt bevestigd dat deze werkgever in de mogelijkheid is om het bewijs daarvan te leveren;
- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;
- er wordt overeengekomen dat de medewerking wordt gegarandeerd door de in het eerste lid bedoelde werkgever aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor het leveren van het bewijs, in het bijzonder in het geval dat de fiscale administratie aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid vraagt het bewijs te leveren dat de uitzendkracht daadwerkelijk werd tewerkgesteld voor de in het eerste lid bedoelde prestatie als gelegenheidsarbeider in de fruit- of groenteteelt;
- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden door deze voormelde onderneming in het geval de voormelde werkgever foutief heeft verklaard dat de uitzendkracht werd tewerkgesteld zoals bedoeld in het eerste streepje.
Indien de administratie vaststelt dat de bepalingen van het in het tweede lid bedoelde procedurele kader die in de tweede lid bedoelde overeenkomst zijn opgenomen, niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen.
In afwijking van het eerste lid kan de onderneming die erkend is voor uitzendarbeid voor de prestaties die tussen 1 januari 2026 en 31 oktober 2026 worden geleverd, het akkoord retroactief verkrijgen tot uiterlijk 31 oktober 2026.".
```

### overtime-withholding-royal-decree-2026-07-22 p-04d36f9705bd1ab1fca0244d (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 3. In de bijlage IIIbis van hetzelfde besluit, vervangen bij het koninklijk besluit van 31 juli 2009 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) in de code 44 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
b) in de code 45 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
c) de code 51 wordt opgeheven;
d) de code 52 wordt opgeheven;
e) in de code 55 worden de woorden "Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92";
f) de code 58 wordt opgeheven;
g) de code 59 wordt opgeheven;
h) de code 76 wordt ingetrokken;
i) tussen de code 77 en de code 80 wordt een code 78 ingevoegd, luidende:
"78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)";
j) in de code 82 worden de woorden "Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
k) in de code 83 worden de woorden "Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
l) de "bijzondere regels met betrekking tot de toepassing van de codes voor overwerk" worden vervangen als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
```

### overtime-withholding-royal-decree-2026-07-22 p-44c09e65fd94fa4aac29182f (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.".
```

### overtime-withholding-royal-decree-2026-07-22 p-4db185bab5149d44f46b82c4 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 4. In de bijlage IIIter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) het punt XII wordt ingetrokken;
b) het punt XII wordt hersteld als volgt:
"XII. De in artikel 952, § 1, derde lid, 13°, bedoelde schuldenaars:
Deze schuldenaars moeten de volgende documenten ter beschikking houden van de administratie:
1° documenten die aantonen dat ofwel:
- de werkgever ressorteert onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighoudt met fruitteelt of groenteteelt;
- de werkgever erkend is voor uitzendarbeid en overeenkomstig artikel 954/2, § 2, een akkoord heeft gesloten met elke in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten als gelegenheidsarbeider in de fruit- of groenteteelt zijn tewerkgesteld;
2° een nominatieve lijst met daarin per maand voor elke gelegenheidsarbeider:
- de volledige identiteit van de gelegenheidsarbeider alsmede, naar gelang het geval, zijn nationaal nummer of bis-identificatienummer toegekend door de Kruispuntbank van de sociale zekerheid;
- het bedrag van de aan de gelegenheidsarbeider betaalde of toegekende bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het totaal aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken maand voor het eerst bezoldigingen worden betaald of toegekend;
- indien de gelegenheidsarbeider een uitzendkracht is, de naam van elke werkgever waarbij de prestaties als gelegenheidsarbeider in de fruit- of groenteteelt werd geleverd.".
```

### overtime-withholding-royal-decree-2026-07-22 p-f8057eeefdf33518ea44b49c (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 5. Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend.
```

### overtime-withholding-royal-decree-2026-07-22 p-d4e1fb73e1584bd41554b6e5 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 6. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### circular-2024-c-6-overtime p-96ff18537ce9e0515a2e20a0 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
III. Vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk
```

### circular-2024-c-6-overtime p-82caa5076a80b53bea13fa02 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
A. Algemeen
20. Wat de vrijstelling van doorstorting van bedrijfsvoorheffing betreft, voorzien de W 12.12.2021 en de W 31.07.2023 voor de werkgevers eveneens een tijdelijke verhoging van het maximum aantal overuren met overwerktoeslag van 130 naar 180 uren.
21. Deze maatregel is van toepassing op de bezoldigingen die in 2021, 2022, 2023, 2024 en 2025 worden betaald of toegekend en geldt voor de werkgevers uit alle sectoren behalve de sectoren waarvoor reeds een permanente verhoging bestaat (zie nr. 25).
22. Voor de bezoldigingen die in 2021 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.07.2021 (zie ook nummers 26 e.v.).
Voor de bezoldigingen die in 2025 worden betaald of toegekend, geldt die verhoging slechts tot en met 30.06.2025 (zie ook nummers 31 e.v.).
23. Om aanspraak te maken op deze tijdelijke verhoging moet de werkgever voor de maanden of kwartalen waarin deze 50 bijkomende overuren werden betaald een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 58 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) en/of de code 59 (voor overuren met een wettelijke overwerktoeslag van 20 %) (7).
(7) Art. 1 en 2 van het koninklijk besluit van 17.12.2021 tot wijziging van de bijlage IIIbis van het KB/WIB 92 op het stuk van de vrijstelling van doorstorten van bedrijfsvoorheffing als bedoeld in artikel 2751 van het WIB 92 (BS 24.12.2021 – Numac: 2021034399).
Voor de eerste 130 overuren moet de werkgever de codes 44 en/of 45 gebruiken. Bijgevolg mag de werkgever de codes 58 en/of 59 enkel gebruiken om een vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren te bekomen.
24. Aangezien deze tijdelijke verhoging pas ingaat vanaf 01.07.2021 en geldt tot en met 30.06.2025 is het belangrijk om in de nominatieve lijst bedoeld in punt I van de bijlage IIIter van het KB/WIB 92 goed bij te houden gedurende welke periode van het jaar de werknemer overwerk heeft gepresteerd.
25. De bestaande permanente verhoging naar 360 uren voor de horecasector blijft bovendien behouden, evenals de permanente verhoging naar 180 uren voor de bouwsector indien bij de uitvoering van het werk wordt gebruik gemaakt van een elektronisch aanwezigheidsregistratiesysteem.
Om aanspraak te maken op deze permanente verhoging moet de werkgever in zijn tweede aangifte in de bedrijfsvoorheffing, net zoals vroeger, naargelang het geval de code 55 (voor de horecasector) of de codes 51 en/of 52 (voor de bouwsector) vermelden.
Ook hier mag de werkgever deze codes enkel gebruiken om een vrijstelling van doorstorting van bedrijfsvoorheffing voor naargelang het geval de 230 bijkomende overuren (voor de horecasector) of de 50 bijkomende overuren (voor de bouwsector) te bekomen.
Voor de eerste 130 overuren blijven de codes 44 en/of 45 in gebruik.
De bijkomende overuren in het kader van de permanente verhoging voor de bouwsector en de bijkomende overuren in het kader van de tijdelijke verhoging voorzien in de W 12.12.2021 en de W 31.07.2023 mogen samen niet meer bedragen dan 50 uren.
```

### circular-2024-c-6-overtime p-6ed6786922d758fdb28c3844 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
B. Bezoldigingen betaald of toegekend in 2021
26. Voor de bezoldigingen die in 2021 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.07.2021.
Concreet betekent dit dat het bijkomend contingent van 50 overuren waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing aan de werkgever kan worden verleend, gepresteerd moet worden in de periode van 01.07.2021 tot en met 31.12.2021. Het is de bedoeling dat werknemers in de tweede helft van 2021 bijkomend nog 50 fiscaal gunstige overuren kunnen presteren, ook wanneer ze reeds meer dan 130 overuren zouden gepresteerd hebben in de eerste helft van 2021.
27. De vrijstelling van doorstorting van bedrijfsvoorheffing geldt in 2021 enkel voor de eerste 130 uren (indien enkel overwerk gepresteerd vóór 01.07.2021) of de eerste 180 uren (indien overwerk gepresteerd na 01.07.2021) die de werknemer als overwerk heeft gepresteerd. Om te bepalen of het om de eerste 180 overuren in 2021 gaat, tellen de uren overwerk gepresteerd in de eerste helft van 2021 voor maximum 130 uren mee. De werkgevers moeten dus geen rekening houden met de overuren die boven het contingent van 130 uren werden gepresteerd in de eerste helft van 2021 om de eerste 180 overuren in 2021 te bepalen.
Voorbeelden
28. Wanneer een werknemer (die niet werkt in de horeca of bij een werkgever die werken in onroerende staat verricht en gebruik maakt van een elektronisch aanwezigheidsregistratiesysteem) tijdens de periode van 01.01.2021 tot en met 30.06.2021 150 overuren heeft gepresteerd, zullen er voor die periode slechts 130 van de 150 overuren in aanmerking komen voor de vrijstelling van doorstorting van bedrijfsvoorheffing bij de werkgever.
De werkgever gebruikt voor de maanden of kwartalen waarin deze eerste 130 overuren werden betaald de codes 44/45 in de tweede aangiften in de bedrijfsvoorheffing.
In de periode van 01.07.2021 tot en met 31.12.2021 mag de werknemer dan nog bijkomend 50 overuren presteren die recht geven op de vrijstelling van doorstorting van bedrijfsvoorheffing. De werkgever gebruikt voor de maanden of kwartalen waarin deze 50 bijkomende overuren werden betaald de codes 58/59 in de tweede aangiften in de bedrijfsvoorheffing.
29. Wanneer diezelfde werknemer tijdens de periode van 01.01.2021 tot en met 30.06.2021 daarentegen 100 overuren heeft gepresteerd, dan mag hij in periode van 01.07.2021 tot en met 31.12.2021 nog 80 overuren presteren die recht geven op de vrijstelling van doorstorting van bedrijfsvoorheffing bij de werkgever, namelijk nog 30 overuren van het basiscontingent van 130 overuren en 50 overuren van het bijkomend contingent.
De werkgever gebruikt voor de maanden of kwartalen waarin deze eerste 130 overuren, nl. de 100 overuren gepresteerd vóór 01.07.2021 en de 30 overuren gepresteerd na 01.07.2021, werden betaald de codes 44/45 in de tweede aangiften in de bedrijfsvoorheffing.
Voor de maanden of kwartalen waarin deze 50 bijkomende overuren werden betaald, gebruikt hij de codes 58/59 in de tweede aangiften in de bedrijfsvoorheffing.
30. Een werknemer presteert in 2021 de volgende overuren met overwerktoeslag:
- in de maanden januari, februari en september 2021: telkens 20 overuren in de bouwsector op een werf met elektronisch aanwezigheidsregistratiesysteem
- in de maanden maart en mei 2021: telkens 30 overuren in de bouwsector op een werf zonder elektronisch aanwezigheidsregistratiesysteem
- in de maand april 2021: 30 overuren in de bouwsector waarvan de helft op een werf met elektronisch aanwezigheidsregistratiesysteem
- in de maanden juni, juli en augustus 2021: telkens 20 overuren in de bouwsector waarvan de helft op een werf met elektronisch aanwezigheidsregistratiesysteem
- in oktober 2021: 20 overuren in de bouwsector op een werf zonder elektronisch aanwezigheidsregistratiesysteem
- in november 2021: 10 overuren in de bouwsector op een werf met elektronisch aanwezigheidsregistratiesysteem.
In totaal maakt dit 240 overuren waarvan 115 overuren op een werf met elektronisch aanwezigheidsregistratiesysteem. Alle overuren worden betaald in de maand van prestatie.
De werkgever is een maandaangever en kan in 2021 slechts voor de eerste 180 overuren de vrijstelling van doorstorting van bedrijfsvoorheffing bekomen. Hiervoor moet hij voor de onderstaande maanden tweede aangiften in de bedrijfsvoorheffing indienen met vermelding van:
```

### circular-2025-c-53-overtime p-5e0b9585eccf76116d2ac8ce (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
II. Belastingvermindering met betrekking tot overwerk dat recht geeft op een overwerktoeslag – inkomstenjaar 2025, aanslagjaar 2026
4. Wat deze belastingvermindering bij de werknemer betreft, was aanvankelijk een tijdelijke verhoging van het aantal fiscaal voordelige overuren van 130 naar 180 uren voorzien tot en met 30.06.2025.
5. Concreet betekende dit voor het inkomstenjaar 2025 dat de werknemer in de periode van 01.01.2025 tot en met 30.06.2025 eerst het basiscontingent van 130 overuren moest presteren alvorens hij voor diezelfde periode aanspraak kon maken op het bijkomend contingent van 50 overuren. Een werknemer die op 30.06.2025 nog geen 130 uren overwerk had gepresteerd (en die niet werkte in sectoren waarvoor een permanente verhoging bestaat), viel terug op het maximum van 130 overuren voor het volledige inkomstenjaar 2025.
6. Nu die tijdelijke verhoging van het aantal fiscaal voordelige overuren door de PW 18.07.2025 is verlengd tot 31.12.2025, is het bovenstaande niet langer correct (7). Voor het volledige inkomstenjaar 2025 geldt dus een maximum van 180 fiscaal voordelige overuren, ongeacht op welk moment in 2025 deze overuren zijn gepresteerd.
(7) Daarom zijn de randnummers 11 tot en met 13 en 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 niet langer van toepassing.
7. Deze verlenging van de tijdelijke verhoging geldt voor alle sectoren, behalve voor de sectoren waarvoor reeds een permanente verhoging bestaat van 180, 280 of 360 uren (8).
(8) Zie art. 154bis, vierde en vijfde lid, WIB 92.
8. De belastingvermindering voor overwerk wordt ook in de bedrijfsvoorheffing verrekend. Voor de toepassing van de bedrijfsvoorheffing wordt dan ook rekening gehouden met deze verlenging van de tijdelijke verhoging van het aantal fiscaal voordelige overuren (9).
(9) Zie toepassingsregels 45.2 en 111.2 van de bijlage III van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB 92), zoals vervangen bij KB 12.12.2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 18.12.2024, Ed. 2 - Numac: 2024011273), van toepassing op de bezoldigingen die vanaf 01.01.2025 worden betaald of toegekend, en laatst gewijzigd door het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 - Numac: 2025005810).
9. De belastingvermindering voor overwerk wordt automatisch berekend op grond van de gegevens vermeld in de aangifte in de inkomstenbelasting, overgenomen van de inkomstenfiches 281.10. In tegenstelling tot hetgeen werd vermeld in het randnummer 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 zal er voor het inkomstenjaar 2025 op de fiche 281.10 dus geen onderscheid meer moeten worden gemaakt naargelang de overuren werden gepresteerd tot en met 30.06.2025 of vanaf 01.07.2025 (10).
(10) Zie randnummer 6.
```

### circular-2025-c-53-overtime p-64022ffa2d68e2168d9361b5 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
III. Vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk dat recht geeft op een overwerktoeslag – bezoldigingen betaald of toegekend in 2025
10. Wat de vrijstelling van doorstorting van bedrijfsvoorheffing betreft, was aanvankelijk een tijdelijke verhoging van het aantal fiscaal voordelige overuren van 130 naar 180 uren voorzien tot en met 30.06.2025.
11. Concreet betekende dit voor het inkomstenjaar 2025 dat een werkgever slechts aanspraak kon maken op de vrijstelling van doorstorting van bedrijfsvoorheffing voor het bijkomend contingent van 50 overuren voor zover dat zowel het basiscontingent van 130 overuren als het bijkomend contingent van 50 overuren gepresteerd waren in de periode van 01.01.2025 tot en met 30.06.2025. De overuren werden eerst aangerekend op het basiscontingent van 130 overuren en daarna op het bijkomend contingent van 50 overuren. Voor een werknemer die op 30.06.2025 nog geen 130 uren overwerk had gepresteerd (en die niet werkte in sectoren waarvoor een permanente verhoging bestaat), kon de werkgever voor 2025 slechts een vrijstelling van doorstorting van bedrijfsvoorheffing voor maximum 130 overuren bekomen.
12. Nu die tijdelijke verhoging van het aantal fiscaal voordelige overuren door de PW 18.07.2025 verlengd is tot 31.12.2025, is het bovenstaande niet langer correct (11). Voor het volledige inkomstenjaar 2025 geldt dus een maximum van 180 fiscaal voordelige overuren, ongeacht op welk moment in 2025 deze overuren zijn gepresteerd.
(11) Daarom zijn de randnummers 31 tot en met 35 van de vermelde circulaire 2024/C/6 van 18.01.2024 niet langer van toepassing.
13. Deze verlenging van de tijdelijke verhoging geldt voor alle sectoren, behalve voor de sectoren waarvoor reeds een permanente verhoging bestaat van 180, 280 of 360 uren (12).
(12) Zie art. 2751, achtste en negende lid, WIB 92.
14. De werkgever moet in de tweede aangiften in de bedrijfsvoorheffing net zoals in het verleden de codes 44 en/of 45 gebruiken voor de maanden of trimesters waarin de eerste 130 overuren betaald zijn en de codes 58 en/of 59 gebruiken voor de maanden of trimesters waarin de bijkomende 50 overuren betaald zijn.
```

### circular-2025-c-53-overtime p-35205d19c03b11b3655a8713 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
IV. Inwerkingtreding
15. Voormelde bepalingen hebben uitwerking met ingang van 01.07.2025 (13).
(13) Art. 69, PW 18.07.2025.
```

### circular-2026-c-40-overtime-road-rail-works p-54a4292a98469e7f1caf0de4 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
6. Uitzendarbeid
49. De verduidelijkingen die voor uitzendarbeid opgenomen zijn in de randnrs 27 en 28 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-622059d831de21185a08567e (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
7. Aangifte in de bedrijfsvoorheffing
50. Om aanspraak te maken op de verhoging van het plafond tot 280 uren moet de werkgever voor de maanden of kwartalen waarin deze overuren zijn betaald (en gepresteerd vanaf 01.06.2024) een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 82 (voor overuren met een wettelijke overwerktoeslag van 20 %) en/of de code 83 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) (15). Dit wordt geïllustreerd in de voorbeelden in de randnrs 43 en 47.
(15) Art. 2, i) van het koninklijk besluit van 20.12.2024 tot wijziging van de bepalingen inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in het KB/WIB 92 (BS 31.12.2024 – Numac: 2024011886)(hierna KB 20.12.2024).
51. Teneinde de naleving van de bij wet vastgelegde voorwaarden voor de toepassing van het verhoogde plafond van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk goed te kunnen opvolgen, zijn de opschriften van de andere codes voor overwerk (nl. codes 44, 45, 51, 52, 55, 58, 59), die opgenomen zijn in de bijlage IIIbis, KB/WIB 92, gewijzigd (16).
(16) Art. 2, a) tot en met g), KB 20.12.2024.
52. Aangezien de wijze waarop de toepassing van het verhoogde plafond van 280 overuren in de tweede aangifte van de bedrijfsvoorheffing moet worden verwerkt, afwijkt van de reeds bestaande regelingen voor overwerk, zijn er bijzondere regels toegevoegd in de bijlage IIIbis, KB/WIB 92 (17). Deze regels verduidelijken:
- enerzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '51', '52', '55', '58' of '59' enkel mogelijk is wanneer de werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44' of '45'
- anderzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '82' of '83' enkel mogelijk is indien de werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.'
(17) Art. 2, j), KB 20.12.2024.
53. Uit de formulering van deze bijzondere regels blijkt ook dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen steeds een keuzemogelijkheid heeft zoals omschreven in de randnrs 42 en 46 van deze circulaire.
54. Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing met een code voor overwerk tot op het moment dat de werkgever kennis heeft van het aantal overuren die door de werknemer zijn gepresteerd gedurende het volledige jaar en de aard van deze overuren.
Zoals bevestigd in het antwoord op de schriftelijke parlementaire vraag nr. 1201 van Wouter Vermeersch van 25.10.2022 (18) moet in principe de tweede aangifte in de bedrijfsvoorheffing waarbij de toepassing wordt gevraagd van een vrijstelling van doorstorting van de bedrijfsvoorheffing, worden gedaan op hetzelfde moment en voor dezelfde periode als de eerste aangifte in de bedrijfsvoorheffing waarop de bezoldigingen betrekking hebben (dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend).
(18) QRVA, Kamer, 2019-2024, nr. 099, p 131- 133.
55. Indien op een later tijdstip blijkt dat de aanvankelijk door de werkgever gemaakte keuze niet de beste keuze is, blijven uiteraard wel correcties op de reeds ingediende tweede aangiften in de bedrijfsvoorheffing met een code voor overwerk mogelijk.
56. Deze correcties kunnen gebeuren via het indienen van corrigerende tweede aangiften in de bedrijfsvoorheffing in de toepassing FinprofLegacy en dit per aangifteperiode en zolang deze toepassing voor het betreffende inkomstenjaar nog niet gesloten is. Er zijn dan automatisch nalatigheidsintresten verschuldigd wanneer deze keuzewijziging voor een bepaalde aangifteperiode resulteert in een extra bedrag aan te betalen bedrijfsvoorheffing.
```

### circular-2026-c-40-overtime-road-rail-works p-c35789d6576604266c7d7b47 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
III. Inwerkingtreding
57. Deze wijzigingen treden in werking op 01.06.2024 en zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (19).
(19) Art. 67, W 12.05.2024 en art. 4, derde lid, KB 20.12.2024.
```

### circular-2026-c-40-overtime-road-rail-works p-6020d3f6273baf0bde43375b (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
37. De werkgever moet hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren.
38. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-71d51ec4984d0c1bd8aae3db (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
3. Op voorwaarde dat
39. Dit betekent dat de verhoging van het plafond van 180 (12) naar 280 uren enkel wordt toegestaan op voorwaarde dat alle door een werknemer in een bepaald jaar gepresteerde overuren waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(12) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
40. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
41. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
42. Concreet houdt dit in dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, elk jaar en per werknemer een keuze moet maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (13) of
- het specifieke plafond van 280 overuren in het kader van de wegenwerken of spoorwegwerken.
(13) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
43. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren enkel mogelijk is indien de werknemer ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeelden
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 200 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 200 overuren gepresteerd vóór 01.10.2025 worden beperkt tot het plafond van 180 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 70 overuren in het kader van wegenwerken (de 70 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 70 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 120 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 120 overuren gepresteerd vóór 01.10.2025 hoeven niet te worden beperkt en de 200 overuren gepresteerd vanaf 01.10.2025 moeten worden beperkt tot 60 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 200 overuren in het kader van wegenwerken (de 200 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 200 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-d96ed5a6fd1e310303291a05 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
4. Bezoldigingen betaald of toegekend in 2024
44. Voor de bezoldigingen die in 2024 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.06.2024.
45. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
46. In 2024 moet een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, bijgevolg per werknemer een keuze maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (14) of
- het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken maar dan alleen voor de overuren die vanaf 01.06.2024 zijn gepresteerd.
(14) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
47. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren in 2024 enkel mogelijk is indien de werknemer vanaf 01.06.2024 ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeeld
Een werknemer is tewerkgesteld bij een werkgever die in 2024 maandelijks hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
De werkgever heeft in 2024 de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 75 en 80 overuren gepresteerd vóór 01.06.2024 hoeven niet te worden beperkt en de 90 daaropvolgende overuren moeten worden beperkt tot 25 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 105 overuren in het kader van wegenwerken (enkel de 103 en de 2 overuren komen in aanmerking voor de verhoging naar 280 overuren en hoeven niet te worden beperkt) door in de maanden waarin deze 105 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### circular-2025-c-53-overtime p-5ca3ab2c55771c7ce4a503a5 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
16. De gecoördineerde versie van art. 154bis, WIB 92, met de wijzigingen door art. 65, PW 18.07.2025 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-8c40651a50904483d3e73b2c (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd; excerpt; retrieve the complete passage with source.passages)

```text
[... 1748 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenw
[... 1262 characters after]
```

### circular-2025-c-53-overtime p-a780695f01af65c62d75ac6e (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
VI. Wetgeving
- Art. 65, 66 en 69, PW 18.07.2025 (BS 29.07.2025 – Numac: 2025005578)
- Art. 154bis, derde lid, WIB92
- Art. 2751, zevende lid, WIB 92
- KB 18.08.2025 (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
Interne ref.: 745.975
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025 (art. 65 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...).
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### fin-overtime-immovable-works-page p-2d62a36f754d2aabe5ce5161 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Kan de schuldenaar van de bedrijfsvoorheffing nog gebruik maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing nadat hij reeds de totaliteit van de bedrijfsvoorheffing heeft doorgestort?
Wanneer de schuldenaar van de bedrijfsvoorheffing de volledige bedrijfsvoorheffing reeds heeft gestort terwijl hij in de voorwaarde verkeerde om aanspraak te maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing, kan hij tot 31 augustus van het jaar volgend op het inkomstenjaar deze situatie nog steeds rechtzetten via het indienen van een tweede (negatieve) aangifte bedrijfsvoorheffing.
Vanaf 1 september van het jaar volgend op het inkomstenjaar is een regularisatie enkel mogelijk via een bezwaarschrift in te dienen bij de bevoegde directeur der belastingen en wel binnen de 3 jaar te rekenen vanaf 1 januari van het jaar vanaf wanneer de bedrijfsvoorheffing verschuldigd is.
```

### fin-overtime-immovable-works-page p-4f9183293d5896f9a4b57c65 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Op welke manier moeten de overuren toegerekend worden ingeval een werknemer gedurende het jaar op verschillende bouwplaatsen werkt waarvan voor sommige wel en voor andere geen gebruik wordt gemaakt van een EARS?
Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45, ongeacht of een werknemer deze overuren presteert op bouwplaatsen waarvoor al dan niet gebruik wordt gemaakt van een EARS.
Het is pas nadat deze eerste 130 uren zijn ‘opgebruikt’, dat bijkomend 50 overuren in aanmerking mogen worden genomen vooropgesteld dat die gepresteerd worden op bouwplaatsen waarvoor een EARS gebruikt wordt en in het kader van een geregistreerde aanwezigheid.
Het is dus belangrijk om te noteren dat er geen sprake is van twee contingenten van overuren, die door elkaar kunnen worden gebruikt naargelang de voorwaarden inzake het gebruik van een EARS al dan niet vervuld zijn.
Voorbeeld 1 Een werknemer presteert in de maanden januari en februari telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt en waar zijn aanwezigheid is geregistreerd (verder "met EARS"). In de maand maart presteert hij 30 overuren en in april 20 overuren telkens op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. In juni presteert hij 30 uur op een bouwplaats zonder EARS en 10 uur op een bouwplaats met EARS. In september presteert hij 30 overuren op een bouwplaats met EARS.
De overuren van de maanden januari (40), februari (40), maart (30) en april (20) zullen in een code 44 of 45 moeten worden vermeld aangezien deze binnen de eerste 130 overuren vallen. De 20 overuren van de maand mei komen in aanmerking voor de bijkomende 50 uren en mogen dus in de code 51 of 52 worden vermeld. De 30 uren in juni, gepresteerd op een bouwplaats zonder EARS komen niet meer in aanmerking, want voldoen niet aan de voorwaarden voor de bijkomende 50 uren en vallen buiten de eerste 130 uren. De 10 uren op de bouwplaats met EARS komen wel in aanmerking, evenals 20 van de 30 uur van september (het saldo van 10 uren komt niet meer in aanmerking aangezien het contingent van 50 uren is opgebruikt).
Voorbeeld 2 Een werknemer presteert in de maanden januari, februari en maart telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt. In de maand april presteert hij 30 overuren op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. Voor de rest van het jaar presteert hij enkel nog overuren op bouwplaatsen zonder EARS.
De overuren van januari (40), februari (40) en maart (40) komen in een code 44 of 45, aangezien zij nog steeds behoren tot de eerste 130 uren. Van de 30 overuren van april komen er nog 10 in aanmerking voor de eerste 130 overuren. De overuren van mei mogen worden vermeld in de code 51 of 52 aangezien zij voldoen aan de voorwaarden voor de bijkomende 50 uren. Alle andere overuren van dat jaar voldoen evenwel niet aan de voorwaarden voor de bijkomende overuren en vallen ook buiten het contingent van de eerste 130 overuren.
```

### fin-overtime-immovable-works-page p-b992be0994d592688fa8c107 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Beoogt de fiscale maatregel enkel het verplichte gebruik van een EARS of kan een werkgever ook vrijwillig een EARS gebruiken enkel en alleen met het oog op de toepassing van het belastingvoordeel voor 50 bijkomende uren overwerk?
Ingevolge de sociale wetgeving is het gebruik van een EARS verplicht voor bouwplaatsen waar werken worden uitgevoerd voor een bedrag vanaf 800.000,- euro exclusief BTW. In dergelijke gevallen zal de bouwdirectie alle op de bouwplaats aanwezige werkgevers daarvan op de hoogte brengen.
Voor bouwplaatsen waar werken worden uitgevoerd onder die grens is een EARS principieel niet verplicht. Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS voor hun werknemers die op die bouwplaats tewerkgesteld zijn. In dergelijk geval hebben zij fiscaal recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de bijkomende 50 overuren die op die bouwplaats gepresteerd worden in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-dceaefc2d5de6a0ee74fc554 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Vanaf wanneer heeft een schuldenaar van de bedrijfsvoorheffing recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren bovenop de 130 eerste overuren?
Vanaf 1 april 2014 en vanaf het ogenblik dat de werkgever voor de betrokken bouwplaats een EARS gebruikt voor de periode waarin de 50 bijkomende overuren worden gepresteerd, kunnen de schuldenaars van de bedrijfsvoorheffing aanspraak maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor 50 bijkomende overuren bovenop de eerste 130 overuren.
Dit betekent dat geen enkele vrijstelling van doorstorting van bedrijfsvoorheffing kan worden verleend voor de overuren die boven de 130 eerste overuren worden gepresteerd indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS door de betrokken werkgever voor de bouwplaatsen waar de overuren werden gepresteerd.
```

### fin-overtime-immovable-works-page p-6c6316fc57e1164af723150e (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Hoe moet deze gedeeltelijke vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes BV worden opgesteld:
1steaangifte In de eerste aangifte die betrekking heeft op alle werknemers komt in de rubriek "Belastbare inkomsten" het bruto belastbaar inkomen en in de rubriek “Verschuldigde BV”, de aanvankelijk verschuldigde BV.
2de aangifte De tweede aangifte heeft betrekking op de werknemers waarvoor vrijstelling gevraagd wordt. In de rubriek "belastbare inkomsten" komt de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode.
In de rubriek "verschuldigde BV" komt een negatief bedrag, gelijk aan 32,19 of 41,25% van het bruto bedrag van de bezoldigingen, dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
Naargelang de situatie varieert de te gebruiken code in de rubriek “aard inkomen”.
Voor de vrijstelling m.b.t. tot de eerste 130 overuren, komt in deze rubriek de code 45 (overwerktoeslag 20%) of de code 44 (overwerktoeslag 50% of 100%). Het bedrag in de rubriek "belastbare inkomsten" moet worden beperkt tot de bezoldigingen m.b.t. de eerste 130 overuren.
Voor de vrijstelling m.b.t. de bijkomende 50 overuren, komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%). In dit geval zal de rubriek “belastbare inkomsten” worden beperkt tot maximaal 50 bijkomende overuren.
Wanneer de werkgever voldoet aan de gestelde voorwaarden voor de toepassing van de verhoging van 130 uur naar 180 uur in dezelfde aangifteperiode waarin het contingent van de eerste 130 uren wordt opgebruikt, zullen er dus drie aangiftes in de bedrijfsvoorheffing worden ingediend voor die periode. De tweede aangifte zal dan de code 45 of 44 dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de eerste 130 overuren, terwijl de derde aangifte de code 52 of 51 zal dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de uren bovenop de eerste 130 met een maximum van 50.
Vanaf de daaropvolgende aangifteperiode zal de tweede aangifte enkel de codes 52 of 51 bevatten tot het contingent van de 50 bijkomende overuren is opgebruikt.
```

### fin-overtime-immovable-works-page p-fa9de019f89d3f1fb77d21ee (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Welke bewijzen moet de schuldenaar van de bedrijfsvoorheffing voorleggen om toepassing te mogen maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk?
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedurende dewelke die werknemer overwerk heeft gepresteerd.
Wat de 50 overuren betreft bovenop de eerste 130 gepresteerde overuren per werknemer per kalenderjaar, moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-8fc56c2d4632a9cabd5da48f (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Welke overuren komen in aanmerking voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing (Algemene maatregel – eerste 130 overuren)?
Het betreft overuren waarop een wettelijke overwerktoeslag van 20%, 50% of 100% van toepassing is. Deze overuren moeten effectief worden gepresteerd door de werknemers waarvoor de vrijstelling wordt ingeroepen.
Overuren die niet werden uitbetaald, maar die werden omgezet in inhaalrust komen eveneens in aanmerking voor de bepaling van de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing.
Indien de werkgever geen EARS heeft gebruikt voor de bouwplaatsen waar de overuren worden gepresteerd waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, komen enkel de eerste 130 overuren, die per werknemer in één jaar worden gepresteerd in aanmerking voor de berekening van de vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### fin-overtime-immovable-works-page p-05f37d00ace24f299db3e7ed (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Welke overuren komen in aanmerking voor de verhoging van 130 tot 180 overuren inzake de gedeeltelijk vrijstelling van doorstorting van bedrijfsvoorheffing?
Indien de werkgever aantoont dat hij een EARS gebruikt voor al de bouwplaatsen waarop hij actief is dan komen al de overuren die op die bouwplaatsen zijn gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
De overuren moeten gepresteerd worden op een bouwplaats waar werken in onroerende staat worden verricht. Overuren gepresteerd op de hoofdzetel van een werkgever of op een andere administratieve locatie waar geen werken in onroerende staat worden verricht, zijn uitgesloten.
```

### fin-overtime-immovable-works-page p-655e2ee3d4fe417a3224b0ed (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Hoe wordt de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing vastgesteld?
Die berekeningsgrondslag bestaat uit de bezoldigingen met betrekking tot de werkelijk gepresteerde overuren die recht geven op een wettelijke overwerktoeslag van 20, 50 of 100%, ongeacht of deze effectief werden uitbetaald, dan wel omgezet in inhaalrust.
Het betreft bruto bezoldigingen, dus voor de inhouding van de sociale bijdragen.
```

### itc-royal-decree-annex-iiibis-historical p-63318b3a00eec1fbd1b23616 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
```

### itc-royal-decree-annex-iiibis-historical p-fdf04d67218e38d0a9377643 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (art. 2 en 4, KB 20.12.2024 - B.S. 31.12.2024; Numac: 2024011886)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-historical p-c6f0ff5b4d0f53e88c0f72a8 (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)
52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)
59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
```

### itc-royal-decree-annex-iiibis-historical p-5c34e9d08aa3fbd1f28ee646 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92)
83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '51', '52', '55', '58' of '59', wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44' of '45';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.
Bijlage IIIbis, 77, treedt in werking op 10.01.2025 en is van toepassing op de vanaf 01.08.2021 betaalde of toegekende bezoldigingen (art. 2 en 4, eerste lid, KB 20.12.2024 - B.S. 31.12.2024; Numac: 2024011886)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Bijlage IIIbis, 44, 45, 51 (opgeheven), 52 (opgeheven), 55, 58 (opgeheven), 59 (opgeheven), 76 (ingetrokken), 78 (toevoeging), 82, 83 en de bijzondere regels, treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad (05.08.2026) en is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend (art. 3 en 5, KB 22.07.2026 - B.S. 05.08.2026; Numac: 2026005926)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
(...)
(...)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
(...)
(...)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-3c3723f0d83080f73482911a (cited by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-7801bf03-6473-42f5-a903-064dd8a2c1dd)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### working-time-definitions-royal-decree-2001 p-f6f4b9a26ef103030c9e2bb1 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Art. 61. Onder " volledige beroepsloopbaanonderbreking " wordt verstaan de schorsing van de uitvoering van de arbeidsovereenkomst ingevolge de volledige onderbreking van de beroepsactiviteit waarop de werknemer recht heeft krachtens hoofdstuk IV, afdeling V, onderafdeling 2 (en onderafdeling 3bis), van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, de collectieve arbeidsovereenkomst nr. 56 tot instelling van een beperkt recht op onderbreking van de beroepsloopbaan, de wet van 26 juli 1996 tot bevordering van de werkgelegenheid tot preventieve vrijwaring van het concurrentievermogen, (het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan) of het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familielid. <KB 2002-11-05/43, art. 6, 002; Inwerkingtreding : 01-01-2003>
```

### working-time-definitions-royal-decree-2001 p-299dd06ab047d426246b020a (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Art. 62. Onder " gedeeltelijke beroepsloopbaanonderbreking " wordt verstaan de tijdelijke vermindering van de arbeidsprestaties, waarop de werknemer recht heeft krachtens hoofdstuk IV, afdeling V, onderafdeling 3 (en onderafdeling 3bis), van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, de wet van 26 juli 1996 tot bevordering van de werkgelegenheid tot preventieve vrijwaring van het concurrentievermogen, de collectieve arbeidsovereenkomst nr. 56 tot instelling van een beperkt recht op onderbreking van de beroepsloopbaan, (het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan) of het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familielid. <KB 2002-11-05/43, art. 7, 002; Inwerkingtreding : 01-01-2003>
```

### working-time-definitions-royal-decree-2001 p-b5ec3f819ddf83464bb3c20c (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Art. 63. Onder " halftijds brugpensioen " wordt verstaan de tijdelijke halvering van de arbeidsprestaties waarop de werknemer recht heeft krachtens de collectieve arbeidsovereenkomst nr. 55 van 13 juli 1993 tot instelling van een regeling van aanvullende vergoeding voor sommige oudere werknemers in geval van halvering van de arbeidsprestaties, de Sociale Programmawet van 30 maart 1994, de Wet van 3 april 1995 houdende maatregelen tot bevordering van de tewerkstelling, de Wet van 26 juli 1996 tot bevordering van de werkgelegenheid en tot preventieve vrijwaring van het concurrentievermogen, en de wet van 26 maart 1999 betreffende het Belgisch actieplan voor de werkgelegenheid 1998 en houdende diverse bepalingen.
HOOFDSTUK V. - Beëindiging van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-6ee9a9d11cedd3aa16bafe17 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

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

### working-time-definitions-royal-decree-2001 p-ebf5eac054d4e8cd8e2d0e45 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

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

### working-time-definitions-royal-decree-2001 p-44ecc03c887f0a7defe74706 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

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

### nar-cao-103-ter-time-credit-2016 p-9e7b6fa983e68e72bbc3621e (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 2
```

### nar-cao-103-ter-time-credit-2016 p-6590c246d1289ad4bc439c76 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 3 van de collectieve arbeidsovereenkomst nr. 103 wordt
opgeheven.
cao nr. 103 ter
-4-
Commentaar
Ingevolge het Regeerakkoord van 10 oktober 2014 en in uitvoering
daarvan het koninklijk besluit van 30 december 2014 tot wijziging van het koninklijk besluit
van 12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 augustus 2001
betreffende verzoening van werkgelegenheid en kwaliteit van het leven betreffende het stel-
sel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een
halftijdse betrekking, is een discrepantie ontstaan tussen het recht op uitkeringen, zoals ge-
regeld in voornoemd koninklijk besluit, enerzijds en het recht op loopbaanonderbreking of
vermindering, zoals geregeld in onderhavige collectieve arbeidsovereenkomst, anderzijds.
Vanuit de optiek die discrepantie tussen het recht op uitkeringen
en het recht op loopbaanonderbreking of vermindering op te heffen, werd artikel 3 met be-
trekking tot het ongemotiveerd tijdskrediet van onderhavige collectieve arbeidsovereenkomst
opgeheven. Omwille van de continuïteit, zijn voor de lopende stelsels overgangsbepalingen
voorzien in artikel 10 van de collectieve arbeidsovereenkomst nr. 103 ter.
```

### nar-cao-103-ter-time-credit-2016 p-c09bef9f41c4e620185f7067 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 3
```

### nar-cao-103-ter-time-credit-2016 p-b7918bd69837e98f0fb8cee1 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
arbeidsovereenkomsten en de paritaire comités;
Gelet op de herstelwet van 22 januari 1985 houdende sociale be-
palingen;
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten;
Gelet op de wet van 10 augustus 2001 betreffende verzoening van
werkgelegenheid en kwaliteit van het leven;
Gelet op het koninklijk besluit van 12 december 2001 tot uitvoering
van hoofdstuk IV van de wet van 10 augustus 2001 betreffende verzoening van werkgele-
genheid en kwaliteit van het leven betreffende het stelsel van tijdskrediet, loopbaanverminde-
ring en vermindering van de arbeidsprestaties tot een halftijdse betrekking;
Gelet op de collectieve arbeidsovereenkomst nr. 103 van 27 juni
2012 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen,
geregistreerd op 18 juli 2012 onder het nummer 110211/CO/300; gewijzigd door de collectie-
ve arbeidsovereenkomst nr. 103 bis van 27 april 2015, geregistreerd op 19 mei 2015 onder
het nummer 126894/CO/300;
Gelet op het koninklijk besluit van 30 december 2014 tot wijziging
van het koninklijk besluit van 12 december 2001 tot uitvoering van hoofdstuk IV van de wet
van 10 augustus 2001 betreffende verzoening van werkgelegenheid en kwaliteit van het le-
ven betreffende het stelsel van tijdskrediet, loopbaanvermindering en vermindering van de
```

### nar-cao-103-ter-time-credit-2016 p-bb2392f458b69b0f5e03c7fd (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
arbeidsprestaties tot een halftijdse betrekking;
Overwegende dat laatstgenoemd koninklijk besluit, in uitvoering
van het Regeerakkoord van 10 oktober 2014, de uitkering voor een niet-gemotiveerd tijds-
krediet heeft geschrapt en de voorwaarden om recht te hebben op een uitkering voor gemo-
tiveerd tijdskrediet voor zorg heeft aangepast waardoor een discrepantie is ontstaan tussen
het recht op uitkeringen, dat geregeld wordt in het koninklijk besluit, en het recht op afwezig-
heid voor zorgmotieven, dat geregeld wordt bij collectieve arbeidsovereenkomst;
-2-
Overwegende dat het voorontwerp van wet betreffende Werkbaar
en Wendbaar Werk van 28 oktober 2016 bepaalt dat het tijdskrediet met zorgmotief verder
wordt uitgebreid met 3 maanden van maximaal 48 tot 51 maanden;
Overwegende dat de ondertekende partijen omwille van de duide-
lijkheid en rechtszekerheid die discrepantie willen opheffen;
Overwegende dat voornoemd koninklijk besluit en het schrappen
van het niet-gemotiveerd tijdskrediet ook gevolgen heeft voor de verrekening op het totale
krediet waarop werknemers recht hebben en dat de ondertekende partijen hierin klaarheid
willen scheppen;
Overwegende dat het akkoord van de Groep van Tien van 17 de-
cember 2014, in het kader van de harmonisering van de statuten arbeiders – bedienden, in
een tweede fase de mogelijkheid voorzag de ontslagcompensatievergoeding voor de bere-
```

### nar-cao-103-ter-time-credit-2016 p-878c7a2f4491f14db9f834b4 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
kening van de tewerkstellingsvoorwaarde voor landingsbanen, gelijk te stellen;
Overwegende dat de ondertekende partijen hebben geoordeeld
dat het verschil in behandeling op vlak van tijdskrediet van werknemers die voltijds werken
door een combinatie van twee deeltijdse tewerkstellingen die samen een voltijdse tewerkstel-
ling vormen en die een 1/5de loopbaanvermindering wensen op te nemen, bij twee werkge-
vers ten opzichte van gewone voltijdse werknemers die dat wensen, niet verantwoord is;
Gelet op advies nr. 2.013 dat de Nationale Arbeidsraad op 20 de-
cember 2016 heeft uitgebracht;
Hebben de navolgende Interprofessionele organisaties van werk-
gevers en werknemers:
- het Verbond van Belgische Ondernemingen
- “l’Union des Classes moyennes”
- de Unie van Zelfstandige Ondernemers
- de Boerenbond
cao nr. 103 ter
-3-
- “la Fédération wallonne de l'Agriculture”
- de Unie van Socialprofitondernemingen
- het Algemeen Christelijk Vakverbond van België
- het Algemeen Belgisch Vakverbond
```

### nar-cao-103-ter-time-credit-2016 p-c0035d9d8d96efa7e0ce0f83 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 7 van de collectieve arbeidsovereenkomst nr. 103 wordt als
volgt vervangen:
“§ 1 Op de maximumduur van de 51 of 36 maanden tijdskrediet met motief als bedoeld in
```

### nar-cao-103-ter-time-credit-2016 p-96092f50b423e70841d9f9ab (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
artikel 4, worden chronologisch in mindering gebracht, de perioden van schorsing of
vermindering van de arbeidsprestaties ingevolge de herstelwet van 22 januari 1985
houdende sociale bepalingen, de artikelen 3 en 6 van de collectieve arbeidsovereen-
komst nr. 77 bis, artikel 3 van de collectieve arbeidsovereenkomst nr. 103 zoals van
toepassing voor de inwerkingtreding van de collectieve arbeidsovereenkomst nr. 103
ter en artikel 4 van de collectieve arbeidsovereenkomst nr. 103. De eerste 12 maanden
van het tijdskrediet of loopbaanonderbreking zonder motief dat al werd genomen in vol-
tijds equivalenten worden niet aangerekend.
De periodes van schorsing of vermindering van de arbeidspresta-
ties zonder motief, ingevolge de artikelen 100 en 102 van de herstelwet van 22 januari
1985 houdende sociale bepalingen, de artikelen 3 en 6 van de collectieve arbeidsover-
eenkomst nr. 77 bis en artikel 3 van de collectieve arbeidsovereenkomst nr. 103 zoals
van toepassing voor de inwerkingtreding van de collectieve arbeidsovereenkomst nr.
103 ter, worden proportioneel verrekend.
De periodes van schorsing of vermindering van de arbeidspresta-
ties met motief, ingevolge de artikelen 100 en 102 van de herstelwet van 22 januari
1985 houdende sociale bepalingen, de artikelen 3 en 6 van de collectieve arbeidsover-
eenkomst nr. 77 bis en artikel 4 van de collectieve arbeidsovereenkomst nr. 103, wor-
den in kalendermaanden verrekend.
```

### nar-cao-103-ter-time-credit-2016 p-cc612d4201ccec59adf1ebc0 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
§ 2. Op de maximumduur van 51 of 36 maanden tijdskrediet, als bedoeld in artikel 4, wor-
den niet in mindering gebracht de perioden van schorsing of vermindering van de ar-
beidsprestaties ingevolge:
- het koninklijk besluit van 22 maart 1995 inzake palliatief verlof en houdende uitvoe-
ring van artikel 100 bis, § 4 van de herstelwet van 22 januari 1985 houdende sociale
bepalingen en tot wijziging van het koninklijk besluit van 2 januari 1991 betreffende
de toekenning van onderbrekingsuitkeringen;
cao nr. 103 ter
- 11 -
- de collectieve arbeidsovereenkomst nr. 64 van 29 april 1997 tot instelling van een
recht op ouderschapsverlof;
- het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouder-
schapsverlof in het kader van de onderbreking van de beroepsloopbaan;
- het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loop-
baanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familie-
lid.”
Commentaar
```

### nar-cao-103-ter-time-credit-2016 p-4a468ba7561632d622f9115d (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
§5 In artikel 18 wordt de verwijzing naar artikel 4, § 2, 1) vervangen door “artikel 4, § 1”.
HOOFDSTUK IV - DATUM VAN INWERKINGTREDING EN DUUR VAN DE OVEREEN-
KOMST
```

### nar-cao-103-ter-time-credit-2016 p-cc90467a45925ffb3c1032ca (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 12
Deze overeenkomst is gesloten voor onbepaalde duur.
Ze treedt in werking op het tijdstip waarop het koninklijk besluit tot
wijziging van het koninklijk besluit van 12 december 2001 tot uitvoering van hoofdstuk IV van
de wet van 10 augustus 2001 betreffende verzoening van werkgelegenheid en kwaliteit van
het leven, betreffende het stelsel van tijdskrediet, loopbaanvermindering en vermindering van
de arbeidsprestaties tot een halftijdse betrekking in werking treedt en uiterlijk op 1 april 2017.
Deze overeenkomst heeft dezelfde geldigheidsduur en kan vol-
gens dezelfde termijnen en nadere regels worden herzien of opgezegd als de collectieve
arbeidsovereenkomst die ze wijzigt. Zij kan op verzoek van de meest gerede ondertekenen-
de partij worden geheel of gedeeltelijk herzien of opgezegd, met inachtneming van een op-
zeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzeg-
ging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de
redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties ver-
binden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad
te bespreken.
Gedaan te Brussel, op twintig december tweeduizend zestien.
Voor het Verbond van Belgische Ondernemingen
cao nr. 103 ter
- 18 -
```

### nar-cao-103-ter-time-credit-2016 p-1cac6f71d59588c1525e0e37 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Voor de Unie van Zelfstandige Ondernemers, “l’Union des Classes moyennes”
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
Voor de Unie van Socialprofitondernemingen
Voor het Algemeen Christelijk Vakverbond van België
Voor het Algemeen Belgisch Vakverbond
cao nr. 103 ter
- 19 -
Voor de Algemene Centrale der Liberale Vakbonden van België
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende
de collectieve arbeidsovereenkomsten en de paritaire comités, vraagt de Nationale Arbeids-
raad dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
------------------------------
cao nr. 103 ter
WIJZIGING VAN DE COMMENTAAR VAN DE COLLECTIEVE ARBEIDSOVEREEN-
KOMST NR. 103 VAN 27 JUNI 2012 TOT INVOERING VAN EEN STELSEL VAN TIJDS-
KREDIET, LOOPBAANVERMINDERING EN LANDINGSBANEN
Op 20 december 2016 hebben de in de Nationale Arbeidsraad
vertegenwoordigde werkgevers- en werknemersorganisaties een collectieve arbeidsover-
eenkomst gesloten tot wijziging van de collectieve arbeidsovereenkomst nr. 103 van 27 juni
```

### nar-cao-103-4-time-credit-2018 p-eec6c1dd88caea9bc5a7e7cf (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkom-
sten;
Gelet op de wet van 10 augustus 2001 betreffende de verzoening
van werkgelegenheid en kwaliteit van het leven;
Gelet op het koninklijk besluit van 12 december 2001 tot uitvoering
van hoofdstuk IV van de wet van 10 augustus 2001 betreffende verzoening van werkgele-
genheid en kwaliteit van het leven betreffende het stelsel van tijdskrediet, loopbaanverminde-
ring en vermindering van de arbeidsprestaties tot een halftijdse betrekking;
Gelet op de collectieve arbeidsovereenkomst nr. 103 van 27 juni
2012 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen,
geregistreerd op 18 juli 2012 onder het nummer 110211/CO/300, gewijzigd door de collectie-
ve arbeidsovereenkomst nr. 103 bis van 27 april 2015, geregistreerd op 19 mei 2015 onder
het nummer 126894/CO/300, gewijzigd door de collectieve arbeidsovereenkomst nr. 103 ter
van 20 december 2016, geregistreerd op 21 april 2017 onder het nummer 137275/CO/300;
Gelet op het advies nr. 2.072 dat de Nationale Arbeidsraad op 29 ja-
nuari 2018 heeft uitgebracht betreffende de uitbreiding van de notie “kind met een handicap”;
Overwegende dat de ondertekenende partijen die notie “kind met
een handicap” wensen uit te breiden teneinde de impact van de handicap van het kind in al
zijn dimensies in aanmerking te nemen, zowel wat zijn lichamelijke en geestelijke capacitei-
ten betreft, als wat zijn autonomie betreft, alsook de gevolgen voor zijn gezinsleden;
```

### nar-cao-103-4-time-credit-2018 p-ca5678f62b5e2a07fbfe4e76 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Overwegende dat het voornoemde koninklijk besluit van 12 decem-
ber 2001 de voorwaarden vastlegt van het recht op een uitkering voor tijdskrediet met motief
voor de verzorging van zijn gehandicapt kind en dient te worden aangepast om het recht op
afwezigheid voor dat zorgmotief, geregeld door de collectieve arbeidsovereenkomst, in over-
eenstemming te brengen met het recht op de uitkeringen, geregeld door het koninklijk be-
sluit.
-2-
Hebben de navolgende interprofessionele organisaties van werk-
gevers en van werknemers:
– Het Verbond van Belgische Ondernemingen
– De organisaties die de zelfstandigen en de kmo's vertegenwoordigen, die zijn erkend
overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegen-
woordiging van de zelfstandigen en de kmo's
– De Boerenbond
– “La fédération wallonne de l’Agriculture”
– De Unie van de socialprofitondernemingen
– Het Algemeen Christelijk Vakverbond van België
– Het Algemeen Belgisch Vakverbond
– De Algemene Centrale der Liberale Vakbonden van België
op 29 januari 2018 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereen-
```

### nar-cao-103-4-time-credit-2018 p-9b73c7bfd9c6ec3c3d235937 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
komst gesloten.
HOOFDSTUK I – STELSEL VAN TIJDSKREDIET MET MOTIEF
```

### nar-cao-103-7-time-credit-2025 p-f47d47ecc07b1fc2c0b46f74 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
nr. 103 bis van 27 april 2015, geregistreerd op 19 mei 2015 onder het nummer
126894/CO/300, nr.103 ter van 20 december 2016, geregistreerd op 24 januari 2017 onder
het nummer 137275/CO/300, nr. 103/4 van 29 januari 2018, geregistreerd op 9 maart 2018
onder het nummer 145212/CO/300, nr. 103/5 van 7 oktober 2020, geregistreerd op 15 oktober
2020 onder het nummer 161360/CO/300 en nr. 103/6 van 27 september 2022, geregistreerd
op 19 oktober 2022 onder het nummer 176056/CO/300;
Gelet op het regeerakkoord van 31 januari 2025 waarin het volgende wordt bepaald: "Voor
oudere werknemers blijft het mogelijk om op het einde van hun loopbaan via een landingsbaan
deeltijds te werken (1/2de of 4/5de) vanaf 55 jaar, voor zover zij vanaf 2025 een beroepsverleden
hebben van minstens 30 jaar van elk minstens 156 gewerkte dagen";
Gelet op het advies nr. 2.455 dat de Nationale Arbeidsraad op 15 juli 2025 heeft uitgebracht
en waarin hij zich uitspreekt over een ontwerp van koninklijk besluit tot wijziging van het ko-
ninklijk besluit van 12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 au-
gustus 2001 betreffende verzoening van werkgelegenheid en kwaliteit van het leven betref-
fende het stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidspres-
taties tot een halftijdse betrekking;
Gelet op het zomerakkoord dat de regering op 21 juli 2025 heeft gesloten, waarin een aanpas-
sing van het regelgevend kader wordt aangekondigd en de voorstellen werden opgenomen
die de Nationale Arbeidsraad op 15 juli 2025 heeft gedaan in zijn advies nr. 2.455;
Gelet op het koninklijk besluit van 5 september 2025 tot wijziging van het koninklijk besluit van
```

### nar-cao-103-7-time-credit-2025 p-32b465a5cd8b5d24dc2b4989 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 augustus 2001 betref-
fende verzoening van werkgelegenheid en kwaliteit van het leven betreffende het stelsel van
tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse
betrekking;
Overwegende dat dat koninklijk besluit van 5 september 2025, in uitvoering van het regeerak-
koord, de voorwaarden van het bijkomend recht op onderbrekingsuitkeringen aanpast;
Overwegende het advies nr. 2.463 dat de Nationale Arbeidsraad heeft uitgebracht op 21 ok-
tober 2025;
Overwegende dat de sociale partners, ter wille van de coherentie, duidelijkheid en rechtsze-
kerheid, de verlenging van het beroepsleven willen bevorderen door rekening te houden met
de gebeurtenissen die de loopbaan van werknemers kenmerken, zonder hen herhaaldelijk te
benadelen;
Overwegende dat zij voornemens zijn de voorwaarden voor toegang tot een landingsbaan
bepaald door de collectieve arbeidsovereenkomst nr. 103 en de voorwaarden waaraan moet
worden voldaan om in aanmerking te komen voor het bijkomend recht op onderbrekingsuitke-
ringen bepaald door het bovengenoemde koninklijk besluit, op elkaar af te stemmen;
Overwegende dat de ondertekenende partijen bovendien het recht op de 1/5de loopbaanver-
mindering voor voltijdse werknemers die niet tewerkgesteld zijn in een stelsel van minstens vijf
dagen, mogelijk willen maken, onder voorbehoud van een collectieve arbeidsovereenkomst
op sector- of ondernemingsniveau, of van een schriftelijk akkoord waarin een regeling van
```

### nar-cao-103-7-time-credit-2025 p-2449bae6abd94feee0f54343 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
loopbaanvermindering wordt vastgesteld en de modaliteiten voor de opnamevorm van de ver-
minderde arbeidsprestaties worden geregeld;
Overwegende dat het daarom noodzakelijk is om de collectieve arbeidsovereenkomst nr. 103
tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen aan te
passen;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers:
- Het Verbond van Belgische Ondernemingen
- De organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en
Middelgrote Ondernemingen
- De Boerenbond
- "La Fédération wallonne de l’Agriculture"
- De Unie van socialprofitondernemingen
cao nr. 103/7 2
- Het Algemeen Christelijk Vakverbond van België
- Het Algemeen Belgisch Vakverbond
- De Algemene Centrale der Liberale Vakbonden van België
op 21 oktober 2025 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst
gesloten.
```

### nar-cao-103-7-time-credit-2025 p-e163678376f4b668ef142113 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 13
De tweede paragraaf van artikel 22 wordt opgeheven. De daaropvolgende paragrafen worden
dienovereenkomstig hernummerd.
```

### nar-cao-103-7-time-credit-2025 p-911c62e57844221cc6989c19 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 14
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde tijd.
Zij treedt in werking op 1 januari 2026 voor aanvragen die vanaf 1 januari 2026 bij de werkge-
ver worden ingediend.
Zij kan op verzoek van de meest gerede ondertekenende partij geheel of gedeeltelijk worden
herzien of opgezegd met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief
aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendements-
voorstellen indienen. De andere organisaties verbinden zich ertoe deze binnen een maand na
ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op eenentwintig oktober tweeduizend vijfentwintig.
***
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsover-
eenkomsten en de paritaire comités, vraagt de Nationale Arbeidsraad dat deze collectieve
arbeidsovereenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
***
cao nr. 103/7 13
Collectieve arbeidsovereenkomst nr. 103/7 van 21 oktober 2025 tot aanpassing van de
collectieve arbeidsovereenkomst nr. 103 van 27 juni 2012 tot invoering van een stelsel
van tijdskrediet, loopbaanvermindering en landingsbanen
```

### nar-cao-103-7-time-credit-2025 p-50a5c30e4fa5c56bda77ad12 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Voor het Verbond van Belgische Ondernemingen
M. DE JONGHE
Voor de Unie van Zelfstandige Ondernemers en "l’Union des Classes moyennes", organisa-
ties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote
Ondernemingen
M. DEWEVRE
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
Chr. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. DE GOLS
Voor het Algemeen Christelijk Vakverbond van België
B. VANNETELBOSCH
Collectieve arbeidsovereenkomst nr. 103/7 van 21 oktober 2025 tot aanpassing van de
collectieve arbeidsovereenkomst nr. 103 van 27 juni 2012 tot invoering van een stelsel
van tijdskrediet, loopbaanvermindering en landingsbanen
Voor het Algemeen Belgisch Vakverbond
C. VANMOERKERKE
Voor de Algemene Centrale der Liberale Vakbonden van België
O. VALENTIN
***
```

### nar-cao-103-ter-time-credit-2016 p-f4d6fa10f89883e8a12febf7 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 7
```

### nar-cao-103-ter-time-credit-2016 p-43f08295d7bfd743192173f0 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 7 van de collectieve arbeidsovereenkomst nr. 103 bepaalde
op welke manier het reeds opgenomen krediet uit het verleden moest worden aangerekend
op het huidige stelsel. Volgens voornoemde collectieve arbeidsovereenkomst, zoals verdui-
delijkt in de mededeling nr. 11 van 30 oktober 2012, moest het verleden eerst worden aange-
rekend op het niet-gemotiveerd tijdskrediet, en het overblijvend saldo op het gemotiveerd
tijdskrediet. In afwijking van dit algemeen principe, kon het verleden ook eerst worden aan-
gerekend op het gemotiveerd tijdskrediet, op voorwaarde dat de werknemer een onbetwist-
baar bewijs kon voorleggen dat wat in het verleden werd opgenomen, onder één van de be-
trokken motieven viel. Het overblijvend saldo van dit gemotiveerd tijdskrediet uit het verleden
werd vervolgens aangerekend op het niet-gemotiveerd tijdskrediet.
In toepassing van het koninklijk besluit van 30 december 2014
werden die verrekeningsregels aangepast voor wat de uitkeringen betreft. Ingevolge die re-
glementering worden vanaf 1 januari 2015, voor wat het recht op uitkeringen betreft, alle pe-
riodes die in het verleden worden genomen, zowel die met als zonder motief, afgetrokken
van de maximumduur van vergoeding van het tijdskrediet met motief. Ingevolge de bepa-
lingen in de collectieve arbeidsovereenkomst nr. 103, worden de periodes zonder motief af-
getrokken in maanden voltijds equivalent en de periodes met motief in kalendermaanden.
Zolang de collectieve arbeidsovereenkomst nr. 103 voor de zorg-
motieven geen uitbreiding tot 48 of 51 maanden voorzag, gebeurde de aftrek van de in het
verleden bekomen periodes op basis van de in de collectieve arbeidsovereenkomst voorzie-
```

### wellbeing-at-work-code-2017 p-5489b82b46e1c1f2f1b16c14 (cited by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
Art. I.4-72.Het re-integratietraject bedoeld in dit hoofdstuk beoogt de re-integratie te bevorderen van de werknemer die het overeengekomen werk niet kan uitoefenen, door deze werknemer :
- ofwel tijdelijk een aangepast of een ander werk te geven in afwachting van het opnieuw uitoefenen van zijn overeengekomen werk,
- ofwel definitief een aangepast of een ander werk te geven indien de werknemer definitief ongeschikt is voor het uitoefenen van zijn overeengekomen werk.
[1 In geval van een arbeidsongeval of beroepsziekte, kan het re-integratietraject bedoeld in deze afdeling ten vroegste worden opgestart voor de werknemer die het overeengekomen werk niet kan uitoefenen, op het moment waarop de tijdelijke arbeidsongeschiktheid die voortvloeit uit dit arbeidsongeval of deze beroepsziekte een einde heeft genomen in overeenstemming met de arbeidsongevallen- en beroepsziektewetgeving.]1
Het Comit� neemt deel aan het ontwikkelen van een globale omkadering van het re-integratiebeleid dat in de onderneming wordt gevoerd, overeenkomstig artikel I.4-79.
----------
(1)<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-59171ac552a6ae8a1925a868 (cited by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
Art. I.4-73.[1 � 1. [2 De preventieadviseur-arbeidsarts start een re-integratietraject op om de werkhervatting van een arbeidsongeschikte werknemer te faciliteren, op verzoek van:
1� de werknemer, of zijn behandelend arts als de werknemer hiermee instemt;
2� de werkgever, als de werknemer hiermee instemt of als uit de inschatting bedoeld in � 1/1 blijkt dat de werknemer arbeidspotentieel heeft.]2
Het re-integratietraject vangt aan op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts dit verzoek ontvangt. De preventieadviseur-arbeidsarts verwittigt de werkgever vanaf het ogenblik dat hij een re-integratieverzoek, zoals bedoeld in � 1, 1� heeft ontvangen. De preventieadviseur-arbeidsarts verwittigt de adviserend arts vanaf het ogenblik dat hij een re-integratieverzoek, zoals bedoeld in � 1, 1� of 2� heeft ontvangen.
[2 � 1/1. De werkgever vraagt aan de preventieadviseur-arbeidsarts en zijn verpleegkundig personeel om een inschatting te maken van het arbeidspotentieel van een werknemer die sinds minstens 8 weken arbeidsongeschikt is.
De preventieadviseur-arbeidsarts en zijn verpleegkundig personeel maken de inschatting van het arbeidspotentieel volgens een gestandaardiseerde werkwijze, opgesteld door de beroepsverenigingen van preventieadviseurs-arbeidsartsen in overleg met de FOD Werkgelegenheid, en op basis van de volgende elementen:
1� door gebruik te maken van de beschikbare informatie over de gezondheidstoestand en de mogelijkheden van de werknemer, verstrekt door de behandelend arts, de adviserend arts, de werkgever en de werknemer, evenals andere beschikbare informatie uit het gezondheidsdossier van de werknemer;
2� door indien nodig de verpleegkundige te vragen zo snel mogelijk contact op te nemen met de werknemer met het oog op het invullen van een vragenlijst die moet toelaten het arbeidspotentieel in te schatten, waarvan het model op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
Als uit deze inschatting blijkt dat de arbeidsongeschikte werknemer arbeidspotentieel heeft, worden de werkgever en de werknemer hierover ge&#1103;nformeerd, en:
1� kan de werkgever de preventieadviseur-arbeidsarts verzoeken om de werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting, of om een re-integratietraject op te starten;
2� vraagt de werkgever die twintig of meer werknemers tewerkstelt, aan de preventieadviseur-arbeidsarts om een re-integratietraject op te starten uiterlijk zes maanden na het begin van de arbeidsongeschiktheid van de werknemer.]2
� 2. De preventieadviseur-arbeidsarts nodigt de werknemer voor wie hij een re-integratieverzoek heeft ontvangen, [2 via een aangetekende zending]2 uit voor een re-integratiebeoordeling om:
- na te gaan of de werknemer op termijn het overeengekomen werk, desgevallend mits een aanpassing van de werkpost, opnieuw zal kunnen uitoefenen;
- na te gaan of een werkhervatting kan worden overwogen, op basis van de gezondheidstoestand en de mogelijkheden van de werknemer;
- na te gaan aan welke voorwaarden en modaliteiten het werk en/of de werkpost moet(en) beantwoorden om aangepast te zijn aan de gezondheidstoestand en de mogelijkheden van de werknemer.
[2 De werkgever zorgt ervoor dat de preventieadviseur-arbeidsarts over de nodige informatie beschikt om de arbeidsongeschikte werknemer te kunnen contacteren. De preventieadviseur-arbeidsarts en de werkgever doen de nodige inspanningen om ervoor te zorgen dat de uitnodiging de werknemer bereikt. De uitnodiging vermeldt dat de adviserend arts ge&#1103;nformeerd wordt als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts, en dat de werknemer in dat geval gesanctioneerd kan worden overeenkomstig de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen]2.
[2 Als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts nadat hij 2 keer werd uitgenodigd, informeert de preventieadviseur-arbeidsarts de adviserend arts hierover en deelt de data van de uitnodigingen mee. Als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts, nadat hij 3 keer werd uitgenodigd, waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit, wordt het re-integratietraject be�indigd, en worden de werkgever en de adviserend arts hierover ge�nformeerd.]2
� 3. Mits toestemming van de werknemer, kan de preventieadviseur-arbeidsarts met het oog op de re-integratiebeoordeling overleg plegen met de volgende personen:
1� de behandelend arts van de werknemer en/of de arts die het geneeskundig getuigschrift heeft opgemaakt;
2� de adviserend arts;
```

### wellbeing-at-work-code-2017 p-e4095f4f9745bb80b9ff78af (context by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
3� andere preventieadviseurs, in het bijzonder als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale aandoeningen;
4� andere personen die kunnen bijdragen tot het slagen van de re-integratie, zoals de Terug Naar Werk Co�rdinator binnen het ziekenfonds bedoeld in artikel 100, � 1/1 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, een (dis)ability-casemanager, een (arbeids)deskundige van de diensten en instellingen van de Gewesten en Gemeenschappen en/of hun partners, inzonderheid betreffende de mogelijkheden voor opleiding, aanpassingen aan de werkpost en/of begeleiding;
5� op vraag van de werknemer: de werkgever, met het oog op het bevorderen van het onderzoek naar de concrete mogelijkheden voor werk dat aangepast is aan de gezondheidstoestand van de werknemer.
De preventieadviseur-arbeidsarts onderzoekt indien nodig de werkpost van de werknemer met het oog op het nagaan van de mogelijkheden tot aanpassing van deze werkpost. Als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale aandoeningen, kan de preventieadviseur-arbeidsarts zich laten bijstaan door een preventieadviseur met deze specifieke deskundigheid.
De preventieadviseur-arbeidsarts maakt een verslag op van zijn bevindingen en van deze van de bij het overleg betrokken personen, dat wordt gevoegd in het gezondheidsdossier van de werknemer [2 en wordt, mits toestemming van de werknemer, gedeeld met de behandelend arts en de adviserend arts.]2
� 4. Op basis van zijn bevindingen na afloop van de onderzoeken en het overleg bedoeld in � 2 en � 3, neemt de preventieadviseur-arbeidsarts zo spoedig mogelijk ��n van de volgende beslissingen die hij vermeldt op het formulier voor de re-integratiebeoordeling:
a) BESLISSING A, die de volgende onderdelen bevat:
1� de vaststelling dat de werknemer op termijn het overeengekomen werk zal kunnen hervatten, desgevallend mits aanpassing van de werkpost, en in afwachting daarvan een aangepast of een ander werk kan uitvoeren;
2� de omschrijving van de voorwaarden en modaliteiten waaraan het aangepast of ander werk, en eventueel de werkpost, in tussentijd moet(en) beantwoorden, op basis van de huidige gezondheidstoestand en de mogelijkheden van de werknemer;
b) BESLISSING B, die de volgende onderdelen bevat:
1� de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten, maar wel aangepast of ander werk kan uitvoeren. Hij neemt de medische verantwoording voor deze vaststelling op in het gezondheidsdossier van de werknemer;
2� de omschrijving van de voorwaarden en modaliteiten waaraan het aangepast of ander werk, en eventueel de werkpost, moet(en) beantwoorden, op basis van de huidige gezondheidstoestand en de mogelijkheden van de werknemer.
c) BESLISSING C, die de volgende onderdelen bevat:
1� de vaststelling dat het om medische redenen (voorlopig) niet mogelijk is om een re-integratiebeoordeling te doen, inzonderheid omdat het nog niet duidelijk is of de werknemer tijdelijk dan wel definitief ongeschikt is voor het overeengekomen werk of omdat de werknemer nog behandelingen moet ondergaan alvorens werkhervatting mogelijk is;
2� de kennisgeving dat het re-integratietraject wordt be�indigd, en ten vroegste 3 maanden na deze beslissing opnieuw kan worden opgestart, tenzij de preventieadviseur-arbeidsarts goede redenen heeft om van deze termijn af te wijken.
Bij de re-integratiebeoordeling en het bepalen van de voorwaarden en modaliteiten van het aangepast of ander werk heeft de preventieadviseur-arbeidsarts bijzondere aandacht voor de progressiviteit van de maatregelen die hij voorstelt, en houdt hij rekening met de mogelijkheden en eventuele beperkingen van de werknemer vanuit gezondheidsoverwegingen, evenals met de noodzakelijke en wenselijke aanpassingen van de taken en de relevante arbeidsomstandigheden en arbeidsvoorwaarden om de betrokken werknemer te kunnen re-integreren in medisch verantwoorde omstandigheden.
� 5. Uiterlijk binnen een termijn van 49 kalenderdagen, die aanvangt op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts het re-integratieverzoek ontvangt, zorgt de preventieadviseur-arbeidsarts ervoor dat:
1� het formulier voor de re-integratiebeoordeling wordt overgemaakt aan de werkgever en aan de werknemer;
2� de adviserend arts op de hoogte wordt gebracht als hij beslissing C heeft genomen en het re-integratietraject werd be�indigd, zoals bedoeld in � 4, eerste lid, c);
3� de werknemer een toelichting ontvangt over de motieven voor de beslissing, evenals over de mogelijkheid om in voorkomend geval overeenkomstig artikel I.4-80 een beroep in te stellen tegen de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten;
```

### wellbeing-at-work-code-2017 p-b60f8dd16f17b835f1dc5aed (cited by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
4� het formulier voor de re-integratiebeoordeling wordt toegevoegd aan het gezondheidsdossier van de werknemer;]1
[2 5� mits toestemming van de werknemer, wordt het formulier voor de re-integratiebeoordeling gedeeld met de behandelend arts en met de adviserend arts.]2
----------
(1)<KB 2022-09-11/03, art. 9, 020; Inwerkingtreding : 01-10-2022>
(2)<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-ffb802bf85cd77072b2a5626 (context by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
Art. I.4-74.� 1. [2 De werkgever onderzoekt de concrete mogelijkheden voor aangepast of ander werk en/of voor aanpassingen aan de werkpost, waarbij hij zo goed mogelijk rekening houdt met de voorwaarden en modaliteiten bepaald door de preventieadviseur-arbeidsarts, met het collectief kader inzake re-integratie zoals bedoeld in artikel I.4-79, en in voorkomend geval met het recht op redelijke aanpassingen voor personen met een handicap, en maakt vervolgens in overleg met de werknemer, de preventieadviseur-arbeidsarts en, in voorkomend geval, andere personen die kunnen bijdragen tot het slagen van de re-integratie zoals bedoeld in artikel I.4-73, � 3, 3� en 4�, een re-integratieplan op dat aangepast is aan de gezondheidstoestand en de mogelijkheden van de werknemer]2 :
1� na ontvangst van de re-integratiebeoordeling, wanneer het gaat om een [2 beslissing A]2 zoals bedoeld in artikel I.4-73, � 4, [2 eerste lid,]2 a);
2� na het verstrijken van de termijn voor het instellen van beroep overeenkomstig artikel I.4-80, of na ontvangst van het resultaat van de beroepsprocedure waarin de beslissing van de [1 preventieadviseur-arbeidsarts]1 werd bevestigd, wanneer het gaat om een [2 beslissing B]2 zoals bedoeld in artikel I.4-73, [2 � 4, eerste lid, b)]2.
� 2. Het re-integratieplan bevat ��n of meerdere van de volgende maatregelen op een zo concreet en gedetailleerd mogelijke wijze :
a) een omschrijving van de redelijke aanpassingen van de werkpost [3 , inzonderheid een aanpassing van de machines en uitrusting en/of het voorzien van passende hulpmiddelen]3;
b) een omschrijving van het aangepast werk, inzonderheid [3 de aangepaste taken of de andere taakverdeling,]3 het volume van het werk en het uurrooster waaraan de werknemer kan worden tewerkgesteld, en in voorkomend geval, de progressiviteit van de maatregelen;
c) een omschrijving van het ander werk, inzonderheid de inhoud van het werk dat de werknemer kan uitvoeren, evenals het volume van het werk en het uurrooster waaraan de werknemer kan worden tewerkgesteld, en in voorkomend geval, de progressiviteit van de maatregelen;
d) [3 de aard van de voorgestelde opleiding en/of begeleiding met het oog op het verwerven van de competenties die moeten toelaten dat de werknemer een aangepast of ander werk kan uitvoeren, evenals de betrokken (interne of externe) actoren die zullen instaan voor deze opleiding en/of begeleiding;]3
e) de geldigheidsduur van het re-integratieplan.
In voorkomend geval bezorgt de [1 preventieadviseur-arbeidsarts]1 het re-integratieplan aan de adviserend [1 arts]1 die een beslissing neemt over de progressieve werkhervatting en de arbeidsongeschiktheid zoals bedoeld in artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994. Het re-integratieplan maakt melding van deze beslissing. De werkgever past indien nodig het re-integratieplan aan.
� 3. [4 De werkgever bezorgt het re-integratieplan aan de werknemer en verschaft hem de nodige toelichting :
1� wanneer het gaat om een beslissing A zoals bedoeld in artikel I.4-73, � 4, eerste lid, a): binnen een termijn van maximum 63 kalenderdagen die aanvangt op de dag volgend op de dag waarop hij de re-integratiebeoordeling ontvangt;
2� wanneer het gaat om een beslissing B zoals bedoeld in artikel I.4-73, � 4, eerste lid, b): binnen een termijn van maximum zes maanden die aanvangt op de dag volgend op de dag waarop hij de re-integratiebeoordeling ontvangt.]4
� 4. [5 Een werkgever die, na het overleg en het onderzoek van de concrete mogelijkheden voor aangepast of ander werk en voor aanpassingen aan de werkpost bedoeld in � 1, geen re-integratieplan kan opmaken, stelt een gemotiveerd verslag op waarin hij toelicht waarom dat technisch of objectief onmogelijk is, of om gegronde redenen redelijkerwijze niet kan worden ge�ist, en waaruit blijkt dat de mogelijkheden tot aanpassing van de werkpost en/of tot aangepast of ander werk ernstig werden overwogen. Hij houdt in voorkomend geval rekening met het recht op redelijke aanpassingen voor personen met een handicap met verwijzing naar de indicatoren uit het Protocol tussen de Federale Staat, de Vlaamse Gemeenschap, de Franse Gemeenschap, de Duitstalige Gemeenschap, het Waals Gewest, het Brussels Hoofdstedelijk Gewest, de Gemeenschappelijke Gemeenschapscommissie en de Franse Gemeenschapscommissie ten gunste van personen met een handicap, opgemaakt op 19 juli 2007 en gepubliceerd in het Belgisch Staatsblad van 20 september 2007.]5
Hij bezorgt dit verslag aan de werknemer en aan de [1 preventieadviseur-arbeidsarts]1 binnen dezelfde termijnen als bedoeld in � 3, en houdt het ter beschikking van de met het toezicht belaste ambtenaren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2022-09-11/03, art. 10, 020; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-09-11/03, art. 11, 020; Inwerkingtreding : 01-10-2022>
(4)<KB 2022-09-11/03, art. 12, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-4e08f68b67891d524f4948c9 (context by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
Art. I.4-71/4. [1 � 1. Met het oog op het faciliteren van de werkhervatting in geval van arbeidsongeschiktheid, informeert de werkgever alle werknemers regelmatig over de mogelijkheid om een bezoek voorafgaand aan de werkhervatting te vragen in geval van arbeidsongeschiktheid, en over hun rechten in dat verband.
� 2. De arbeidsongeschikte werknemer kan het bezoek voorafgaand aan de werkhervatting rechtstreeks vragen bij de preventieadviseur-arbeidsarts. Vanaf het ogenblik dat de preventieadviseur-arbeidsarts deze aanvraag ontvangt, informeert hij de werkgever, tenzij de werknemer hiervoor geen toestemming geeft.
� 3. De werkgever kan de preventieadviseur-arbeidsarts verzoeken om een arbeidsongeschikte werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting. Vanaf het ogenblik dat de preventieadviseur-arbeidsarts deze aanvraag ontvangt, informeert hij de werknemer.
De werknemer is niet verplicht om in te gaan op deze uitnodiging van de preventieadviseur-arbeidsarts. De preventieadviseur-arbeidsarts informeert de werkgever indien de werknemer niet ingaat op zijn uitnodiging.
� 4. De preventieadviseur-arbeidsarts nodigt de werknemer zo snel mogelijk uit voor het bezoek voorafgaand aan de werkhervatting, zodat hij op basis van de gezondheidstoestand van de werknemer en de resultaten van het onderzoek en overleg bedoeld in � 5, indien nodig maatregelen inzake aangepast of ander werk en/of een aanpassing van de werkpost kan voorstellen aan de werkgever met het oog op het faciliteren van de werkhervatting van de arbeidsongeschikte werknemer.
� 5. Indien nodig onderzoekt de preventieadviseur-arbeidsarts zo snel mogelijk de werkpost van de werknemer met het oog op het nagaan van de mogelijkheden tot aanpassing van deze werkpost. Als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale risico's op het werk, kan de preventieadviseur-arbeidsarts zich laten bijstaan door een preventieadviseur met deze specifieke deskundigheid.
Mits toestemming van de werknemer kan de preventieadviseur-arbeidsarts ook overleg plegen met andere personen die kunnen bijdragen tot het slagen van de re-integratie, inzonderheid de behandelend arts, de adviserend arts, de Terug Naar Werk Co&#1110;rdinator en/of de begeleider van de diensten en instellingen van de Gewesten en Gemeenschappen die deelnemen aan de socioprofessionele re-integratie.
� 6. De preventieadviseur-arbeidsarts formuleert, in voorkomend geval, zijn voorstellen betreffende het aangepast of ander werk en/of de aanpassingen van de werkpost op het formulier voor de gezondheidsbeoordeling.
� 7. De werkgever neemt de verplaatsingskosten van de werknemer voor het bezoek voorafgaand aan de werkhervatting voor zijn rekening.]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 8, 032; Inwerkingtreding : 01-01-2026>
Afdeling 2. [1 - Het re-integratietraject van de werknemer die het overeengekomen werk tijdelijk of definitief niet kan uitoefenen]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 7, 020; Inwerkingtreding : 01-10-2022>
```

### work-rules-act-1965 p-6ff3396d430c1d2b7d62871b (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 3. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van een bevoegd paritair comité, op voorstel van de Nationale Arbeidsraad:
1° de bepalingen van de wet, hetzij zonder meer, hetzij met zekere aanpassingen, algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;
2° de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet.
Het paritair comité of de Nationale Arbeidsraad kunnen over het voorstel alleen dan op geldige wijze beraadslagen en beslissen, indien de helft van de leden die de werkgevers en de helft van de leden die de werknemers vertegenwoordigen, aanwezig zijn.
Het voorstel moet eenparig worden aangenomen door de aanwezige leden.
De voorzitters, ondervoorzitters, adviseurs, (...) en secretarissen zijn niet stemgerechtigd, met uitzondering van de ondervoorzitters van de Nationale Arbeidsraad. <KB 01-03-1971, art. 15>
HOOFDSTUK II. _ Arbeidsreglement.
Afdeling 1. _ Algemene bepalingen.
```

### work-rules-act-1965 p-8ad2e9a4d83318daac06f839 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 4.De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken.
De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen.
[1 Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd. De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd.]1
Onverminderd de wettelijke en reglementaire bepalingen mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld.
[De [1 in het vierde lid]1 bedoelde afwijkingsmogelijkheid is niet van toepassing op de personen van wie de rechtspositie eenzijdig door de overheid is geregeld.] <W 2002-12-18/55, art. 3, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-90f6f82f-df56-4590-9650-c7e870e2037c)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wellbeing-at-work-code-2017 p-b12075effa657f2c5dd53207 (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-17. De preventieadviseur psychosociale aspecten brengt de volgende personen zo snel mogelijk schriftelijk op de hoogte :
1� de werkgever :
a) van het feit dat een verzoek tot formele psychosociale interventie met een hoofdzakelijk collectief karakter werd ingediend;
b) van het feit dat dit verzoek wordt behandeld overeenkomstig onderafdeling 3;
c) van de risicosituatie die beschreven werd door de verzoeker zonder de identiteit van de verzoeker mee te delen;
d) van de datum waarop de werkgever zijn beslissing moet treffen betreffende de gevolgen die hij aan het verzoek geeft.
2� de verzoeker :
a) van het feit dat zijn verzoek hoofdzakelijk betrekking heeft op risico's met een collectief karakter;
b) van het feit dat dit verzoek wordt behandeld overeenkomstig de onderafdeling 3;
c) van de datum waarop de werkgever zijn beslissing moet treffen betreffende de gevolgen die hij aan het verzoek geeft.
```

### wellbeing-at-work-code-2017 p-ece96dffae6f05f9b430b78f (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-18. � 1. De werkgever neemt een beslissing betreffende de gevolgen die hij aan het verzoek geeft.
Indien de werkgever, met het oog op het nemen van deze beslissing, een risicoanalyse uitvoert, moet deze uitgevoerd worden overeenkomstig artikel I.3-4.
� 2. In de ondernemingen waar een Comit� of een vakbondsafvaardiging bestaat, neemt de werkgever een beslissing overeenkomstig de volgende procedure :
1� hij deelt het document bedoeld in artikel I.3-17, 1�, c mee aan het Comit� of aan de vakbondsafvaardiging;
2� hij vraagt hun advies over de wijze waarop het verzoek zal behandeld worden;
3� in voorkomend geval, deelt hij hen de resultaten mee van de risicoanalyse bedoeld in artikel I.3-4, die uitsluitend anonieme gegevens bevatten;
4� hij vraagt hun advies over de gevolgen die aan het verzoek worden gegeven.
```

### wellbeing-at-work-code-2017 p-b57b3a900cd2c2a0c40b96af (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-19. Binnen een termijn van maximum 3 maanden vanaf de mededeling bedoeld in artikel I.3-17, deelt de werkgever schriftelijk zijn gemotiveerde beslissing mee betreffende de gevolgen die hij aan het verzoek geeft :
1� aan de preventieadviseur psychosociale aspecten die de verzoeker ervan op de hoogte brengt;
2� aan de preventieadviseur belast met de leiding van de interne dienst, wanneer de preventieadviseur psychosociale aspecten deel uitmaakt van een externe dienst;
3� aan het Comit� of aan de vakbondsafvaardiging.
Wanneer de werkgever de risicoanalyse in toepassing van artikel I.3-4 uitvoert, mag deze termijn verlengd worden met maximum 3 maanden.
De werkgever voert zo snel mogelijk de maatregelen uit die hij beslist heeft te nemen.
```

### wellbeing-at-work-code-2017 p-6c6bd9534bb1a7399d8c0c5d (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-12. De informele psychosociale interventie bestaat in het op een informele wijze zoeken naar een oplossing door de verzoeker en de vertrouwenspersoon of de preventieadviseur psychosociale aspecten, door middel van inzonderheid :
1� gesprekken die het onthaal, het actief luisteren of een advies omvatten;
2� een interventie bij een andere persoon van de onderneming, inzonderheid bij een lid van de hi�rarchische lijn;
3� een verzoening tussen de betrokken personen voor zover zij hiermee akkoord gaan.
Het type informele psychosociale interventie gekozen door de verzoeker wordt opgenomen in een document dat wordt gedateerd en ondertekend door de tussenkomende partij en door de verzoeker die daarvan een kopie ontvangt.
Afdeling 4. - Verzoek tot formele psychosociale interventie
Onderafdeling 1. - Definitie
```

### wellbeing-at-work-code-2017 p-d88de9cb7024fc39b5582b97 (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-13. � 1. Het verzoek tot formele psychosociale interventie houdt in dat de werknemer aan de werkgever vraagt om de gepaste collectieve en individuele maatregelen te nemen op basis van een analyse van de specifieke arbeidssituatie en op basis van de voorstellen van maatregelen, die werden gedaan door de preventieadviseur psychosociale aspecten en die opgenomen zijn in een advies waarvan de inhoud wordt bepaald in artikel I.3-24.
� 2. Wanneer het verzoek tot formele psychosociale interventie, volgens de werknemer, betrekking heeft op feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, draagt dit verzoek de naam van "verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk".
Dit verzoek wordt behandeld overeenkomstig deze afdeling 4, met uitzondering van de onderafdeling 3 en onder voorbehoud van de toepassing van de bijzondere regels bedoeld in afdeling 5 van dit hoofdstuk.
Onderafdeling 2. - Indiening van het verzoek
```

### wellbeing-at-work-code-2017 p-2e7d44936de778a00d4429ea (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-14. � 1. Indien de werknemer geen gebruik wenst te maken van de informele psychosociale interventie of indien deze niet tot een oplossing heeft geleid, kan de werknemer tegenover de preventieadviseur psychosociale aspecten zijn wil uitdrukken om een verzoek tot formele psychosociale interventie in te dienen.
� 2. De werknemer heeft een verplicht persoonlijk onderhoud met de preventieadviseur psychosociale aspecten alvorens zijn verzoek in te dienen.
Dit onderhoud vindt plaats binnen een termijn van tien kalenderdagen volgend op de dag waarop de werknemer zijn wil heeft uitgedrukt om zijn verzoek in te dienen. De werknemer en de preventieadviseur psychosociale aspecten zorgen er voor dat deze termijn wordt gerespecteerd.
De preventieadviseur psychosociale aspecten bevestigt in een document dat het verplicht persoonlijk onderhoud heeft plaats gevonden en overhandigt hiervan een kopie aan de werknemer.
```

### wellbeing-at-work-code-2017 p-a33e5c879520f16e42840ea6 (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-16. Wanneer de situatie die de verzoeker beschrijft hoofdzakelijk betrekking heeft op risico's die een collectief karakter vertonen, wordt het verzoek behandeld overeenkomstig de onderafdeling 3.
Wanneer de situatie die de verzoeker beschrijft hoofdzakelijk betrekking heeft op risico's die een individueel karakter vertonen, wordt het verzoek behandeld overeenkomstig de onderafdeling 4.
Onderafdeling 3. Verzoek met een hoofdzakelijk collectief karakter
```

### wellbeing-at-work-code-2017 p-67161068c8cbe7479fdfc216 (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-20. Indien nodig, deelt de preventieadviseur psychosociale aspecten, onmiddellijk en in elk geval voor het verstrijken van de termijn van drie maanden bedoeld in artikel I.3-19, schriftelijk aan de werkgever voorstellen voor preventiemaatregelen mee, die een bewarend karakter kunnen hebben, om te voorkomen dat de gezondheid van de verzoeker ernstig wordt aangetast.
De werkgever voert zo snel mogelijk de maatregelen uit die werden voorgesteld door de preventieadviseur psychosociale aspecten of die een gelijkwaardig beschermingsniveau bieden.
```

### wellbeing-at-work-code-2017 p-a0fa893b803a4dd5d065b0c1 (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-21. � 1. Wanneer de werkgever geen risicoanalyse in toepassing van artikel I.3-4 heeft uitgevoerd of wanneer deze analyse niet werd uitgevoerd samen met de preventieadviseur psychosociale aspecten, behandelt de preventieadviseur psychosociale aspecten het verzoek overeenkomstig de bepalingen van de artikelen I.3-23 tot I.3-30, voor zover de verzoeker hiertoe zijn geschreven akkoord geeft, in de volgende gevallen :
1� de werkgever deelt zijn gemotiveerde beslissing niet mee binnen de termijn bedoeld in artikel I.3-19;
2� de werkgever beslist om geen preventiemaatregelen te treffen;
3� de verzoeker meent dat de preventiemaatregelen niet aangepast zijn aan zijn individuele situatie.
� 2. De preventieadviseur psychosociale aspecten brengt er de werkgever zo snel mogelijk schriftelijk van op de hoogte en deelt deze laatste de identiteit van de verzoeker mee.
De termijn waarbinnen de preventieadviseur zijn advies verstrekt, bedoeld in artikel I.3-25, begint te lopen vanaf de datum van het document waarin de verzoeker zijn akkoord meedeelt.
Onderafdeling 4. - Verzoek met een hoofdzakelijk individueel karakter
```

### welfare-act-1996 p-7539432177eda8ac7b5ef42b (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1, lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32quinquies. <W 2007-01-10/33, art. 6, 015; Inwerkingtreding : 16-06-2007> De werkgever waakt er over dat de werknemers die, bij de uitvoering van hun werk, het voorwerp zijn geweest van een daad van geweld, gepleegd door andere personen dan deze bedoeld in artikel 2, § 1, van de wet en die zich op de arbeidsplaats bevinden, een passende psychologische ondersteuning krijgen van gespecialiseerde diensten of instellingen.
Onverminderd de toepassing van andere wettelijke bepalingen, draagt de werkgever de kosten van de in het eerste lid bedoelde maatregel.
De Koning kan de grenzen bepalen waarbinnen de in het tweede lid bedoelde kosten ten laste zijn van de werkgever.
```

### welfare-act-1996 p-6b449466999ad29f987c99da (cited by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. 32sexies.<W 2007-01-10/33, art. 7, 015; Inwerkingtreding : 16-06-2007> § 1. De werkgever beslist, overeenkomstig de bepalingen vastgesteld in uitvoering van hoofdstuk VI, of de opdrachten die in dit hoofdstuk aan de preventieadviseur worden toegewezen zullen worden uitgevoerd door de interne dienst voor preventie en bescherming op het werk of door een externe dienst voor preventie en bescherming op het werk.
Indien hij de opdrachten toevertrouwt aan de interne dienst voor preventie en bescherming op het werk, wijst hij, na het voorafgaand akkoord van alle leden vertegenwoordigers van de personeelsleden binnen het comité, een preventieadviseur aan die gespecialiseerd is in de psychosociale aspecten van het werk, waaronder geweld, pesterijen en ongewenst seksueel gedrag op het werk.
[1 De personen die deel uitmaken van het leidinggevend personeel mogen de functie van gespecialiseerd preventieadviseur niet uitoefenen.]1
Indien geen akkoord wordt bereikt, vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80.
Indien, ingevolge het in het derde lid bedoelde advies, nog steeds geen akkoord wordt bereikt of indien de werkgever minder dan 50 werknemers tewerkstelt, doet de werkgever een beroep op een preventieadviseur die gespecialiseerd is inzake de psychosociale aspecten van het werk, waaronder geweld, pesterijen en ongewenst seksueel gedrag op het werk die behoort tot een externe dienst voor preventie en bescherming op het werk.
De werkgever die in zijn interne dienst voor preventie en bescherming op het werk beschikt over een preventieadviseur die gespecialiseerd is inzake de psychosociale aspecten van het werk, waaronder geweld, pesterijen en ongewenst seksueel gedrag op het werk, mag aanvullend een beroep doen op een externe dienst voor preventie en bescherming op het werk.
De preventieadviseur bedoeld in deze paragraaf mag niet tezelfdertijd de functie van preventieadviseur bevoegd voor de arbeidsgeneeskunde uitoefenen.
§ 2. [2 De werkgever duidt één of meerdere vertrouwenspersonen aan, na het voorafgaand akkoord van alle leden-vertegenwoordigers van de personeelsleden binnen het Comité.]2
[2 In afwijking van het eerste lid is deze aanduiding niet verplicht voor de werkgever die minder dan 50 werknemers tewerkstelt, tenzij alle leden van de vakbondsafvaardiging, of bij ontstentenis van een vakbondsafvaardiging, alle werknemers, hierom verzoeken.
Minstens één van deze vertrouwenspersonen behoort tot het personeel van de werkgever indien:
a) de werkgever 50 of meer werknemers tewerkstelt;
b) de werkgever 20 of meer werknemers tewerkstelt en een beroep doet op een preventieadviseur van een externe dienst voor preventie en bescherming op het werk.]2
[1 Hij verwijdert hen uit hun functie :
1° hetzij op eigen initiatief en na voorafgaand akkoord van alle leden vertegenwoordigers van de personeelsleden binnen het Comité;
2° hetzij op vraag van alle leden vertegenwoordigers van de personeelsleden binnen het Comité en met zijn akkoord.]1
Indien er geen akkoord wordt bereikt over de aanwijzing van de vertrouwenspersoon of de verwijdering uit zijn functie, vraagt de werkgever, onder de voorwaarden en de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar, vooraleer de beslissing te treffen. Indien hij het advies van deze ambtenaar niet volgt, deelt hij eveneens de redenen hiervoor mee aan het comité.
[2 ...]2
De vertrouwenspersonen oefenen hun functie volledig autonoom uit en mogen geen nadeel ondervinden van hun activiteiten als vertrouwenspersoon.
De vertrouwenspersoon mag niet tezelfdertijd de functie van preventieadviseur bevoegd voor de arbeidsgeneeskunde uitoefenen.
[1 De vertrouwenspersoon die deel uitmaakt van het personeel van de onderneming waar hij zijn functie uitoefent kan noch werkgevers- noch personeelsafgevaardigde zijn in de ondernemingsraad of in het Comité voor preventie en bescherming op het werk van die onderneming, noch deel uitmaken van de vakbondsafvaardiging.
```

### welfare-act-1996 p-365f8754641cfcfdd8c6a963 (cited by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
De personen die deel uitmaken van het leidinggevend personeel mogen evenmin de functie van vertrouwenspersoon uitoefenen.]1
De Koning kan de voorwaarden en de nadere regels betreffende de rechtspositie van de vertrouwenspersoon vaststellen.
[1 § 2/1. [2 ...]2]1
[1 § 2/2. [2 De opdrachten van de vertrouwenspersoon kunnen eveneens uitgeoefend worden onder dezelfde voorwaarden als deze bedoeld in § 2, zesde tot tiende lid, door:
1° de preventieadviseur vermeld in § 1;
2° indien er geen vertrouwenspersoon werd aangeduid en onder de voorwaarden bepaald door de Koning: de preventieadviseur van de interne dienst voor preventie en bescherming op het werk bedoeld in artikel 33, § 1, tweede lid, behalve in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever, of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis van een vakbondsafvaardiging, alle werknemers, hiermee niet akkoord gaan.]2]1
[1 § 2/3. Voor de toepassing van deze bepaling, wordt verstaan onder leidinggevend personeel : de personen belast met het dagelijks bestuur van de onderneming of instelling die gemachtigd zijn om de werkgever te vertegenwoordigen en te verbinden, alsmede de personeelsleden, onmiddellijk ondergeschikt aan die personen, wanneer zij eveneens opdrachten van dagelijks bestuur vervullen.]1
§ 3. De Koning bepaalt de opdrachten en de taken van de preventieadviseur en van de vertrouwenspersonen, alsmede de opleiding die nodig is voor de goede uitvoering van hun opdracht
----------
(1)<W 2014-02-28/21, art. 16, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-11-05/04, art. 10, 048; Inwerkingtreding : 01-12-2023>
```

### welfare-act-1996 p-31dc5e51323b004ac8ffea5e (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. 32septies.[1 § 1. Wanneer er feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk ter kennis worden gebracht van de werkgever, treft deze geschikte maatregelen, overeenkomstig de bepalingen van dit hoofdstuk.
Wanneer de ernst van de feiten het vereist, treft de werkgever de nodige bewarende maatregelen.
Indien de werknemer gebruik heeft gemaakt van de procedure bedoeld in artikel 32/2, § 2, derde lid, b, treft de werkgever deze bewarende maatregelen, in voorkomend geval, op basis van de voorstellen van de preventieadviseur bedoeld in artikel 32sexies, § 1, meegedeeld in uitvoering van artikel 32quinquiesdecies, tweede lid, 3°, c, vooraleer deze laatste het advies bedoeld in artikel 32/2, § 2, derde lid, b heeft verstrekt.
§ 2. De preventieadviseur psychosociale aspecten is ertoe gehouden een beroep te doen op de met het toezicht belaste ambtenaar :
1° wanneer de werkgever de nodige bewarende maatregelen bedoeld in § 1 niet treft;
2° wanneer hij, nadat hij zijn advies heeft verstrekt, vaststelt dat de werkgever geen maatregelen of geen geschikte maatregelen heeft getroffen en dat :
a) hetzij er een ernstig en onmiddellijk gevaar voor de werknemer bestaat;
b) hetzij de aangeklaagde de werkgever is of deel uitmaakt van het leidinggevend personeel zoals gedefinieerd in artikel 32sexies, § 2/3.]1
----------
(1)<W 2014-02-28/21, art. 17, 029; Inwerkingtreding : 01-09-2014>
```

### wellbeing-at-work-code-2017 p-dbd901170bab64007c05aeb9 (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. I.3-61.De algemene directie HUA gaat na of de aanvraag volledig is en zendt ze vervolgens voor onderzoek, verslag en advies naar de algemene directie TWW.
De instellingen over wie de algemene directie TWW een gunstig advies heeft gegeven met betrekking tot hun aanvraag, worden door de algemene directie HUA opgenomen in de lijst bedoeld in artikel I.3-60, die wordt gepubliceerd door de [1 FOD Werkgelegenheid]1.
Indien, na controle door de algemene directie TWW, en nadat de instelling werd gehoord, blijkt dat deze niet meer voldoet aan de voorwaarden bedoeld in artikel I.3-59 schrapt de algemene directie HUA de betrokken instelling van de lijst bedoeld in artikel I.3-60.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-acca2cf99fb93fa57f759c1e (cited by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. I.3-62.[1 Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit, zonder dat de uitoefening van deze opdracht het voorafgaand akkoord vereist van alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, en zonder dat dit het volgen van de opleiding bedoeld in artikel I.3-58 vereist.
Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, niet akkoord gaan.]1
----------
(1)<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>
Afdeling 3. - Overleg - Uitwisseling van informatie
```

### wellbeing-at-work-code-2017 p-9e7e42fc674cb5de7ebdb21e (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. I.3-63. De preventieadviseur psychosociale aspecten en de vertrouwenspersoon plegen regelmatig overleg.
Ze hebben het recht en de verplichting alle contacten tussen hen die nodig zijn voor het vervullen van hun opdrachten te onderhouden, inzonderheid door het uitwisselen van de pertinente informatie betreffende hun psychosociale interventies.
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (cited by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### work-rules-act-1965 p-920ef5bdbb166703e504bb67 (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 15bis. <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003> § 1. Dit hoofdstuk is van toepassing op de personen tewerkgesteld in de overheidsdiensten als bedoeld in artikel 1, 3°, van het koninklijk besluit van 28 september 1984.
§ 2. In dit hoofdstuk dient te worden verstaan onder :
1° "de wet van 19 december 1974" : de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
2° "het koninklijk besluit van 28 september 1984 : het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° "het gemeenschappelijk comité voor alle overheidsdiensten : het comité bedoeld in artikel 3, § 1, 3°, van de wet van 19 december 1974;
4° "het bevoegde onderhandelingscomité" : één van de onderhandelingscomités als bedoeld in artikel 5, § 1, van de wet van 19 december 1974;
5° "het bevoegde overlegcomité" : één van de overlegcomités opgericht krachtens artikel 10 van de wet van 19 december 1974.
```

### employment-competitiveness-act-1996-07-26 p-329cf198c26aa16203ec8405 (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 40. In artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door de wet van 22 december 1989, worden de woorden "of, bij ontstentenis, het arbeidsreglement" ingevoegd na de woorden "paritaire comités".
```

### employment-competitiveness-act-1996-07-26 p-9b98c5e13ff09d6c2bcaedaa (cited by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 41. Artikel 15, laatste lid, laatste zin, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, ingevoegd door de wet van 21 december 1994, wordt vervangen door de volgende bepaling :
"Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 1bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen."
```

### employment-competitiveness-act-1996-07-26 p-9c613b790b105f0c04bdf611 (cited by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 42. De artikelen 37 tot 41 treden in werking zes maanden na de inwerkingtreding van dit hoofdstuk.
HOOFDSTUK VI. - Deeltijdse arbeid.
```

### employment-competitiveness-act-1996-07-26 p-7d544809b76eb4e626d4b14f (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 43. Artikel 157 van de programmawet van 22 december 1989 wordt aangevuld met volgende bepaling : "De Koning kan in andere gelijkwaardige modaliteiten voorzien".
```

### employment-competitiveness-act-1996-07-26 p-68543fbab7bba94f9ebd98fb (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 50. Artikel 38 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid wordt vervangen door de volgende bepaling :
"Art. 38. - Artikel 35 van de wet van 29 juni 1981 houdende de algemene beginselen van de Sociale Zekerheid voor werknemers wordt aangevuld met wat volgt :
De Koning kan bij een in Ministerraad overlegd besluit en volgens de voorwaarden die Hij bepaalt, aan de werkgevers van de non-profit sector die Hij bepaalt een forfaitaire vermindering van de patronale bijdrage toekennen ten belope van maximum 9 300 frank per werknemer en per kwartaal :
- voor de werknemers onderworpen aan het geheel van de stelsels beoogd in artikel 21 van deze wet;
- voor de werknemers die de Staat, de Gemeenschappen, de Gewesten, de provincies, de aan de provincies ondergeschikte instellingen, de gemeenten, de aan de gemeenten ondergeschikte instellingen, de verenigingen van gemeenten en de instellingen van openbaar nut aanwerven met een arbeidsovereenkomst."
HOOFDSTUK X. - Algemene bepalingen.
```

### employment-competitiveness-act-1996-07-26 p-4b2195e033e123ece9a7d14a (cited by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 51. De hoofdstukken V tot en met VII treden in werking op de door de Koning bepaalde datum en ten laatste op 1 mei 1997.
```

### employment-competitiveness-act-1996-07-26 p-ffbe4d680e14e798b6ddb3ae (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Parlementaire werkzaamheden
Gewone zitting 1995-1996 : Kamer van volksvertegenwoordigers. Parlementaire stukken. - Wetsontwerp, nr. 609/1. - Amendementen, nr. 609/2 tot 8. - Verslag, nr. 609/9. - Tekst aangenomen door de Commissie, nr. 609/10. - Amendementen, nr. 609/11 tot 14. - Advies van de Raad van State, nr. 609/15. Amendementen, nr. 609/16. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, nr. 609/17. - Beslissingen van de Parlementaire Overlegcommissie, nr. 82/9-1995 (B.Z.). Parlementaire Handelingen. - Bespreking en aanneming. Vergaderingen van 10, 12, 13 en 15 juli 1996. Senaat. Parlementaire stukken. - Ontwerp overgezonden door de Kamer van volksvertegenwoordigers, nr. 1-386/1. - Amendementen, nr. 1-386/2 en 3. - Verslagen, nr. 1-386/4 en 5. - Tekst aangenomen door de Commissie, nr.1-386/6. - Amendementen, nrs.1-386/7 tot 9. - Beslissing om niet te amenderen, nr. 1-386/10. - Beslissingen van de Parlementaire Overlegcommissie, (1995-1996) nr. 1-82/9. Parlementaire Handelingen. - Bespreking en aanneming. Vergaderingen van 22 tot 24 juli 1996.
```

### employment-competitiveness-act-1996-07-26 p-958c1015e01558683561458a (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 35. Indien wordt vastgesteld dat tewerkstellingsakkoorden gesloten met toepassing van dit hoofdstuk niet zijn nagekomen of indien wordt vastgesteld dat de netto-aangroei van het aantal werknemers (het gevolg is van de opslorping of de fusie van één of meerdere werkgevers of van de overdracht van personeel die in hoofde van de overdragende werkgever aanleiding gaf tot een vermindering van het arbeidsvolume in vergelijking met het kwartaal dat aan de overdracht voorafgaat,) is de werkgever gehouden tot terugbetaling van het geheel of een deel van de ten onrechte ontvangen voordelen. <W 1998-02-13/32, art. 29, 004; Inwerkingtreding : 01-01-1997>
(Lid 2 ingetrokken) <W 1998-02-13/32, art. 29, 004; Inwerkingtreding : 11-08-1996>
```

### employment-competitiveness-act-1996-07-26 p-2a6ddc46e9f1c1d0e452be0a (cited by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 36. Een werkgever die de vermindering geniet bedoeld in artikel 30, § 1, kan voor dezelfde werknemer gedurende dezelfde periode niet de vermindering genieten bedoeld in artikel 36 van het voornoemde koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, noch de vrijstelling bedoeld in artikel 61 van de voornoemde wet van 21 december 1994 houdende sociale en diverse bepalingen.
Een werkgever die de vermindering geniet bedoeld in artikel 30, § 1, kan voor dezelfde werknemer gedurende dezelfde periode in voorkomend geval de vermindering genieten bedoeld in:
1° de bepalingen van artikel 35 van de wet van 29 juni 1981 houdende de algemene bepalingen van de sociale zekerheid voor werknemers;
2° de bepalingen van het koninklijk besluit nr. 483 van 22 december 1986 tot vermindering van de sociale-zekerheidsbijdragen van de werkgevers bij de indienstneming van dienstboden;
3° de bepalingen van het koninklijk besluit nr. 495 van 31 december 1986 tot invoering van een stelsel van alternerende tewerkstelling en opleiding voor jongeren tussen 18 en 25 jaar en tot tijdelijke verminderingen van de sociale-zekerheidsbijdragen van de werkgever, verschuldigd voor deze jongeren;
4° de bepalingen van het koninklijk besluit nr. 499 van 31 december 1986 tot regeling van de sociale zekerheid van sommige kansarme jongeren;
5° (Opgeheven) <W 1999-03-26/30, art. 26, 008; Inwerkingtreding : 01-04-1999>
6° de bepalingen van Hoofdstuk IV van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.
De gelijktijdige toepassing van de verschillende verminderingen kan nooit tot gevolg hebben dat een werkgever voor dezelfde werknemer een vermindering van werkgeversbijdragen geniet die hoger is dan het bedrag van de werkgeversbijdragen voor sociale zekerheid, bedoeld in artikel 38, § 3, 1> tot 7° en 9°, en § 3bis, van de voornoemde wet van 29 juni 1981, zoals gewijzigd door de wet van 29 april 1996 houdende sociale bepalingen, voor het betrokken trimester.
HOOFDSTUK V. - Annualisering.
```

### employment-competitiveness-act-1996-07-26 p-7f52df6beb161628fb21c586 (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 37. In artikel 20bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971, ingevoegd door de wet van 22 januari 1985 en gewijzigd door de wet van 21 december 1994, worden de woorden "het arbeidsreglement in de ondernemingen die gewoonlijk gemiddeld minder dan vijftig werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht," vervangen door de woorden ", bij ontstentenis, het arbeidsreglement".
```

### welfare-act-1996 p-d36f570791911ad6de31d364 (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32/1. [1 Voor de toepassing van deze wet wordt verstaan onder psychosociale risico's op het werk : de kans dat een of meerdere werknemers psychische schade ondervinden die al dan niet kan gepaard gaan met lichamelijke schade, ten gevolge van een blootstelling aan de elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk, waarop de werkgever een impact heeft en die objectief een gevaar inhouden.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 7, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 2. [1 - Preventiemaatregelen.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 8, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-5e717e14219e1bcf5d6c37db (cited by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32/2. [1 § 1. De werkgever identificeert de situaties die aanleiding kunnen geven tot psychosociale risico's op het werk en hij bepaalt en evalueert de risico's ervan.
Hij houdt inzonderheid rekening met situaties die aanleiding kunnen geven tot stress op het werk, geweld, pesterijen of ongewenst seksueel gedrag op het werk.
§ 2. De werkgever neemt, met toepassing van de algemene preventiebeginselen bedoeld in artikel 5 en voor zover hij een impact heeft op het gevaar, de nodige preventiemaatregelen om de situaties en handelingen die aanleiding kunnen geven tot psychosociale risico's op het werk te voorkomen, om de schade te voorkomen of om deze te beperken.
De preventiemaatregelen die minimaal toegepast worden op psychosociale risico's op het werk zijn deze bepaald bij artikel 32quater, derde lid. Met uitzondering van de procedures worden zij vastgesteld na advies van het Comité.
In het kader van de maatregelen bedoeld in het tweede lid stelt de werkgever procedures vast die rechtstreeks toegankelijk zijn voor de werknemer die meent schade te ondervinden in de zin van artikel 32/1, en waardoor hij :
a) een informele psychosociale interventie kan vragen aan de vertrouwenspersoon of aan de preventieadviseur bedoeld in artikel 32sexies die er in bestaat op een informele wijze te zoeken naar een oplossing door middel van gesprekken, een interventie bij een derde of een verzoening;
b) een formele psychosociale interventie kan vragen aan de preventieadviseur bedoeld in artikel 32sexies, § 1, die er in bestaat aan de werkgever te vragen om de gepaste collectieve en individuele maatregelen te nemen op basis van een analyse van de specifieke arbeidssituatie van de verzoeker en op basis van de voorstellen van maatregelen, die werden gedaan door deze preventieadviseur en die opgenomen zijn in een advies waarvan de inhoud wordt bepaald door de Koning.
Deze procedures worden vastgesteld, na akkoord van het Comité overeenkomstig artikel 32quater, vierde tot zesde lid, en zijn, in voorkomend geval, in overeenstemming met collectieve arbeidsovereenkomsten die algemeen verbindend zijn verklaard bij koninklijk besluit.
Deze procedures doen geen afbreuk aan de mogelijkheid voor de werknemers om zich rechtstreeks te wenden tot de werkgever, een lid van de hiërarchische lijn, een lid van het Comité of de vakbondsafvaardiging met het oog op het bekomen van een interventie van deze personen.
§ 3. De preventieadviseur bedoeld in artikel 32sexies, § 1, weigert de indiening van het verzoek tot formele psychosociale interventie bedoeld in § 2, derde lid, b), wanneer de toestand die de werknemer beschrijft kennelijk geen psychosociale risico's op het werk inhoudt zoals gedefinieerd in artikel 32/1.
Wanneer een verzoek tot formele psychosociale interventie die geen betrekking heeft op feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk hoofdzakelijk betrekking heeft op risico's die een collectief karakter vertonen, brengt de preventieadviseur de werkgever hiervan, na overleg met de werknemer, op de hoogte opdat deze werkgever de nodige collectieve maatregelen zou treffen.
Bij de werkgevers waar er een Comité is opgericht of een vakbondsafvaardiging aanwezig is, treft de werkgever deze maatregelen na overleg in deze organen.
Indien de werkgever geen collectieve maatregelen treft binnen de termijn bepaald door de Koning of indien de werknemer meent dat deze niet aangepast zijn aan zijn individuele situatie, onderzoekt de preventieadviseur het verzoek en verstrekt hij aan de werkgever het advies bedoeld in § 2, derde lid, b).
De bepalingen van het tweede tot vierde lid doen geen afbreuk aan de verplichting voor de preventieadviseur om aan de werkgever maatregelen, die een bewarend karakter kunnen hebben, voor te stellen die tot doel hebben de risico's die een individueel karakter vertonen te ondervangen met het oog op het beperken van schade aan de fysieke en psychische integriteit van de werknemer die het verzoek heeft ingediend.
§ 4. De werkgever neemt de geschikte preventiemaatregelen om het gevaar dat voortvloeit uit een specifieke arbeidssituatie uit te schakelen en om de schade die hieruit voortvloeit te voorkomen of te beperken voor zover hij een impact heeft op het gevaar.
§ 5. De Koning kan de voorwaarden en de nadere regels betreffende de risicoanalyse, de preventiemaatregelen en de procedures vaststellen.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 9, 029; Inwerkingtreding : 01-09-2014>
Afdeling 2. [1 - Bijzondere bepalingen betreffende geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
```

### welfare-act-1996 p-bb4e7f7beed70527d71dfcf8 (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
(1)<Ingevoegd bij W 2014-02-28/21, art. 10, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Algemene bepaling en definitie.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 11, 029; Inwerkingtreding : 01-09-2014>
```

### wellbeing-at-work-code-2017 p-d51a0a5d995708aa67049f5a (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. I.3-8. Naast de mogelijkheid zich rechtstreeks te wenden tot de werkgever, de leden van de hi�rarchische lijn, een lid van het Comit� of een vakbondsafgevaardigde, kan de werknemer die meent psychische schade te ondervinden, die al dan niet kan gepaard gaan met lichamelijke schade, ten gevolge van psychosociale risico's op het werk, waaronder inzonderheid geweld, pesterijen of ongewenst seksueel gedrag op het werk, een beroep doen op de interne procedure bedoeld in dit hoofdstuk.
In het kader van deze procedure treft de werkgever, voor zover hij een impact heeft op het gevaar, de geschikte preventiemaatregelen om een einde te maken aan de schade, in toepassing van de algemene preventiebeginselen bedoeld in artikel 5, � 1 van de wet.
```

### wellbeing-at-work-code-2017 p-290dd9dc39ebb8138a69925a (cited by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. I.3-9.De interne procedure maakt het mogelijk dat de werknemer bij de vertrouwenspersoon of de preventieadviseur psychosociale aspecten, volgens de nadere regels bepaald bij dit hoofdstuk, een verzoek indient tot :
a) hetzij een informele psychosociale interventie;
b) hetzij een formele psychosociale interventie.
De preventieadviseur psychosociale aspecten en de vertrouwenspersoon kunnen betrokken worden bij de concrete uitwerking van deze procedure.
Deze nadere regels dienen binnen de onderneming of de instelling het voorwerp uit te maken van een akkoord van het Comit� overeenkomstig artikel 32/2, � 2, vierde lid van de wet. Indien geen akkoord wordt bereikt, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar.
De ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen. Indien geen verzoening wordt bereikt, verstrekt deze ambtenaar een advies waarvan [1 bij aangetekende zending]1 kennis wordt gegeven aan de werkgever. De werkgever stelt het Comit� in kennis van het advies van deze ambtenaar binnen een termijn van dertig dagen vanaf de kennisgeving en neemt een beslissing overeenkomstig artikel 32/2, � 2, vierde lid van de wet.
----------
(1)<KB 2024-05-12/20, art. 9, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-46964683efc83e029d17e7af (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. I.3-10. � 1. De werknemers moeten de mogelijkheid hebben om de vertrouwenspersoon of de preventieadviseur psychosociale aspecten te kunnen raadplegen tijdens de werkuren.
Indien de gewone arbeidstijdregeling die van toepassing is bij de werkgever het onmogelijk maakt dat de werknemer de vertrouwenspersoon of de preventieadviseur psychosociale aspecten kan raadplegen tijdens de werkuren, mag deze raadpleging ook buiten deze werkuren gebeuren, indien dit wordt voorzien door een collectieve arbeidsovereenkomst of, bij ontstentenis, het arbeidsreglement.
In beide gevallen wordt de tijd besteed aan de raadpleging van de vertrouwenspersoon of de preventieadviseur psychosociale aspecten beschouwd als arbeidstijd.
� 2. De verplaatsingskosten die werden gemaakt om zich te begeven naar de vertrouwenspersoon of de preventieadviseur psychosociale aspecten zijn ten laste van de werkgever, ongeacht het moment waarop de raadpleging plaatsvond.
Afdeling 2. - Fase voorafgaand aan een verzoek tot psychosociale interventie
```

### welfare-act-1996 p-47d32bb0be6942b3ad2b5560 (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32ter.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> Voor de toepassing van deze wet wordt verstaan onder :
1° (geweld op het werk : elke feitelijkheid waarbij een werknemer of een andere persoon waarop [1 deze afdeling]1 van toepassing is psychisch of fysiek wordt bedreigd of aangevallen bij de uitvoering van het werk); <W 2007-01-10/33, art. 4, a), 015; Inwerkingtreding : 16-06-2007>
2° (pesterijen op het werk [1 een onrechtmatig geheel van meerdere gelijkaardige of uiteenlopende gedragingen]1, buiten of binnen de onderneming of instelling, die plaats hebben gedurende een bepaalde tijd, die tot doel of gevolg hebben dat de persoonlijkheid, de waardigheid of de fysieke of psychische integriteit van een werknemer of een andere persoon waarop [1 deze afdeling]1 van toepassing is bij de uitvoering van zijn werk wordt aangetast, dat zijn betrekking in gevaar wordt gebracht of dat een bedreigende, vijandige, beledigende, vernederende of kwetsende omgeving wordt gecreëerd en die zich inzonderheid uiten in woorden, bedreigingen, handelingen, gebaren of eenzijdige geschriften [2 ...]2; <W 2007-01-10/33, art. 4, b, 015; Inwerkingtreding : 16-06-2007>
3° [2 ongewenst seksueel gedrag op het werk: elke vorm van ongewenst verbaal, non-verbaal of fysiek gedrag met een seksuele connotatie dat als doel of gevolg heeft dat de waardigheid van een persoon wordt aangetast, in het bijzonder wanneer een bedreigende, vijandige, beledigende, vernederende of kwetsende omgeving wordt gecreëerd.]2
[2 Geweld op het werk en pesterijen op het werk kunnen inzonderheid verband houden met leeftijd, burgerlijke staat, geboorte, vermogen, geloof of levensbeschouwing, politieke overtuiging, syndicale overtuiging, taal, huidige of toekomstige gezondheidstoestand, een handicap, een fysieke of genetische eigenschap, sociale afkomst, nationaliteit, zogenaamd ras, huidskleur, afkomst, nationale of etnische afstamming, geslacht, seksuele geaardheid, genderidentiteit, genderexpressie, sekse-kenmerken, zwangerschap, bevalling, geven van borstvoeding, moederschap, adoptie, medisch begeleide voortplanting, geslachtsverandering, vader- en meemoederschap.]2
Alle functiebenamingen die gebruikt worden in dit hoofdstuk, zoals die van preventieadviseur of vertrouwenspersoon hebben zowel op vrouwen als op mannen betrekking.
(Voor zover de [1 pesterijen of het geweld op het werk verband houden met]1 godsdienst of overtuiging, handicap, leeftijd, seksuele geaardheid, geslacht, ras of etnische afstamming zijn de bepalingen van dit hoofdstuk de omzetting in Belgisch recht van :
1° de richtlijn 2000/78/EG van 27 november 2000 tot instelling van een algemeen kader voor gelijke behandeling in arbeid en beroep;
2° de richtlijn 2000/43/EG van 29 juni 2000 houdende toepassing van het beginsel van gelijke behandeling van personen ongeacht ras of etnische afstamming;
3° [1 de Richtlijn 2006/54/EG van het Europees Parlement en de Raad van 5 juli 2006 betreffende de toepassing van het beginsel van gelijke kansen en gelijke behandeling van mannen en vrouwen in arbeid en beroep.]1
----------
(1)<W 2014-02-28/21, art. 13, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 12, 045; Inwerkingtreding : 01-06-2023>
Onderafdeling 2. [1 Bijzondere preventiemaatregelen.]1
----------
(1)<W 2014-02-28/21, art. 14, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-a75689f3439282e2db48e93c (cited by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32quater.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> [1 ...]1 (De werkgever bepaalt in toepassing van de algemene preventiebeginselen bedoeld in artikel 5 welke maatregelen moeten getroffen worden om geweld, pesterijen en ongewenst seksueel gedrag op het werk te voorkomen.
Hij stelt deze preventiemaatregelen vast op grond van een risicoanalyse en rekening houdend met de aard van de activiteiten en de grootte van de onderneming.
De in het tweede lid bedoelde maatregelen zijn ten minste :
1° materiële en organisatorische maatregelen waardoor geweld, pesterijen en ongewenst seksueel gedrag op het werk, kunnen worden voorkomen;
2° de procedures van toepassing, wanneer er een melding gebeurt van feiten en die inzonderheid betrekking hebben op :
a) het onthaal en de adviesverlening aan de personen die verklaren het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk;
b) de nadere regels volgens welke deze personen een beroep kunnen doen op de preventieadviseur [1 bedoeld in artikel 32sexies, § 1 en de vertrouwenspersoon;]1
c) de snelle en volledig onpartijdige interventie van de vertrouwenspersoon en de preventieadviseur;
d) de wedertewerkstelling van de werknemers die verklaard hebben het voorwerp te zijn geweest van geweld, pesterijen of ongewenst seksueel gedrag op het werk en de begeleiding van deze personen naar aanleiding van hun wedertewerkstelling.
3° de specifieke maatregelen ter bescherming van de werknemers die bij de uitvoering van hun werk in contact komen met de andere dan de bij artikel 2, § 1 bedoelde personen [1 ...]1;
4° de verplichtingen van de hiërarchische lijn in de voorkoming van feiten van geweld, pesterijen en ongewenst seksueel gedrag op het werk;
5° de voorlichting en de opleiding van de werknemers;
6° de voorlichting van het comité.
De in het derde lid bedoelde maatregelen worden getroffen, na advies van het comité, met uitzondering van de maatregelen bedoeld in 2°, die worden vastgesteld na akkoord van het comité.
Indien geen akkoord wordt bereikt vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80.
Onverminderd de toepassing van de bepalingen tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel, kan de werkgever, indien ingevolge het in het vijfde lid bedoelde advies, nog geen akkoord wordt bereikt, de maatregelen treffen, voor zover ten minste twee derden van de leden-vertegenwoordigers van de personeelsleden binnen het comité hun akkoord geven.) <W 2007-01-10/33, art. 5, 015; Inwerkingtreding : 16-06-2007>
§ 2. [1 ...]1
----------
(1)<W 2014-02-28/21, art. 15, 029; Inwerkingtreding : 01-09-2014>
```

### working-time-definitions-royal-decree-2001 p-b1cad0f7818ebb8c9a53a793 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 15. Onder " andere meerprestaties mits inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 20, 20bis, 22, 1° en 2°, en 23 van de arbeidswet van 16 maart 1971, waarvoor geen overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
HOOFDSTUK IV. - Schorsing van de uitvoering van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-eca7d7ddde11eee40b17c6e8 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 16. Onder " inhaalrust " wordt verstaan :
1° " inhaalrust, andere dan inhaalrust bouwbedrijf " : de afwezigheid van het werk, met uitzondering van de in 2° en 3° bedoelde inhaalrust, wegens rust overeenkomstig de artikelen 16, 26bis, 29, § 4, 32, § 2, en 33 van de arbeidswet of de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen. Deze rust wordt toegekend ingevolge de in de artikelen 14 en 15 van dit besluit bedoelde prestaties;
2° " inhaalrust bouwbedrijf " : de afwezigheid van het werk wegens rust bedoeld in het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren of een binnen het paritair comité voor het bouwbedrijf afgesloten collectieve arbeidsovereenkomst met betrekking tot de arbeidsduurvermindering;
3° " inhaalrust in het kader van arbeidsduurvermindering " : de afwezigheid van het werk wegens rust toegekend in het kader van een regeling van vermindering van de arbeidsduur.
```

### working-time-definitions-royal-decree-2001 p-f6e721152312544756299eea (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 17.Onder " wettelijke vakantie " wordt verstaan de afwezigheid van het werk ingevolge schorsing van de uitvoering van de arbeidsovereenkomst wegens jaarlijkse vakantie bedoeld in de artikelen 3 [1 , 5 en 17bis]1 van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971.
----------
(1)<W 2014-04-25/77, art. 31, 005; Inwerkingtreding : 01-04-2012>
```

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster.
De hoeveelheid te presteren arbeid zoals aangeduid in het werkrooster voor een bepaald tijdvak stemt niet noodzakelijk overeen met het " normaal gemiddeld aantal uren per week ". Het werkrooster kan zodanig opgesteld zijn dat gedurende een bepaald tijdvak gemiddeld 40 uren per week gearbeid wordt terwijl het " normaal gemiddeld aantal uren per week " slechts 38 bedraagt. Door toekenning van inhaalrustdagen voorzien in het werkrooster blijft de gemiddelde wekelijkse arbeidsduur gehandhaafd. De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid.
De artikelen 9 en 10 definiëren wat begrepen wordt onder voltijdse en deeltijdse werknemer.
Onder " voltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet.
De maximale wettelijke arbeidsduur kan worden ingekort bij al dan niet algemeen verbindend verklaarde sectoriële cao, bij cao op het niveau van de onderneming, bij andere akkoorden of bij arbeidsreglement. In ondernemingen waar geen arbeidsreglement kan worden opgelegd kan de maximale wettelijke arbeidsduur worden ingekort voor een groep werknemers bij individuele overeenkomsten.
Onder " deeltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
Tenslotte wordt in artikel 11 ten behoeve van een aantal sectoren de notie vaste arbeidsregeling gedefinieerd. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal in aanmerking te nemen dagen.
Artikelen 12 tot 15
In deze artikelen worden een viertal soorten arbeidsprestaties gedefinieerd : " normale werkelijke arbeid " (artikel 12), " meerprestaties zonder inhaalrust " (artikel 13), " meerprestaties mits inhaalrust " (artikel 14) en " andere meerprestaties mits inhaalrust " (artikel 15).
Met " normale werkelijke arbeid " wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust.
Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust.
Binnen de meerprestaties die recht geven op overloon wordt een onderscheid gemaakt tussen " meerprestaties zonder inhaalrust " (b.v. dringende arbeid aan machines, arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval), en " meerprestaties mits inhaalrust " (b.v. werken aan inventarissen en balansen, voorbereidend werk of nawerk,...).
Tenslotte zijn er de " andere meerprestaties mits inhaalrust " waarvoor geen overloon verschuldigd is omdat deze deel uitmaken van een regeling van de arbeid, maar wél aanleiding geven tot inhaalrust (b.v. in het kader van ploegenarbeid).
De aangifte van de inhaalrust veronderstelt dat de in de artikelen 14 en 15 bedoelde meerprestaties onbetaald zijn en in principe niet aangegeven worden.
Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties en wel om de hierna vermelde reden.
Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever.
```

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Artikel 16
De eerste bepaling van dit artikel definieert wat moet worden begrepen onder inhaalrust. Hierbij wordt geen onderscheid gemaakt naargelang deze inhaalrust toegekend wordt ingevolge de prestaties bedoeld in artikel 14, of ingevolge prestaties bedoeld in artikel 15.
Ten behoeve van de sociale zekerheid is het irrelevant onderscheid te maken binnen de inhaalrust naargelang de aard van de prestaties : in beide gevallen betreft het immers arbeidstijd, overeenstemmende met de in artikel 14 en/of 15 omschreven prestaties, die bezoldigd is en niet ten laste kan worden genomen door de sociale zekerheid.
De inhaalrustdagen waarop de werknemer recht heeft in het kader van een vermindering van de arbeidsduur (artikel 16, 3°), worden afzonderlijk gedefinieerd aangezien zij voor de vaststelling van het loon en voor de toekenning van sociale prestaties op een specifieke wijze behandeld worden. Anders dan de in artikel 16, 2° bedoelde inhaalrust zijn zij niet sowieso bezoldigd.
De afwezigheidsdagen die toegekend worden in de bouwsector op grond van het koninklijk besluit nr. 213 van 26 september 1983 of bij een binnen het paritair comité voor het bouwbedrijf afgesloten C.A.O. - in de huidige praktijk niet zelden verkeerdelijk als " vakantiedagen " gekwalificeerd - worden voortaan gedefinieerd als " inhaalrust bouwbedrijf " (artikel 16, 2°). Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering.
In haar advies over het koninklijk besluit tot het in overeenstemming brengen van sommige koninklijke besluiten merkt de Raad van State op dat de wijzigingen ingevolge de eenvormige definiëring geen voldoende rechtsgrond vinden in artikel 39 van de wet van 26 juli 1996.
Nochtans heeft de Ministerraad met het oog op vereenvoudiging en harmonisering eertijds geopteerd de bestaande regeling inzake vrijstelling van sociale zekerheidsbijdragen te behouden, met dien verstande dat zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen.
Dit impliceert niet alleen dat bedoelde dagen eenvormig gedefinieerd worden; maar dat zij tevens in de bestaande reglementeringen gelijkgesteld worden.
Artikelen 17, 18 en 19
Voormelde artikelen definiëren wat begrepen wordt onder afwezigheid op het werk wegens jaarlijkse vakantie. Er wordt een onderscheid gemaakt tussen " wettelijke vakantie " (artikel 17), " vakantie krachtens algemeen verbindend verklaarde C.A.O. " (artikel 18) en " bijkomende vakantie " (artikel 19).
De wettelijke vakantie wordt als dusdanig gedefinieerd omwille van de verschillende betalingsbron naargelang het gaat om een arbeider of een bediende (vakantiekassen of werkgever).
Bovendien kunnen de wettelijke vakantiedagen - anders dan de aanvullende of bijkomende vakantie - in de onderscheiden reglementeringen niet beschouwd worden als een loutere afwezigheid met behoud van loon.
Zo bijvoorbeeld gelden specifieke regels wat betreft de uitputting ervan alvorens ten laste te vallen van de sociale zekerheid.
De vakantiedagen toegekend bij algemeen verbindend verklaarde C.A.O. o.b.v. van artikel 6 van de gecoördineerde wetten op de jaarlijkse vakantie worden afzonderlijk gedefinieerd in artikel 18.
Aangezien de kwalificatie van de Vacantex-vakantiedagen als conventioneel aanvullende vakantiedagen een loonkostenverhoging van ongeveer 1 % zou betekenen, werd eertijds geopteerd de bestaande regeling te behouden.
De in artikel 19 gedefinieerde vakantie wordt aangeduid met de notie " bijkomende vakantie " om verwarring te vermijden met de notie " aanvullende vakantie voor jeugdige werknemers " zoals omschreven in de gecoördineerde wetten op de jaarlijkse vakantie. Er wordt geen onderscheid gemaakt naargelang deze vakantie toegekend wordt bij C.A.O. al dan niet afgesloten in een paritair orgaan.
Artikelen 20, 21 en 22
In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden : " de feestdag tijdens de arbeidsovereenkomst " (artikel 20, 1°), " de vervangingsdag van een feestdag " (artikel 21), " de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " (artikel 22) en " de feestdag na beëindiging van de arbeidsovereenkomst " (artikel 20, 2°).
De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust. Voor deze dagen worden geen uitkeringen toegekend.
De " feestdag na beëindiging van de arbeidsovereenkomst " en de " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " betreffen twee bijzondere types van dagen die ten behoeve van de sociale zekerheid onderscheiden worden van overige feestdagen en vervangingsdagen.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### rsz-dmfa-working-time-codification p-65da66fa58cbab6683f4e04a (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
De prestatiecode 14 geldt voor arbeiders en bedienden. Bedienden krijgen voor deze dagen een vakantiegeld bij activiteitsaanvang of -hervatting van hun werkgever. Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds.
CODE 15
flexivakantiedagen
Gezien het eigen specifieke systeem van vakantiegeld is de gewone prestatiecode die met vakantie te maken heeft (2) niet toepasselijk voor de flexi-jobwerknemers. Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11). De flexivakantiedagen moeten dan ook aangegeven worden met deze aparte prestatiecode.
CODE 16 (vanaf 1 januari 2025)
Binnen de 12 maanden opgenomen overgedragen vakantiedagen
Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar, gedekt door enkel vakantiegeld uitbetaald op het einde van het vakantiejaar of door de vakantiecheque, in het geval de vakantie bijvoorbeeld wegens ziekte of arbeidsongeschiktheid niet opgenomen kan worden tijdens het vakantiejaar zelf (enkel vakantieregeling privé-sector). De prestatiecode 16 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 17 (vanaf 1 januari 2026)
Tijdens de periode van 13 tot 24 maanden opgenomen overgedragen vakantiedagen
Deze prestatiecode staat voor de opname van de eventueel resterende overgedragen vakantiedagen vanaf de 13de maand tot en met de 24ste maand na het vakantiejaar; de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast (enkel vakantieregeling privé-sector). De prestatiecode 17 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 20
inhaalrust in het kader van arbeidsduurvermindering
Onder deze code plaatst u de opgenomen inhaalrustdagen die kaderen in een systeem waarbij een vermindering van de arbeidstijd verwezenlijkt wordt door de toekenning van compensatiedagen die niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon. Deze techniek houdt in dat het uurloon dat aangegeven wordt, eigenlijk een langere periode dekt dan louter dat uur. De werknemer creëert immers een aan de arbeidsduurvermindering overeenkomstige periode van niet-betaalde recuperatie.
Samengevat kan men dus twee verschillende systemen gebruiken om via recuperatiedagen een arbeidsduurvermindering in te voeren:
enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;
anderzijds het systeem waarbij de recuperatiedag niet betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies.
Het is voor dit systeem van recuperatie in het kader van een arbeidsduurvermindering waarbij de recuperatiedag niet betaald wordt op het moment dat hij wordt opgenomen, dat tevens het percentage bezoldiging op jaarbasis moet worden vermeld.
Let op: enkel de dagen die werkelijk werden opgenomen in de loop van het kwartaal mogen onder deze code worden aangegeven.
De inhaalrust die wel degelijk betaald wordt op het moment dat de inhaalrust genomen wordt, geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is.
CODE 21
```

### rsz-dmfa-working-time-codification p-fd695a8eae795d1f432dd1c3 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Codering van de arbeidstijdgegevens
```

### rsz-dmfa-working-time-codification p-d5e68ef60a65925295f74e91 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Inhoudstafel
Manier van aangeven van de prestaties van de werknemers
Codering van de arbeidstijdgegevens
Alle arbeidstijdgegevens worden voor de aangifte gegroepeerd in codes. Dat betekent dat u niet elke component uit de code apart moet aangeven, maar dat u deze componenten moet samenvoegen en aangeven onder de voorgeschreven code. Hierbij wordt nogmaals herhaald dat het essentieel is dat de prestaties (net als de lonen die erop betrekking hebben) opgesplitst worden per tewerkstellingslijn.
Op die manier hebben alle sectoren van sociale zekerheid voldoende gegevens om hun opdracht te vervullen. Enkel waar er zich in de loop van een kwartaal een sociaal risico voordoet moeten bijkomende gegevens worden doorgestuurd, via de aangifte van een sociaal risico. Verder is het belangrijk te weten dat een bepaalde dag of periode slechts één keer wordt aangegeven. U kan dus nooit een bepaalde dag onder meer dan één code plaatsen.
De codes zijn opgedeeld in "gewone codes" en " indicatieve codes". Voor de gewone codes is de werkgever de authentieke bron: enkel hij kan aanduiden om welk soort arbeidstijdgegeven het gaat. Met de indicatieve codes duidt men bepaalde toestanden aan, waarvoor de werkgever wel de authentieke bron is voor het aantal dagen of uren afwezigheid, maar meestal niet voor de kwalificatie ervan. Zo kan een werkgever enkel aanduiden dat het gaat om een dag waarop er zich een situatie van tijdelijke werkloosheid heeft voorgedaan. Hij weet echter niet altijd zeker of die dag ook effectief zal worden vergoed. Het gebruik van indicatieve codes laat toe dat de verschillende instellingen van sociale zekerheid die bepaalde dag kunnen terugvinden in de aangifte. Ze zijn daarnaast ook van belang in het kader van de bijdrageverminderingen.
Om de bespreking van de codes niet te verzwaren wordt bij de codes steeds gesproken van de aangifte van dagen. Het zal duidelijk zijn dat voor de werknemers voor wie zowel dagen als uren moeten worden aangegeven (o.a. deeltijdse werknemers), per code ook het aantal uren moet worden meegedeeld.
Een aantal prestatiecodes die alleen gelden voor de overheid worden uitgelegd bij de bespreking van Capelo
Gewone codes
CODE 1
normale werkelijke arbeid (ook aangepaste arbeid met loonverlies);
meerprestaties zonder inhaalrust;
inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering (zie echter code 20 voor inhaalrust met het systeem van verhoogd uurloon);
arbeidsongeschiktheid met gewaarborgd loon 1ste week of gewaarborgd maandloon;
periode van opzegtermijn of periode gedekt door de verbrekingsvergoeding of de inschakelingsvergoeding;
kort verzuim;
dwingende reden met behoud van loon;
afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid;
gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid;
technische stoornis in de onderneming;
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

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

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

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

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### rsz-dmfa-working-time-codification p-a43dfaf5965ebda9f0d42810 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
de dagen staking/lock-out
Onder deze code plaatst u de dagen van staking waaraan de werknemer heeft deelgenomen en de dagen waarop de werknemer van het werk afwezig was ingevolge een lock-out. Indien er sprake is van tijdelijke werkloosheid voor volledige dagen ingevolge een staking waaraan de werknemers niet hebben deelgenomen, worden die dagen aangegeven onder de indicatieve code voor tijdelijke werkloosheid.
CODE 22
syndicale opdracht
Onder deze code plaatst u de dagen van syndicale opdracht, waarvoor u geen loon heeft uitbetaald. Heeft u voor deze periode wel een loon betaald, dan plaatst u ze onder code 1.
CODE 24
verlof om dwingende redenen zonder behoud van loon
Het gaat hier om afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis van de arbeidsovereenkomstenwet van 3 juli 1978, wegens een niet voorziene gebeurtenis die losstaat van het werk. Dit omvat onder andere het zorgverlof.
Voor de contractuelen in het federaal openbaar ambt gaat het om 5 dagen onbetaald zorgverlof en maximum 10 dagen verlof om dwingende redenen.
De werkgevers van onthaalouders moeten deze code gebruiken voor de maximum 20 onbezoldigde vakantiedagen en de wettelijke feestdagen zonder opvang van kinderen.
CODE 25
schorsing van de arbeidsovereenkomst voor het vervullen van burgerplichten zonder behoud van loon voor de afwezigheden bovenop de door de werkgever te betalen afwezigheden (zoals oproeping als getuige voor de rechtbank, uitoefening van het ambt van bijzitter in een stembureau, …)
afwezigheden op het werk van werknemers in de openbare sector voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing
afwezigheden op het werk van werknemers van het vrij gesubsidieerd onderwijs voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing.
Ook hier gaat het uitsluitend om de dagen waarvoor u geen loon uitbetaalt.
CODE 26
militieverplichtingen
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens militieverplichtingen.
CODE 30
verlof zonder wedde;
```

### wellbeing-at-work-code-2017 p-62176f84d4d93e814357c1a1 (cited by lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Art. X.3-11.[1 Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, e), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 18 jaar oud;
2� deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
4� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.]1
----------
(1)<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-016aa41f3613553dd0a09e31 (cited by lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Art. X.3-11/1. [1 � 1. De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2, 1�, e).
� 2. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :
1� de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;
2� de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van deze toestellen voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 3. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :
1� het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;
2� de bedieningsorganen van het toestel zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van dit toestel voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 4. Voor de toepassing van dit artikel wordt verstaan onder :
1� platformtruck: een transportwerktuig waarbij de last op een vast platform of op een andere niet-hefbare inrichting wordt vervoerd;
2� transpallet : een pallettruck, d.w.z. een toestel dat de last op een hoogte heft die juist voldoende is om deze last vrij te kunnen vervoeren en die uitgerust is met een gesteunde vork voor het vervoer van palletten.]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK V. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-ebfe48db-89f9-4599-bfdc-b71b168c6271)

```text
Art. X.3-12. � 1. De werkgever zorgt voor passend gezondheidstoezicht op de jongeren op het werk, overeenkomstig de bepalingen van boek I, titel 4 en staat in voor de kosten ervan.
� 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27 :
1� de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leeftijd van 18 jaar nog niet bereikt hebben;
2� de jongeren op het werk die nachtarbeid verrichten;
3� de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de agentia en proc�d�s of tewerkgesteld worden aan de werkzaamheden of op de plaatsen waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheidsboordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
� 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studenten bedoeld in artikel X.3-2, 1�, d) betreft, in werking op de datum bepaald door de Koning.
TITEL 4. - STAGIAIRS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-46c0052a3dd4d3e67ad3d1b2 (context by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-33.� 1. Op grond van de resultaten van de periodieke gezondheidsbeoordeling, en wanneer de gezondheidstoestand van de werknemer dit vereist, stelt de [1 preventieadviseur-arbeidsarts]1 aan de werkgever alle gepaste individuele en collectieve preventie- of beschermingsmaatregelen voor.
� 2. Die maatregelen kunnen er in bestaan :
1� de duur, intensiteit of frequentie van de blootstelling aan dergelijke agentia of belasting te verminderen;
2� een herinrichting of aanpassing van de werkpost of activiteit en/of de werkmethodes en/of de arbeidsomstandigheden voor te stellen;
3� vorming of informatie te verstrekken over de algemene preventie- en beschermingsmaatregelen die moeten worden toegepast;
4� de gezondheid te beoordelen van alle werknemers die een analoge blootstelling hebben ondergaan of die werden tewerkgesteld aan gelijkaardige activiteiten;
5� de risicoanalyse opnieuw uit te voeren met betrekking tot de specifieke risico's van de werkpost of activiteit, inzonderheid bij toepassing van een nieuwe techniek, het gebruik van een nieuw product of de verhoging van het werkritme;
6� de betrokken werknemer niet meer bloot te stellen aan een agens of belasting bedoeld in artikel I.4-1, � 2, 3� of de werknemer tijdelijk over te plaatsen van zijn werkpost of de uitgeoefende activiteit.
De maatregelen betreffende elke individuele werknemer worden genomen overeenkomstig de bepalingen van hoofdstuk V van deze titel die de beslissingen van de [1 preventieadviseur-arbeidsarts]1 regelen.
De collectieve maatregelen die genomen zijn worden ter kennis gebracht van het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Onderzoek bij werkhervatting [1 ...]1
----------
(1)<KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-32946baade452e2bca4537df (cited by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-34.Na minstens vier opeenvolgende weken afwezigheid wegens om het even welke ziekte, aandoening of ongeval of wegens bevalling, worden de werknemers tewerkgesteld aan een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico verplicht aan een onderzoek bij werkhervatting onderworpen. Mits toestemming van de werknemer kan de [1 preventieadviseur-arbeidsarts]1 overleg plegen met de behandelende arts en/of de adviserend [1 arts]1.
Op verzoek van de werknemer of wanneer de [1 preventieadviseur-arbeidsarts]1 het nodig oordeelt wegens de aard van de ziekte, de aandoening of het ongeval, kan het onderzoek bij werkhervatting plaatsvinden na een afwezigheid van kortere duur.
Dit onderzoek gebeurt ten vroegste op de dag waarop het werk of de dienst wordt hernomen en ten laatste op de tiende werkdag daarna.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-c198baaab7a8d2f41c387fd3 (cited by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-35.Het onderzoek bij werkhervatting moet de [1 preventieadviseur-arbeidsarts]1 in staat stellen na te gaan of de werknemer nog steeds geschikt is voor de werkpost die hij voordien bezette of de activiteit die hij voordien uitoefende, en in geval van ongeschiktheid, de in artikel I.4-33 bedoelde gepaste preventie- of beschermingsmaatregelen te nemen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3/1. [1 Preventie van uitval]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-a198063b42da57dc35ba171e (context by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-36.[1 � 1. De werknemer die dreigt arbeidsongeschikt te worden door gezondheidsproblemen, kan aan de werkgever vragen om na te gaan of een aanpassing van zijn werkpost en/of aangepast of ander werk mogelijk zijn.
� 2. De werkgever kan hierover indien nodig het advies vragen van de preventieadviseur-arbeidsarts, de preventieadviseur-ergonoom, de preventieadviseur psychosociale aspecten, de preventieadviseur arbeidsveiligheid of de preventieadviseur arbeidshygiene.
� 3. De werkgever informeert de werknemer zo snel mogelijk over het gevolg dat hij aan deze vraag geeft, of over het feit dat hij niet kan ingaan op deze vraag.]1
----------
(1)<KB 2025-12-17/05, art. 4, 032; Inwerkingtreding : 01-01-2026>
Afdeling 4. - Spontane raadpleging
```

