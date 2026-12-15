# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 2f8c42cbf5462438037a645ea218e9c6b8f63a04"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 2f8c42cbf5462438037a645ea218e9c6b8f63a04"
 }
]
```

## lk-081e43a9-24b2-4594-a56d-278b52ddb770

- inputSha256: `b6c9592c0b685d11763ebe7539074c4c0fc921aa0d5093840de2f587f1203853`
- dependencyDigests: `{}`
- passages: p-33d54494d48671aa1c47f521 (context), p-9c6c9eebe11d3b8765e47091 (cited), p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-081e43a9-24b2-4594-a56d-278b52ddb770","kind":"obligation","title":"Recognised archaeologist: periodic good-practice training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Attend agency-organised refresher training on the code of good practice.","evidenceIds":["e1","e2"]},"timing":[{"text":"At least once every two years.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe

- inputSha256: `1f2baca7f9e4de1446636ac5302b8a8d25b4e0807d1e0938f251a4ae730471c8`
- dependencyDigests: `{}`
- passages: p-bdd17017c1f2f5d86bccb926 (context), p-4ae70e6a17960a6029a6dd71 (cited), p-805fbfb4f46c6145ebb86833 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe","kind":"obligation","title":"Protected property works authorisation: dossier submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap."}],"actor":{"text":"Applicant for authorisation under article 6.3.1 second paragraph","evidenceIds":["e1","e2"]},"action":{"text":"Submit in writing or via designated digital platform to the agency or recognised heritage municipality as applicable.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Applications involving parcels in several municipalities are submitted to the agency.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 6.3.2; version 1413695 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7

- inputSha256: `2eff98a9cf327c4ac41e70973c10e77e3fe5546d3f8a02f54cc7dc0e52398b48`
- dependencyDigests: `{}`
- passages: p-ddbb8aa48c6aac7e16478bfd (context), p-fd15647ecb670db30c34aee2 (cited), p-e60c57b5c54c6146e56e8d18 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27df9230-78d7-4ef7-8ab2-279236eaa5b7","kind":"deadline","title":"Recognised archaeologist: publish final report under article 5.5.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd15647ecb670db30c34aee2","versionId":"1361336","versionStart":"2019-04-01","quote":"De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.5.4, derde en vierde lid, van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd15647ecb670db30c34aee2","versionId":"1361336","versionStart":"2019-04-01","quote":"Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Publish the article 5.5.4 third and fourth paragraph final report matching the agency submission except privacy- and business-sensitive information.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Exclude privacy- and business-sensitive information.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 180 days beginning the day after submission to agency.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.5.7; version 1361336 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-863df514f9d08060dba2fefe8e62f0eb. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd

- inputSha256: `fc9c90063e8c3449fdb773e05a37aa434f4652baa9f7084727ed177cae1229ff`
- dependencyDigests: `{}`
- passages: p-b0cdeb3df3fe6aa0e2e4f79a (context), p-f3352869d63c2d2c14d08e2f (cited), p-7a567f1665d31aca195f80cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd","kind":"obligation","title":"Heritage authorisation grant: public notice or secured communication","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen."}],"actor":{"text":"Authorisation applicant","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Post visible notice of the granted authorisation for ten days or communicate the grant to the specified interested parties by secured delivery; keep evidence available to appellate bodies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Express or tacit grant.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Posting alternative: ten days.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Art. 6.3.7; version 1278834 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-37df5a05-969a-4bbd-a102-567a13a80d21

- inputSha256: `b3cb27756e4217df668f0c045e64bd0faedda875c0c38d23414c8920465b71fe`
- dependencyDigests: `{}`
- passages: p-af6edd337521d29cd4c80f66 (context), p-e3910e96e815dae1d5acfb6c (cited), p-2c39ca5babedd770b0edf13f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37df5a05-969a-4bbd-a102-567a13a80d21","kind":"threshold","title":"One intrusive archaeological investigation premium per compulsory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e3910e96e815dae1d5acfb6c","versionId":"1368521","versionStart":"2019-04-01","quote":"In het kader van een verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem kan hoogstens één premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend worden."}],"actor":{"text":"Applicant for compulsory intrusive preliminary archaeological investigation premium","evidenceIds":["e1"]},"action":{"text":"At most one such premium may be awarded in the compulsory investigation framework.","evidenceIds":["e1"]},"quantities":[{"text":"At most one premium.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.10.6; version 1368521 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-402c77ca-843a-4040-b596-d185230b7f84

- inputSha256: `42a0a6c4388cc88911ae7310fc2af040df27653efbd3315a65b01a4f9a0fa810`
- dependencyDigests: `{}`
- passages: p-fa7930ebf302f7fb387f19dc (context), p-f3dc37ed3fdd344be97f3b91 (cited), p-a00944a7b917bb42dc35ae62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-402c77ca-843a-4040-b596-d185230b7f84","kind":"obligation","title":"Protected property regular maintenance and emergency safeguarding","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"De zakelijkrechthouder en de gebruiker van een beschermd goed zijn verplicht de instandhouding en het onderhoud ervan te verzekeren door:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"de toestand van het goed regelmatig te controleren;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"regulier onderhoud uit te oefenen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3dc37ed3fdd344be97f3b91","versionId":"1255250","versionStart":"2015-01-01","quote":"onmiddellijk passende consolidatie- en beveiligingsmaatregelen te nemen in geval van nood."}],"actor":{"text":"Rights holder and user of protected property","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Ensure conservation and maintenance, inspect regularly and immediately take appropriate consolidation and safeguarding measures in an emergency.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Unreviewed research from archived Art. 6.1.1; version 1255250 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-4d1060e7-be03-4f2d-9692-2a395586ba97

- inputSha256: `1f985aa3987a6abd94ce8f1f9a85667b46722aa560fe27dc1faa6070387c4d1e`
- dependencyDigests: `{}`
- passages: p-f87c981b39ae3fbed6c64c0e (context), p-eb3ed4001b511622f43a785c (cited), p-53cb26466235b178258738e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d1060e7-be03-4f2d-9692-2a395586ba97","kind":"obligation","title":"Heritage contractor quality label: evidence of education or experience","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-eb3ed4001b511622f43a785c","versionId":"1255229","versionStart":"2015-01-01","quote":"Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden moet een natuurlijk persoon een aanvraag indienen bij het agentschap"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-eb3ed4001b511622f43a785c","versionId":"1255229","versionStart":"2015-01-01","quote":"de persoon heeft een geschikte opleiding genoten in de betreffende discipline of heeft een ruime ervaring opgebouwd in de betreffende discipline en kan dat aantonen op basis van diploma's, getuigschriften of referentieprojecten;"}],"actor":{"text":"Natural person seeking or retaining the heritage contractor quality label","evidenceIds":["e1","e2"]},"action":{"text":"Apply to the agency and demonstrate relevant training or extensive experience using diplomas, certificates or reference projects.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 3.7.2; version 1255229 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60

- inputSha256: `21c6507b77e8bdbf27be60a9a83b410a060d84779035506d4c8f5383452e061b`
- dependencyDigests: `{}`
- passages: p-ceb0692427a7f212f24e3c8b (context), p-27be64831982b30a913b27e0 (cited), p-3666e905fdaa5f47c6426334 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60","kind":"threshold","title":"Archived standard heritage premium annual and five-year limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden."}],"actor":{"text":"Applicant for standard-procedure heritage premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Assess annual application count and aggregate accepted cost estimates for the same property, heritage landscape or independent part.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Two annual premiums may be possible for the specified landscape category under the same five-year cost ceiling.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Generally one application per calendar year; accepted cost estimates not exceeding EUR 500,000 over five consecutive years; latest accepted estimate reduced if exceeded. Not a current entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.2.14; version 1413721 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312

- inputSha256: `c1e10fcc7f76204b64155f253ff4927c9f6c15a2a728034eab9c32149e59c24a`
- dependencyDigests: `{}`
- passages: p-dc6ebc0dd3e5545dd9f1eda1 (context), p-dfd527d85eb22ef07f06cfcd (cited), p-fcd64420a76bc80ae93d2bda (context)

```json
{"schemaVersion":"1.2.0","id":"lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312","kind":"deadline","title":"Archived standard heritage premium decision time and incomplete dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd."}],"actor":{"text":"Minister or delegated heritage agency; applicant if dossier incomplete","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Decide on award within 120 days; agency may request missing material within 60 days and set a supplementation period. Decision period is suspended during that supplementation period; failure to supply documents in time results in deemed refusal.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Decision: 120 days from day after application; missing-material request within 60 days, subject to suspension.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"Agency delegation up to and including EUR 50,000 premium.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Art. 11.2.20; version 1413726 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-55a1460e-fd70-432a-a166-5d2dae8525c0

- inputSha256: `ad15ce4ddb677cbdf36a6e4c5b3d94e2615d34e70b339c63122d6825b3c868bb`
- dependencyDigests: `{}`
- passages: p-cbb746f23df7306ca7cdea96 (context), p-9050505082f6f37c7ae63d9c (cited), p-ec6d03273a888d12ed1e738c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55a1460e-fd70-432a-a166-5d2dae8525c0","kind":"deadline","title":"Excessive excavation cost premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9050505082f6f37c7ae63d9c","versionId":"1278867","versionStart":"2016-01-01","quote":"De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna."}],"actor":{"text":"Applicant for excessive archaeological excavation cost premium","evidenceIds":["e1"]},"action":{"text":"Apply for the premium within the archived application period.","evidenceIds":["e1"]},"timing":[{"text":"From submission of the archaeological report until 120 days afterwards.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.8; version 1278867 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-081e43a9)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-081e43a9)

