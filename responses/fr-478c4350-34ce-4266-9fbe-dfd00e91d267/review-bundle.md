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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 }
]
```

## lk-22b34796-4318-404c-a5fb-31834c94cec4

- inputSha256: `6a5f2f4a908a6c7e96bb10fc6a8f928e1dcf14c1b37ab107b99ee169ff1b87a1`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-9c870695c216e9a8f05b3be6 (cited), flemish-soil-decree-2006/p-040af99ade28440742236ad6 (cited), flemish-soil-decree-2006/p-7272f128589dc8e07b0445f3 (context), flemish-soil-decree-2006/p-fc73c9266de8d92c73dd1553 (context), flemish-vlarebo-2007/p-d8387e0db2304f7b2e170da4 (context), flemish-vlarebo-2007/p-76be2f9b6b5921836e87a65a (cited), flemish-vlarebo-2007/p-977b991269fdb33a9884f033 (context), flemish-soil-decree-2006/p-8b26fc459ce7cdc5cd230500 (context), flemish-soil-decree-2006/p-03bcf20b7265bf527b3f20c2 (cited), flemish-soil-decree-2006/p-77c250263c1fb2133e3aa4f5 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b34796-4318-404c-a5fb-31834c94cec4","kind":"deadline","title":"Soil Decree art. 5, § 2, third paragraph (version from 8 January 2016): OVAM delivers a requested soil certificate within fourteen days after receiving the admissible request, or within sixty days if the land is included in the land information register","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-040af99ade28440742236ad6","versionId":"1280392","versionStart":"2016-01-08","quote":"De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-040af99ade28440742236ad6","versionId":"1280392","versionStart":"2016-01-08","quote":"Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-9c870695c216e9a8f05b3be6","versionId":"1280392","versionStart":"2016-01-08","quote":"§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-76be2f9b6b5921836e87a65a","versionId":"1277547","versionStart":"2016-02-01","quote":"stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-03bcf20b7265bf527b3f20c2","versionId":"1248635","versionStart":"2015-01-01","quote":"§ 1. Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."}],"actor":{"text":"OVAM; the applicant, such as a construction company that transfers land and must have the certificate before it concludes the agreement, depends on the term.","evidenceIds":["e1","e5"]},"action":{"text":"Delivers the requested soil certificate (bodemattest).","evidenceIds":["e1"]},"conditions":[{"text":"An admissible (ontvankelijk) request was received.","evidenceIds":["e1"]},{"text":"For the longer term: the request concerns land that is included in the land information register (grondeninformatieregister) that OVAM keeps.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If OVAM declares the request inadmissible, it sends that decision with the reason within fourteen days after receipt (VLAREBO art. 18); the delivery term then does not run on that request.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Fourteen days after receipt of the admissible request.","evidenceIds":["e1"]},{"text":"Sixty days after receipt of the admissible request if the land is included in the land information register.","evidenceIds":["e2"]},{"text":"The term expires at midnight of its last day; if that day is a Saturday, Sunday or legal holiday, it expires on the next working day (art. 4, § 1).","evidenceIds":["e6"]}],"quantities":[{"text":"14 days; 60 days for land in the land information register.","evidenceIds":["e1","e2"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 5 is quoted in Codex version 1280392 (from 8 January 2016), without an end date and without an archived future version. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The text sets no consequence for late delivery and gives no tacit certificate; whether a late certificate has any effect for the transferor is unknown.","How the request is made is in VLAREBO art. 17 (version from 1 January 2026: Vastgoedinformatieplatform, or an application form filed with the Vlaams Datanutsbedrijf), held in lk-7016b71a-2f4a-42a2-af92-000000000001 and -000000000002. When a request filed through that platform counts as received by OVAM was not found and is unknown.","The duty to request the certificate and disclose it before the agreement is a separate rule, held in lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5. OVAM also issues certificates of its own motion when land enters the register (first and second paragraphs); that is not recorded here.","Planning use: an applicant who does not know whether the land is in the register should count on sixty days. That is advice drawn from the text, not a rule in it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-24e72833-1ef7-458a-961e-2fd2b04a6753

- inputSha256: `2ec28125e9fee51b1edba756dbe4dec6bbf986d5911ae1a3420451398a6403c9`
- dependencyDigests: `{"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717": "359d0aff9d6530b6acdfe1cb954c9e66a4e2192df798495dcf3880b70d468575", "lk-f2ccf404-3331-4d71-bf3f-8a85a503de04": "0595fdfda73e3ea6628e07799536830de7d15e9f03da43acfad5818bc84b4d33", "lk-f6406e26-57ed-4de7-9fb6-701c9707a02f": "4e258d2d4eaa7eb07f9a58b389634d9c71c22d23db502f1ad9c1c9d813480819"}`
- passages: flemish-soil-decree-2006/p-00f315c45b74f019ecac6e33 (context), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (cited), flemish-soil-decree-2006/p-c906e22c66b096a7057ac557 (context), flemish-soil-decree-2006/p-c548b93771d98526c76d439c (context), flemish-soil-decree-2006/p-538201fd0ff013232e300e21 (cited), flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (cited), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24e72833-1ef7-458a-961e-2fd2b04a6753","kind":"financial","title":"Soil Decree art. 16, § 3 (version from 23 February 2017): the liability that a person meeting the conditions of art. 12, § 1 or § 2 may incur under rules based on mere ownership or mere custody of the land is limited to the costs needed to prevent the soil contamination from spreading further or posing an immediate danger","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-935bc585d513ad41f4d0e95d","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-538201fd0ff013232e300e21","versionId":"1256766","versionStart":"2017-02-23","quote":"de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."}],"actor":{"text":"A person that meets the conditions of art. 12, § 1 (operator or user) or § 2 (owner), for example a construction company that bought or rents a yard with contamination it did not cause.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Its liability for the costs and further damage of art. 16, § 1 is limited to the amount of the costs needed to prevent the soil contamination from spreading further or posing an immediate danger.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The liability rests on rules that attach it to the mere ownership or the mere custody (bewaking) of the land.","evidenceIds":["e1"]},{"text":"Operator or user (art. 12, § 1), cumulatively: it did not cause the contamination itself, and the contamination arose before it became operator (or user) on the land.","evidenceIds":["e3","e4","e5"]},{"text":"Owner (art. 12, § 2), cumulatively: it did not cause the contamination itself, the contamination arose before it became owner, and it did not know and ought not to have known of it when it became owner.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"No fixed amount: the cap is the cost needed to prevent further spread or an immediate danger.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 16 is quoted in Codex version 1256766 (from 23 February 2017), without an end date and without an archived future version. Art. 12 is quoted in Codex version 1248586 (from 1 January 2015, publisher end 2999-12-31, a placeholder); its archived future version (Codex 1429110, commencement unknown) keeps §§ 1 and 2 and drops the text of § 4. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The words 'op basis van voor dit decreet van toepassing zijnde regels' are ambiguous: they can mean rules that applied before this decree or rules that apply for the purposes of it. The record follows the text without choosing; the rules themselves are not named in the article.","The cap does not protect the person who caused the contamination or the operator liable under art. 16, §§ 1 and 2 (held in lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360), nor does the text extend it to liability on another basis such as fault or contract.","Whether the person needs an exemption decision of OVAM under art. 12 for the cap, or only has to meet the conditions, is not stated; the text says only that the person meets them. The effect of art. 12, § 3 (legal predecessor) on the cap is not stated either. Both are unknown.","For historical soil contamination the parallel cap is in art. 25, § 2 (lk-b935c1f8-2ae2-4188-924a-8a8362fdb714).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","evidenceIds":["e1","e3","e4"],"note":"The cap uses the conditions of art. 12, § 1 for the operator."},{"type":"DEPENDS_ON","target":"lk-f6406e26-57ed-4de7-9fb6-701c9707a02f","evidenceIds":["e1","e5"],"note":"Art. 12, § 1, third paragraph applies those conditions to the user."},{"type":"DEPENDS_ON","target":"lk-f2ccf404-3331-4d71-bf3f-8a85a503de04","evidenceIds":["e1","e6","e7","e8"],"note":"The cap uses the conditions of art. 12, § 2 for the owner."}]}
```

## lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca

