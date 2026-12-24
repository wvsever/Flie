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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-21b7f3cc-fb84-4353-8755-f368fdf153d8

- inputSha256: `6032e5f167879ad0811d61f0d59e7ba73168956b27f0360daa4672acb29c9732`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context), flemish-heritage-government-decree-2014/p-22ab96f8afee967a364b0a6e (cited), flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21b7f3cc-fb84-4353-8755-f368fdf153d8","kind":"threshold","title":"One human remains archaeology premium per mandatory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-22ab96f8afee967a364b0a6e","versionId":"1456029","versionStart":"2023-01-01","quote":"In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-22ab96f8afee967a364b0a6e","versionId":"1456029","versionStart":"2023-01-01","quote":"In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren."}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"At most one premium for all required human inhumation remains research methods under applicable code, archaeology note or note.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.11.5. (Codex version 1456029; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.11.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-21e5db3d-bbee-424c-831f-090c527c9160

- inputSha256: `537712a6ee1c2845852c737560a05722a85c3bb1cf11689bc73c19cd57d6d544`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21e5db3d-bbee-424c-831f-090c527c9160","kind":"deadline","title":"Heritage premium under the standard procedure: start within one year, or the premium lapses, with one possible extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure"}],"actor":{"text":"Beneficiary of a heritage premium under the standard procedure","evidenceIds":["e1","e5","e6"]},"action":{"text":"Start the works or services within one year, on pain of lapse of the premium.","evidenceIds":["e1"]},"conditions":[{"text":"The premium was granted by a decision under Article 11.2.20, first paragraph, in the standard procedure for heritage premiums.","evidenceIds":["e1","e5","e6"]}],"exceptions":[{"text":"In exceptional circumstances and with the explicit consent of the agency, the term can be extended once, by at most one year. The beneficiary sends the agency a reasoned request, in writing or through the designated digital platform, before the term has expired.","evidenceIds":["e2","e3"]}],"timing":[{"text":"One year beginning on the day after the decision under Article 11.2.20, first paragraph.","evidenceIds":["e1"]},{"text":"After lapse, the beneficiary may not apply for a new premium for the same works or services for one year from the day after the one-year term or the extended term expired.","evidenceIds":["e4"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The rule stands in the subsection on the standard procedure (Articles 11.2.18 to 11.2.21). It is not stated for the heritage premium via call, whose articles contain no reference to this start term. The award decision is in lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312 and the notice of the start in lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710.","The article does not define exceptional circumstances and sets no term for the decision on the extension. Negative scenario: a heritage premium granted via call does not lapse under this article.","LR5 improvement 2026-12-23: scope limited to the standard procedure, extension request quoted in full and the one-year bar on a new application after lapse added (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.21, Art. 11.2.20, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b

- inputSha256: `68b7a860f863a9481c6452cb0ab1829596babc9ed44c6862198523faa611e667`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-98ea19434678d5b17c3e9cb2 (context), flemish-heritage-government-decree-2014/p-96fa6faea1cc1af34a4dfc46 (cited), flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b","kind":"obligation","title":"Heritage premium contract: subcontracted work register clause","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-96fa6faea1cc1af34a4dfc46","versionId":"1413715","versionStart":"2020-12-15","quote":"In de overeenkomst, die gesloten is tussen de premienemer en de uitvoerder van de werken of diensten of voorafgaande onderzoeken, moet uitdrukkelijk worden bepaald dat de uitvoerder verplicht is een register bij te houden van de diensten, maatregelen of werkzaamheden die hij door onderaannemers laat uitvoeren."}],"actor":{"text":"Premium beneficiary and contractor performing work, services or preliminary studies","evidenceIds":["e1"]},"action":{"text":"Include express contractual obligation for contractor to keep register of subcontracted services, measures or works.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.5.4; version 1413715 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.5.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe

- inputSha256: `10ede781f6a73bea1cf0c65520ad67ed0af518618ae7ecbb9a98a32cc5e8907a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bdd17017c1f2f5d86bccb926 (context), flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (cited), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context), flemish-heritage-government-decree-2014/p-bc60617f9b73de5640e9f8f7 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (cited), flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe","kind":"obligation","title":"Protected property works authorisation: dossier submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc6ebc0dd3e5545dd9f1eda1","versionId":"1413725","versionStart":"2020-12-15","quote":"De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap."}],"actor":{"text":"Applicant for authorisation under article 6.3.1 second paragraph","evidenceIds":["e1","e2"]},"action":{"text":"Submit in writing or through the designated digital platform to the agency or, where applicable, the college of mayor and aldermen of the recognized heritage municipality where the protected property lies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Standalone heritage authorization procedure under Article 6.3.1 second paragraph for protected monuments, cultural-historical landscapes or archaeological sites where the permit or other authorization regime in its first paragraph does not apply.","evidenceIds":["e3"]}],"exceptions":[{"text":"Applications involving parcels in several municipalities are submitted to the agency.","evidenceIds":["e1","e2"]},{"text":"A combined standard-procedure heritage premium and planned-works authorisation application under Article 11.2.19 is filed with the agency, including where the heritage municipality would otherwise be competent.","evidenceIds":["e4"]}],"limitations":["Unreviewed research from archived Art. 6.3.2; version 1413695 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","This record covers the submission route, not the minimum dossier contents in Article 6.3.2 or special routes brought into this procedure by other provisions, including Article 6.3.12."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.3.2, Art. 11.2.19, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2748369f-576b-4f56-abf6-501c039a335a

- inputSha256: `c212277c97ce478244501422d73aec0c49755d4b600546ff4818b0fcbd25570f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (context), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (cited), flemish-heritage-government-decree-2014/p-4bca3fa844743fcd2438773c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2748369f-576b-4f56-abf6-501c039a335a","kind":"deadline","title":"Heritage municipality cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d8de9272c119e2af27b3cfbc","versionId":"1456005","versionStart":"2023-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst."}],"actor":{"text":"Agency and recognized heritage municipality","evidenceIds":["e1"]},"action":{"text":"Sign cooperation agreement by 1 November of approval year.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.37. (Codex version 1456005; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.37, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7

- inputSha256: `089f31adf8ef8275f9ada6884d3b3eeb4a210a880954fabc2f131fd14ecefa8e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ddbb8aa48c6aac7e16478bfd (context), flemish-heritage-government-decree-2014/p-fd15647ecb670db30c34aee2 (cited), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-decree-2013/p-70b3f0e8061fcfaeee8fbce1 (context), flemish-heritage-decree-2013/p-405918af06522bc8afe20dc7 (cited), flemish-heritage-decree-2013/p-e5bccbd299566102ff29428d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7","kind":"deadline","title":"Recognised archaeologist: publish final report under article 5.5.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd15647ecb670db30c34aee2","versionId":"1361336","versionStart":"2019-04-01","quote":"De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.5.4, derde en vierde lid, van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd15647ecb670db30c34aee2","versionId":"1361336","versionStart":"2019-04-01","quote":"Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-405918af06522bc8afe20dc7","versionId":"1349487","versionStart":"2019-04-01","quote":"De erkende archeoloog meldt aan het agentschap de aanvang van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving met het oog op wetenschappelijke vraagstellingen."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Publish the article 5.5.4 third and fourth paragraph final report matching the agency submission except privacy- and business-sensitive information.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Final report in the scientific-question investigation or excavation procedure under Article 5.5.4 of the decree, not the ordinary permit-related final-report procedure.","evidenceIds":["e3"]}],"exceptions":[{"text":"Exclude privacy- and business-sensitive information.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 180 days beginning the day after submission to agency.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.5.7; version 1361336 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-863df514f9d08060dba2fefe8e62f0eb. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The two-year submission deadline under Article 5.5.4 and the 180-day publication deadline under implementing Article 5.5.7 are distinct."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.5.7, Art. 5.5.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd

- inputSha256: `14a839beaed7e2e52cbf47288c3a90a995c0be81357497936fe2343cd85c2a65`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (context), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (cited), flemish-heritage-government-decree-2014/p-7a567f1665d31aca195f80cb (context), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (cited), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (context), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (cited), flemish-heritage-government-decree-2014/p-82868714a79eab6b3db037b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd","kind":"obligation","title":"Heritage authorisation grant: public notice or secured communication","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6ead9b535dee7b476e253736","versionId":"1497978","versionStart":"2025-01-01","quote":"belanghebbende: de zakelijkrechthouder en de gebruiker van het onroerend goed, de zakelijkrechthouders van percelen die grenzen aan het onroerend goed, de gemeente of de provincie waarin het onroerend goed gelegen is, het agentschap en in voorkomend geval de leden van de beheerscommissie;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-366c27092409ec55fde17112","versionId":"1361346","versionStart":"2019-01-01","quote":"De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14."}],"actor":{"text":"Authorisation applicant","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Post visible notice of the grant at the site for ten days OR send notice by secured delivery to the Article 2 point 4 interested parties (rights holder and user of the property, rights holders of bordering parcels, municipality or province where located, agency and where applicable management committee members); retain proof for appeal authorities.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Express or tacit grant in the first-instance standalone heritage authorization procedure under Articles 6.3.5–8.","evidenceIds":["e1","e6"]}],"timing":[{"text":"Posting alternative: ten days.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Art. 6.3.7; version 1278834 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Ten-day posting does not by itself permit commencement: the distinct Article 6.3.8 30-day suspensive appeal rule applies."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98

- inputSha256: `d02d649c064e083ceab69396bb0c4ec4a5393bbc9aba38de1aad293cae77172f`
- dependencyDigests: `{"lk-df599afe-dc3c-4d02-bbcd-d88683037285": "b15ea0cb70df03d74061af7302236bb23f4cefb51aad05b7f97853a48b9b44d4"}`
- passages: flemish-heritage-government-decree-2014/p-65e93c7f5b1092360d61f2f0 (cited), flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (cited), flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (context), flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context), flemish-heritage-government-decree-2014/p-5d959453f7cab7b537f9c2e0 (context), flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (cited), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98","kind":"deadline","title":"Flemish heritage government decree art. 11.4.9, first and second paragraphs (version from 15 December 2020): if the phase dossier of a multi-year heritage premium agreement is filed together with the application for the heritage authorisation, the thirty-day decision term for the authorisation is extended to the date of the heritage agency's decision on that dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09e529ee3ec0e2e28b53ae70","versionId":"1413767","versionStart":"2020-12-15","quote":"Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09e529ee3ec0e2e28b53ae70","versionId":"1413767","versionStart":"2020-12-15","quote":"In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09e529ee3ec0e2e28b53ae70","versionId":"1413767","versionStart":"2020-12-15","quote":"Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-65e93c7f5b1092360d61f2f0","versionId":"1413766","versionStart":"2020-12-15","quote":"Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"}],"actor":{"text":"The premium beneficiary (premienemer, the client that commissions and pays for the works) that files both together; its contractor waits for the authorisation.","evidenceIds":["e1","e7"]},"action":{"text":"Cannot count on a decision on the authorisation within the ordinary thirty days: that decision term is extended to the date of the decision on the phase dossier.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The dossier for a phase under a multi-year premium agreement (art. 11.4.8), which must be filed before the works or services of that phase start, is filed at the same time as the application for the authorisation of the planned acts.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Without the combined filing the ordinary term applies: a decision within thirty days, counted from the day after the complete application was filed, failing which the authorisation is deemed approved (art. 6.3.5, first and second paragraphs).","evidenceIds":["e5","e6"]}],"timing":[{"text":"The extended term ends on the date of the decision referred to in the fourth paragraph, in which the agency communicates its agreement with the dossier, where applicable together with its decision on the authorisation.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Ordinary term displaced: 30 days. The extended term has no number of days.","evidenceIds":["e2","e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.4.9 is quoted in Codex version 1413767 (from 15 December 2020), art. 11.4.8 in version 1413766 (same date) and art. 6.3.5 in version 1278832 (from 1 January 2016), all without an end date; no future versions are archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Art. 6.3.5, second paragraph gives a tacit approval if no decision is taken within the term of the first paragraph. Because that term is extended, no tacit approval after thirty days can be assumed for a combined application; this is an inference, the article does not mention tacit approval.","The fourth paragraph mentions only the agency's agreement. What ends the extended term if the agency does not agree, asks for changes (art. 11.4.8, second paragraph) or does not decide is not stated and is unknown.","The agency sends a copy to the recognised heritage municipality within five days where applicable (third paragraph). Whether the extension also applies to a decision that the municipality must take on the authorisation is not stated; the parallel rule for the premium via call (art. 11.2.29) speaks expressly of the term of the agency.","Combining is optional (kan). Filing separately keeps the ordinary term for the authorisation, but the works of the phase still may not start before the dossier has been filed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-df599afe-dc3c-4d02-bbcd-d88683037285","evidenceIds":["e4","e1"],"note":"The phase dossier filed together with the application is the one required by art. 11.4.8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-345b8a0a-ac6e-4ba2-af68-5771576922ad

- inputSha256: `3b365aad25ad6ae038ead688b08f379e962e45f2f0e63399a3796e074dd2a0ee`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-345b8a0a-ac6e-4ba2-af68-5771576922ad","kind":"obligation","title":"Heritage operating subsidy (article 10.1.44): the agency supervises the use and evaluates the subsidy","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The heritage agency","evidenceIds":["e1"]},"action":{"text":"Supervises the use of the operating subsidy and evaluates the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the operating subsidy of article 10.1.44, which the minister may grant on their own initiative to a foundation or association with legal personality whose regular work contributes to Flemish heritage policy.","evidenceIds":["e2"]}],"timing":[{"text":"The evaluation takes place at the moments set in the grant decision of article 10.1.48. The text sets no moments for the supervision.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.54, first paragraph (version 1553529, publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period.","The fifth paragraph lets the agency take all measures it considers necessary for the supervision and evaluation; that power is not stated as a rule here. The act that inserted articles 10.1.44 to 10.1.55 with publisher start 3 December 2026 is not archived. Its entry into force and any transitional rule for subsidies already granted are UNKNOWN.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000e165, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the supervision and evaluation by the agency (article 10.1.54, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000e165","evidenceIds":["e1"],"note":"One-rule successor: the supervision and evaluation by the agency (article 10.1.54, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.54, Art. 10.1.44, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37df5a05-969a-4bbd-a102-567a13a80d21

- inputSha256: `37b7c571a80feef9affac4dfaf1236c74726d8b3714d41e55311cbbcc3add628`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-af6edd337521d29cd4c80f66 (context), flemish-heritage-government-decree-2014/p-e3910e96e815dae1d5acfb6c (cited), flemish-heritage-government-decree-2014/p-2c39ca5babedd770b0edf13f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37df5a05-969a-4bbd-a102-567a13a80d21","kind":"threshold","title":"One intrusive archaeological investigation premium per compulsory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e3910e96e815dae1d5acfb6c","versionId":"1368521","versionStart":"2019-04-01","quote":"In het kader van een verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem kan hoogstens één premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e3910e96e815dae1d5acfb6c","versionId":"1368521","versionStart":"2019-04-01","quote":"In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem : alle methodes van archeologisch vooronderzoek met ingreep in de bodem die de erkende archeoloog overeenkomstig de code van goede praktijk moet uitvoeren om de archeologienota en, in voorkomend geval, de nota op te maken."}],"actor":{"text":"Applicant for compulsory intrusive preliminary archaeological investigation premium","evidenceIds":["e1"]},"action":{"text":"At most one such premium may be awarded in the compulsory investigation framework.","evidenceIds":["e1"]},"conditions":[{"text":"Compulsory investigation means all intrusive preliminary investigation methods that the recognized archaeologist must perform under the code of good practice to prepare the archaeological note and, where applicable, the later note.","evidenceIds":["e2"]}],"quantities":[{"text":"At most one premium.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.10.6; version 1368521 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","One-premium ceiling is not a guarantee of entitlement. Other premium conditions and exclusions apply."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.10.6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-381c19f8-e092-4d90-8f78-8058529949c4

- inputSha256: `041c49ae0ad0d487c2f7ffccf66b2a04dc397e1a8d49ea1b98a69f7eb4a14a94`
- dependencyDigests: `{"lk-402c77ca-843a-4040-b596-d185230b7f84": "1f734a4094c013099712babf45f555ab57978be2bee55c605089cadce5537d81"}`
- passages: flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-government-decree-2014/p-108654efafecca40f6170072 (cited), flemish-heritage-government-decree-2014/p-7b4cc0b156fd1fcdc9231c0c (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (cited), flemish-heritage-government-decree-2014/p-fa7930ebf302f7fb387f19dc (context), flemish-heritage-government-decree-2014/p-f3dc37ed3fdd344be97f3b91 (cited), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (cited), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (context), flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (context), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (cited), flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (context), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (cited), flemish-heritage-decree-2013/p-100455ed9a8bc7a3a0d9da3e (cited), flemish-heritage-decree-2013/p-7c8de4ad7035a67cca9dbff9 (context), flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (cited), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (context), flemish-heritage-decree-2013/p-491309badacaa5cd956c6351 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-381c19f8-e092-4d90-8f78-8058529949c4","kind":"exception","title":"Flemish heritage government decree art. 6.1.4 (version from 1 January 2015) with art. 2, 24° (version from 1 January 2025): unless a special rule in the protection decision departs from it, no heritage authorisation is required for regular maintenance of protected property, meaning preventive and periodic maintenance that replaces or changes no material or execution technique and has no negative impact on the heritage value and no impact on the soil","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-108654efafecca40f6170072","versionId":"1255254","versionStart":"2015-01-01","quote":"Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6ead9b535dee7b476e253736","versionId":"1497978","versionStart":"2025-01-01","quote":"In dit besluit wordt verstaan onder:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"3° regulier onderhoud uit te oefenen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-195bf4a666d85a9101e82877","versionId":"1507131","versionStart":"2026-04-01","quote":"15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-17d70a887ea9bba5ba202708","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap"},{"id":"e9","sourceId":"flemish-heritage-decree-2013","passageId":"p-649ffaad829a831d3891eec7","versionId":"1223572","versionStart":"2015-01-01","quote":"De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit."},{"id":"e10","sourceId":"flemish-heritage-decree-2013","passageId":"p-100455ed9a8bc7a3a0d9da3e","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 3. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of voor een wijziging van de vegetatie vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap"},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-100455ed9a8bc7a3a0d9da3e","versionId":"1546587","versionStart":"2026-07-23","quote":"Als voor handelingen aan of in beschermde goederen een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap"}],"actor":{"text":"Whoever carries out regular maintenance on protected property: the rights holder or user, who must maintain it, or the contractor (uitvoerder) working for them.","evidenceIds":["e1","e4","e5"]},"action":{"text":"May carry out that maintenance without the heritage authorisation (toelating).","evidenceIds":["e1"]},"conditions":[{"text":"The property is protected property: a protected archaeological site, monument, cultural-historical landscape or townscape or village view.","evidenceIds":["e1","e6"]},{"text":"The works are regular maintenance, cumulatively: preventive and periodic maintenance works; aimed at keeping the property in good condition durably; involving no replacement or change of material and execution technique; without negative impact on the heritage value; and without impact on the soil.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The general rules on conservation and maintenance, among which art. 6.1.4 stands (chapter 6, section 1 of the government decree), apply only in so far as they do not depart from the special rules on conservation and maintenance in the protection decision (Heritage Decree art. 6.4.2). If the protection decision of the property has a special rule that departs from this exemption, the exemption does not apply to that extent.","evidenceIds":["e9","e1"]},{"text":"Work outside the definition cannot rely on this exemption. For example, on protected monuments the removal, replacement or change of historical materials and treatments to clean, repair, preserve or protect them are listed as acts that need authorisation (art. 6.2.4, first paragraph, 3°).","evidenceIds":["e2","e7"]},{"text":"The exemption concerns the heritage authorisation only. Where another permit is required, the authority that grants it asks the heritage agency for advice within that procedure (Heritage Decree art. 6.4.4): an environmental permit for urban-planning acts or for subdividing land (§ 2), an environmental permit for operating a classified installation or activity or for a change of vegetation (§ 3), or a permit, authorisation, exemption or derogation under the forest decree of 13 June 1990 or the nature decree of 21 October 1997 (§ 3).","evidenceIds":["e1","e8","e10","e11"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 6.1.4 is quoted in Codex version 1255254 (from 1 January 2015) and art. 2 in version 1497978 (from 1 January 2025), both without an end date; no future versions are archived. Earlier versions of the definition are not archived, so for works before 1 January 2025 the definition was not verified. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","'Geen vervanging of wijziging van materiaal en uitvoeringstechniek' is read as excluding a replacement or change of either; the text joins the two with 'en' and does not settle works that change only one of them.","Where the line runs between regular maintenance and the treatments of art. 6.2.4, 3° (for example cleaning a façade) is not settled by the text; no guidance was read. In doubt this record does not support starting without asking the agency or the recognised heritage municipality.","Not determined: whether the exemption also removes the notification for works in protected townscapes (arts. 6.2.5 and 6.3.12), since art. 6.1.4 speaks only of an authorisation; and whether the list of acts needing authorisation in an individual protection decision (art. 6.2.1) is itself a special rule on conservation and maintenance within Heritage Decree art. 6.4.2. Individual protection decisions are not archived; whether one departs from this exemption must be checked per property.","Separate exemptions exist for acts listed in an approved management plan (art. 6.2.2) and for immediate consolidation and safeguarding in an emergency and acts ordered in a warning or notice (art. 6.1.3). The other listed acts of art. 6.2.4, 3° to 5°, are not recorded elsewhere as far as found; lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e covers points 1° and 2°.","LR5 improvement 2026-12-23: added the limit of Heritage Decree art. 6.4.2 (special rules in the protection decision) and named the other permits of art. 6.4.4, §§ 2 and 3.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEFINES","target":"lk-402c77ca-843a-4040-b596-d185230b7f84","evidenceIds":["e3","e2","e4"],"note":"Art. 2, 24° defines the 'regulier onderhoud' that art. 6.1.1, 3° requires of the rights holder and user."}],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Flemish heritage government decree art. 6.2.4, first paragraph, 3° to 5° (acts on protected monuments that may not start without authorisation)","sourceId":"flemish-heritage-government-decree-2014","evidenceIds":["e1","e7"],"note":"No proposition records these points yet."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e8","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e2f16bf-0534-4688-98c1-b113d907d7c1

- inputSha256: `9b9e8ac3df52ffb093bf4d1cf9540e189e790720bec83cab8f002b3e82a1b9b4`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8c8a3b01de3da80c489e53c5 (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (cited), flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (context), flemish-heritage-government-decree-2014/p-363ae16a99c394e6a4756bbe (context), flemish-heritage-government-decree-2014/p-5c209691b1bab3db6da76915 (cited), flemish-heritage-government-decree-2014/p-7edd32686a3277ee67592c08 (context), flemish-heritage-decree-2013/p-ebd1e5d501dd0751c2a0bbf4 (context), flemish-heritage-decree-2013/p-594963e020bc05018a7b2659 (cited), flemish-heritage-decree-2013/p-475cb2fe3aac6d5b45b67b93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2f16bf-0534-4688-98c1-b113d907d7c1","kind":"exception","title":"Protected heritage: an exemption in an approved management plan also waives the municipal authorisation that follows from an established inventory","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-318d73ecc59d95c4b2f64cc8","versionId":"1455961","versionStart":"2023-01-01","quote":"Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-5c209691b1bab3db6da76915","versionId":"1361356","versionStart":"2019-01-01","quote":"9° in voorkomend geval een opsomming van de handelingen aan of in beschermde goederen die vrijgesteld zijn van toelating of melding;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"3° de inventaris van bouwkundig erfgoed;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"4° de inventaris van landschappelijk erfgoed."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"voor handelingen aan bepaalde onroerende goederen die in de voormelde inventarissen opgenomen zijn toelatingsplichten opleggen."}],"actor":{"text":"Person carrying out acts on a protected monument, cultural-historical landscape, archaeological site or town or village view","evidenceIds":["e1"]},"action":{"text":"Needs no authorisation that follows from the established inventory for an act that an approved management plan exempts from authorisation or notification.","evidenceIds":["e1"]},"conditions":[{"text":"The act concerns a protected monument, a protected cultural-historical landscape, a protected archaeological site or a protected town or village view.","evidenceIds":["e1"]},{"text":"An approved management plan lists the act among the acts on or in protected property that are exempt from authorisation or notification (Article 8.1.4, § 1, first paragraph, point 9).","evidenceIds":["e1","e2"]},{"text":"The second authorisation duty exists because the property is in an established inventory of architectural heritage or of landscape heritage (Article 4.1.1, first paragraph, points 3 and 4, of the Heritage Decree), for which a recognised heritage municipality can impose authorisation duties.","evidenceIds":["e1","e3","e4","e5"]}],"limitations":["Draft reading of archived Article 4.2.5. (Codex version 1455961; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Only the authorisation that follows from the inventory is waived. This article does not waive an environmental permit or any other permit, authorisation or notification.","Article 4.1.10/1, § 1, fourth paragraph, of the Heritage Decree separately provides that, within the boundaries of the protected property, only the authorisation or notification duties from the protection apply (read, not quoted here). How the two provisions overlap was not determined.","Negative scenario: a property that is only in an inventory and not protected does not fall under this exemption, even if a management plan exists for it.","LR5 improvement 2026-12-23: protection, management-plan listing and inventory conditions added, with the provisions they refer to; the reach towards other permits stated (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2.5, Art. 4.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-402c77ca-843a-4040-b596-d185230b7f84

- inputSha256: `1f734a4094c013099712babf45f555ab57978be2bee55c605089cadce5537d81`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-fa7930ebf302f7fb387f19dc (context), flemish-heritage-government-decree-2014/p-f3dc37ed3fdd344be97f3b91 (cited), flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-decree-2013/p-7c8de4ad7035a67cca9dbff9 (context), flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (cited), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-402c77ca-843a-4040-b596-d185230b7f84","kind":"obligation","title":"Protected property regular maintenance and emergency safeguarding","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"De zakelijkrechthouder en de gebruiker van een beschermd goed zijn verplicht de instandhouding en het onderhoud ervan te verzekeren door:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"de toestand van het goed regelmatig te controleren;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"regulier onderhoud uit te oefenen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"onmiddellijk passende consolidatie- en beveiligingsmaatregelen te nemen in geval van nood."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"het goed als een goede huisvader te beheren en de nodige voorzorgsmaatregelen te nemen tegen schade ten gevolge van brand, blikseminslag, diefstal, vandalisme, wind of water;"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-649ffaad829a831d3891eec7","versionId":"1223572","versionStart":"2015-01-01","quote":"Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit."}],"actor":{"text":"Rights holder and user of protected property","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Ensure conservation and maintenance by prudent management and precautions against fire, lightning, theft, vandalism, wind and water, regular inspection and maintenance, and immediate appropriate consolidation and safeguarding measures in emergencies.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"General conservation and maintenance requirements apply only insofar as they do not differ from the particular requirements in the protection decision under decree Article 6.4.2.","evidenceIds":["e6"]}],"limitations":["Unreviewed research from archived Art. 6.1.1; version 1255250 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.1, Art. 6.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54

- inputSha256: `8bb4187a58994aa958cce2fff0ed6dd19e1e21b71b35c7a64e276e32d01e06bc`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2d683ab1aa5e5df0271eb00d (context), flemish-heritage-government-decree-2014/p-4642eed1b1bd58a4ba72ce65 (cited), flemish-heritage-government-decree-2014/p-fa541fadefce8e806050aa94 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54","kind":"obligation","title":"Specialised heritage subcontracting: nominees and justified deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"In geval van onderaanneming voor gespecialiseerde werkzaamheden moet de aannemer aan wie de opdracht is toegewezen per specialiteit schriftelijk aan de opdrachtgever minstens drie onderaannemers opgeven en de garantie bieden dat met één van hen gewerkt zal worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Van het aantal, vermeld in het eerste lid, kan, door de premienemer of de ontwerper, gemotiveerd afgeweken worden."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Die onderaannemers zijn onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerders."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Als tijdens de uitvoering van de opdracht alle opgegeven onderaannemers verhinderd zijn ingevolge duidelijke overmacht, geeft de aannemer schriftelijk een nieuwe onderaannemer op."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Die onderaannemer is onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerder. De opdrachtgever beslist over de aanvaarding van de onderaannemers."}],"actor":{"text":"Contractor awarded the assignment","evidenceIds":["e1","e2"]},"action":{"text":"Name at least three subcontractors per speciality in writing to the client and guarantee using one.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Specialised work subcontracting under the premium framework.","evidenceIds":["e1","e2"]},{"text":"Nominated subcontractors must satisfy the same general expertise and educational and professional qualification criteria as the executors; the client decides acceptance.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Premium beneficiary or designer can justify deviation from the number.","evidenceIds":["e1","e2"]},{"text":"During execution, if all nominated subcontractors are prevented by clear force majeure, nominate a new subcontractor in writing who meets the same qualification criteria; the client decides acceptance.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"At least three per speciality by default.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.5.3; version 1255672 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.5.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4

- inputSha256: `c69dd33af1bbda042c257ac0b1af9638c09f9e1faa0af848ff5ac103486be16f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (cited), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4","kind":"financial","title":"Premium for archaeological research of human inhumation remains (Government decree Article 11.11.9, first paragraph): commitment or payment is suspended when the premium taker is accused of taking part in a heritage infringement or offence","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."}],"actor":{"text":"The heritage agency, which decides on the application, commits the premium and pays it (Article 11.11.8). Article 11.11.9 itself is in the passive voice.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Suspends the commitment or the payment of a requested premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"conditions":[{"text":"The premium taker is accused of taking part in an infringement (inbreuk) or an offence (misdrijf) as mentioned in Articles 11.2.2 and 11.2.4, § 1, of the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e1"]}],"timing":[{"text":"The accusation comes during the archaeological research or after it. The article does not say how long the suspension lasts.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.11.9, version 1456033, and Article 11.11.8, version 1456032 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period.","The article does not define \"accused\" (beschuldigd): which act, by which authority, is enough is UNKNOWN. It also does not say what ends the suspension if there is no final decision of guilt.","The suspension is provisional. The definitive lapse of the right and the recovery need a final decision of guilt (lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf).","Negative scenario: an accusation about an infringement outside Articles 11.2.2 and 11.2.4, § 1, of the decree does not lead to suspension under this rule.","LR5 improvement 2026-12-23: split from lk-0b160003-a110-4e16-8016-00000000c8c9 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); the infringements and offences are named as in the text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000c8c9","evidenceIds":["e1"],"note":"Suspension part of the compound record; the quotation repeats its e1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.11.9, Art. 11.11.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-439c97e0-9b51-4f52-b673-c04092ea8e1b

- inputSha256: `fbf14c93864e3c8554de01fe13836efeb985afc679d244ce0759be3350d02182`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (context), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-439c97e0-9b51-4f52-b673-c04092ea8e1b","kind":"deadline","title":"Heritage call preselection dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"Het preselectiedossier bevat minstens al de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"3° een globale kostenraming;"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit preselection dossier by the deadline in the call, including signed form, concept note, global cost estimate and applicable additional documents.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived Article 11.2.27/5. (Codex version 1553532; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.27/5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-44ea3271-b739-431b-a366-00cf24db1eda

- inputSha256: `6bb22a0915db160d52ad6e6fbcbf53c7b24cf30b22cfcb1ebcbba087ae67007d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d57c3ca7742d064c053ee521 (context), flemish-heritage-government-decree-2014/p-a35230b04f132de00e46d92f (cited), flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44ea3271-b739-431b-a366-00cf24db1eda","kind":"financial","title":"Multi-year heritage premium extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-a35230b04f132de00e46d92f","versionId":"1413764","versionStart":"2020-12-15","quote":"Een meerjarenpremieovereenkomst kan eenmalig met maximaal 5 jaar verlengd worden door de Vlaamse Regering. De premienemer richt daartoe voor het verstrijken van de uitvoeringstermijn vermeld in de meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap, samen met een aangepast premiedossier zoals vermeld in artikel 11.4.3, tweede lid"}],"actor":{"text":"Premium beneficiary, who makes the request; the Flemish Government, which can grant the extension","evidenceIds":["e1"]},"action":{"text":"The Flemish Government can extend a multi-year premium agreement once, by at most five years. To that end the beneficiary sends the agency a reasoned request, in writing or through the designated digital platform, together with an amended premium dossier as meant in Article 11.4.3, second paragraph.","evidenceIds":["e1"]},"timing":[{"text":"The request is sent before the execution period (uitvoeringstermijn) stated in the multi-year premium agreement expires.","evidenceIds":["e1"]}],"quantities":[{"text":"One extension, of at most five years.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.4.5. (Codex version 1413764; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The execution period is not the same as other terms in the agreement, such as the term for the final dossier (Articles 11.4.6 and 11.4.12), which can end later. The article sets no term for the decision and gives no right to an extension.","Negative scenario: a request sent after the execution period but before the term for the final dossier is too late under this article.","LR5 improvement 2026-12-23: the term before which the request must be made identified as the execution period, with the form and addressee of the request and the deciding authority (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.4.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d1060e7-be03-4f2d-9692-2a395586ba97

- inputSha256: `3b1b548e2ea14c111fd24fec906c52371e0cd19e84229994e10c5622e2194880`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f87c981b39ae3fbed6c64c0e (cited), flemish-heritage-government-decree-2014/p-eb3ed4001b511622f43a785c (cited), flemish-heritage-government-decree-2014/p-53cb26466235b178258738e4 (context), flemish-heritage-government-decree-2014/p-f3b85661ad32fd3382228216 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d1060e7-be03-4f2d-9692-2a395586ba97","kind":"obligation","title":"Heritage contractor quality label: evidence of education or experience","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-eb3ed4001b511622f43a785c","versionId":"1255229","versionStart":"2015-01-01","quote":"Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden moet een natuurlijk persoon een aanvraag indienen bij het agentschap"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-eb3ed4001b511622f43a785c","versionId":"1255229","versionStart":"2015-01-01","quote":"de persoon heeft een geschikte opleiding genoten in de betreffende discipline of heeft een ruime ervaring opgebouwd in de betreffende discipline en kan dat aantonen op basis van diploma's, getuigschriften of referentieprojecten;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f87c981b39ae3fbed6c64c0e","versionId":"1255227","versionStart":"2015-01-01","quote":"Een natuurlijk persoon of rechtspersoon kan een kwaliteitslabel toegekend krijgen voor een of meer disciplines."}],"actor":{"text":"Natural person seeking or retaining the heritage contractor quality label","evidenceIds":["e1","e2"]},"action":{"text":"Apply to the agency and demonstrate relevant training or extensive experience using diplomas, certificates or reference projects.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Natural person seeking to obtain or retain the optional heritage-contractor quality label in the relevant discipline; not a blanket qualification for every heritage contractor.","evidenceIds":["e1","e3"]}],"limitations":["Unreviewed research from archived Art. 3.7.2; version 1255229 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Education or experience is only one of the minimum award conditions under Article 3.7.2; ministerial guidelines, applicable international standards and the separate ten-year conviction criterion also apply. A legal person is governed by Article 3.7.3."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.7.2, Art. 3.7.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-552195ba-d973-4a06-8f8c-0af2932981d2

- inputSha256: `9cfd47b6d03f7da66814fd839931cf5cc368e799be95ee915464dc0cac389440`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (context), flemish-heritage-government-decree-2014/p-f13496e837d563cc313653c0 (context), flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (cited), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-552195ba-d973-4a06-8f8c-0af2932981d2","kind":"obligation","title":"Flemish heritage premium via call (Government decree Articles 11.2.5, 2°, and 11.2.34): after the premium is granted, the beneficiary must award the works and file the quotations and an award file with the heritage agency","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer."}],"actor":{"text":"The beneficiary (premienemer) of a heritage premium via call.","evidenceIds":["e1","e2"]},"action":{"text":"Awards the works and files the quotations and an award file with the heritage agency.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The heritage premium was granted via call and the beneficiary has been notified of the grant.","evidenceIds":["e1","e2"]},{"text":"Where applicable, the award file contains: the specifications and plans on which the tenders are based, if the application of Article 11.2.28 was changed; the award decision, which takes account of the quality measures of section 5; and the planning permit or environmental permit for urban development acts with the fire service report.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"After the notification of the grant of the premium.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.5, version 1413718 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.34, version 1413746 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Neither article sets a term for awarding the works or for filing. A call can set a maximum execution term (Article 11.2.27/2). The articles state no separate sanction here.","The quotations can lower the premium: see the recalculation of Article 11.2.35 in lk-75f18a62-d87d-4513-937d-243bfb16e78b.","Negative scenario: a beneficiary under the standard procedure has no duty under these provisions.","LR5 improvement 2026-12-23: split from lk-89c13456-a739-4959-83cc-033e6f04e107 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-89c13456-a739-4959-83cc-033e6f04e107","evidenceIds":["e1"],"note":"Duty of the beneficiary after the grant; e1 repeats the last part of its e2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.5, Art. 11.2.34, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73

- inputSha256: `5c25411498c186c864958125437d85564b5e2777178181ccc30319f4aa48c9b7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (cited), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73","kind":"financial","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): advance of 70% at the start of the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo"}],"actor":{"text":"The granting authority, which pays the beneficiary of a project subsidy under article 10.3.19 (the text is passive; the paying body is inferred)","evidenceIds":["e1","e2"]},"action":{"text":"Pays the beneficiary an advance of 70% of the maximum amount granted.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e2"]},{"text":"The minister may set further rules on payment in the grant decision.","evidenceIds":["e3"]}],"timing":[{"text":"At the start of the project.","evidenceIds":["e1"]}],"quantities":[{"text":"70% of the maximum amount of the project subsidy granted.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 6, first paragraph (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13. The text does not name the paying body and gives no number of days for the payment.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000dbfc, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the advance payment (article 10.3.19, § 6, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000dbfc","evidenceIds":["e1"],"note":"One-rule successor: the advance payment (article 10.3.19, § 6, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.3.19, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-21e5db3d-bbee-424c-831f-090c527c9160, lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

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

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (cited by lk-21e5db3d-bbee-424c-831f-090c527c9160, lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-98ea19434678d5b17c3e9cb2 (context by lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b)

```text
De premienemer is verantwoordelijk voor het bewaken van de kwaliteit bij de uitvoering van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-96fa6faea1cc1af34a4dfc46 (cited by lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b)

```text
In de overeenkomst, die gesloten is tussen de premienemer en de uitvoerder van de werken of diensten of voorafgaande onderzoeken, moet uitdrukkelijk worden bepaald dat de uitvoerder verplicht is een register bij te houden van de diensten, maatregelen of werkzaamheden die hij door onderaannemers laat uitvoeren.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-228d84cc-3f41-4946-a1a1-6dff072f7c4b, lk-552195ba-d973-4a06-8f8c-0af2932981d2)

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

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (cited by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd, lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (cited by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd, lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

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

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd, lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
...
```

### flemish-heritage-government-decree-2014 p-6ead9b535dee7b476e253736 (cited by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd, lk-381c19f8-e092-4d90-8f78-8058529949c4)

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

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd, lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-381c19f8-e092-4d90-8f78-8058529949c4)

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

### flemish-heritage-government-decree-2014 p-8b57fbc51dc9ede74e036a45 (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
De financiële bijdrage van het Vlaamse Gewest in het kader van een meerjarenpremieovereenkomst wordt berekend overeenkomstig de bepalingen van de erfgoedpremie via oproep met toepassing van de premiepercentages vermeld in afdeling 2, onderafdeling 5 van dit hoofdstuk, eventueel rekening houdend met het bedrag dat in de meerjarenpremieovereenkomst voor een jaarlijkse fase als maximale berekeningsbasis vermeld wordt.
```

### flemish-heritage-government-decree-2014 p-5d959453f7cab7b537f9c2e0 (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98)

```text
De minister stelt een code van goede praktijk vast voor de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren als vermeld in artikel 5.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-381c19f8-e092-4d90-8f78-8058529949c4)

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

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-2eefc8d0-7c97-45c8-a0f7-8855b0d14a98, lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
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

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-402c77ca-843a-4040-b596-d185230b7f84)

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

### flemish-heritage-government-decree-2014 p-fa7930ebf302f7fb387f19dc (context by lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
Als een onroerend goed dat opgenomen is in een vastgestelde inventaris ook als erfgoedlandschap opgenomen is in een ruimtelijk uitvoeringsplan, geldt de verplichting vermeld in artikel 6.7.1 en 6.7.2.
```

### flemish-heritage-government-decree-2014 p-f3dc37ed3fdd344be97f3b91 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-402c77ca-843a-4040-b596-d185230b7f84)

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

### flemish-heritage-decree-2013 p-100455ed9a8bc7a3a0d9da3e (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
§ 3. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of voor een wijziging van de vegetatie vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als voor handelingen aan of in beschermde goederen een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
Het advies van het agentschap, vermeld in het eerste en tweede lid, toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit en in voorkomend geval aan de beheersdoelstellingen, opgenomen in het goedgekeurde beheersplan van het betrokken onroerend erfgoed.
Het advies van het agentschap, vermeld in het eerste en tweede lid, heeft de volgende rechtsgevolgen :
1° als uit het advies blijkt dat het aangevraagde strijdig is met direct werkende normen binnen het beleidsveld onroerend erfgoed of als dergelijke strijdigheid manifest reeds uit het aanvraagdossier blijkt, wordt de vergunning, toelating, machtiging, ontheffing of afwijking geweigerd of worden in de aan de vergunning, toelating, machtiging, ontheffing of afwijking verbonden voorwaarden waarborgen opgenomen met betrekking tot de naleving van de regelgeving betreffende het onroerend erfgoed. Onder « direct werkende normen » wordt verstaan : supranationale, wetskrachtige, reglementaire of beschikkende bepalingen die op zichzelf volstaan om toepasbaar te zijn, zonder dat verdere reglementering met het oog op precisering of vervollediging noodzakelijk is;
2° als uit het advies blijkt dat het aangevraagde onwenselijk is in het licht van doelstellingen of zorgplichten die gehanteerd worden binnen het beleidsveld onroerend erfgoed kan de vergunning, toelating, machtiging, ontheffing of afwijking worden geweigerd. Onder « doelstellingen of zorgplichten » wordt verstaan : internationaalrechtelijke, Europeesrechtelijke, wetskrachtige, reglementaire of beschikkende bepalingen die de overheid bij de uitvoering of de interpretatie van de regelgeving of het voeren van een beleid verplichten tot de inachtneming van een bepaalde doelstelling of van bepaalde voorzorgen, zonder dat deze op zichzelf beschouwd voldoende juridisch duidelijk zijn om onmiddellijk te kunnen worden uitgevoerd.
```

### flemish-heritage-decree-2013 p-7c8de4ad7035a67cca9dbff9 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
De zakelijkrechthouders en gebruikers van een beschermd goed behouden het in goede staat door de nodige instandhoudings-, beveiligings-, beheers-, herstellings- en onderhoudswerken.
```

### flemish-heritage-decree-2013 p-649ffaad829a831d3891eec7 (cited by lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit.
```

### flemish-heritage-decree-2013 p-c38b2194f8ce1e183fd7d163 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4, lk-402c77ca-843a-4040-b596-d185230b7f84)

```text
Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten.
```

### flemish-heritage-decree-2013 p-491309badacaa5cd956c6351 (context by lk-381c19f8-e092-4d90-8f78-8058529949c4)

```text
§ 4. ...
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

### flemish-heritage-government-decree-2014 p-363ae16a99c394e6a4756bbe (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
Een beheersplan kan een zelfstandig onderdeel van een onroerend erfgoed of erfgoedlandschap betreffen.
Een of meer zakelijkrechthouders of gebruikers kunnen een beheersplan laten indienen door een gevolmachtigde.
```

### flemish-heritage-government-decree-2014 p-5c209691b1bab3db6da76915 (cited by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
§ 1. Het beheersplan beoogt een betekenisvolle meerwaarde voor het onroerend erfgoed of het erfgoedlandschap of voor een zelfstandig onderdeel ervan en bevat ten minste de volgende elementen:
1° de identificatie en het kadasterplan met de afbakening van het onroerend erfgoed of erfgoedlandschap of het zelfstandig onderdeel ervan, waarvoor het beheersplan wordt opgesteld;
2° een historische nota, die op basis van geschreven of iconografische bronnen en van archeologische of natuurwetenschappelijke bevindingen of sporen een helder inzicht geeft in de totstandkoming en ontwikkeling van de afgebakende locatie tot de huidige toestand;
3° een inventarisatie van de erfgoedelementen binnen de afbakening en een toestandsrapport. De huidige toestand wordt geïllustreerd met recente plannen en foto's die een duidelijk beeld geven van de afgebakende locatie;
4° de situering en de beschrijving van de erfgoedwaarden en de juridische toestand van de afgebakende locatie, waarop het beheersplan betrekking heeft;
5° een onderbouwde visie, gebaseerd op de elementen vermeld in punt 1° tot en met 4°, op het beheer van de afgebakende locatie en de beheersdoelstellingen die eruit voortvloeien. Als de afgebakende locatie naast een beschermd stads- en dorpsgezicht, beschermd cultuurhistorisch landschap, erfgoedlandschap of een beschermde archeologische site ook afzonderlijk beschermde monumenten omvat en als het beheer daarvan impact heeft op het grotere beschermde geheel, dan moet het beheersplan ook een visie op het beheer van die beschermde monumenten bevatten ;
6° de opsomming en verantwoording van de concrete richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die nodig zijn om de beoogde beheersdoelstellingen te bereiken;
7° een voorstel over hoe gerapporteerd wordt over de uitvoering van de richtlijnen, de maatregelen en de werkzaamheden, vermeld in punt 6° en over de realisatie van de beheersdoelstellingen, vermeld in punt 5°. Het voorstel houdt rekening met de rapportageverplichting, vermeld in artikel 8.1.8;
8° in voorkomend geval een identificatie van het ZEN-erfgoed;
9° in voorkomend geval een opsomming van de handelingen aan of in beschermde goederen die vrijgesteld zijn van toelating of melding;
10° als het beheersplan betrekking heeft op verschillende zakelijkrechthouders of gebruikers, een overzicht van hoe de participatie en communicatie over de opmaak van het beheersplan is verlopen.
De visie op het beheer, de beheersdoelstellingen en de richtlijnen, de maatregelen en de werkzaamheden is in voorkomend geval in overeenstemming met de geldende wet-, decreet- en regelgeving.
```

### flemish-heritage-government-decree-2014 p-7edd32686a3277ee67592c08 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
§ 2. In voorkomend geval wordt in een afzonderlijk onderdeel van het beheersplan nader ingegaan op het concrete beheer en de optimalisatie van de locatie als open erfgoed overeenkomstig de voorwaarden vermeld in artikel 8.4.1. Als de locatie nog tot open erfgoed moet worden ontwikkeld, wordt dat afzonderlijk onderdeel uitgebreid met een duidelijk ontwikkelingstraject in functie van een erkenning als open erfgoed, waaruit blijkt dat na dat traject de locatie zal voldoen aan de erkenningsvoorwaarden vermeld in artikel 8.4.1.
Het beheersplan vermeldt in voorkomend geval de ingrepen die worden voorzien voor de verbeterde inhoudelijke of fysieke ontsluiting van het goed.
Als het aangewezen is om af te wijken van de openstellingsvoorwaarden, vermeld in artikel 11.2.11, § 1, 3°, wordt in dat onderdeel van het beheersplan een motivatie daarvoor opgenomen.
```

### flemish-heritage-decree-2013 p-ebd1e5d501dd0751c2a0bbf4 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De melding van het voornemen om een archeologisch onderzoek met ingreep in de bodem uit te voeren, gemeld overeenkomstig de bepalingen die golden voor de datum van de inwerkingtreding van dit artikel, en waarbij die melding niet werd geweigerd door het agentschap of in voorkomend geval de onroerenderfgoedgemeente, wordt gelijkgesteld met een toelating om een archeologisch vooronderzoek uit te voeren met ingreep in de bodem.
```

### flemish-heritage-decree-2013 p-594963e020bc05018a7b2659 (cited by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De Vlaamse Regering kan de volgende inventarissen geheel of gedeeltelijk vaststellen:
1° de landschapsatlas;
2° de inventaris van archeologische zones;
3° de inventaris van bouwkundig erfgoed;
4° de inventaris van landschappelijk erfgoed.
De Vlaamse Regering kan de inventarissen, vermeld in het eerste lid, 3° en 4°, alleen vaststellen als die geen betrekking hebben op het grondgebied van een erkende onroerenderfgoedgemeente.
In afwijking van het eerste lid kan een erkende onroerenderfgoedgemeente voor het eigen grondgebied de inventarissen, vermeld in het eerste lid, 3° en 4°, geheel of gedeeltelijk vaststellen en voor handelingen aan bepaalde onroerende goederen die in de voormelde inventarissen opgenomen zijn toelatingsplichten opleggen. De Vlaamse Regering bepaalt een limitatieve lijst van mogelijke toelatingsplichtige handelingen zonder dat deze betrekking mogen hebben op de wijze van landbouwexploitatie en teeltkeuze.
Als de erkenning van de onroerenderfgoedgemeente wordt ingetrokken, vervallen de toelatingsplichten, vermeld in het derde lid, vanaf de dag die volgt op de dag van de bekendmaking van de intrekking van de erkenning van de onroerenderfgoedgemeente in het Belgisch Staatsblad.
```

### flemish-heritage-decree-2013 p-475cb2fe3aac6d5b45b67b93 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De Vlaamse Regering onderwerpt de vast te stellen inventaris aan een openbaar onderzoek van zestig dagen. Dat openbaar onderzoek wordt minstens op de volgende wijzen aangekondigd:
1° door een bericht op een duidelijk zichtbare plaats in elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
2° door een bericht op de website van elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
3° door een bericht in het Belgisch Staatsblad;
4° door een berichtgeving met een breed bereik in het Vlaamse Gewest;
5° door een bericht op de website van het agentschap te publiceren.
De berichten, vermeld in het eerste lid, bevatten minstens al de volgende informatie:
1° het voorwerp van het openbaar onderzoek;
2° de begin- en einddatum van het openbaar onderzoek;
3° de wijze waarop de inventaris geraadpleegd kan worden;
4° de wijze waarop opmerkingen en bezwaren over feitelijkheden kunnen worden ingediend.
Tijdens het openbaar onderzoek:
1° kan de inventaris, vermeld in het eerste lid, geraadpleegd worden;
2° kunnen opmerkingen en bezwaren over feitelijkheden worden ingediend.
De opmerkingen en bezwaren kunnen uiterlijk de laatste dag van de termijn die is opgenomen in het bericht, ingediend worden.
Er moet geen rekening worden gehouden met opmerkingen en bezwaren die te laat zijn ingediend.
De Vlaamse Regering wint over de inventaris en over de opmerkingen en bezwaren afkomstig van het openbaar onderzoek advies in bij de Vlaamse Commissie Onroerend Erfgoed. Dat advies wordt uitgebracht binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag waarop de Vlaamse Commissie Onroerend Erfgoed de adviesvraag heeft ontvangen. Als deze termijn wordt overschreden, mag aan de adviesvereiste worden voorbijgegaan. De Vlaams Regering kan de termijn van dertig dagen één keer verlengen met dertig dagen op verzoek van de Vlaamse Commissie Onroerend Erfgoed.
De Vlaamse Regering beslist na het advies van de Vlaamse Commissie Onroerend Erfgoed over de vaststelling.
De Vlaamse Regering kan de nadere regels voor de vaststelling van de inventarissen, het openbaar onderzoek en het advies van de Vlaamse Commissie Onroerend Erfgoed bepalen.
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

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (cited by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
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

### flemish-heritage-government-decree-2014 p-f87c981b39ae3fbed6c64c0e (cited by lk-4d1060e7-be03-4f2d-9692-2a395586ba97)

```text
Een natuurlijk persoon of rechtspersoon kan een kwaliteitslabel toegekend krijgen voor een of meer disciplines.
De Vlaamse Regering bepaalt de disciplines waarvoor een kwaliteitslabel aangevraagd kan worden. De minister specifieert per discipline de kwaliteitscriteria en stelt ze vast samen met de bijbehorende richtlijnen voor onroerenderfgoedondernemers.
In het tweede lid wordt verstaan onder richtlijnen voor onroerenderfgoedondernemers: de geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van onderzoeksopdrachten, studieopdrachten en uitvoeringsopdrachten in het kader van de onroerenderfgoedzorg en de regels van goed vakmanschap die bij de betrokken beroepscategorieën algemeen aanvaard zijn.
```

### flemish-heritage-government-decree-2014 p-eb3ed4001b511622f43a785c (cited by lk-4d1060e7-be03-4f2d-9692-2a395586ba97)

```text
Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden moet een natuurlijk persoon een aanvraag indienen bij het agentschap en daarbij aantonen dat hij minstens voldoet aan de volgende toekenningsvoorwaarden:
1° de persoon heeft een geschikte opleiding genoten in de betreffende discipline of heeft een ruime ervaring opgebouwd in de betreffende discipline en kan dat aantonen op basis van diploma's, getuigschriften of referentieprojecten;
2° de persoon verbindt zich ertoe te werken volgens de door de minister vastgestelde richtlijnen over de betreffende discipline en houdt zich aan de internationaal aanvaarde standaarden, als die bestaan voor de uitoefening van de betreffende discipline;
3° de persoon is de laatste tien jaar niet bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden aan een deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie, en kan dit staven aan de hand van een uittreksel uit het strafregister overeenkomstig artikel 595 van het Wetboek van Strafvordering en een verklaring op erewoord.
```

### flemish-heritage-government-decree-2014 p-53cb26466235b178258738e4 (context by lk-4d1060e7-be03-4f2d-9692-2a395586ba97)

```text
Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden dient een rechtspersoon een aanvraag in bij het agentschap en toont hij daarbij aan dat hij minstens voldoet aan de volgende toekenningsvoorwaarden:
1° de rechtspersoon heeft de onroerenderfgoedzorg als een van zijn doelstellingen en maakt dat formeel bekend;
2° de rechtspersoon toont op basis van het organogram van de organisatie aan dat hij over voldoende competent personeel beschikt en hij verbindt zich ertoe dat personeel in te zetten voor de uitvoering van opdrachten in het kader van het Onroerenderfgoeddecreet van 12 juli 2013;
3° de rechtspersoon heeft ten minste één natuurlijk persoon voltijds in dienst met een geschikte opleiding of een ruime ervaring in de discipline waarvoor de rechtspersoon een kwaliteitslabel aanvraagt en hij draagt aan die persoon (of aan die personen) de verantwoordelijkheid op voor de uitvoering van opdrachten in het kader van het Onroerenderfgoeddecreet van 12 juli 2013;
4° de rechtspersoon verbindt zich ertoe te werken volgens door de minister vastgestelde richtlijnen over de betreffende discipline en houdt zich aan de internationaal aanvaarde standaarden, als die bestaan voor de uitoefening van de betreffende discipline;
5° de bestuurders en de personen die de rechtspersoon kunnen verbinden zijn de laatste tien jaar niet bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden aan een deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie, en kunnen dit staven aan de hand van een uittreksel uit het strafregister als vermeld in artikel 595 van het Wetboek van Strafvordering en een verklaring op erewoord.
```

### flemish-heritage-government-decree-2014 p-f3b85661ad32fd3382228216 (context by lk-4d1060e7-be03-4f2d-9692-2a395586ba97)

```text
De schorsing of intrekking van een aanduiding als erkende archeoloog betekent van rechtswege een schorsing of intrekking van de aanduiding als erkende metaaldetectorist.
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-552195ba-d973-4a06-8f8c-0af2932981d2)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (context by lk-552195ba-d973-4a06-8f8c-0af2932981d2)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-f13496e837d563cc313653c0 (context by lk-552195ba-d973-4a06-8f8c-0af2932981d2)

```text
Na de controle van het einddossier legt het agentschap de definitieve bijdrage van het Vlaamse Gewest vast, overeenkomstig artikel 11.2.37 tot en met artikel 11.2.39 en gaat het over tot uitbetaling. Als op basis van deze controle blijkt dat de totale bijdrage van het Vlaamse Gewest lager ligt dan het oorspronkelijk geraamde bedrag, dan zal de bijdrage voor de laatste fase naar verhouding worden verminderd, of zullen eventueel te veel uitgekeerde bijdragen worden teruggevorderd.
De uiteindelijke bijdrage van het Vlaamse Gewest kan niet hoger liggen dan het bedrag dat bij de ondertekening van de meerjarenpremieovereenkomst werd overeengekomen.
Als de bijdrage van het Vlaamse Gewest wordt aangepast overeenkomstig dit artikel, wordt een afrekening schriftelijk of via het daarvoor voorziene digitale platform ter kennis gebracht van de premienemer.
```

### flemish-heritage-government-decree-2014 p-897e00855ef8e063928ba92d (cited by lk-552195ba-d973-4a06-8f8c-0af2932981d2)

```text
Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:
1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;
2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-552195ba-d973-4a06-8f8c-0af2932981d2)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (context by lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (cited by lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73)

```text
...
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (context by lk-554d00ca-8cbd-4eb5-8103-1f483d6aeb73)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

