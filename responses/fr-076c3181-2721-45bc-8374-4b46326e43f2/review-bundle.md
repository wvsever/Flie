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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 }
]
```

## lk-21b7f3cc-fb84-4353-8755-f368fdf153d8

- inputSha256: `1bcf65dc426bbf7e244dfe6a09da9890e6522c0d021310a8139ecf7fd737533e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context), flemish-heritage-government-decree-2014/p-22ab96f8afee967a364b0a6e (cited), flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21b7f3cc-fb84-4353-8755-f368fdf153d8","kind":"threshold","title":"One human remains archaeology premium per mandatory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-22ab96f8afee967a364b0a6e","versionId":"1456029","versionStart":"2023-01-01","quote":"In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-22ab96f8afee967a364b0a6e","versionId":"1456029","versionStart":"2023-01-01","quote":"In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren."}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"At most one premium for all required human inhumation remains research methods under applicable code, archaeology note or note.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.11.5. (Codex version 1456029; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe

- inputSha256: `5f5d5aac600334beca0456aab7848320101138c688ae805263cb01caf47f130c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","kind":"financial","title":"Heritage premium public funding cap and disclosure","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen."}],"actor":{"text":"Heritage or research premium beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Combined public contributions including EU funds cannot exceed demonstrated actual cost; disclose other public contributions when requesting the balance; reduce the premium if the cap is exceeded.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.1.2. (Codex version 1542463; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-21e5db3d-bbee-424c-831f-090c527c9160

- inputSha256: `a3af6946b2e4cbd60255a24a0270c887c437e3110e7c441a14e0dbc8f2ebb1a2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (context), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21e5db3d-bbee-424c-831f-090c527c9160","kind":"deadline","title":"Heritage premium: start within one year and request extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"Daarvoor richt de premienemer vóór de termijn verstreken is"}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1","e2","e3"]},"action":{"text":"Start works or services within one year on pain of lapse; request justified extension before deadline if exceptional circumstances arise.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"One extension of up to one year in exceptional circumstances with explicit agency approval.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"One year beginning day after article 11.2.20 first paragraph decision.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-220870bc-dd98-4463-8418-340da28c6e86