- inputSha256: `c80dcd799665d04d0cba2bc2fabddc34d008eaec5a515948ddb88df35202fef8`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-c2d83af380b473adbdce9e1b (context), flemish-soil-decree-2006/p-a1bdb74b29f6bbe800841cdb (cited), flemish-soil-decree-2006/p-aefb6bd43d8fda833c42ed90 (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (context), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (cited), flemish-soil-decree-2006/p-95fbebc445e1413100c5fa0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca","kind":"deadline","title":"Soil Decree art. 63, § 3, first and second sentences (version from 14 February 2009): if the contamination cannot be treated within the 180 days of a limited soil remediation project, the client of the remediation works may ask OVAM for one 180-day extension of the conformity certificate, by a reasoned request filed at the latest thirty days before the end of the 180 days, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-a1bdb74b29f6bbe800841cdb","versionId":"1124457","versionStart":"2009-02-14","quote":"§ 3. Als tijdens de uitvoering van de bodemsaneringswerken in het kader van een conformverklaard beperkt bodemsaneringsproject blijkt dat de bodemverontreiniging niet binnen de termijn van honderdtachtig dagen, vermeld in artikel 56, kan behandeld worden, kan de opdrachtgever van de bodemsaneringswerken een eenmalige verlenging van het conformiteitsattest voor het beperkt bodemsaneringsproject voor een termijn van honderdtachtig dagen aanvragen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-a1bdb74b29f6bbe800841cdb","versionId":"1124457","versionStart":"2009-02-14","quote":"De gemotiveerde aanvraag tot verlenging moet, op straffe van onontvankelijkheid, uiterlijk dertig dagen voor het einde van de termijn van honderdtachtig dagen bij de OVAM worden ingediend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-c13248e9a4fbf00dc1a55fb1","versionId":"1124455","versionStart":"2009-02-14","quote":"kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld"}],"actor":{"text":"The client (opdrachtgever) of the soil remediation works; the remediation contractor is not named as the applicant.","evidenceIds":["e1"]},"action":{"text":"May ask OVAM once for an extension of the conformity certificate of the limited soil remediation project for a term of 180 days, by a reasoned request.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works are carried out under a limited soil remediation project (beperkt bodemsaneringsproject, art. 56) that was declared conform.","evidenceIds":["e1","e3"]},{"text":"During the works it appears that the contamination cannot be treated within the 180 days referred to in art. 56.","evidenceIds":["e1"]}],"timing":[{"text":"The request is filed with OVAM at the latest thirty days before the end of the 180 days, on pain of inadmissibility.","evidenceIds":["e2"]}],"quantities":[{"text":"One extension, of 180 days.","evidenceIds":["e1"]},{"text":"Filing limit: 30 days before the end of the 180 days.","evidenceIds":["e2"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 63 is quoted in Codex version 1124457 (from 14 February 2009), without an end date and without an archived future version. Art. 57 (procedure for the limited project) changes on 6 December 2026; art. 63 does not. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The starting day of the 180 days is not stated in arts. 56 or 63 and was not found in the VLAREBO articles on the limited project that were read (arts. 90 to 96); it may follow from the conformity certificate (art. 62 refers to the term in the certificate). It is unknown here, so the last filing day must not be calculated without it.","Construction relevance: the request is the client's, but a remediation contractor that sees that the 180 days will not suffice depends on it being filed in time; art. 62 ties the works to the conditions and term in the conformity certificate.","Negative scenario: a request filed fewer than thirty days before the end of the 180 days is inadmissible. The article does not say what then happens to the unfinished works; that is unknown. A second extension is not provided for ('eenmalige verlenging').","OVAM's own decision term is a separate rule, held in lk-546e1012-f874-4628-b541-397f8d810d3e.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98

- inputSha256: `8cdb985275624b54f51dbcb833cdceefbddd89c218e288abc4fa30f1dc917091`
- dependencyDigests: `{"lk-df599afe-dc3c-4d02-bbcd-d88683037285": "560d56625b8addb9bbbad635fe99af2fb7b0860aa700f6b89d4b0db3e614e8d3"}`
- passages: flemish-heritage-government-decree-2014/p-65e93c7f5b1092360d61f2f0 (cited), flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (cited), flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (context), flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context), flemish-heritage-government-decree-2014/p-5d959453f7cab7b537f9c2e0 (context), flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (cited), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98","kind":"deadline","title":"Flemish heritage government decree art. 11.4.9, first and second paragraphs (version from 15 December 2020): if the phase dossier of a multi-year heritage premium agreement is filed together with the application for the heritage authorisation, the thirty-day decision term for the authorisation is extended to the date of the heritage agency's decision on that dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09e529ee3ec0e2e28b53ae70","versionId":"1413767","versionStart":"2020-12-15","quote":"Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09e529ee3ec0e2e28b53ae70","versionId":"1413767","versionStart":"2020-12-15","quote":"In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09e529ee3ec0e2e28b53ae70","versionId":"1413767","versionStart":"2020-12-15","quote":"Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-65e93c7f5b1092360d61f2f0","versionId":"1413766","versionStart":"2020-12-15","quote":"Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"}],"actor":{"text":"The premium beneficiary (premienemer, the client that commissions and pays for the works) that files both together; its contractor waits for the authorisation.","evidenceIds":["e1","e7"]},"action":{"text":"Cannot count on a decision on the authorisation within the ordinary thirty days: that decision term is extended to the date of the decision on the phase dossier.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The dossier for a phase under a multi-year premium agreement (art. 11.4.8), which must be filed before the works or services of that phase start, is filed at the same time as the application for the authorisation of the planned acts.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Without the combined filing the ordinary term applies: a decision within thirty days, counted from the day after the complete application was filed, failing which the authorisation is deemed approved (art. 6.3.5, first and second paragraphs).","evidenceIds":["e5","e6"]}],"timing":[{"text":"The extended term ends on the date of the decision referred to in the fourth paragraph, in which the agency communicates its agreement with the dossier, where applicable together with its decision on the authorisation.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Ordinary term displaced: 30 days. The extended term has no number of days.","evidenceIds":["e2","e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.4.9 is quoted in Codex version 1413767 (from 15 December 2020), art. 11.4.8 in version 1413766 (same date) and art. 6.3.5 in version 1278832 (from 1 January 2016), all without an end date; no future versions are archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Art. 6.3.5, second paragraph gives a tacit approval if no decision is taken within the term of the first paragraph. Because that term is extended, no tacit approval after thirty days can be assumed for a combined application; this is an inference, the article does not mention tacit approval.","The fourth paragraph mentions only the agency's agreement. What ends the extended term if the agency does not agree, asks for changes (art. 11.4.8, second paragraph) or does not decide is not stated and is unknown.","The agency sends a copy to the recognised heritage municipality within five days where applicable (third paragraph). Whether the extension also applies to a decision that the municipality must take on the authorisation is not stated; the parallel rule for the premium via call (art. 11.2.29) speaks expressly of the term of the agency.","Combining is optional (kan). Filing separately keeps the ordinary term for the authorisation, but the works of the phase still may not start before the dossier has been filed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-df599afe-dc3c-4d02-bbcd-d88683037285","evidenceIds":["e4","e1"],"note":"The phase dossier filed together with the application is the one required by art. 11.4.8."}]}
```

## lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360

- inputSha256: `4bebf697ea215dda4d923174129a07bb6c00ea0add9597e9615b9c3ccc0b9696`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-c548b93771d98526c76d439c (context), flemish-soil-decree-2006/p-538201fd0ff013232e300e21 (cited), flemish-soil-decree-2006/p-00f315c45b74f019ecac6e33 (cited), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360","kind":"obligation","title":"Soil Decree art. 16, §§ 1 and 2 (version from 23 February 2017): whoever caused soil contamination is liable for the costs made under the decree for the descriptive soil investigation, the remediation and the other measures of chapter VI and for damage caused by them; if the emission came from a permit- or notification-bound installation or activity, the operator is liable instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-538201fd0ff013232e300e21","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-00f315c45b74f019ecac6e33","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;"},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."}],"actor":{"text":"Whoever caused the soil contamination (any person, so also a contractor whose works or spill caused it); where the emission comes from a permit- or notification-bound installation or activity, the operator (exploitant) of it.","evidenceIds":["e1","e2"]},"action":{"text":"Is liable for the costs made in accordance with the decree for the descriptive soil investigation, the soil remediation and the other measures referred to in chapter VI, and for the damage caused by those activities or measures.","evidenceIds":["e1"]},"conditions":[{"text":"The person caused the soil contamination (§ 1), or is the operator of the installation or activity from which the emission that brought about the contamination came (§ 2). An emission is any introduction by people of polluting factors into the air, the soil or the water.","evidenceIds":["e1","e2","e3"]},{"text":"For § 2 the installation or activity is subject to a permit or notification under title V of the decree of 5 April 1995 (DABM). In that title the operator is the natural or legal person that operates a classified installation or for whose account it is operated.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"§ 2 displaces § 1 (echter): where the emission comes from such an installation or activity, the operator is the person liable.","evidenceIds":["e2"]},{"text":"Historical soil contamination: liability follows the rules that applied before 29 October 1995 (art. 25, § 1; held in lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa).","evidenceIds":["e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 16 is quoted in Codex version 1256766 (from 23 February 2017), without an end date and without an archived future version; earlier versions are not archived. The DABM definition is quoted in the archived text from 3 November 2026. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Cost liability is not the same as the duty to remediate: arts. 11 and 12 name the operator, user or owner of the land where the contamination arose. Art. 13 lets the person who had to remediate recover the costs from the person liable under art. 16, and art. 82 does the same for costs of measures after an incident (schadegeval). These recourse rules are not recorded here.","The text of § 1 names no fault condition. Whether a defence such as force majeure, an act of a third party or an instruction of the client applies is not stated in the articles read and is unknown.","Whether a contractor working on a client's land is itself the operator of a classified installation or activity there depends on the classification list and the facts and is unknown here. If the client is the operator, § 2 points to the client; whether the contractor who actually caused the emission then remains liable under other law was not determined (art. 18 keeps other rights intact).","Joint and several liability of several liable persons (art. 17) and the cap for a mere owner or keeper (lk-24e72833-1ef7-458a-961e-2fd2b04a6753) are separate rules. For mixed contamination, art. 27 decides whether the regime for new or historical contamination applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-381c19f8-e092-4d90-8f78-8058529949c4

- inputSha256: `e91715b1fd924ad97919fc1c06cc8664cfe88df2d1d1ed6553071b27b73430f9`
- dependencyDigests: `{"lk-402c77ca-843a-4040-b596-d185230b7f84": "555432518f942c88078a9000d8c99bec9103449cab6c551c890e9a8b4063f87a"}`
- passages: flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-government-decree-2014/p-108654efafecca40f6170072 (cited), flemish-heritage-government-decree-2014/p-7b4cc0b156fd1fcdc9231c0c (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (cited), flemish-heritage-government-decree-2014/p-fa7930ebf302f7fb387f19dc (context), flemish-heritage-government-decree-2014/p-f3dc37ed3fdd344be97f3b91 (cited), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (cited), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (context), flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (context), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (cited), flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (context), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (cited), flemish-heritage-decree-2013/p-100455ed9a8bc7a3a0d9da3e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-381c19f8-e092-4d90-8f78-8058529949c4","kind":"exception","title":"Flemish heritage government decree art. 6.1.4 (version from 1 January 2015) with art. 2, 24° (version from 1 January 2025): no heritage authorisation is required for regular maintenance of protected property, meaning preventive and periodic maintenance that replaces or changes no material or execution technique and has no negative impact on the heritage value and no impact on the soil","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-108654efafecca40f6170072","versionId":"1255254","versionStart":"2015-01-01","quote":"Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6ead9b535dee7b476e253736","versionId":"1497978","versionStart":"2025-01-01","quote":"In dit besluit wordt verstaan onder:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"3° regulier onderhoud uit te oefenen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-195bf4a666d85a9101e82877","versionId":"1507131","versionStart":"2026-04-01","quote":"15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-17d70a887ea9bba5ba202708","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap"}],"actor":{"text":"Whoever carries out regular maintenance on protected property: the rights holder or user, who must maintain it, or the contractor (uitvoerder) working for them.","evidenceIds":["e1","e4","e5"]},"action":{"text":"May carry out that maintenance without the heritage authorisation (toelating).","evidenceIds":["e1"]},"conditions":[{"text":"The property is protected property: a protected archaeological site, monument, cultural-historical landscape or townscape or village view.","evidenceIds":["e1","e6"]},{"text":"The works are regular maintenance, cumulatively: preventive and periodic maintenance works; aimed at keeping the property in good condition durably; involving no replacement or change of material and execution technique; without negative impact on the heritage value; and without impact on the soil.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Work outside the definition cannot rely on this exemption. For example, on protected monuments the removal, replacement or change of historical materials and treatments to clean, repair, preserve or protect them are listed as acts that need authorisation (art. 6.2.4, first paragraph, 3°).","evidenceIds":["e2","e7"]},{"text":"The exemption concerns the heritage authorisation only; where an environmental permit for urban-planning acts is required, the heritage agency advises within that permit procedure (Heritage Decree art. 6.4.4, § 2).","evidenceIds":["e1","e8"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 6.1.4 is quoted in Codex version 1255254 (from 1 January 2015) and art. 2 in version 1497978 (from 1 January 2025), both without an end date; no future versions are archived. Earlier versions of the definition are not archived, so for works before 1 January 2025 the definition was not verified. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","'Geen vervanging of wijziging van materiaal en uitvoeringstechniek' is read as excluding a replacement or change of either; the text joins the two with 'en' and does not settle works that change only one of them.","Where the line runs between regular maintenance and the treatments of art. 6.2.4, 3° (for example cleaning a façade) is not settled by the text; no guidance was read. In doubt this record does not support starting without asking the agency or the recognised heritage municipality.","Not determined: whether the exemption also removes the notification for works in protected townscapes (arts. 6.2.5 and 6.3.12), since art. 6.1.4 speaks only of an authorisation; and how it relates to a list of acts in an individual protection decision (art. 6.2.1).","Separate exemptions exist for acts listed in an approved management plan (art. 6.2.2) and for immediate consolidation and safeguarding in an emergency and acts ordered in a warning or notice (art. 6.1.3). The other listed acts of art. 6.2.4, 3° to 5°, are not recorded elsewhere as far as found; lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e covers points 1° and 2°.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEFINES","target":"lk-402c77ca-843a-4040-b596-d185230b7f84","evidenceIds":["e3","e2","e4"],"note":"Art. 2, 24° defines the 'regulier onderhoud' that art. 6.1.1, 3° requires of the rights holder and user."}],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Flemish heritage government decree art. 6.2.4, first paragraph, 3° to 5° (acts on protected monuments that may not start without authorisation)","sourceId":"flemish-heritage-government-decree-2014","evidenceIds":["e1","e7"],"note":"No proposition records these points yet."}]}
```

## lk-546e1012-f874-4628-b541-397f8d810d3e