```text
In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:
1° wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;
2° bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;
3° archeologisch onderzoek uitvoeren overeenkomstig de bepalingen van het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk;
4° minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;
5° bij zijn archeologisch onderzoek voldoende toezicht houden op de aspecten van het onderzoek die hij niet zelf uitvoert;
6° als het een natuurlijk persoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over een archeologische opgravingservaring van minimaal een jaar gedurende de afgelopen tien jaar;
7° als het een rechtspersoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over minstens één erkende archeoloog type 1 die beschikt over een opgravingservaring van minstens drie jaar gedurende de afgelopen tien jaar.
```

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-081e43a9)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-bdd17017c1f2f5d86bccb926 (context by lk-269e9259)

```text
...
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (cited by lk-269e9259)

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

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (context by lk-269e9259)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-ddbb8aa48c6aac7e16478bfd (context by lk-27df9230)

```text
Het agentschap neemt een beslissing over de aanvraag tot toelating binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
Het agentschap bezorgt de gemotiveerde beslissing of de kennisgeving van de stilzwijgende beslissing met een beveiligde zending aan de erkende archeoloog of stelt die digitaal ter beschikking via het daarvoor voorziene digitale platform. De gemotiveerde beslissing vermeldt de voorwaarden die van toepassing zijn.
De toelating wordt verleend voor een termijn van maximaal twee jaar, die ingaat op de dag na de datum van de beslissing of het verstrijken van de termijn, vermeld in het eerste lid. Een afschrift van de toelating of de kennisgeving van de stilzwijgende beslissing is tijdens de uitvoering van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving ter beschikking op het terrein in kwestie.
```

### flemish-heritage-government-decree-2014 p-fd15647ecb670db30c34aee2 (cited by lk-27df9230)

```text
De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.5.4, derde en vierde lid, van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap. Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie.
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-27df9230)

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

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (context by lk-296adfe5)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (cited by lk-296adfe5)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-7a567f1665d31aca195f80cb (context by lk-296adfe5)