- inputSha256: `bb3d4f8a090f9a058a6c1dca7ebc5d3aa392923593d8e8ef39d3d6d462fffa51`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (context), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (cited), flemish-heritage-government-decree-2014/p-96a7a86c085652d1ffc5e498 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-220870bc-dd98-4463-8418-340da28c6e86","kind":"deadline","title":"Heritage municipality financial reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april."}],"actor":{"text":"Recognized heritage municipality","evidenceIds":["e1","e2"]},"action":{"text":"Submit financial report to agency by 30 April for annual supervision.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.40. (Codex version 1456008; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b

- inputSha256: `5ee2ddabff3bfda3f316df44631f4dac21e6dc0af0c3c71c27910df8511b0586`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-98ea19434678d5b17c3e9cb2 (context), flemish-heritage-government-decree-2014/p-96fa6faea1cc1af34a4dfc46 (cited), flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b","kind":"obligation","title":"Heritage premium contract: subcontracted work register clause","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-96fa6faea1cc1af34a4dfc46","versionId":"1413715","versionStart":"2020-12-15","quote":"In de overeenkomst, die gesloten is tussen de premienemer en de uitvoerder van de werken of diensten of voorafgaande onderzoeken, moet uitdrukkelijk worden bepaald dat de uitvoerder verplicht is een register bij te houden van de diensten, maatregelen of werkzaamheden die hij door onderaannemers laat uitvoeren."}],"actor":{"text":"Premium beneficiary and contractor performing work, services or preliminary studies","evidenceIds":["e1"]},"action":{"text":"Include express contractual obligation for contractor to keep register of subcontracted services, measures or works.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.5.4; version 1413715 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe

- inputSha256: `6c3f6a4e4af2b230df2c677cd581d55305b3cbf3c64b00b99b369779f2b393e1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bdd17017c1f2f5d86bccb926 (context), flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (cited), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context), flemish-heritage-government-decree-2014/p-bc60617f9b73de5640e9f8f7 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (cited), flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe","kind":"obligation","title":"Protected property works authorisation: dossier submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc6ebc0dd3e5545dd9f1eda1","versionId":"1413725","versionStart":"2020-12-15","quote":"De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap."}],"actor":{"text":"Applicant for authorisation under article 6.3.1 second paragraph","evidenceIds":["e1","e2"]},"action":{"text":"Submit in writing or through the designated digital platform to the agency or, where applicable, the college of mayor and aldermen of the recognized heritage municipality where the protected property lies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Standalone heritage authorization procedure under Article 6.3.1 second paragraph for protected monuments, cultural-historical landscapes or archaeological sites where the permit or other authorization regime in its first paragraph does not apply.","evidenceIds":["e3"]}],"exceptions":[{"text":"Applications involving parcels in several municipalities are submitted to the agency.","evidenceIds":["e1","e2"]},{"text":"A combined standard-procedure heritage premium and planned-works authorisation application under Article 11.2.19 is filed with the agency, including where the heritage municipality would otherwise be competent.","evidenceIds":["e4"]}],"limitations":["Unreviewed research from archived Art. 6.3.2; version 1413695 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","This record covers the submission route, not the minimum dossier contents in Article 6.3.2 or special routes brought into this procedure by other provisions, including Article 6.3.12."]}
```

## lk-2748369f-576b-4f56-abf6-501c039a335a

- inputSha256: `23e49d24a4ccc0f4a2a86841256f51715eb6570d5d3b901a5ce62021432e3e49`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (context), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (cited), flemish-heritage-government-decree-2014/p-4bca3fa844743fcd2438773c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2748369f-576b-4f56-abf6-501c039a335a","kind":"deadline","title":"Heritage municipality cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d8de9272c119e2af27b3cfbc","versionId":"1456005","versionStart":"2023-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst."}],"actor":{"text":"Agency and recognized heritage municipality","evidenceIds":["e1"]},"action":{"text":"Sign cooperation agreement by 1 November of approval year.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.37. (Codex version 1456005; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7

- inputSha256: `69e943ef36d65ee414d667bdf9362776220f2302ac61d7c7e06eb1257c31dc0f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ddbb8aa48c6aac7e16478bfd (context), flemish-heritage-government-decree-2014/p-fd15647ecb670db30c34aee2 (cited), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-decree-2013/p-70b3f0e8061fcfaeee8fbce1 (context), flemish-heritage-decree-2013/p-405918af06522bc8afe20dc7 (cited), flemish-heritage-decree-2013/p-e5bccbd299566102ff29428d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7","kind":"deadline","title":"Recognised archaeologist: publish final report under article 5.5.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd15647ecb670db30c34aee2","versionId":"1361336","versionStart":"2019-04-01","quote":"De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.5.4, derde en vierde lid, van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd15647ecb670db30c34aee2","versionId":"1361336","versionStart":"2019-04-01","quote":"Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-405918af06522bc8afe20dc7","versionId":"1349487","versionStart":"2019-04-01","quote":"De erkende archeoloog meldt aan het agentschap de aanvang van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving met het oog op wetenschappelijke vraagstellingen."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Publish the article 5.5.4 third and fourth paragraph final report matching the agency submission except privacy- and business-sensitive information.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Final report in the scientific-question investigation or excavation procedure under Article 5.5.4 of the decree, not the ordinary permit-related final-report procedure.","evidenceIds":["e3"]}],"exceptions":[{"text":"Exclude privacy- and business-sensitive information.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 180 days beginning the day after submission to agency.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.5.7; version 1361336 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-863df514f9d08060dba2fefe8e62f0eb. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The two-year submission deadline under Article 5.5.4 and the 180-day publication deadline under implementing Article 5.5.7 are distinct."]}
```

## lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd

- inputSha256: `bf5a312164985d152ced8f027efd6a7d6bb89cdde4f31c64627a16642e2f1d34`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (context), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (cited), flemish-heritage-government-decree-2014/p-7a567f1665d31aca195f80cb (context), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (cited), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (context), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (cited), flemish-heritage-government-decree-2014/p-82868714a79eab6b3db037b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd","kind":"obligation","title":"Heritage authorisation grant: public notice or secured communication","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6ead9b535dee7b476e253736","versionId":"1497978","versionStart":"2025-01-01","quote":"belanghebbende: de zakelijkrechthouder en de gebruiker van het onroerend goed, de zakelijkrechthouders van percelen die grenzen aan het onroerend goed, de gemeente of de provincie waarin het onroerend goed gelegen is, het agentschap en in voorkomend geval de leden van de beheerscommissie;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-366c27092409ec55fde17112","versionId":"1361346","versionStart":"2019-01-01","quote":"De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14."}],"actor":{"text":"Authorisation applicant","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Post visible notice of the grant at the site for ten days OR send notice by secured delivery to the Article 2 point 4 interested parties (rights holder and user of the property, rights holders of bordering parcels, municipality or province where located, agency and where applicable management committee members); retain proof for appeal authorities.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Express or tacit grant in the first-instance standalone heritage authorization procedure under Articles 6.3.5–8.","evidenceIds":["e1","e6"]}],"timing":[{"text":"Posting alternative: ten days.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Art. 6.3.7; version 1278834 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Ten-day posting does not by itself permit commencement: the distinct Article 6.3.8 30-day suspensive appeal rule applies."]}
```

## lk-37df5a05-969a-4bbd-a102-567a13a80d21

- inputSha256: `e8cf69b5d2828b1569230d655eaacaf7ef819c8d35acf71f0a8953b0c1c5fa21`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-af6edd337521d29cd4c80f66 (context), flemish-heritage-government-decree-2014/p-e3910e96e815dae1d5acfb6c (cited), flemish-heritage-government-decree-2014/p-2c39ca5babedd770b0edf13f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37df5a05-969a-4bbd-a102-567a13a80d21","kind":"threshold","title":"One intrusive archaeological investigation premium per compulsory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e3910e96e815dae1d5acfb6c","versionId":"1368521","versionStart":"2019-04-01","quote":"In het kader van een verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem kan hoogstens één premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e3910e96e815dae1d5acfb6c","versionId":"1368521","versionStart":"2019-04-01","quote":"In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem : alle methodes van archeologisch vooronderzoek met ingreep in de bodem die de erkende archeoloog overeenkomstig de code van goede praktijk moet uitvoeren om de archeologienota en, in voorkomend geval, de nota op te maken."}],"actor":{"text":"Applicant for compulsory intrusive preliminary archaeological investigation premium","evidenceIds":["e1"]},"action":{"text":"At most one such premium may be awarded in the compulsory investigation framework.","evidenceIds":["e1"]},"conditions":[{"text":"Compulsory investigation means all intrusive preliminary investigation methods that the recognized archaeologist must perform under the code of good practice to prepare the archaeological note and, where applicable, the later note.","evidenceIds":["e2"]}],"quantities":[{"text":"At most one premium.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.10.6; version 1368521 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","One-premium ceiling is not a guarantee of entitlement. Other premium conditions and exclusions apply."]}
```

## lk-3d025e88-6a6d-4030-a982-7ca43277b72e

- inputSha256: `8c8eeaed279e5abd9be8867083c1f997280c6237ad8a179f5ec5d2558d5571b4`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context), flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (cited), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d025e88-6a6d-4030-a982-7ca43277b72e","kind":"financial","title":"Heritage depot subsidy base and adjustment criteria","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De subsidie bevat personeelsmiddelen voor eigen personeel."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"}],"actor":{"text":"Eligible heritage depot","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Annual base subsidy is at least EUR 85,000 plus an amount linked to inhabitants, territory and collection size; verify indexing and applicable unit prices.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.1.24. (Codex version 1455993; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-3e2f16bf-0534-4688-98c1-b113d907d7c1

- inputSha256: `4e66cda11eb1210e79f3c850b58ba7bfb24622b10c4954ecd5082674529e0a79`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8c8a3b01de3da80c489e53c5 (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (cited), flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2f16bf-0534-4688-98c1-b113d907d7c1","kind":"exception","title":"Heritage management-plan exemption extends to inventory permission","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-318d73ecc59d95c4b2f64cc8","versionId":"1455961","versionStart":"2023-01-01","quote":"Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling."}],"actor":{"text":"Person carrying out qualifying heritage works","evidenceIds":["e1"]},"action":{"text":"Where an approved management plan exempts the action from authorization or notification and inventory listing also triggers authorization, the inventory authorization is likewise waived.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 4.2.5. (Codex version 1455961; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad

- inputSha256: `0eba14608934a172027a969c504e7be8330eb3150942f16b754eedb697be0c89`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","kind":"financial","title":"Heritage subsidy annual health-index adjustments","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027."}],"actor":{"text":"Authority calculating listed subsidies","evidenceIds":["e1","e2","e3"]},"action":{"text":"Index depot subsidy from 2023 using December 2022 base, municipality subsidy from 2025 using December 2024 base, intermunicipal service subsidy from 2028 using December 2027 base; use preceding December health index.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.1.43. (Codex version 1456011; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-402c77ca-843a-4040-b596-d185230b7f84

- inputSha256: `555432518f942c88078a9000d8c99bec9103449cab6c551c890e9a8b4063f87a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-fa7930ebf302f7fb387f19dc (context), flemish-heritage-government-decree-2014/p-f3dc37ed3fdd344be97f3b91 (cited), flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-decree-2013/p-7c8de4ad7035a67cca9dbff9 (context), flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (cited), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-402c77ca-843a-4040-b596-d185230b7f84","kind":"obligation","title":"Protected property regular maintenance and emergency safeguarding","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"De zakelijkrechthouder en de gebruiker van een beschermd goed zijn verplicht de instandhouding en het onderhoud ervan te verzekeren door:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"de toestand van het goed regelmatig te controleren;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"regulier onderhoud uit te oefenen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"onmiddellijk passende consolidatie- en beveiligingsmaatregelen te nemen in geval van nood."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"het goed als een goede huisvader te beheren en de nodige voorzorgsmaatregelen te nemen tegen schade ten gevolge van brand, blikseminslag, diefstal, vandalisme, wind of water;"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-649ffaad829a831d3891eec7","versionId":"1223572","versionStart":"2015-01-01","quote":"Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit."}],"actor":{"text":"Rights holder and user of protected property","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Ensure conservation and maintenance by prudent management and precautions against fire, lightning, theft, vandalism, wind and water, regular inspection and maintenance, and immediate appropriate consolidation and safeguarding measures in emergencies.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"General conservation and maintenance requirements apply only insofar as they do not differ from the particular requirements in the protection decision under decree Article 6.4.2.","evidenceIds":["e6"]}],"limitations":["Unreviewed research from archived Art. 6.1.1; version 1255250 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54

- inputSha256: `06256e8509a4f2ab02dd0969468ecde52ff0a1054f5c64d071b503b58032c45a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2d683ab1aa5e5df0271eb00d (context), flemish-heritage-government-decree-2014/p-4642eed1b1bd58a4ba72ce65 (cited), flemish-heritage-government-decree-2014/p-fa541fadefce8e806050aa94 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54","kind":"obligation","title":"Specialised heritage subcontracting: nominees and justified deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"In geval van onderaanneming voor gespecialiseerde werkzaamheden moet de aannemer aan wie de opdracht is toegewezen per specialiteit schriftelijk aan de opdrachtgever minstens drie onderaannemers opgeven en de garantie bieden dat met één van hen gewerkt zal worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Van het aantal, vermeld in het eerste lid, kan, door de premienemer of de ontwerper, gemotiveerd afgeweken worden."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Die onderaannemers zijn onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerders."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Als tijdens de uitvoering van de opdracht alle opgegeven onderaannemers verhinderd zijn ingevolge duidelijke overmacht, geeft de aannemer schriftelijk een nieuwe onderaannemer op."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Die onderaannemer is onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerder. De opdrachtgever beslist over de aanvaarding van de onderaannemers."}],"actor":{"text":"Contractor awarded the assignment","evidenceIds":["e1","e2"]},"action":{"text":"Name at least three subcontractors per speciality in writing to the client and guarantee using one.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Specialised work subcontracting under the premium framework.","evidenceIds":["e1","e2"]},{"text":"Nominated subcontractors must satisfy the same general expertise and educational and professional qualification criteria as the executors; the client decides acceptance.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Premium beneficiary or designer can justify deviation from the number.","evidenceIds":["e1","e2"]},{"text":"During execution, if all nominated subcontractors are prevented by clear force majeure, nominate a new subcontractor in writing who meets the same qualification criteria; the client decides acceptance.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"At least three per speciality by default.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.5.3; version 1255672 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-439c97e0-9b51-4f52-b673-c04092ea8e1b

- inputSha256: `601c401e888ff2a52e9f055341110d7c76087760e1971a9e41d0a6bc41621648`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (context), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-439c97e0-9b51-4f52-b673-c04092ea8e1b","kind":"deadline","title":"Heritage call preselection dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"Het preselectiedossier bevat minstens al de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"3° een globale kostenraming;"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit preselection dossier by the deadline in the call, including signed form, concept note, global cost estimate and applicable additional documents.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived Article 11.2.27/5. (Codex version 1553532; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-44ea3271-b739-431b-a366-00cf24db1eda

- inputSha256: `a56ece15ac51501c5746863a776b8fa8917cd801a6e80304213aba923a36f2eb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d57c3ca7742d064c053ee521 (context), flemish-heritage-government-decree-2014/p-a35230b04f132de00e46d92f (cited), flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44ea3271-b739-431b-a366-00cf24db1eda","kind":"financial","title":"Multi-year heritage premium extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-a35230b04f132de00e46d92f","versionId":"1413764","versionStart":"2020-12-15","quote":"Een meerjarenpremieovereenkomst kan eenmalig met maximaal 5 jaar verlengd worden door de Vlaamse Regering. De premienemer richt daartoe voor het verstrijken van de uitvoeringstermijn vermeld in de meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap, samen met een aangepast premiedossier zoals vermeld in artikel 11.4.3, tweede lid"}],"actor":{"text":"Premium beneficiary and Flemish Government","evidenceIds":["e1"]},"action":{"text":"A multi-year premium agreement can be extended once for at most five years; submit a reasoned request and amended dossier before the agreement deadline.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.4.5. (Codex version 1413764; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6

- inputSha256: `2d49cc663b54e4178750af772ca598c8b6743759e1f06fc2460cd7a0e6bbfc46`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5a9477eef7b5422f448b026e (context), flemish-heritage-government-decree-2014/p-0312a5e83c656965f9bcf6df (cited), flemish-heritage-government-decree-2014/p-93af13f9cfe0bdeea42077d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6","kind":"financial","title":"Intermunicipal heritage subsidy municipal matching contribution","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0312a5e83c656965f9bcf6df","versionId":"1455981","versionStart":"2026-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0312a5e83c656965f9bcf6df","versionId":"1455981","versionStart":"2026-01-01","quote":"1° erkend zijn overeenkomstig artikel 3.3.5;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0312a5e83c656965f9bcf6df","versionId":"1455981","versionStart":"2026-01-01","quote":"2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst."}],"actor":{"text":"Intermunicipal heritage service","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must be recognized and demonstrate that member municipalities jointly contribute at least the Flemish subsidy annually during the agreement.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.1.3. (Codex version 1455981; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57

- inputSha256: `bf8cb8b0402395b32240461934fbbcd2b3202c5f569044cbd99e85141c34985c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (context), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (cited), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57","kind":"financial","title":"Heritage depot annual advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten."}],"actor":{"text":"Subsidized heritage depot","evidenceIds":["e1","e2","e3"]},"action":{"text":"80% advance by 1 April of operating year; balance after annual supervision based on substantiated costs.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.1.25. (Codex version 1455994; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-4d016b45-4763-4d12-a10c-49e7f6586a48

- inputSha256: `5edb86576291dfe346416407193b1e4731552a6e31628428223740e43ba0a82d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (context), flemish-heritage-government-decree-2014/p-bf514198076aa2d8e7efceb0 (cited), flemish-heritage-government-decree-2014/p-bf6b82922ffbc318adf3997a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d016b45-4763-4d12-a10c-49e7f6586a48","kind":"financial","title":"Intermunicipal heritage service advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf514198076aa2d8e7efceb0","versionId":"1455986","versionStart":"2026-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf514198076aa2d8e7efceb0","versionId":"1455986","versionStart":"2026-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf514198076aa2d8e7efceb0","versionId":"1455986","versionStart":"2026-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten."}],"actor":{"text":"Subsidized intermunicipal heritage service","evidenceIds":["e1","e2","e3"]},"action":{"text":"Annual subsidy paid as an 80% advance by 1 April of the current operating year and balance after annual supervision based on substantiated costs.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.1.11. (Codex version 1455986; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-22ab96f8afee967a364b0a6e (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8)

```text
In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited by lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (context by lk-21e5db3d-bbee-424c-831f-090c527c9160, lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (cited by lk-21e5db3d-bbee-424c-831f-090c527c9160)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-605529a659812006b0cb54e0 (context by lk-21e5db3d-bbee-424c-831f-090c527c9160)

```text
Bij de uitbetaling van de erfgoedpremie volgens de standaardprocedure wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.20 uitgevoerd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-78bc76eedd9c834497c1448d (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-3a22c9fe35168d6061fd595d (cited by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-96a7a86c085652d1ffc5e498 (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Het agentschap voert jaarlijks een evaluatie uit op de naleving van de samenwerkingsovereenkomst. De erkende onroerenderfgoedgemeente bezorgt hiertoe aan het agentschap een jaarlijks rapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van de evaluatie, vermeld in het eerste lid.
Als er bij de jaarlijkse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-98ea19434678d5b17c3e9cb2 (context by lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b)

```text
De premienemer is verantwoordelijk voor het bewaken van de kwaliteit bij de uitvoering van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-96fa6faea1cc1af34a4dfc46 (cited by lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b)

```text
In de overeenkomst, die gesloten is tussen de premienemer en de uitvoerder van de werken of diensten of voorafgaande onderzoeken, moet uitdrukkelijk worden bepaald dat de uitvoerder verplicht is een register bij te houden van de diensten, maatregelen of werkzaamheden die hij door onderaannemers laat uitvoeren.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b)

```text
...
```

### flemish-heritage-government-decree-2014 p-bdd17017c1f2f5d86bccb926 (context by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
...
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (cited by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt.
Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (context by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe, lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe, lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (cited by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe, lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-bc60617f9b73de5640e9f8f7 (context by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
De werken of diensten waarvoor een erfgoedpremie wordt gevraagd volgens de standaardprocedure mogen pas worden gestart na ontvangst van de beslissing vermeld in artikel 11.2.20, eerste lid.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (cited by lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-e48568e1fc3795054c9f1cbb (context by lk-2748369f-576b-4f56-abf6-501c039a335a)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-d8de9272c119e2af27b3cfbc (cited by lk-2748369f-576b-4f56-abf6-501c039a335a)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.40;
4° de rapporteringsverplichtingen met het oog op de jaarlijkse evaluatie, vermeld in artikel 10.1.41;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-4bca3fa844743fcd2438773c (context by lk-2748369f-576b-4f56-abf6-501c039a335a)

```text
De subsidie omvat personeelsmiddelen voor eigen personeel en bedraagt:
1° als de subsidie wordt aangevraagd door Antwerpen, Brugge, Gent, Leuven en Mechelen: 90.000 euro;
2° als de subsidie wordt aangevraagd door een centrumstad als vermeld in artikel 19ter decies van het decreet van 5 juli 2002 tot vaststelling van de regels inzake de dotatie en de verdeling van het Vlaams Gemeentefonds, of door een gemeente waarin minstens twee werelderfgoederen gelegen zijn, met uitzondering van de steden, vermeld in punt 1° : 50.000 euro;
3° als de subsidie wordt aangevraagd door een gemeente die niet is vermeld in punt 1° of 2° : 10.000 euro.
In het eerste lid, 2° wordt verstaan onder werelderfgoed: een onroerend goed dat erkend is als werelderfgoed conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972.
```

### flemish-heritage-government-decree-2014 p-ddbb8aa48c6aac7e16478bfd (context by lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7)

```text
Het agentschap neemt een beslissing over de aanvraag tot toelating binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
Het agentschap bezorgt de gemotiveerde beslissing of de kennisgeving van de stilzwijgende beslissing met een beveiligde zending aan de erkende archeoloog of stelt die digitaal ter beschikking via het daarvoor voorziene digitale platform. De gemotiveerde beslissing vermeldt de voorwaarden die van toepassing zijn.
De toelating wordt verleend voor een termijn van maximaal twee jaar, die ingaat op de dag na de datum van de beslissing of het verstrijken van de termijn, vermeld in het eerste lid. Een afschrift van de toelating of de kennisgeving van de stilzwijgende beslissing is tijdens de uitvoering van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving ter beschikking op het terrein in kwestie.
```

### flemish-heritage-government-decree-2014 p-fd15647ecb670db30c34aee2 (cited by lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7)

```text
De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.5.4, derde en vierde lid, van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap. Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie.
```

### flemish-heritage-decree-2013 p-70b3f0e8061fcfaeee8fbce1 (context by lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7)

```text
Als het digitale platform, vermeld in de artikelen 5.4.6, 5.4.8, 5.4.12, 5.4.20, 5.4.21 en 5.5.4 omwille van technische redenen onbeschikbaar is, kan de erkende archeoloog of het agentschap indienen of verzenden per beveiligde zending.
```

### flemish-heritage-decree-2013 p-405918af06522bc8afe20dc7 (cited by lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7)

```text
De erkende archeoloog meldt aan het agentschap de aanvang van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving met het oog op wetenschappelijke vraagstellingen. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor ter beschikking stelt. Dit archeologierapport omvat minstens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak.
De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving een eindverslag aan het agentschap via het digitale platform dat het agentschap daarvoor ter beschikking stelt overeenkomstig de vastgestelde code van goede praktijk.
De erkende archeoloog publiceert het eindverslag. De Vlaamse Regering bepaalt de nadere regels daarvoor.
De eindverslagen van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgravingen met het oog op wetenschappelijke vraagstellingen worden digitaal ontsloten. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-e5bccbd299566102ff29428d (context by lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7)

```text
De Vlaamse Regering wint voorafgaand aan de voorlopige bescherming het advies in bij de colleges van burgemeester en schepenen van de betrokken gemeentebesturen en de departementen of agentschappen van de Vlaamse overheid bevoegd voor omgeving, mobiliteit en openbare werken en landbouw en visserij. Deze adviezen worden uitgebracht binnen een vervaltermijn van dertig dagen, ingaand de dag na deze van de ontvangst van de adviesvraag. Als deze termijn wordt overschreden, wordt het advies geacht gunstig te zijn.
De Vlaamse Regering wint voorafgaand aan de voorlopige bescherming het advies in bij de Vlaamse Commissie Onroerend Erfgoed. Dit advies wordt uitgebracht binnen een vervaltermijn van zestig dagen, ingaand de dag na deze van de ontvangst van de adviesvraag. Als deze termijn wordt overschreden, wordt het advies geacht gunstig te zijn.
De Vlaamse Regering brengt voorafgaand aan de voorlopige bescherming de zakelijkrechthouders van een monument of een onroerend goed in een archeologische site of stads- of dorpsgezicht op de hoogte. De zakelijkrechthouders kunnen binnen een vervaltermijn van zestig dagen, die ingaat op de dag na de kennisgeving, schriftelijk opmerkingen bezorgen aan het agentschap over de voorlopige bescherming.
Aan de verplichtingen, vermeld in het eerste tot en met het derde lid, kan worden voorbijgegaan in geval van dringende noodzakelijkheid.
```

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (cited by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-7a567f1665d31aca195f80cb (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
Als de toelating in beroep verleend wordt nadat ze in eerste aanleg is geweigerd, plakt de aanvrager gedurende tien dagen een mededeling die te kennen geeft dat de toelating is verleend op een goed zichtbare plek aan op de plaats waarop de toelating betrekking heeft.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
...
```

### flemish-heritage-government-decree-2014 p-6ead9b535dee7b476e253736 (cited by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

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

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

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

### flemish-heritage-government-decree-2014 p-82868714a79eab6b3db037b4 (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen, ingaand:
1° de dag na de datum waarop de personen of instanties, vermeld in artikel 6.3.6 en 6.3.7, eerste lid, 2°, het afschrift van de bestreden beslissing of de mededeling ontvangen;
2° de dag na de eerste dag van de aanplakking van de bestreden beslissing overeenkomstig artikel 6.3.7, eerste lid, 1°, in de overige gevallen.
```

### flemish-heritage-government-decree-2014 p-af6edd337521d29cd4c80f66 (context by lk-37df5a05-969a-4bbd-a102-567a13a80d21)

```text
Het archeologisch vooronderzoek met ingreep in de bodem mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de toepassing van de variabelen die overeenstemmen met het uitgevoerde vooronderzoek met ingreep in de bodem op de forfaitaire basiskosten, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-e3910e96e815dae1d5acfb6c (cited by lk-37df5a05-969a-4bbd-a102-567a13a80d21)

```text
In het kader van een verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem kan hoogstens één premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem : alle methodes van archeologisch vooronderzoek met ingreep in de bodem die de erkende archeoloog overeenkomstig de code van goede praktijk moet uitvoeren om de archeologienota en, in voorkomend geval, de nota op te maken.
```

### flemish-heritage-government-decree-2014 p-2c39ca5babedd770b0edf13f (context by lk-37df5a05-969a-4bbd-a102-567a13a80d21)

```text
Een premienemer dient de aanvraag van een premie voor archeologisch vooronderzoek met ingreep in de bodem in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-09a3ae04210ae970cfde3361 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
De subsidie bevat personeelsmiddelen voor eigen personeel.
De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:
1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
3° de grootte van de collectie.
De minister stelt de eenheidsprijzen per criterium vast.
```

### flemish-heritage-government-decree-2014 p-d1c40e98803deaf7add4df47 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-8c8a3b01de3da80c489e53c5 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
Een erkende onroerenderfgoedgemeente kan een toelatingsplicht opleggen voor de volgende handelingen aan één of meerdere onroerende goederen in een vast te stellen inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het wijzigen van de kleur van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
2° het fundamenteel en structureel wijzigen van de aanleg van tuinen, parken en begraafplaatsen met erfgoedwaarde;
3° het uitvoeren van de volgende handelingen in het interieur :
a) het verwijderen, vervangen of wijzigen van plafonds, gewelven, vloeren, trappen, binnenschrijnwerk;
b) het verwijderen, vervangen of wijzigen van waardevolle interieurdecoratie.
```

### flemish-heritage-government-decree-2014 p-318d73ecc59d95c4b2f64cc8 (cited by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling.
```

### flemish-heritage-government-decree-2014 p-bd0d60ea34323f9a86625ceb (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van de erkende onroerenderfgoedgemeente of via het daarvoor voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-100a217b849bf0c86c184a95 (context by lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad)

```text
Een erkende onroerenderfgoedgemeente kan een gemotiveerde aanvraag indienen om de samenwerkingsovereenkomst vervroegd te beëindigen. De aanvraag wordt schriftelijk ingediend bij het agentschap.
De minister neemt een beslissing over de aanvraag binnen een termijn van zestig dagen, die ingaat op de dag nadat de aanvraag is ingediend. Als de samenwerkingsovereenkomst vervroegd beëindigd wordt, loopt ze af op 31 december van het lopende jaar.
```

### flemish-heritage-government-decree-2014 p-dc23f07574d91d4100cc3a14 (cited by lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad)

```text
Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024.
Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-government-decree-2014 p-fa7930ebf302f7fb387f19dc (context by lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
Als een onroerend goed dat opgenomen is in een vastgestelde inventaris ook als erfgoedlandschap opgenomen is in een ruimtelijk uitvoeringsplan, geldt de verplichting vermeld in artikel 6.7.1 en 6.7.2.
```

### flemish-heritage-government-decree-2014 p-f3dc37ed3fdd344be97f3b91 (cited by lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
De zakelijkrechthouder en de gebruiker van een beschermd goed zijn verplicht de instandhouding en het onderhoud ervan te verzekeren door:
1° het goed als een goede huisvader te beheren en de nodige voorzorgsmaatregelen te nemen tegen schade ten gevolge van brand, blikseminslag, diefstal, vandalisme, wind of water;
2° de toestand van het goed regelmatig te controleren;
3° regulier onderhoud uit te oefenen;
4° onmiddellijk passende consolidatie- en beveiligingsmaatregelen te nemen in geval van nood.
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-decree-2013 p-7c8de4ad7035a67cca9dbff9 (context by lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
De zakelijkrechthouders en gebruikers van een beschermd goed behouden het in goede staat door de nodige instandhoudings-, beveiligings-, beheers-, herstellings- en onderhoudswerken.
```

### flemish-heritage-decree-2013 p-649ffaad829a831d3891eec7 (cited by lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit.
```

### flemish-heritage-decree-2013 p-c38b2194f8ce1e183fd7d163 (context by lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten.
```

### flemish-heritage-government-decree-2014 p-2d683ab1aa5e5df0271eb00d (context by lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54)

```text
Een premienemer is verplicht bij het onroerend goed in kwestie en in alle communicatie die voortvloeit uit het onderzoek, aan te geven dat een onderzoekspremie is toegekend. De minister kan nadere richtlijnen daarover bepalen.
```

### flemish-heritage-government-decree-2014 p-4642eed1b1bd58a4ba72ce65 (cited by lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54)

```text
In geval van onderaanneming voor gespecialiseerde werkzaamheden moet de aannemer aan wie de opdracht is toegewezen per specialiteit schriftelijk aan de opdrachtgever minstens drie onderaannemers opgeven en de garantie bieden dat met één van hen gewerkt zal worden. Die onderaannemers zijn onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerders.
Van het aantal, vermeld in het eerste lid, kan, door de premienemer of de ontwerper, gemotiveerd afgeweken worden.
Als tijdens de uitvoering van de opdracht alle opgegeven onderaannemers verhinderd zijn ingevolge duidelijke overmacht, geeft de aannemer schriftelijk een nieuwe onderaannemer op. Die onderaannemer is onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerder. De opdrachtgever beslist over de aanvaarding van de onderaannemers.
```

### flemish-heritage-government-decree-2014 p-fa541fadefce8e806050aa94 (context by lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54)

```text
In punt 7 van de bijlage bij het besluit van de Vlaamse Regering van 14 december 1983 houdende sommige maatregelen tot harmonisatie van de werking en van de presentiegelden en vergoedingen van adviesorganen worden de volgende wijzigingen aangebracht:
1° de woorden "Koninklijke Commissie voor Monumenten en Landschappen" worden vervangen door de woorden "Vlaamse Commissie Onroerend Erfgoed";
2° de volgende bepaling wordt toegevoegd:
"Vlaamse Commissie voor Varend Erfgoed".
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (context by lk-439c97e0-9b51-4f52-b673-c04092ea8e1b)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (cited by lk-439c97e0-9b51-4f52-b673-c04092ea8e1b)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-d57c3ca7742d064c053ee521 (context by lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
De Vlaamse Regering beslist op basis van het juryadvies vermeld in artikel 11.4.3, vierde lid uiterlijk op 1 oktober van respectievelijk het tweede of vierde jaar van de legislatuur welke projecten in aanmerking komen voor een meerjarenpremieovereenkomst. Het agentschap brengt de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-a35230b04f132de00e46d92f (cited by lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
Een meerjarenpremieovereenkomst kan eenmalig met maximaal 5 jaar verlengd worden door de Vlaamse Regering. De premienemer richt daartoe voor het verstrijken van de uitvoeringstermijn vermeld in de meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap, samen met een aangepast premiedossier zoals vermeld in artikel 11.4.3, tweede lid
```

### flemish-heritage-government-decree-2014 p-8b57fbc51dc9ede74e036a45 (context by lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
De financiële bijdrage van het Vlaamse Gewest in het kader van een meerjarenpremieovereenkomst wordt berekend overeenkomstig de bepalingen van de erfgoedpremie via oproep met toepassing van de premiepercentages vermeld in afdeling 2, onderafdeling 5 van dit hoofdstuk, eventueel rekening houdend met het bedrag dat in de meerjarenpremieovereenkomst voor een jaarlijkse fase als maximale berekeningsbasis vermeld wordt.
```

### flemish-heritage-government-decree-2014 p-5a9477eef7b5422f448b026e (context by lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-0312a5e83c656965f9bcf6df (cited by lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:
1° erkend zijn overeenkomstig artikel 3.3.5;
2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst.
Als de erkenning van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.3.12 of 3.3.13, heeft hij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is hij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als de samenstelling van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst gewijzigd wordt als vermeld in artikel 3.3.17, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-93af13f9cfe0bdeea42077d5 (context by lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6)

```text
De subsidieaanvraag bevat minstens de volgende elementen:
1° een actueel onroerenderfgoedbeleidsplan. Dat onroerenderfgoedbeleidsplan richt zich op de volledige looptijd van de samenwerkingsovereenkomst en omvat ook een actuele omgevingsanalyse;
2° een meerjarenbegroting waarin alle verwachte kosten en opbrengsten van de erkende intergemeentelijke onroerenderfgoeddienst opgenomen zijn, met vermelding van de bijdragen van de gemeenten die ervan deel uitmaken, vermeld in artikel 10.1.3, eerste lid, 2° ;
3° een document waarin minstens al de volgende vragen worden beantwoord:
a) welke expertise binnen de erkende intergemeentelijke onroerenderfgoeddienst aanwezig is;
b) welke initiatieven voor draagvlakverbreding worden genomen;
c) in voorkomend geval, op welke wijze de ondersteuning van erkende onroerenderfgoedgemeenten binnen het werkingsgebied zal worden aangepakt.
Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website. Als de aanvrager gelijktijdig een erkenning als intergemeentelijke onroerenderfgoeddienst en een subsidie aanvraagt, voegt hij de elementen, vermeld in het eerste lid, bij het modelformulier, vermeld in artikel 3.3.3.
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (context by lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (context by lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

### flemish-heritage-government-decree-2014 p-bf514198076aa2d8e7efceb0 (cited by lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-bf6b82922ffbc318adf3997a (context by lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