- inputSha256: `9d930c62a0cd5657da24f6796507691b9000bf373483aca7408a123525e0d605`
- dependencyDigests: `{"lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca": "c80dcd799665d04d0cba2bc2fabddc34d008eaec5a515948ddb88df35202fef8"}`
- passages: flemish-soil-decree-2006/p-c2d83af380b473adbdce9e1b (context), flemish-soil-decree-2006/p-a1bdb74b29f6bbe800841cdb (cited), flemish-soil-decree-2006/p-aefb6bd43d8fda833c42ed90 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-546e1012-f874-4628-b541-397f8d810d3e","kind":"deadline","title":"Soil Decree art. 63, § 3, last sentence (version from 14 February 2009): OVAM decides on the requested one-time 180-day extension of the conformity certificate of a limited soil remediation project at the latest thirty days after receipt of the request","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-a1bdb74b29f6bbe800841cdb","versionId":"1124457","versionStart":"2009-02-14","quote":"Uiterlijk dertig dagen na ontvangst van de aanvraag, spreekt de OVAM zich uit over de verlenging."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-a1bdb74b29f6bbe800841cdb","versionId":"1124457","versionStart":"2009-02-14","quote":"kan de opdrachtgever van de bodemsaneringswerken een eenmalige verlenging van het conformiteitsattest voor het beperkt bodemsaneringsproject voor een termijn van honderdtachtig dagen aanvragen."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."}],"actor":{"text":"OVAM; the client (opdrachtgever) of the remediation works that filed the request awaits the decision.","evidenceIds":["e1","e2"]},"action":{"text":"Decides on the extension of the conformity certificate.","evidenceIds":["e1"]},"conditions":[{"text":"The client of the works has requested the one-time extension (request and its deadline held in lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca).","evidenceIds":["e2"]}],"timing":[{"text":"At the latest thirty days after receipt of the request.","evidenceIds":["e1"]},{"text":"The term expires at midnight of its last day; if that day is a Saturday, Sunday or legal holiday, it expires on the next working day (art. 4, § 1).","evidenceIds":["e3"]}],"quantities":[{"text":"30 days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 63 is quoted in Codex version 1124457 (from 14 February 2009), without an end date and without an archived future version. Art. 57 (procedure for the limited project) changes on 6 December 2026; art. 63 does not. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The article does not say what happens if OVAM does not decide in time. A tacit extension must not be assumed; the consequence is unknown.","Because the request may be filed as late as thirty days before the end of the 180 days and OVAM has thirty days from receipt, the decision can come only when the first term is ending. That is an arithmetical observation, not a rule in the text.","Whether an appeal lies against a refusal was not determined: art. 63 mentions none.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca","evidenceIds":["e2"],"note":"The decision term runs from receipt of the request recorded there."}]}
```

## lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9

- inputSha256: `2373d88d51434e6649778dc1c56f037438aea72c9214f75cd2e08041031c397a`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (cited), flemish-soil-decree-2006/p-3cf7ce39bb70aa31e11f6bfd (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9","kind":"exception","title":"Soil Decree art. 31, § 4 (current version from 12 February 2018; the future version, commencement unknown, keeps this wording): an exemption from the duty to investigate that the owner of risk land obtained passes to the acquirer by operation of law when the land is transferred, if the acquirer did not itself operate the risk installations on the land","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9b269763a12d276b4dec9e91","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"}],"actor":{"text":"The acquirer (verwerver) of risk land, for example a construction company that buys such land from an exempted owner.","evidenceIds":["e1"]},"action":{"text":"Takes over the exemption from the duty to have an exploratory soil investigation carried out; the passing needs no application of its own (van rechtswege).","evidenceIds":["e1"]},"conditions":[{"text":"The owner of the risk land had obtained the exemption: OVAM found the cumulative conditions of § 3 met for the duty that art. 31, § 1, 2° puts on the owner of risk land where risk installations whose operation started before 29 October 1995 were operated.","evidenceIds":["e1","e2","e3"]},{"text":"The land is risk land: a risk installation is or was established on it.","evidenceIds":["e4"]},{"text":"The acquirer did not itself operate the risk installations on the land.","evidenceIds":["e1"]}],"timing":[{"text":"At the moment of the transfer of the land.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 31 is quoted in Codex version 1329949 (from 12 February 2018, publisher end 2999-12-31, a placeholder and not a legal end date). The archived future version (Codex 1429116, publisher start 3000-01-01, commencement unknown) has the same § 4; only the appeal sentence at the end of § 3 is gone. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The exemption covered is the one from the one-time investigation duty of art. 31 only. Whether the acquirer can also rely on art. 102, § 1, third paragraph (the owner with an art. 31 exemption is exempt from the investigation before a transfer if no risk installation has been operated since) when it sells the land on is not stated and is unknown.","One of the § 3 conditions is that the owner has used the land since acquisition only privately ('particulier gebruik'). § 4 does not repeat that condition for the acquirer and does not say whether the exemption lapses when the acquirer uses the land for business; that is unknown.","Negative scenario: an acquirer that itself operated the risk installations on the land, for example as the former tenant, does not receive the exemption under this text. What duty then rests on it was not determined.","Not recorded here: the owner's own duty and its dates (§ 1, 2° and § 2, 2°) and the application for the exemption (§ 3).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-7f5e718f-635a-4544-9e64-ac9b3677aece

- inputSha256: `14b043a2793f3c2dc6fb7ddbbaa27e6bc293bee744b279d4b5840d663450de9c`
- dependencyDigests: `{"lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25": "0837c2d74a02a95d02213795fa362f663256be94fd83d6a9cd779743465bb26e"}`
- passages: flemish-soil-decree-2006/p-935153af3461d9e9d7bda7d5 (cited), flemish-soil-decree-2006/p-d76d07c7466737d8f38e671d (cited), flemish-soil-decree-2006/p-4354cc07d9f506ab2132af49 (context), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (cited), flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context), flemish-soil-decree-2006/p-afbbbca6a379b2bcccfa9445 (cited), flemish-soil-decree-2006/p-7e9c803f27d5726fe378b9f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f5e718f-635a-4544-9e64-ac9b3677aece","kind":"prohibition","title":"Soil Decree art. 115, § 4 (current version from 22 June 2024; the future version, commencement unknown, keeps this wording): in the accelerated transfer procedure, land with new contamination above the soil remediation standards, serious historical contamination or corresponding mixed contamination cannot be transferred until the acquirer has undertaken towards OVAM to draw up a soil remediation project and carry out the further remediation and any aftercare, and financial security has been provided","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0ebf46cecadaf3691d40b3e8","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-afbbbca6a379b2bcccfa9445","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-935153af3461d9e9d7bda7d5","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen."}],"actor":{"text":"The acquirer (verwerver) of the land in the accelerated transfer procedure, for example a construction company that buys contaminated land for development.","evidenceIds":["e1"]},"action":{"text":"Must first have (1°) entered into an undertaking towards OVAM to draw up a soil remediation project and to carry out the further soil remediation and any aftercare, and (2°) provided financial security for those duties; until then the transfer cannot take place.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The accelerated transfer procedure is applied, by derogation from arts. 104, § 2 and 109, § 2, after notice to OVAM of the intention to use it.","evidenceIds":["e4","e5"]},{"text":"The descriptive, or combined exploratory and descriptive, soil investigation report or the land information register shows new contamination exceeding the soil remediation standards, serious historical contamination, or mixed contamination that exceeds the standards or is serious, depending on the regime that applies under art. 27.","evidenceIds":["e1"]}],"exceptions":[{"text":"The security may be provided by the transferor or a third party instead of the acquirer (VLAREBO art. 147; held in lk-17915250-6cd2-41f4-b088-a46d43abdce1).","evidenceIds":["e6"]},{"text":"VLAREBO art. 148: at a public sale through the accelerated procedure the transfer can take place before the acquirer has met the § 4 duties, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer.","evidenceIds":["e7","e8"]},{"text":"§ 6 presupposes that an exemption from the remediation duty can be obtained in this procedure, with a request filed before the transfer; it does not say on which grounds for the acquirer, so whether the acquirer itself can be exempted from § 4 is unknown.","evidenceIds":["e9"]}],"timing":[{"text":"Before the transfer takes place.","evidenceIds":["e1"]},{"text":"If OVAM has not decided on the request within sixty days of receiving all documents, the transfer can take place (§ 3), without prejudice to later application of the other provisions of the decree; whether the § 4 undertaking and security are then still needed before the transfer is not stated and is unknown.","evidenceIds":["e10"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 115 is quoted in Codex version 1505141 (from 22 June 2024, publisher end 2999-12-31, a placeholder and not a legal end date). The archived future version (Codex 1429129, publisher start 3000-01-01, commencement unknown) has the same text in §§ 1 to 4 and 6; only § 5 (appeal to the Flemish Government against OVAM decisions under § 3) is reduced to \"...\". The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Difference from arts. 104, § 2 and 109, § 2: here the acquirer, not the transferor, gives the undertaking, and the remediation project does not have to exist, or have a conformity certificate, before the transfer; the acquirer undertakes to draw it up.","Points 1° and 2° are listed without a conjunction; they are read as cumulative.","Not recorded here: the documents for the notice (§ 2), the form and amount of the security (VLAREBO arts. 8 to 12) and the content of the undertaking.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25","evidenceIds":["e4"],"note":"The conditions of § 4 apply within the accelerated procedure that art. 115, § 1 opens."}]}
```

## lk-8b071841-ed87-41e4-af5a-3763dbe36266