```text
Als de toelating in beroep verleend wordt nadat ze in eerste aanleg is geweigerd, plakt de aanvrager gedurende tien dagen een mededeling die te kennen geeft dat de toelating is verleend op een goed zichtbare plek aan op de plaats waarop de toelating betrekking heeft.
```

### flemish-heritage-government-decree-2014 p-af6edd337521d29cd4c80f66 (context by lk-37df5a05)

```text
Het archeologisch vooronderzoek met ingreep in de bodem mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de toepassing van de variabelen die overeenstemmen met het uitgevoerde vooronderzoek met ingreep in de bodem op de forfaitaire basiskosten, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-e3910e96e815dae1d5acfb6c (cited by lk-37df5a05)

```text
In het kader van een verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem kan hoogstens één premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem : alle methodes van archeologisch vooronderzoek met ingreep in de bodem die de erkende archeoloog overeenkomstig de code van goede praktijk moet uitvoeren om de archeologienota en, in voorkomend geval, de nota op te maken.
```

### flemish-heritage-government-decree-2014 p-2c39ca5babedd770b0edf13f (context by lk-37df5a05)

```text
Een premienemer dient de aanvraag van een premie voor archeologisch vooronderzoek met ingreep in de bodem in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-fa7930ebf302f7fb387f19dc (context by lk-402c77ca)