- inputSha256: `1ec72595c17454f1ce80d5a73a0585aa455e09efa4c24c45d1cf986b0c3aee18`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (context), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (cited), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-8d23b9ff0dd8a54073676546 (context), flemish-heritage-government-decree-2014/p-9bccc3917c0762e46b4b037d (cited), flemish-heritage-government-decree-2014/p-39eaaaddaf1b47f2618e7bf5 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b071841-ed87-41e4-af5a-3763dbe36266","kind":"obligation","title":"Flemish heritage government decree art. 11.2.37, first paragraph (version from 1 January 2023): the balance of a heritage premium via call can be paid only after the premium beneficiary has requested it and given the heritage agency a final report with the listed documents, an account itemised like the cost estimate and proof that the eligible works are fully paid","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"a) de werfverslagen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"d) een vergelijkend fotografisch verslag;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"2° een afrekening, die volgens post gerelateerd is aan de kostenraming;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn."},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie."},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald."},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie binnen een termijn van een jaar, die ingaat op de dag na de laatste dag van de maximale uitvoeringstermijn vermeld in de oproep."},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"}],"actor":{"text":"The premium beneficiary (premienemer): the client that commissions and pays for the works. The contractor and subcontractors are not the debtor of these documents but are the source of several of them.","evidenceIds":["e1","e7","e19"]},"action":{"text":"To have the balance paid, requests it in writing or through the designated digital platform and supplies the agency with (1°) a final report, (2°) an account related item by item to the cost estimate, (3°) proof that the works or services eligible for the premium are fully paid and, where it applies, (4°) an extract of the maintenance logbook.","evidenceIds":["e1","e2","e12","e13","e14"]},"conditions":[{"text":"The premium is a heritage premium via call (art. 11.2.41 ties the art. 11.2.37 request to that premium).","evidenceIds":["e1","e17","e18"]},{"text":"The final report contains, where applicable: (a) site reports; (b) the acceptance record with an evaluative account of how the contractors performed; (c) results or reports of studies, analyses and checks during and after the works; (d) a comparative photographic report; (e) a list of the designers, the main contractor and the subcontractors with the works or services done and contact details; (f) guidelines for further management and maintenance; (g) the as-built certificates of art. 4.2.9 of the Flemish Spatial Planning Code; (h) a short explanation of works and materials that were not in the premium dossier; (i) product sheets of materials that were not mentioned in the premium dossier.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"The logbook extract (4°) is needed only if the additional 10% premium of art. 11.2.12, § 1 was granted.","evidenceIds":["e14"]},{"text":"The minister may lay down further rules on the content of the documents in the call.","evidenceIds":["e15"]},{"text":"Payment follows only if the agency agrees after checking the documents and the works or services carried out.","evidenceIds":["e16"]}],"timing":[{"text":"The request for the balance is made within one year from the day after the last day of the maximum execution term stated in the call; otherwise the beneficiary is deemed to waive the premium (art. 11.2.41, first paragraph, 2°).","evidenceIds":["e17","e18"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.2.37 is quoted in Codex version 1456019 (from 1 January 2023) and art. 11.2.41 in version 1413752 (from 15 December 2020), both without an end date; no future versions are archived. Which version applies to premiums granted before 1 January 2023 was not determined. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: a contractor on such a project should expect the client to ask for site reports, the subcontractor list with contact details, product sheets and as-built certificates; whether the contractor must supply them depends on its contract, not on this article.","'Als dat van toepassing is' qualifies the documents inside the final report (1°, a to i). The text does not say who decides which of them apply.","The list names contact details of designers, contractors and subcontractors; the data-protection side was not examined.","The one-year limit can be extended once in exceptional circumstances on a reasoned request (art. 11.2.41, second paragraph); that rule and the maximum execution term are not recorded here. Individual calls were not read and may add requirements.","For multi-year premium agreements art. 11.4.14 refers to arts. 11.2.37 to 11.2.39 for fixing the final contribution, while art. 11.4.13 has its own list for the final dossier; how the two lists combine was not determined.","The standard procedure has its own, shorter list (art. 11.2.23; lk-c55228af-8353-42b3-85a0-8de8bf50d620). The advance is held in lk-807c8edb-c78c-4986-8277-95ddc27f9184 and the rule on incomplete requests in lk-bff94924-80ef-4605-b22d-4fc78d0d3c84.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6

- inputSha256: `8c80dc3fb854d4c665ed1b885068938f869237fb563dae118508fffc7d28eeec`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-c01d6016091cdbc09638f6c3 (cited), flemish-soil-decree-2006/p-782098f44f9e4f28bf726989 (cited), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (cited), flemish-soil-decree-2006/p-375d1fa3b9c06c13f44911e4 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-soil-decree-2006/p-d96ad39b76af3009d5e3c281 (cited), flemish-soil-decree-2006/p-406a0ecbb067e42a2119058e (cited), flemish-soil-decree-2006/p-ef0a1ff512405e9cbd4fc1c5 (context), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6","kind":"prohibition","title":"Soil Decree art. 109, § 2 and § 3 (version from 22 June 2024): risk land that OVAM finds affected by serious historical soil contamination cannot be transferred until the transferor (or mandatary) has a full or limited soil remediation project with a conformity certificate, has undertaken towards OVAM to carry out the further remediation and any aftercare, and has provided financial security","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de grond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden vooraleer de overdrager of in voorkomend geval de gemandateerde :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"2° jegens OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-c01d6016091cdbc09638f6c3","versionId":"1505135","versionStart":"2024-06-22","quote":"duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-c5803b5221c7ce3804a8e1e8","versionId":"1505135","versionStart":"2024-06-22","quote":"§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"a) de overdracht onder levenden van het eigendomsrecht op een grond;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;"},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :"},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"d) de onteigening van gronden;"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-406a0ecbb067e42a2119058e","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."}],"actor":{"text":"The transferor (overdrager) of risk land or, where applicable, its mandatary (gemandateerde).","evidenceIds":["e1","e5"]},"action":{"text":"Cannot transfer the land before it has (1°) drawn up a full or a limited soil remediation project for which a conformity certificate was issued, (2°) entered into an undertaking towards OVAM to carry out the further soil remediation and any aftercare, and (3°) provided financial security for that undertaking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"OVAM finds, on the basis of the descriptive soil investigation report, the combined exploratory and descriptive report or the land information register, that the land is affected by serious historical soil contamination.","evidenceIds":["e1"]},{"text":"Historical means that the contamination arose before 29 October 1995; serious means that it poses or may pose a risk of adverse effects on people or the environment. Mixed contamination follows this regime if, on the split made under art. 27, the part from before that date is larger than or equal to the later part.","evidenceIds":["e7","e8","e14"]},{"text":"The land is risk land: a risk installation is or was established on it.","evidenceIds":["e5","e9"]},{"text":"There is a transfer of land within art. 2, 18°, among others the transfer inter vivos of ownership and the creation or ending inter vivos of a usufruct, long lease (erfpacht) or building right (opstal); expropriation is not a transfer.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 110: the transferor (or mandatary) need not meet § 2 if OVAM finds one of the listed grounds met (contamination did not arise on the land; a transferor-user or transferor-owner meeting the exemption conditions named there), unless OVAM shows one of the elements of art. 110, § 2 about a legal predecessor. Ground 1° is held in lk-788cd132-6f44-4478-8b49-37ef823d5212; the request deadline in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a.","evidenceIds":["e15","e16"]},{"text":"§ 3: without prejudice to art. 110, the article does not apply to contamination of the water bed that arose on the land to be transferred, nor to soil contamination of land caused by the spread of that water-bed contamination.","evidenceIds":["e6"]},{"text":"Art. 115, § 1: the transfer can still take place if the accelerated transfer procedure is followed (route held in lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25; its own conditions in lk-7f5e718f-635a-4544-9e64-ac9b3677aece).","evidenceIds":["e17"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e18"]},{"text":"Art. 102bis: on a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e19"]},{"text":"VLAREBO art. 148: at a public sale where the acquirer takes over the duties under VLAREBO art. 147, the transfer can take place before the undertaking (2°) and the security (3°) are in place, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer; the project with conformity certificate (1°) is not deferred.","evidenceIds":["e20"]}],"timing":[{"text":"Before the transfer takes place; the article sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 109 is quoted in Codex version 1505135 (from 22 June 2024), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Points 1° to 3° are listed without a conjunction; they are read as cumulative because the transfer cannot take place before the transferor has done what the list states.","Not recorded here: how the security is given (VLAREBO arts. 8 to 12), who may take over the duties (VLAREBO art. 147, lk-17915250-6cd2-41f4-b088-a46d43abdce1) and what a full or limited remediation project contains. The amount of the security is set by OVAM per file and is unknown here.","Consequence of a breach (read, not recorded here): art. 116, § 2 lets the acquirer claim nullity of a transfer made in breach of \"afdeling II\" of the chapter; art. 116, § 3 makes the unlawful transfer of risk land unenforceable against OVAM. The archived JSON has no section headings, so that this article belongs to that section is not confirmed.","Appeal (read, not recorded here): art. 112 opens the appeal of arts. 153 to 155 against OVAM decisions under arts. 109 and 110; its future version (Codex 1429128, start 3000-01-01, commencement unknown) contains only \"...\".","Unlike art. 104, the trigger is not that a soil remediation standard is exceeded but that the contamination is serious. The separate step of § 1 (descriptive soil investigation before the transfer) is not recorded here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e14"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for historical contamination and therefore this article."}]}
```

## lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395

- inputSha256: `dc579bf03d0eb1fb15faf659cd54db247ad591e063d26b4c27e227f709bcfc2f`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-2d8c64e199667b75fc2b93c9 (cited), flemish-soil-decree-2006/p-46c7dcb6c51ce0a8740627f6 (cited), flemish-soil-decree-2006/p-56ac02be5f2ddfd7f989d7f0 (cited), flemish-soil-decree-2006/p-0a65ed5a9624097630a8dc00 (context), flemish-soil-decree-2006/p-375d1fa3b9c06c13f44911e4 (cited), flemish-soil-decree-2006/p-c01d6016091cdbc09638f6c3 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context), flemish-soil-decree-2006/p-f02d650f177625ccc07565eb (context), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (cited), flemish-soil-decree-2006/p-60b98cefc002b168be51130b (cited), flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395","kind":"prohibition","title":"Soil Decree art. 104, § 2 and § 4 (version from 22 June 2024): risk land on which OVAM finds the soil remediation standards exceeded by new soil contamination cannot be transferred until the transferor (or mandatary) has a full or limited soil remediation project with a conformity certificate, has undertaken towards OVAM to carry out the further remediation and any aftercare, and has provided financial security","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-2d8c64e199667b75fc2b93c9","versionId":"1505131","versionStart":"2024-06-22","quote":"duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-56ac02be5f2ddfd7f989d7f0","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 3. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst, zijn de bepalingen van dit artikel van overeenkomstige toepassing als er een ernstige bodemverontreiniging aanwezig is."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-375d1fa3b9c06c13f44911e4","versionId":"1505131","versionStart":"2024-06-22","quote":"§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"a) de overdracht onder levenden van het eigendomsrecht op een grond;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;"},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :"},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"d) de onteigening van gronden;"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."}],"actor":{"text":"The transferor (overdrager) of risk land or, where applicable, its mandatary (gemandateerde).","evidenceIds":["e1","e5"]},"action":{"text":"Cannot transfer the land before it has (1°) drawn up a full or a limited soil remediation project for which a conformity certificate was issued, (2°) entered into an undertaking towards OVAM to carry out the further soil remediation and any aftercare, and (3°) provided financial security for that undertaking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"OVAM finds, on the basis of the descriptive soil investigation report, the combined exploratory and descriptive report or the land information register, that the soil remediation standards are exceeded.","evidenceIds":["e1"]},{"text":"The land is risk land (a risk installation is or was established on it) affected by new soil contamination, that is contamination that arose after 28 October 1995. Mixed contamination follows this regime only if, on the split made under art. 27, the larger part arose after that date.","evidenceIds":["e5","e8","e9","e14"]},{"text":"Where the contamination by its special nature cannot be tested against soil remediation standards, the article applies correspondingly if serious soil contamination is present (§ 3).","evidenceIds":["e6"]},{"text":"There is a transfer of land within art. 2, 18°, among others the transfer inter vivos of ownership and the creation or ending inter vivos of a usufruct, long lease (erfpacht) or building right (opstal); expropriation is not a transfer.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 105: the transferor (or mandatary) need not meet § 2 if OVAM finds one of the listed grounds met (contamination did not arise on the land; a transferor-user or transferor-owner meeting the exemption conditions named there), unless OVAM shows one of the elements of art. 105, § 2 about a legal predecessor. Ground 1° is held in lk-3e3d3584-9640-4857-83b6-8f016afb774a; the request deadline in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a.","evidenceIds":["e15","e16"]},{"text":"§ 4: without prejudice to art. 105, the article does not apply to contamination of the water bed that arose on the land to be transferred, nor to soil contamination of land caused by the spread of that water-bed contamination.","evidenceIds":["e7"]},{"text":"Art. 115, § 1: the transfer can still take place if the accelerated transfer procedure is followed (route held in lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25; its own conditions in lk-7f5e718f-635a-4544-9e64-ac9b3677aece).","evidenceIds":["e17"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e18"]},{"text":"Art. 102bis: on a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e19"]},{"text":"VLAREBO art. 148: at a public sale where the acquirer takes over the duties under VLAREBO art. 147, the transfer can take place before the undertaking (2°) and the security (3°) are in place, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer; the project with conformity certificate (1°) is not deferred.","evidenceIds":["e20"]}],"timing":[{"text":"Before the transfer takes place; the article sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 104 is quoted in Codex version 1505131 (from 22 June 2024), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Points 1° to 3° are listed without a conjunction; they are read as cumulative because the transfer cannot take place before the transferor has done what the list states.","Not recorded here: how the security is given (VLAREBO arts. 8 to 12), who may take over the duties (VLAREBO art. 147, lk-17915250-6cd2-41f4-b088-a46d43abdce1) and what a full or limited remediation project contains. The amount of the security is set by OVAM per file and is unknown here.","Consequence of a breach (read, not recorded here): art. 116, § 2 lets the acquirer claim nullity of a transfer made in breach of \"afdeling II\" of the chapter; art. 116, § 3 makes the unlawful transfer of risk land unenforceable against OVAM. The archived JSON has no section headings, so that this article belongs to that section is not confirmed.","Appeal (read, not recorded here): art. 108 opens the appeal of arts. 153 to 155 against OVAM decisions under arts. 104 and 105; its future version (Codex 1429127, start 3000-01-01, commencement unknown) contains only \"...\".","The separate step of § 1 (descriptive soil investigation before the transfer on clear indications of such contamination) is not recorded here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e14"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for new contamination and therefore this article."}]}
```

## lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a

- inputSha256: `e5daf5ee5189348e0af89d27af3347ad81ed21ee089349166bb07fb679ce9f1d`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-47508d24e8eae53c94900b3f (cited), flemish-soil-decree-2006/p-0c0cfb95a2a0823e42904836 (cited), flemish-soil-decree-2006/p-ea1a58badfaa4f98e8fc4c87 (context), flemish-soil-decree-2006/p-430f97f28b94b954065538c2 (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (cited), flemish-soil-decree-2006/p-62457d9634bc24cb84cc34b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a","kind":"exception","title":"Soil Decree art. 137 (version from 1 April 2019): the chapter on the use and traceability of soil materials does not apply to primary surface minerals, minerals extracted in gravel-extraction areas, imported minerals extracted in their natural state as a geological deposit, and dredging or clearing sediment returned to the watercourse it came from","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"1° primaire oppervlaktedelfstoffen als vermeld in het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"2° delfstoffen die in grindwinningsgebieden volgens het decreet van 14 juli 1993 tot oprichting van het Grindfonds en tot regeling van de grondwinning ontgonnen worden;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"3° ingevoerde minerale delfstoffen die als geologische afzetting in hun natuurlijke staat ontgonnen worden;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"4° bagger- en ruimingsspecie die wordt teruggestort in de waterloop waaruit ze afkomstig is als vermeld in rubriek 2.3.7, b), van de indelingslijst, vermeld in artikel 5.5.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-47508d24e8eae53c94900b3f","versionId":"1329972","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-5c46604dca28804611dffb53","versionId":"1505113","versionStart":"2024-06-22","quote":"34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;"}],"actor":{"text":"Anyone who uses, supplies or moves the listed materials, such as an earthworks or dredging contractor or a supplier of natural sand or gravel; the article names materials, not persons.","evidenceIds":["e1","e6"]},"action":{"text":"Is not subject, for these materials, to the provisions of the Soil Decree chapter on the use and traceability of soil materials.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The material is one of: (1°) primary surface minerals as referred to in the decree of 4 April 2003 on surface minerals; (2°) minerals extracted in gravel-extraction areas under the decree of 14 July 1993; (3°) imported minerals extracted in their natural state as a geological deposit; (4°) dredging or clearing sediment returned to the watercourse it came from, as referred to in rubric 2.3.7, b) of the classification list.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The exclusion matters where the material could otherwise be a soil material: excavated soil, dredging sediment, clearing sediment, soil slurry (grondbrij) or bentonite sludge; excavated soil is any soil material that comes from excavating the soil.","evidenceIds":["e7","e8"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 137 is quoted in Codex version 1329973 (from 1 April 2019), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The definitions of 'primaire oppervlaktedelfstoffen' (decree of 4 April 2003) and of the gravel-extraction areas (decree of 14 July 1993) are not archived; which batches fall under 1° and 2° is unknown here. Soil excavated on a building site does not become a primary surface mineral by this text alone; whether it can be one under the 2003 decree was not determined.","Rubric 2.3.7, b) was read in the archived VLAREM II annex 1 (version from 3 November 2026): it lists the return of dredging or clearing sediment to the watercourse it came from as class 2. So the exclusion of point 4° does not mean that the activity needs no environmental permit.","VLAREBO (chapter on the use of soil materials, arts. 158 ff.) lays down the detailed rules. Art. 159 VLAREBO does not repeat the exclusion; that it carries over to those rules follows from their basis in art. 138 of the same decree chapter and is an inference, not a quotation.","The exclusion concerns only this chapter. The soil investigation and remediation rules of the decree, the rules on waste and materials and the product rules are not affected by this text.","Negative scenario: ordinary excavated soil, or sediment brought to land or to another watercourse, is not excluded by art. 137.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-b935c1f8-2ae2-4188-924a-8a8362fdb714

- inputSha256: `a681d79140252d3bad11c3632d1e07c2c4a369e4b6dae9fba02b301db5e6dac2`
- dependencyDigests: `{"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf": "2a6ddce90190252ca51d48ce4257681211ca88787e399f1d8a2e224425e55b4c", "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d": "5f5b15a52514850b4cae3f985d91aea7891cd542656b3f7c9e0d6e79cb3d544c", "lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa": "85490994c1fdec6020922e439b61d24e949c28231ea6ac7bfe0b10912f36b51a"}`
- passages: flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (cited), flemish-soil-decree-2006/p-d39862839ecea9f602fc9987 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-805781e70a875e078c999b03 (context), flemish-soil-decree-2006/p-f39aeb08677712aacede904c (cited), flemish-soil-decree-2006/p-7dbe95c7eaeb0dff7894f8cc (cited), flemish-soil-decree-2006/p-f3ecca7de2875d3d2b33a305 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b935c1f8-2ae2-4188-924a-8a8362fdb714","kind":"financial","title":"Soil Decree art. 25, § 2 (version from 1 January 2015): for historical soil contamination, the liability that a person meeting the conditions of art. 23, § 1 or § 2 may incur under the rules from before 29 October 1995 based on mere ownership or mere custody of the land is limited to the costs needed to prevent the contamination from spreading further or posing an immediate danger","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e39af1f37324af9f3400134b","versionId":"1248591","versionStart":"2015-01-01","quote":"§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"voor 1 januari 1993 een verontreinigde grond heeft verworven"}],"actor":{"text":"A person that meets the conditions of art. 23, § 1 (operator or user) or § 2 (owner), for example a construction company that owns or rents a yard with old contamination it did not cause.","evidenceIds":["e1","e6","e7"]},"action":{"text":"Its liability for the costs and further damage of art. 25, § 1 is limited to the amount of the costs needed to prevent the soil contamination from spreading further or posing an immediate danger.","evidenceIds":["e1"]},"conditions":[{"text":"The contamination is historical (it arose before 29 October 1995).","evidenceIds":["e2","e3"]},{"text":"The liability rests on the rules from before 29 October 1995 that attach it to the mere ownership or the mere custody (bewaking) of the land.","evidenceIds":["e1"]},{"text":"Operator or user (art. 23, § 1), cumulatively: it did not cause the contamination itself, and the contamination arose before it became operator (or user) on the land.","evidenceIds":["e4","e5","e6"]},{"text":"Owner (art. 23, § 2), cumulatively: it did not cause the contamination itself, the contamination arose before it became owner, and it did not know and ought not to have known of it when it became owner. Art. 23, § 2 also has a separate rule for an owner that acquired the land before 1 January 1993, did not cause the contamination and has since used the land only privately.","evidenceIds":["e7","e8","e9","e10"]}],"quantities":[{"text":"No fixed amount: the cap is the cost needed to prevent further spread or an immediate danger.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 25 is quoted in Codex version 1248591 (from 1 January 2015), without an end date and without an archived future version. Art. 23 is quoted in Codex version 1248590 (from 1 January 2015, publisher end 2999-12-31, a placeholder); an archived future version (Codex 1429112, publisher start 3000-01-01) has an unknown commencement. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The older rules themselves are not archived; whether any of them makes a given owner or keeper liable is unknown here.","The text does not extend the cap to a person who caused the contamination, or to liability on another basis such as fault or contract.","Whether an exemption decision of OVAM under art. 23 is needed for the cap, or only that the conditions are met, is not stated; the effect of art. 23, § 3 (legal predecessor) on the cap is not stated either. Both are unknown.","For contamination that arose after 28 October 1995 the parallel cap is in art. 16, § 3 (lk-24e72833-1ef7-458a-961e-2fd2b04a6753).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa","evidenceIds":["e2","e1"],"note":"The cap limits the liability that art. 25, § 1 refers to the older rules."},{"type":"DEPENDS_ON","target":"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf","evidenceIds":["e1","e4","e5"],"note":"The cap uses the conditions of art. 23, § 1 for the operator."},{"type":"DEPENDS_ON","target":"lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d","evidenceIds":["e1","e6"],"note":"Art. 23, § 1, third paragraph applies those conditions to the user."}]}
```

## lk-bff94924-80ef-4605-b22d-4fc78d0d3c84

- inputSha256: `9278c365abfab590181ba5a7e66ac58e9f86055f5cd7efc38900797681cd8614`
- dependencyDigests: `{"lk-8b071841-ed87-41e4-af5a-3763dbe36266": "1ec72595c17454f1ce80d5a73a0585aa455e09efa4c24c45d1cf986b0c3aee18"}`
- passages: flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (context), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (cited), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-8d23b9ff0dd8a54073676546 (context), flemish-heritage-government-decree-2014/p-9bccc3917c0762e46b4b037d (cited), flemish-heritage-government-decree-2014/p-39eaaaddaf1b47f2618e7bf5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bff94924-80ef-4605-b22d-4fc78d0d3c84","kind":"deadline","title":"Flemish heritage government decree art. 11.2.37, fourth paragraph (version from 1 January 2023): if the request to pay the balance of a heritage premium via call is incomplete, the heritage agency may within sixty days ask for the missing data or documents and set a term; if the applicant does not add them within that term, the request is deemed refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:"}],"actor":{"text":"The applicant for payment, that is the premium beneficiary (premienemer); the heritage agency (agentschap) asks for what is missing.","evidenceIds":["e1","e4"]},"action":{"text":"Must add the missing data or documents within the term the agency sets; if it does not, the payment request is deemed refused.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The request to pay the balance of a heritage premium via call is incomplete or does not allow an examination on the merits.","evidenceIds":["e1","e4","e5","e6"]},{"text":"The agency has asked for the missing items in writing or through the designated digital platform and has set the term.","evidenceIds":["e1"]}],"timing":[{"text":"The agency may ask within sixty days, counted from the day after the day on which the payment request was filed.","evidenceIds":["e1"]},{"text":"The applicant answers within the term that the agency sets in its request; the article gives no minimum or maximum.","evidenceIds":["e1","e2"]},{"text":"The agency informs the applicant of the deemed refusal; the article sets no term for that notice.","evidenceIds":["e3"]}],"quantities":[{"text":"60 days for the agency to ask.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.2.37 is quoted in Codex version 1456019 (from 1 January 2023), without an end date; no future version is archived. Art. 72 of the Flemish Government decree of 2 September 2022 (archived) replaced this paragraph from 1 January 2023; the wording before that date is not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The text does not say what follows if the agency does not ask within sixty days; that the request then counts as complete must not be assumed. Whether a new payment request can be filed after a deemed refusal, within the one-year limit of art. 11.2.41, is not stated and is unknown. No appeal is mentioned in the article.","Construction relevance: documents that come from the contractor or subcontractors (site reports, product sheets, as-built certificates) can be the missing items, so a late answer by them can cost the client its premium balance; the article puts no duty on them.","The standard procedure has a parallel rule in art. 11.2.23, third paragraph, not covered here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-8b071841-ed87-41e4-af5a-3763dbe36266","evidenceIds":["e4","e1"],"note":"The request that can be incomplete is the request and dossier recorded there."}]}
```