```text
Als een onroerend goed dat opgenomen is in een vastgestelde inventaris ook als erfgoedlandschap opgenomen is in een ruimtelijk uitvoeringsplan, geldt de verplichting vermeld in artikel 6.7.1 en 6.7.2.
```

### flemish-heritage-government-decree-2014 p-f3dc37ed3fdd344be97f3b91 (cited by lk-402c77ca)

```text
De zakelijkrechthouder en de gebruiker van een beschermd goed zijn verplicht de instandhouding en het onderhoud ervan te verzekeren door:
1° het goed als een goede huisvader te beheren en de nodige voorzorgsmaatregelen te nemen tegen schade ten gevolge van brand, blikseminslag, diefstal, vandalisme, wind of water;
2° de toestand van het goed regelmatig te controleren;
3° regulier onderhoud uit te oefenen;
4° onmiddellijk passende consolidatie- en beveiligingsmaatregelen te nemen in geval van nood.
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-402c77ca)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-f87c981b39ae3fbed6c64c0e (context by lk-4d1060e7)

```text
Een natuurlijk persoon of rechtspersoon kan een kwaliteitslabel toegekend krijgen voor een of meer disciplines.
De Vlaamse Regering bepaalt de disciplines waarvoor een kwaliteitslabel aangevraagd kan worden. De minister specifieert per discipline de kwaliteitscriteria en stelt ze vast samen met de bijbehorende richtlijnen voor onroerenderfgoedondernemers.
In het tweede lid wordt verstaan onder richtlijnen voor onroerenderfgoedondernemers: de geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van onderzoeksopdrachten, studieopdrachten en uitvoeringsopdrachten in het kader van de onroerenderfgoedzorg en de regels van goed vakmanschap die bij de betrokken beroepscategorieën algemeen aanvaard zijn.
```

### flemish-heritage-government-decree-2014 p-eb3ed4001b511622f43a785c (cited by lk-4d1060e7)

```text
Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden moet een natuurlijk persoon een aanvraag indienen bij het agentschap en daarbij aantonen dat hij minstens voldoet aan de volgende toekenningsvoorwaarden:
1° de persoon heeft een geschikte opleiding genoten in de betreffende discipline of heeft een ruime ervaring opgebouwd in de betreffende discipline en kan dat aantonen op basis van diploma's, getuigschriften of referentieprojecten;
2° de persoon verbindt zich ertoe te werken volgens de door de minister vastgestelde richtlijnen over de betreffende discipline en houdt zich aan de internationaal aanvaarde standaarden, als die bestaan voor de uitoefening van de betreffende discipline;
3° de persoon is de laatste tien jaar niet bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden aan een deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie, en kan dit staven aan de hand van een uittreksel uit het strafregister overeenkomstig artikel 595 van het Wetboek van Strafvordering en een verklaring op erewoord.
```

### flemish-heritage-government-decree-2014 p-53cb26466235b178258738e4 (context by lk-4d1060e7)

```text
Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden dient een rechtspersoon een aanvraag in bij het agentschap en toont hij daarbij aan dat hij minstens voldoet aan de volgende toekenningsvoorwaarden:
1° de rechtspersoon heeft de onroerenderfgoedzorg als een van zijn doelstellingen en maakt dat formeel bekend;
2° de rechtspersoon toont op basis van het organogram van de organisatie aan dat hij over voldoende competent personeel beschikt en hij verbindt zich ertoe dat personeel in te zetten voor de uitvoering van opdrachten in het kader van het Onroerenderfgoeddecreet van 12 juli 2013;
3° de rechtspersoon heeft ten minste één natuurlijk persoon voltijds in dienst met een geschikte opleiding of een ruime ervaring in de discipline waarvoor de rechtspersoon een kwaliteitslabel aanvraagt en hij draagt aan die persoon (of aan die personen) de verantwoordelijkheid op voor de uitvoering van opdrachten in het kader van het Onroerenderfgoeddecreet van 12 juli 2013;
4° de rechtspersoon verbindt zich ertoe te werken volgens door de minister vastgestelde richtlijnen over de betreffende discipline en houdt zich aan de internationaal aanvaarde standaarden, als die bestaan voor de uitoefening van de betreffende discipline;
5° de bestuurders en de personen die de rechtspersoon kunnen verbinden zijn de laatste tien jaar niet bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden aan een deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie, en kunnen dit staven aan de hand van een uittreksel uit het strafregister als vermeld in artikel 595 van het Wetboek van Strafvordering en een verklaring op erewoord.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-4ee68fb6)