## lk-c3e51d94-194a-48f1-b16d-132f49b986d9

- inputSha256: `0bead443fc12c9e5f1bee596e0210fde644c511a6b845b459267a6488c2d0c19`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context), flemish-heritage-government-decree-2014/p-ca68509b93467a8c320c3854 (cited), flemish-heritage-government-decree-2014/p-5688819d0cb2218d1ff3f899 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-f13496e837d563cc313653c0 (context), flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (cited), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context), flemish-heritage-government-decree-2014/p-dd40d7c55db7a4b52f423a4c (context), flemish-heritage-government-decree-2014/p-98ea19434678d5b17c3e9cb2 (cited), flemish-heritage-government-decree-2014/p-96fa6faea1cc1af34a4dfc46 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3e51d94-194a-48f1-b16d-132f49b986d9","kind":"obligation","title":"Flemish heritage government decree art. 11.5.2, 1° (version from 15 December 2020): where a heritage premium above 50% via call, a research premium or a multi-year agreement premium is requested, the appointment of designers and contractors must at least take account of relevant qualifications, general expertise for the project and the share of the assignment they will carry out themselves","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"1° bij de aanstelling van ontwerpers en uitvoerders wordt minstens rekening gehouden met de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"a) de relevante studie- en beroepskwalificaties;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"b) de algemene deskundigheid met betrekking tot de specifieke projectopdracht;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"c) een vermelding van het gedeelte van de opdracht dat de ontwerper of uitvoerder minstens in eigen beheer zal uitvoeren;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-98ea19434678d5b17c3e9cb2","versionId":"1413714","versionStart":"2020-12-15","quote":"De premienemer is verantwoordelijk voor het bewaken van de kwaliteit bij de uitvoering van de werken of diensten."}],"actor":{"text":"The premium beneficiary (premienemer) as client that appoints designers and contractors; the article is written in the passive and does not name the person.","evidenceIds":["e2","e6","e8"]},"action":{"text":"Takes at least these elements into account when appointing: (a) the relevant study and professional qualifications, (b) the general expertise for the specific project assignment, and (c) a statement of the part of the assignment that the designer or contractor will at least carry out itself.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"One of these is requested: a heritage premium of more than 50% under the procedure via call, a research premium, or a premium under a multi-year premium agreement.","evidenceIds":["e1"]}],"timing":[{"text":"At the appointment (aanstelling). For a premium via call, the award decision in the award file sent to the agency after the premium is granted takes account of these quality measures (art. 11.2.34, 2°).","evidenceIds":["e2","e7"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.5.2 is quoted in Codex version 1413771 (from 15 December 2020), without an end date; no future version is archived. Earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The 'more than 50%' is read as qualifying only the premium via call; the sentence can also be read as extending it to the other two premiums.","Construction relevance: the duty is the client's, but a contractor that tenders for such works must expect these elements to be asked for and assessed.","The article sets no minimum share that the contractor must carry out itself, only that the share is stated and taken into account. The consequence for the premium if the elements were not considered is not stated in this article and is unknown.","Whether and how these elements fit the selection rules of public procurement law, where the client is a contracting authority, was not examined.","Rules for subcontracting specialised works (art. 11.5.3) and for the contract clause on a subcontractor register (art. 11.5.4) are held in lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54 and lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b. The award criteria of point 2° are held in lk-f65f09fb-0177-49d6-b418-070033534d64.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-f65f09fb-0177-49d6-b418-070033534d64

- inputSha256: `1ae00ca136b77e5b53d8236c00815bd8f25d3cc95ea128856b5c8305878f28e7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context), flemish-heritage-government-decree-2014/p-ca68509b93467a8c320c3854 (cited), flemish-heritage-government-decree-2014/p-5688819d0cb2218d1ff3f899 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-f13496e837d563cc313653c0 (context), flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (cited), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f65f09fb-0177-49d6-b418-070033534d64","kind":"obligation","title":"Flemish heritage government decree art. 11.5.2, 2° (version from 15 December 2020): where a heritage premium above 50% via call, a research premium or a multi-year agreement premium is requested, the assignments listed there are awarded at least on a concept note, the approach to sustainability, the services offered for which fee and, where applicable, the view on site follow-up","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"2° de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten aan beschermde goederen en erfgoedlandschappen wordt minstens gegund op basis van de volgende gunningscriteria:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"a) een conceptnota, met omschrijving van de aanpak en de methodologie van de opdracht;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"b) de aanpak inzake duurzaamheid;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"c) de vermelding van welke diensten voor welk ereloon geleverd zullen worden;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"d) als dat van toepassing is: de visie op de werfopvolging."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"}],"actor":{"text":"The premium beneficiary (premienemer) as client that awards the assignment; the article is written in the passive and does not name the person.","evidenceIds":["e2","e7"]},"action":{"text":"Awards the assignment at least on these award criteria: (a) a concept note describing the approach and methodology, (b) the approach to sustainability, (c) the statement of which services will be delivered for which fee, and (d) where applicable the view on site follow-up.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"One of these is requested: a heritage premium of more than 50% under the procedure via call, a research premium, or a premium under a multi-year premium agreement.","evidenceIds":["e1"]},{"text":"The assignment is one that the text lists: 'de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten' on protected property and heritage landscapes. Whether this covers only design assignments or also contracts for execution is ambiguous (see the limitations).","evidenceIds":["e2"]}],"timing":[{"text":"At the award. For a premium via call, the award decision in the award file sent to the agency after the premium is granted takes account of these quality measures (art. 11.2.34, 2°).","evidenceIds":["e2","e8"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.5.2 is quoted in Codex version 1413771 (from 15 December 2020), without an end date; no future version is archived. Earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The 'more than 50%' is read as qualifying only the premium via call; the sentence can also be read as extending it to the other two premiums.","The scope is ambiguous: 'de ontwerpopdracht houdende …' may cover only design assignments (for management plans, preliminary studies and works), or also the award of the studies and works themselves. The singular verb 'wordt' and the word 'ereloon' (fee) point to design assignments. Whether a contract for the execution of works must be awarded on these criteria is therefore unknown and must not be assumed.","A company that offers design, or design and execution together, is concerned most directly. The criteria are a minimum; the article gives no weights.","Whether and how these criteria fit public procurement law, where the client is a contracting authority, was not examined. The consequence for the premium of awarding without them is not stated in this article.","The appointment elements of point 1° are held in lk-c3e51d94-194a-48f1-b16d-132f49b986d9.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa

- inputSha256: `85490994c1fdec6020922e439b61d24e949c28231ea6ac7bfe0b10912f36b51a`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa","kind":"reference","title":"Soil Decree art. 25, § 1 (version from 1 January 2015): for historical soil contamination, liability for the costs made under the decree for the descriptive soil investigation, the water-bed investigation, the remediation and the other measures of chapter VI, and for damage caused by them, is determined by the liability rules that applied before 29 October 1995","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing."}],"actor":{"text":"Whoever is liable under the older rules, for example a construction company whose former yard or works caused the contamination; the article names no person.","evidenceIds":["e1"]},"action":{"text":"Its liability for the costs and damage is determined by the liability rules that applied before 29 October 1995, not by the rule for new contamination in art. 16.","evidenceIds":["e1"]},"conditions":[{"text":"The contamination is historical: it arose before 29 October 1995.","evidenceIds":["e1","e2"]},{"text":"Mixed contamination follows the provisions for historical contamination if, on the split made under art. 27, the part from before 29 October 1995 is larger than or equal to the later part.","evidenceIds":["e3"]}],"timing":[{"text":"The dividing date is 29 October 1995: the date on which the contamination arose decides, not the date on which the costs are made.","evidenceIds":["e1","e2"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 25 is quoted in Codex version 1248591 (from 1 January 2015), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","What the rules from before 29 October 1995 say (who is liable, whether fault is needed, limitation periods) is not in the archived text and is unknown here. This record therefore supports no conclusion that a given company is or is not liable.","That art. 16 does not apply to historical contamination follows from art. 25 giving its own rule for it; art. 16 itself does not state its time limit.","Cost liability is separate from the duty to investigate or remediate after a summons by OVAM (arts. 22 and 23). The cap for a mere owner or keeper is held in lk-b935c1f8-2ae2-4188-924a-8a8362fdb714.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e3"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for historical contamination."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-9c870695c216e9a8f05b3be6 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd.
```

### flemish-soil-decree-2006 p-040af99ade28440742236ad6 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. Bij de opname van een grond in het grondeninformatieregister levert de OVAM ambtshalve een bodemattest af aan :
1° de eigenaar en de gebruiker van de grond en de exploitant op de grond, voor zover deze door de OVAM gekend zijn;
2° de gemeente van de plaats waar de grond gelegen is. De gemeente legt de ontvangen bodemattesten ter inzage van belangstellenden.
In afwijking van het eerste lid, levert de OVAM niet ambtshalve een bodemattest af als een grond louter vanwege informatie uit de gemeentelijke inventaris van risicogronden in het grondeninformatieregister wordt opgenomen.
De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag. Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag.
```

### flemish-soil-decree-2006 p-7272f128589dc8e07b0445f3 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 3. Het bodemattest vermeldt de identificatie van de grond en geeft een overzicht van de meest actuele informatie die over de grond beschikbaar is in het grondeninformatieregister.
De OVAM is niet verantwoordelijk voor de juistheid van de informatie die door derden aan haar werd verstrekt.
```

### flemish-soil-decree-2006 p-fc73c9266de8d92c73dd1553 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :
1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;
2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;
3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam.
```

### flemish-vlarebo-2007 p-d8387e0db2304f7b2e170da4 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :
1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;
2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen.
```

### flemish-vlarebo-2007 p-76be2f9b6b5921836e87a65a (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Als de OVAM de aanvraag van een bodemattest onontvankelijk verklaart, stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid.
Binnen een termijn van zestig dagen na ontvangst van die beslissing zorgt de aanvrager ervoor dat de aanvraag voldoet aan alle ontvankelijkheidsvereisten, vermeld in het eerste lid. Als dat niet het geval is, wordt de aanvraag geacht definitief onontvankelijk te zijn.
```

### flemish-vlarebo-2007 p-977b991269fdb33a9884f033 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Als de persoon die de grond overdraagt voor een bepaalde bodemverontreiniging krachtens artikel 12 of 23 van het Bodemdecreet vrijstelling van de verplichting tot het uitvoeren van het beschrijvend bodemonderzoek of de bodemsanering heeft verkregen, gaat die vrijstelling op het moment van de verwerving van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :
1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;
3° de verwerver heeft op het moment dat de grond wordt overgedragen geen eigendomsrechten op de grond.
```

### flemish-soil-decree-2006 p-8b26fc459ce7cdc5cd230500 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
...
```

### flemish-soil-decree-2006 p-03bcf20b7265bf527b3f20c2 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
```

### flemish-soil-decree-2006 p-77c250263c1fb2133e3aa4f5 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4, lk-546e1012-f874-4628-b541-397f8d810d3e)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4, lk-546e1012-f874-4628-b541-397f8d810d3e)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4, lk-546e1012-f874-4628-b541-397f8d810d3e)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-00f315c45b74f019ecac6e33 (cited by lk-24e72833-1ef7-458a-961e-2fd2b04a6753, lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk.
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (cited by lk-24e72833-1ef7-458a-961e-2fd2b04a6753, lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-c906e22c66b096a7057ac557 (context by lk-24e72833-1ef7-458a-961e-2fd2b04a6753)

```text
§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.
Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend.
```

### flemish-soil-decree-2006 p-c548b93771d98526c76d439c (context by lk-24e72833-1ef7-458a-961e-2fd2b04a6753, lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 3. De Vlaamse Regering stelt nadere regelen vast betreffende het beheer en de toegankelijkheid van de gemeentelijke inventaris. De Vlaamse Regering kan ook bepalen welke niet-risicogronden in de gemeentelijke inventaris worden opgenomen.
```

### flemish-soil-decree-2006 p-538201fd0ff013232e300e21 (cited by lk-24e72833-1ef7-458a-961e-2fd2b04a6753, lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt.
```

### flemish-soil-decree-2006 p-1f807c3873f43dc7b465a623 (context by lk-24e72833-1ef7-458a-961e-2fd2b04a6753)

```text
Dit decreet wordt aangehaald als: Bodemdecreet van 27 oktober 2006.
```

### flemish-soil-decree-2006 p-3f70e56047fefa3b9914aa1d (cited by lk-24e72833-1ef7-458a-961e-2fd2b04a6753)

```text
§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-12851653f73f807507d24bea (cited by lk-24e72833-1ef7-458a-961e-2fd2b04a6753)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving;
4° ...
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-4861674f5752aac13d119f17 (context by lk-24e72833-1ef7-458a-961e-2fd2b04a6753)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-c2d83af380b473adbdce9e1b (context by lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca, lk-546e1012-f874-4628-b541-397f8d810d3e)

```text
§ 2. Tijdens de uitvoering van de bodemsaneringswerken kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken bij de OVAM tevens een voorstel indienen tot grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject. Een voorstel tot grote wijziging of aanvulling wordt bij beslissing door de OVAM goedgekeurd of desgevallend afgekeurd. De grote wijziging of aanvulling wordt uitgevoerd overeenkomstig de voorwaarden, vermeld in de goedkeuringsbeslissing, en overeenkomstig de standaardprocedure, vermeld in artikel 62.
De Vlaamse Regering bepaalt in welke gevallen en onder welke voorwaarden een voorstel van grote wijziging of aanvulling kan worden opgesteld en bij de OVAM kan worden ingediend. Tevens kan de Vlaamse Regering nadere regels vaststellen betreffende de procedure tot grote wijziging of aanvulling.
```

### flemish-soil-decree-2006 p-a1bdb74b29f6bbe800841cdb (cited by lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca, lk-546e1012-f874-4628-b541-397f8d810d3e)

```text
§ 3. Als tijdens de uitvoering van de bodemsaneringswerken in het kader van een conformverklaard beperkt bodemsaneringsproject blijkt dat de bodemverontreiniging niet binnen de termijn van honderdtachtig dagen, vermeld in artikel 56, kan behandeld worden, kan de opdrachtgever van de bodemsaneringswerken een eenmalige verlenging van het conformiteitsattest voor het beperkt bodemsaneringsproject voor een termijn van honderdtachtig dagen aanvragen. De gemotiveerde aanvraag tot verlenging moet, op straffe van onontvankelijkheid, uiterlijk dertig dagen voor het einde van de termijn van honderdtachtig dagen bij de OVAM worden ingediend. Uiterlijk dertig dagen na ontvangst van de aanvraag, spreekt de OVAM zich uit over de verlenging.
```

### flemish-soil-decree-2006 p-aefb6bd43d8fda833c42ed90 (context by lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca, lk-546e1012-f874-4628-b541-397f8d810d3e)

```text
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag tot vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren. De Vlaamse Regering kan nadere regelen vaststellen betreffende de stukken die, op straffe van onontvankelijkheid van de aanvraag, bij het gemotiveerd standpunt, vermeld in artikel 105, § 1, moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-495fa598aba771ad91d1021b (context by lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca)

```text
Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
```

### flemish-soil-decree-2006 p-c13248e9a4fbf00dc1a55fb1 (cited by lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca)

```text
Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld, op voorwaarde dat de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren zich schriftelijk akkoord verklaren met de uitvoering van de bodemsaneringswerken. De beperkte impact kan nader omschreven worden in de standaardprocedure, vermeld in artikelen 57 en 47, § 2.
```

### flemish-soil-decree-2006 p-95fbebc445e1413100c5fa0e (context by lk-270d1ec3-f3a4-4aa6-9913-ce9034b32dca)

```text
§ 1. Tijdens de uitvoering van de bodemsaneringswerken kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken overgaan tot de uitvoering van een kleine wijziging of aanvulling van het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject overeenkomstig de standaardprocedure, vermeld in artikel 62.
De bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, meldt de kleine wijziging of aanvulling aan de OVAM die er akte van neemt. Dit gebeurt conform de standaardprocedure, vermeld in artikel 62.
De Vlaamse Regering bepaalt in welke gevallen en onder welke voorwaarden een kleine wijziging of aanvulling kan worden uitgevoerd.
```

### flemish-heritage-government-decree-2014 p-65e93c7f5b1092360d61f2f0 (cited by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst.
Als het dossier onvolledig wordt bevonden of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, meldt het agentschap schriftelijk of via het daarvoor voorziene digitale platform in welke zin het dossier moet worden aangepast of aangevuld om voor goedkeuring in aanmerking te komen. Een nieuwe aanvraag moet aan die opmerkingen tegemoetkomen.
```

### flemish-heritage-government-decree-2014 p-09e529ee3ec0e2e28b53ae70 (cited by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid.
In voorkomend geval stuurt het agentschap een kopie van de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten.
```

### flemish-heritage-government-decree-2014 p-efb5f03a4245bd41c8ed551e (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden.
```

### flemish-heritage-government-decree-2014 p-8b57fbc51dc9ede74e036a45 (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
De financiële bijdrage van het Vlaamse Gewest in het kader van een meerjarenpremieovereenkomst wordt berekend overeenkomstig de bepalingen van de erfgoedpremie via oproep met toepassing van de premiepercentages vermeld in afdeling 2, onderafdeling 5 van dit hoofdstuk, eventueel rekening houdend met het bedrag dat in de meerjarenpremieovereenkomst voor een jaarlijkse fase als maximale berekeningsbasis vermeld wordt.
```

### flemish-heritage-government-decree-2014 p-5d959453f7cab7b537f9c2e0 (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
De minister stelt een code van goede praktijk vast voor de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren als vermeld in artikel 5.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (cited by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-638906df8d1b006ada7e623b (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 5. De bepalingen van artikel 12, § 5, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-cd3d670d7d2b5fc04d11d1c0 (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995.
```

### flemish-soil-decree-2006 p-e39af1f37324af9f3400134b (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-108654efafecca40f6170072 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-7b4cc0b156fd1fcdc9231c0c (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermd werkend industrieel erfgoed zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° de nodige maatregelen te nemen om de werking als werktuig te verzekeren;
2° de windvang voor windmolens en de watertoevoer van watermolens te vrijwaren;
3° het regelmatig in werking te stellen volgens de regels van de kunst. Met de werking wordt bedoeld het functioneren van het totale productieproces waar dat mogelijk is.
In het eerste lid wordt verstaan onder als monument beschermd werkend industrieel erfgoed: een beschermd monument waar een (semi-)industriële activiteit of een productieproces wordt uitgevoerd, of actieve machines of toestellen die mee beschermd zijn met een monument, een stads- of dorpsgezicht of een cultuurhistorisch landschap.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
...
```

### flemish-heritage-government-decree-2014 p-6ead9b535dee7b476e253736 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
In dit besluit wordt verstaan onder:
1° behandelende agentschap: de instantie waarbij een aanvraag tot opmaak van een geïntegreerd beheersplan wordt ingediend, namelijk het agentschap of het Agentschap voor Natuur en Bos;
1° /1 beheersdienst: het agentschap of een andere Vlaamse administratieve overheid die ermee belast is de beheersovereenkomsten te sluiten en op te volgen;
2° beheersmaatregel: het werk, de dienst of de handeling die de zakelijkrechthouder of beheerder in het kader van een beheersovereenkomst verricht, laat verrichten of achterwege laat, afhankelijk van de beheersdoelstelling;
3° beheerspakket: een geheel van beheersmaatregelen die tegemoetkomen aan een specifieke beheersdoelstelling;
4° belanghebbende: de zakelijkrechthouder en de gebruiker van het onroerend goed, de zakelijkrechthouders van percelen die grenzen aan het onroerend goed, de gemeente of de provincie waarin het onroerend goed gelegen is, het agentschap en in voorkomend geval de leden van de beheerscommissie;
5° beleidsprioriteiten: de beleidsdoelstellingen die de Vlaamse Regering formuleert en waarbij ze, al dan niet met een subsidieregeling, de lokale besturen aanmoedigt of verplicht om binnen de geformuleerde doelstellingen een eigen lokaal beleid te voeren;
6° bijwerken: de bijkomende werken of diensten die, door niet voorzienbare omstandigheden, tijdens de uitvoering van goedgekeurde werken of diensten noodzakelijk blijken en niet vermeld zijn in de kostenraming op basis waarvan de erfgoedpremie werd toegekend;
7° Commissie: de Vlaamse Commissie Onroerend Erfgoed, vermeld in artikel 3.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
8° ...
9° discipline: een bepaald vakgebied, specialisme of beroep binnen de onroerenderfgoedsector;
9° /1 erfgoedgemeenschap: een gemeenschap die bestaat uit organisaties en personen die een bijzondere waarde hechten aan het onroerend erfgoed, en die dat onroerend erfgoed wil behouden en doorgeven aan de toekomstige generaties;
10° forfaitaire werkzaamheden: de werkzaamheden of diensten, opgenomen in een door de minister vastgestelde lijst, die op forfaitaire basis overeenkomstig de bedragen, vermeld in die lijst, in aanmerking komen voor de toekenning van een erfgoed- of onderzoekspremie;
10° /1 geïntegreerd beheersplan: een beheersplan waarin één gebiedsgerichte beheerplanning voor een onroerend erfgoed, voor erfgoedlandschappen, een natuurdomein of voor een ander terrein, beheerd ten behoeve van het natuurbehoud wordt vooropgesteld, en/of waarbij in geval van het overlappen van de verschillende beschermingsstatuten de verschillende beleidsdoelstellingen op elkaar worden afgestemd. Dat geïntegreerde beheersplan omvat steeds de verschillende beheerdoelstellingen en garandeert één afgestemde gebiedsgerichte visie binnen de geldende regelgeving;
11° gespecialiseerde werkzaamheden:
a) werken of diensten aan:
1) orgels, beiaarden, torenuurwerken, luiklokken;
2) historische instrumenten;
3) beeldhouwwerken of grafstenen;
4) panelen, schilderijen, muurschilderingen;
```

### flemish-heritage-government-decree-2014 p-fa7930ebf302f7fb387f19dc (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
Als een onroerend goed dat opgenomen is in een vastgestelde inventaris ook als erfgoedlandschap opgenomen is in een ruimtelijk uitvoeringsplan, geldt de verplichting vermeld in artikel 6.7.1 en 6.7.2.
```

### flemish-heritage-government-decree-2014 p-f3dc37ed3fdd344be97f3b91 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
De zakelijkrechthouder en de gebruiker van een beschermd goed zijn verplicht de instandhouding en het onderhoud ervan te verzekeren door:
1° het goed als een goede huisvader te beheren en de nodige voorzorgsmaatregelen te nemen tegen schade ten gevolge van brand, blikseminslag, diefstal, vandalisme, wind of water;
2° de toestand van het goed regelmatig te controleren;
3° regulier onderhoud uit te oefenen;
4° onmiddellijk passende consolidatie- en beveiligingsmaatregelen te nemen in geval van nood.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### flemish-heritage-decree-2013 p-77efab05f3a9ad6abad53142 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
20° beveiligde zending : een van de volgende betekeningswijzen :
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
20°/1 bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed;
21° code van goede praktijk : geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en met betrekking tot het gebruik van detectoren en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap;
21° /1 cultuurgoederen: roerende goederen die omwille van hun erfgoedwaarde van algemeen belang zijn, waarvan het samen voorkomen met het gebouw een bijzondere waarde heeft en die ofwel ontworpen zijn voor of vervaardigd met het beschermd goed ofwel gerelateerd zijn aan de functie van het beschermd goed en waarvoor historische verbondenheid met het beschermd goed aangetoond kan worden. Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;
21°/2 cultuurhistorische landschapszorg: het stimuleren van het behoud, het herstel en de ontwikkeling van cultuurhistorische, fysisch-geografische en esthetische landschapswaarden en van typische landschapskenmerken waaronder kleine landschapselementen;
22° cultuurhistorisch landschap : een begrensde grondoppervlakte met een geringe dichtheid van bebouwing en een onderlinge samenhang waarvan de verschijningsvorm en de samenhang het resultaat zijn van natuurlijke processen en van maatschappelijke ontwikkelingen van algemeen belang wegens de erfgoedwaarde;
22° /1 datum van kennisgeving: tenzij een kennisgeving is gedaan met een beveiligde zending, worden ten aanzien van de geadresseerde de termijnen die beginnen te lopen vanaf een kennisgeving berekend:
a) als de kennisgeving is gedaan met een gewone brief: vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
b) als de kennisgeving is gebeurd per e-mail: vanaf de datum van de verzending, tenzij de geadresseerde het tegendeel bewijst;
23° erfgoedelementen : de structurele en visuele componenten die de eigenheid van het onroerend erfgoed bepalen en die de waarden vormen die aan de grondslag liggen van een bescherming;
24° erfgoedkenmerk : typologie, stijl, cultuur, datering, materiaal, biologische soort, thema of ander kenmerk;
25° erfgoedlandschap : een gebied dat wegens de erfgoedwaarde overeenkomstig de geldende regelgeving opgenomen is in een ruimtelijk uitvoeringsplan op basis van een onroerenderfgoedrichtplan of vastgestelde inventaris;
26° erfgoedwaarde : de archeologische, architecturale, artistieke, culturele, esthetische, historische, industrieel-archeologische, technische waarde, ruimtelijk-structurerende, sociale, stedenbouwkundige, volkskundige of wetenschappelijke waarde waaraan onroerende goederen en de cultuurgoederen die er integrerend deel van uitmaken hun huidige of toekomstige maatschappelijke betekenis ontlenen;
27° gebruiker : de natuurlijke persoon of rechtspersoon die houder is van een zakelijk of persoonlijk recht, met uitsluiting van de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever;
27° /1 ...;
28° handelingen : werkzaamheden, wijzigingen of activiteiten met gevolgen voor erfgoedwaarden;
28° /1 ingreep in de bodem: elke wijziging van de eigenschappen van de ondergrond door de verwijdering of toevoeging van materie, de verhoging of verlaging van de grondwatertafel, of het samendrukken van de materialen waaruit de ondergrond bestaat. Voor de berekening van de totale oppervlakte van de ingreep in de bodem wordt rekening gehouden met de oppervlakte van de vergunningsplichtige werken of handelingen zoals opgenomen in de vergunningsaanvraag;
```

### flemish-heritage-government-decree-2014 p-3265583087cc27982e4b2f8c (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
De erkende onroerenderfgoedgemeente kan in een gemeentelijk reglement in vrijstellingen voorzien zoals vermeld in artikel 5.4.1, derde lid, 9° en artikel 5.4.2, vierde lid, 2°, van het Onroerenderfgoeddecreet van 12 juli 2013. Dat gemeentelijk reglement motiveert in het voormelde geval op basis van waarnemingen en wetenschappelijke argumenten welke percelen vrijgesteld worden omdat ze met hoge waarschijnlijkheid geen archeologische waarde hebben of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert. Het gemeentelijk reglement bevat in het voormelde geval ook een plan waarop die percelen nauwkeurig worden aangeduid.
De erkende onroerenderfgoedgemeente bezorgt aan het agentschap na de goedkeuring door de gemeenteraad:
1° het gemeentelijk reglement, vermeld in artikel 5.4.1, derde lid, 9°, van het Onroerenderfgoeddecreet van 12 juli 2013;
2° een geactualiseerde GIS-laag met een nauwkeurige aanduiding van alle vrijgestelde percelen binnen haar grondgebied.
Het agentschap maakt de geactualiseerde GIS-laag publiek toegankelijk op zijn website.
De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap.
```