```text
...
```

### flemish-heritage-government-decree-2014 p-27be64831982b30a913b27e0 (cited by lk-4ee68fb6)

```text
Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is.
In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken en diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer is dan 500.000 euro voor hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt.
Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden.
```

### flemish-heritage-government-decree-2014 p-3666e905fdaa5f47c6426334 (context by lk-4ee68fb6)

```text
De wijziging van de zakelijkrechthouder van onroerende goederen die het voorwerp vormen van een premieaanvraag is mogelijk. Het agentschap moet daarvan bij het verlijden van de akte of in voorkomend geval bij de vestiging van het vruchtgebruik door de premienemer op de hoogte worden gebracht.
Als de premienemer niet wordt gewijzigd, moet het agentschap in het bezit worden gesteld van de formele bevestiging van de nieuwe eigenaar of van de zakelijkrechthouder dat de oorspronkelijke premienemer met zijn goedkeuring de opdrachtgever blijft van de beheersmaatregelen, werkzaamheden of diensten, en de kosten ervan draagt.
De wijziging van premienemer is mogelijk op voorwaarde dat de nieuwe premienemer de opdrachtgever is van de beheersmaatregelen, werkzaamheden of diensten en dat hij de kosten ervan draagt.
Een premienemer kan nog gewijzigd worden:
1° als het gaat om een aanvraag van een erfgoedpremie volgens de standaardprocedure, tot op het moment van de aanvraag tot uitbetaling van de premie;
2° als het gaat om een aanvraag van een erfgoedpremie via oproep, zolang de geplande werken of diensten nog niet gestart zijn, of zolang er nog geen voorschot is uitbetaald.
De wijziging van premienemer vereist het akkoord van de oorspronkelijke en de nieuwe premienemer en van het agentschap.
Bij de wijziging van premienemer kan geen hoger premiepercentage worden toegekend, ook niet als het statuut van de nieuwe premienemer dat bepaalt. De premie zal echter wel worden verlaagd als het gaat om een verhoogde premie, en als de nieuwe premienemer niet langer voldoet aan de voorwaarden om in aanmerking te komen voor een verhoogde premie.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-559fbc7d)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-559fbc7d)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (context by lk-559fbc7d)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-cbb746f23df7306ca7cdea96 (context by lk-55a1460e)

```text
Een premienemer dient de aanvraag voor een premie voor buitensporige opgravingskosten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-9050505082f6f37c7ae63d9c (cited by lk-55a1460e)

```text
De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-ec6d03273a888d12ed1e738c (context by lk-55a1460e)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor buitensporige opgravingskosten zal worden opgeschort als de premienemer tijdens de archeologische opgraving of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor buitensporige opgravingskosten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