### flemish-heritage-government-decree-2014 p-95941c6eabb820cc45d941a7 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;
4° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het verwijderen van voegen en het hervoegen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
5° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het structureel en fundamenteel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen.
```

### flemish-heritage-government-decree-2014 p-9ddc6951825e94bc7e019cdb (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-100455ed9a8bc7a3a0d9da3e (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
§ 3. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of voor een wijziging van de vegetatie vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als voor handelingen aan of in beschermde goederen een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
Het advies van het agentschap, vermeld in het eerste en tweede lid, toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit en in voorkomend geval aan de beheersdoelstellingen, opgenomen in het goedgekeurde beheersplan van het betrokken onroerend erfgoed.
Het advies van het agentschap, vermeld in het eerste en tweede lid, heeft de volgende rechtsgevolgen :
1° als uit het advies blijkt dat het aangevraagde strijdig is met direct werkende normen binnen het beleidsveld onroerend erfgoed of als dergelijke strijdigheid manifest reeds uit het aanvraagdossier blijkt, wordt de vergunning, toelating, machtiging, ontheffing of afwijking geweigerd of worden in de aan de vergunning, toelating, machtiging, ontheffing of afwijking verbonden voorwaarden waarborgen opgenomen met betrekking tot de naleving van de regelgeving betreffende het onroerend erfgoed. Onder « direct werkende normen » wordt verstaan : supranationale, wetskrachtige, reglementaire of beschikkende bepalingen die op zichzelf volstaan om toepasbaar te zijn, zonder dat verdere reglementering met het oog op precisering of vervollediging noodzakelijk is;
2° als uit het advies blijkt dat het aangevraagde onwenselijk is in het licht van doelstellingen of zorgplichten die gehanteerd worden binnen het beleidsveld onroerend erfgoed kan de vergunning, toelating, machtiging, ontheffing of afwijking worden geweigerd. Onder « doelstellingen of zorgplichten » wordt verstaan : internationaalrechtelijke, Europeesrechtelijke, wetskrachtige, reglementaire of beschikkende bepalingen die de overheid bij de uitvoering of de interpretatie van de regelgeving of het voeren van een beleid verplichten tot de inachtneming van een bepaalde doelstelling of van bepaalde voorzorgen, zonder dat deze op zichzelf beschouwd voldoende juridisch duidelijk zijn om onmiddellijk te kunnen worden uitgevoerd.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (cited by lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-soil-decree-2006 p-3cf7ce39bb70aa31e11f6bfd (context by lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9)

```text
De Vlaamse Regering kan bij algemene regel bepalen dat de exploitanten van bepaalde categorieën van risico-inrichtingen binnen een door haar bepaalde termijn en vervolgens periodiek volgens de door haar bepaalde periodiciteit op eigen initiatief en op eigen kosten een oriënterend bodemonderzoek moeten uitvoeren.
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (context by lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-935153af3461d9e9d7bda7d5 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.
Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen.
```

### flemish-soil-decree-2006 p-d76d07c7466737d8f38e671d (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 4. Als uit het verslag van beschrijvend bodemonderzoek, uit het verslag van oriënterend en beschrijvend bodemonderzoek of uit het grondeninformatieregis-ter blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :
1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;
2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de bodemsanering en de eventuele nazorg uit te voeren, moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 1°.
```

### flemish-soil-decree-2006 p-4354cc07d9f506ab2132af49 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 5. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 3 beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-c5803b5221c7ce3804a8e1e8 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-aaa729f70ffdbec0071a2e19 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd.
```

### flemish-soil-decree-2006 p-0ebf46cecadaf3691d40b3e8 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen.
Zij voegen bij deze melding de volgende documenten :
1° het verslag van oriënterend en beschrijvend bodemonderzoek of het verslag van beschrijvend bodemonderzoek, voor zover de OVAM daarvan nog niet in het bezit is;
2° een kostenraming van de bodemsanering en de eventuele nazorg, opgemaakt door een bodemsa-neringsdeskundige;
3° ...
```

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### flemish-soil-decree-2006 p-afbbbca6a379b2bcccfa9445 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht.
```

### flemish-soil-decree-2006 p-7e9c803f27d5726fe378b9f5 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek.
De vrijstelling van de bodemonderzoeksverplichting, vermeld in artikel 31, §1 en §2, die de eigenaar of de verwerver krachtens artikel 31, §3 of §4, heeft verkregen, vervalt van rechtswege voor de betrokken eigenaar of verwerver bij vast- stelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken eigenaar of verwerver van rechtswege de verplichting om het oriënterend bodemonderzoek uit te voeren binnen de door OVAM bepaalde termijn.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-8d23b9ff0dd8a54073676546 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
Bij de uitbetaling van de erfgoedpremie wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.30 zijn uitgevoerd, die door het agentschap goedgekeurd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-9bccc3917c0762e46b4b037d (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:
1° hij heeft de werken of diensten niet uitgevoerd binnen de maximale uitvoeringstermijn vermeld in de oproep. De maximale uitvoeringstermijn gaat in op de dag na de dag van de toekenning vermeld in artikel 11.2.31;
2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie binnen een termijn van een jaar, die ingaat op de dag na de laatste dag van de maximale uitvoeringstermijn vermeld in de oproep.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kunnen de termijnen, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, is verstreken, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-39eaaaddaf1b47f2618e7bf5 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-bff94924-80ef-4605-b22d-4fc78d0d3c84)

```text
...
```

### flemish-soil-decree-2006 p-c01d6016091cdbc09638f6c3 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-782098f44f9e4f28bf726989 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de grond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden vooraleer de overdrager of in voorkomend geval de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-375d1fa3b9c06c13f44911e4 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-bacf8683910d5749eca62bf4 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.
Onder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
```

### flemish-soil-decree-2006 p-d96ad39b76af3009d5e3c281 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1.
```

### flemish-soil-decree-2006 p-406a0ecbb067e42a2119058e (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-ef0a1ff512405e9cbd4fc1c5 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-2d8c64e199667b75fc2b93c9 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-46c7dcb6c51ce0a8740627f6 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-56ac02be5f2ddfd7f989d7f0 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 3. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst, zijn de bepalingen van dit artikel van overeenkomstige toepassing als er een ernstige bodemverontreiniging aanwezig is.
```

### flemish-soil-decree-2006 p-0a65ed5a9624097630a8dc00 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§4. De Vlaamse Regering kan nadere regels vaststellen over de wijze waarop de inhoud van de bodemverontreinigingsverkenner en de bodemverontreinigingsfiches wordt weergegeven.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-60b98cefc002b168be51130b (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-47508d24e8eae53c94900b3f (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast.
```

### flemish-soil-decree-2006 p-0c0cfb95a2a0823e42904836 (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° primaire oppervlaktedelfstoffen als vermeld in het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;
2° delfstoffen die in grindwinningsgebieden volgens het decreet van 14 juli 1993 tot oprichting van het Grindfonds en tot regeling van de grondwinning ontgonnen worden;
3° ingevoerde minerale delfstoffen die als geologische afzetting in hun natuurlijke staat ontgonnen worden;
4° bagger- en ruimingsspecie die wordt teruggestort in de waterloop waaruit ze afkomstig is als vermeld in rubriek 2.3.7, b), van de indelingslijst, vermeld in artikel 5.5.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-ea1a58badfaa4f98e8fc4c87 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
§ 1. De Vlaamse Regering is bevoegd om een rechtspersoon te erkennen als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie voor het uitvoeren van de taken met betrekking tot de procedure voor het traceren van bodemmaterialen, vastgesteld door de Vlaamse Regering krachtens de bepalingen van artikel 138, § 1.
```

### flemish-soil-decree-2006 p-430f97f28b94b954065538c2 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht. De subsidies kunnen ook worden toegekend voor door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten voor beschrijvende bodemonderzoeken of bodemsaneringen voor dergelijke historische bodemverontreiniging, volgens de voorwaarden die de Vlaamse Regering vaststelt.
Het eerste lid is van overeenkomstige toepassing op de gemengde bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, en waarop de bepalingen voor historische bodemverontreiniging van toepassing zijn conform artikel 27, § 2.
De Vlaamse Regering stelt de nadere regels voor de subsidies vast.
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

### flemish-soil-decree-2006 p-62457d9634bc24cb84cc34b9 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
§1. De OVAM maakt informatie uit het grondeninformatieregister en informatie over zorgzaam beheer van bodems via een bodemverontreinigingsverkenner en bodemverontreinigingsfiches toegankelijk.
De informatie uit het grondeninformatieregister, vermeld in het eerste lid, heeft onder meer betrekking op de volgende elementen:
1° de ligging van gronden;
2° de bodemkwaliteit van gronden;
3° informatie over de bescherming van mens en milieu tegen de risico’s van bodemverontreiniging;
4° de onderliggende data van de informatie, vermeld in punt 2° en 3°.
```

### flemish-soil-decree-2006 p-d39862839ecea9f602fc9987 (context by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714)

```text
...
```

### flemish-soil-decree-2006 p-805781e70a875e078c999b03 (context by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714)

```text
...
```

### flemish-soil-decree-2006 p-f39aeb08677712aacede904c (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714)

```text
§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-7dbe95c7eaeb0dff7894f8cc (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving.
De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-f3ecca7de2875d3d2b33a305 (context by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-government-decree-2014 p-ca68509b93467a8c320c3854 (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:
1° bij de aanstelling van ontwerpers en uitvoerders wordt minstens rekening gehouden met de volgende elementen:
a) de relevante studie- en beroepskwalificaties;
b) de algemene deskundigheid met betrekking tot de specifieke projectopdracht;
c) een vermelding van het gedeelte van de opdracht dat de ontwerper of uitvoerder minstens in eigen beheer zal uitvoeren;
2° de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten aan beschermde goederen en erfgoedlandschappen wordt minstens gegund op basis van de volgende gunningscriteria:
a) een conceptnota, met omschrijving van de aanpak en de methodologie van de opdracht;
b) de aanpak inzake duurzaamheid;
c) de vermelding van welke diensten voor welk ereloon geleverd zullen worden;
d) als dat van toepassing is: de visie op de werfopvolging.
```

### flemish-heritage-government-decree-2014 p-5688819d0cb2218d1ff3f899 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
In de meerjarenpremieovereenkomst wordt de fasering van het overheidsengagement en de termijn van indiening van het einddossier vastgelegd.
De Vlaamse Regering kan in de meerjarenpremieovereenkomst onder andere voorwaarden opleggen met betrekking tot:
1° de indiening van premiedossiers, met het oog op de periodieke uitbetaling van voorschotten, overeenkomstig de vastgelegde fasering;
2° het maximale bedrag dat jaarlijks in aanmerking kan worden genomen voor de berekening van de premie;
3° de rapportering over de voortgang van de beheersmaatregelen, werkzaamheden of diensten;
4° de publieke toegankelijkheid tijdens en na de uitvoering van de werken of diensten;
5° de uitvoering van het beheersplan.
De minister kan de voorwaarden nader omschrijven of uitbreiden.
```

### flemish-heritage-government-decree-2014 p-f13496e837d563cc313653c0 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Na de controle van het einddossier legt het agentschap de definitieve bijdrage van het Vlaamse Gewest vast, overeenkomstig artikel 11.2.37 tot en met artikel 11.2.39 en gaat het over tot uitbetaling. Als op basis van deze controle blijkt dat de totale bijdrage van het Vlaamse Gewest lager ligt dan het oorspronkelijk geraamde bedrag, dan zal de bijdrage voor de laatste fase naar verhouding worden verminderd, of zullen eventueel te veel uitgekeerde bijdragen worden teruggevorderd.
De uiteindelijke bijdrage van het Vlaamse Gewest kan niet hoger liggen dan het bedrag dat bij de ondertekening van de meerjarenpremieovereenkomst werd overeengekomen.
Als de bijdrage van het Vlaamse Gewest wordt aangepast overeenkomstig dit artikel, wordt een afrekening schriftelijk of via het daarvoor voorziene digitale platform ter kennis gebracht van de premienemer.
```

### flemish-heritage-government-decree-2014 p-897e00855ef8e063928ba92d (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:
1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;
2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9, lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-dd40d7c55db7a4b52f423a4c (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
De samenstelling van het einddossier wordt omschreven in de meerjarenpremieovereenkomst en omvat minstens:
1° een gedetailleerd overzicht van alle uitgevoerde werken of diensten;
2° een afrekening die postgewijs gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten volledig betaald zijn.
```

### flemish-heritage-government-decree-2014 p-98ea19434678d5b17c3e9cb2 (cited by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
De premienemer is verantwoordelijk voor het bewaken van de kwaliteit bij de uitvoering van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-96fa6faea1cc1af34a4dfc46 (context by lk-c3e51d94-194a-48f1-b16d-132f49b986d9)

```text
In de overeenkomst, die gesloten is tussen de premienemer en de uitvoerder van de werken of diensten of voorafgaande onderzoeken, moet uitdrukkelijk worden bepaald dat de uitvoerder verplicht is een register bij te houden van de diensten, maatregelen of werkzaamheden die hij door onderaannemers laat uitvoeren.
```

