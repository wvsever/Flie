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
  "seconds": 7.9,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 }
]
```

## lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54

- inputSha256: `06256e8509a4f2ab02dd0969468ecde52ff0a1054f5c64d071b503b58032c45a`
- dependencyDigests: `{}`
- passages: p-2d683ab1aa5e5df0271eb00d (context), p-4642eed1b1bd58a4ba72ce65 (cited), p-fa541fadefce8e806050aa94 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-424f2aa0-b76f-46f2-a503-c9bc740f0a54","kind":"obligation","title":"Specialised heritage subcontracting: nominees and justified deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"In geval van onderaanneming voor gespecialiseerde werkzaamheden moet de aannemer aan wie de opdracht is toegewezen per specialiteit schriftelijk aan de opdrachtgever minstens drie onderaannemers opgeven en de garantie bieden dat met één van hen gewerkt zal worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Van het aantal, vermeld in het eerste lid, kan, door de premienemer of de ontwerper, gemotiveerd afgeweken worden."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Die onderaannemers zijn onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerders."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Als tijdens de uitvoering van de opdracht alle opgegeven onderaannemers verhinderd zijn ingevolge duidelijke overmacht, geeft de aannemer schriftelijk een nieuwe onderaannemer op."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4642eed1b1bd58a4ba72ce65","versionId":"1255672","versionStart":"2015-01-01","quote":"Die onderaannemer is onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerder. De opdrachtgever beslist over de aanvaarding van de onderaannemers."}],"actor":{"text":"Contractor awarded the assignment","evidenceIds":["e1","e2"]},"action":{"text":"Name at least three subcontractors per speciality in writing to the client and guarantee using one.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Specialised work subcontracting under the premium framework.","evidenceIds":["e1","e2"]},{"text":"Nominated subcontractors must satisfy the same general expertise and educational and professional qualification criteria as the executors; the client decides acceptance.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Premium beneficiary or designer can justify deviation from the number.","evidenceIds":["e1","e2"]},{"text":"During execution, if all nominated subcontractors are prevented by clear force majeure, nominate a new subcontractor in writing who meets the same qualification criteria; the client decides acceptance.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"At least three per speciality by default.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.5.3; version 1255672 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-59598462-892e-40c5-9da9-4748cd5af218

- inputSha256: `9822ecb000a4d8d8ffa468121d9aa8be5fb5bdcca823ec085da453b0d10f1d10`
- dependencyDigests: `{}`
- passages: p-8e33d7f64b9de0cd057f9a03 (context), p-33f5711c42b4b1332dc0958f (cited), p-2905d5a3998b336ab474fd56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59598462-892e-40c5-9da9-4748cd5af218","kind":"exception","title":"Sufficient non-intrusive archaeological preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-33f5711c42b4b1332dc0958f","versionId":"1278803","versionStart":"2016-04-01","quote":"Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk."}],"actor":{"text":"Party arranging archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"No subsequent intrusive investigation is required if the non-intrusive investigation generates adequate information for a compliant note.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.2; version 1278803 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9

- inputSha256: `e676b1c9ac76af31415b2d34dd4c75dec13fbbe3e439c9b854a5903510479501`
- dependencyDigests: `{}`
- passages: p-4ae70e6a17960a6029a6dd71 (context), p-805fbfb4f46c6145ebb86833 (cited), p-061c4657a18aae944a0f6e5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9","kind":"deadline","title":"Incomplete protected works authorisation dossier: supplementary request and deemed refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd."}],"actor":{"text":"Agency or recognised heritage municipality and applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Authority may request missing material within twenty days; failure to supply it within the specified supplementary period results in deemed refusal.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Incomplete application or one not allowing substantive examination.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Authority request within twenty days starting the day after submission; applicant deadline set by authority.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 6.3.3; version 1413696 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-6993e460-eb30-48f8-a323-9f198666c7f4

- inputSha256: `c86e8b06cf990ce089132ee7562d61dded72e45a9bf25feb2681d2abde94a5f8`
- dependencyDigests: `{}`
- passages: p-a1b1e86a90b94ed025eb06d0 (context), p-2177b6017a1ad215767bc56c (cited), p-32fd83054b57e561b74ae892 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6993e460-eb30-48f8-a323-9f198666c7f4","kind":"prohibition","title":"Heritage premium via call: no start before award","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2177b6017a1ad215767bc56c","versionId":"1413732","versionStart":"2020-12-15","quote":"De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan."}],"actor":{"text":"Party seeking a heritage premium via call","evidenceIds":["e1"]},"action":{"text":"Do not start the relevant works or services before the award, on pain of loss of the premium.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.27/1; version 1413732 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-72433e81-7dd9-4825-87a6-c415cafdab96

- inputSha256: `cf419d6f89b652874302d19c0845e3ddad0140152345ccf5fba35693127fcbd3`
- dependencyDigests: `{}`
- passages: p-33d54494d48671aa1c47f521 (context), p-9c6c9eebe11d3b8765e47091 (cited), p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72433e81-7dd9-4825-87a6-c415cafdab96","kind":"obligation","title":"Recognised archaeologist: fieldwork identification","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Be able to present a copy of recognised archaeologist identification during fieldwork.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-754851ae-3e75-4af0-87c4-5c0cae936f48

- inputSha256: `41b4d3d89f007717a46d7ee8825d1057b45a41554694cd58ad28e724e27f03ff`
- dependencyDigests: `{}`
- passages: p-96be122a3f1783eeaaccada9 (context), p-16a66fbf8fb65b92670da869 (cited), p-6b22a87927cd505a937a3d86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-754851ae-3e75-4af0-87c4-5c0cae936f48","kind":"deadline","title":"Research premium decision and prior investigation start notice","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan."}],"actor":{"text":"Heritage agency and beneficiary of prior investigation","evidenceIds":["e1","e2","e3"]},"action":{"text":"Agency decides within ninety days of application; for prior investigation the beneficiary gives advance notice of start and fixed execution period.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Decision clock suspended during specified supplementation period.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Ninety days from day after application; start notice at least fifteen days before prior investigation.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.3.10; version 1413756 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13

- inputSha256: `e0fb4ca33790c83a43be970f99969bfbd01adf9bf2bb50ec7c6dc536f83cee73`
- dependencyDigests: `{}`
- passages: p-77fe6f8a602c328974197906 (context), p-db3f3cb66a0cab79ce2a24c7 (cited), p-9527032ff4643bd1c64189e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13","kind":"deadline","title":"Heritage management agreement application timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-db3f3cb66a0cab79ce2a24c7","versionId":"1255573","versionStart":"2015-01-01","quote":"Uiterlijk op 1 oktober van het jaar voor het gewenste aanvangsjaar van de beheersovereenkomst wordt de aanvraag tot het sluiten van de beheersovereenkomst ingediend bij de beheersdienst."}],"actor":{"text":"Rights holder or manager seeking a management agreement","evidenceIds":["e1"]},"action":{"text":"Submit the application to the management service.","evidenceIds":["e1"]},"timing":[{"text":"No later than 1 October of the year preceding the intended start year.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.2.12; version 1255573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-807c8edb-c78c-4986-8277-95ddc27f9184

- inputSha256: `4861911516b78d94dcb8a258ff8ffc9e60d260b18a18c90343df38a0765a9b36`
- dependencyDigests: `{}`
- passages: p-88dd710a28962393d0a5e720 (context), p-0271f1cea554d337fc53ddc4 (cited), p-bdf9a33f4a7128579a1a079a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-807c8edb-c78c-4986-8277-95ddc27f9184","kind":"financial","title":"Heritage premium via call: advance payment request","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Request an advance at the start of works or services by written or designated digital application.","evidenceIds":["e1","e2"]},"timing":[{"text":"At start of work or services.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"50% of awarded heritage premium.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.36; version 1413748 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878

- inputSha256: `35aa2a40628736ccb14072d722a3e6386239effb4357033f07a70d26b152a524`
- dependencyDigests: `{}`
- passages: p-12ce13a2bcfa48d9512c7c28 (context), p-02d7a34c81b894e1c92135f5 (cited), p-5bac4a744f9f81e57bce4ed7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878","kind":"obligation","title":"Management agreement compliance and inspection cooperation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02d7a34c81b894e1c92135f5","versionId":"1255564","versionStart":"2015-01-01","quote":"Vanaf het sluiten van de beheersovereenkomst moet de zakelijkrechthouder of de beheerder de beheersovereenkomst naleven, zich onderwerpen aan de controle van de naleving ervan en alle gegevens die nodig zijn om de evaluatie van de maatregelen mogelijk te maken aan de beheersdienst ter beschikking stellen."}],"actor":{"text":"Rights holder or manager","evidenceIds":["e1"]},"action":{"text":"Comply with the management agreement, submit to compliance checks and provide the management service the data necessary to evaluate measures.","evidenceIds":["e1"]},"timing":[{"text":"From conclusion of the agreement.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.2.3; version 1255564 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-89c13456-a739-4959-83cc-033e6f04e107

- inputSha256: `10c94ff81602aa99f272822189892c3de45d4db914e9adabac306a607f11bd7d`
- dependencyDigests: `{}`
- passages: p-9cf4d27a0f8726370bccb463 (context), p-529aad8212086a9a778037f1 (cited), p-80513826d57eb928397caffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89c13456-a739-4959-83cc-033e6f04e107","kind":"financial","title":"Archived heritage premium standard versus call procedure cost base","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap."}],"actor":{"text":"Heritage premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish standard procedure cost base from call procedure accepted actual cost estimate; after call award, beneficiary awards work and submits quotations.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Archived standard-procedure cost base maximum EUR 250,000 excluding VAT; not the premium amount.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.5; version 1413718 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-2d683ab1aa5e5df0271eb00d (context by lk-424f2aa0)

```text
Een premienemer is verplicht bij het onroerend goed in kwestie en in alle communicatie die voortvloeit uit het onderzoek, aan te geven dat een onderzoekspremie is toegekend. De minister kan nadere richtlijnen daarover bepalen.
```

### flemish-heritage-government-decree-2014 p-4642eed1b1bd58a4ba72ce65 (cited by lk-424f2aa0)

```text
In geval van onderaanneming voor gespecialiseerde werkzaamheden moet de aannemer aan wie de opdracht is toegewezen per specialiteit schriftelijk aan de opdrachtgever minstens drie onderaannemers opgeven en de garantie bieden dat met één van hen gewerkt zal worden. Die onderaannemers zijn onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerders.
Van het aantal, vermeld in het eerste lid, kan, door de premienemer of de ontwerper, gemotiveerd afgeweken worden.
Als tijdens de uitvoering van de opdracht alle opgegeven onderaannemers verhinderd zijn ingevolge duidelijke overmacht, geeft de aannemer schriftelijk een nieuwe onderaannemer op. Die onderaannemer is onderworpen aan dezelfde criteria met betrekking tot de algemene deskundigheid en studie- en beroepskwalificaties als de uitvoerder. De opdrachtgever beslist over de aanvaarding van de onderaannemers.
```

### flemish-heritage-government-decree-2014 p-fa541fadefce8e806050aa94 (context by lk-424f2aa0)

```text
In punt 7 van de bijlage bij het besluit van de Vlaamse Regering van 14 december 1983 houdende sommige maatregelen tot harmonisatie van de werking en van de presentiegelden en vergoedingen van adviesorganen worden de volgende wijzigingen aangebracht:
1° de woorden "Koninklijke Commissie voor Monumenten en Landschappen" worden vervangen door de woorden "Vlaamse Commissie Onroerend Erfgoed";
2° de volgende bepaling wordt toegevoegd:
"Vlaamse Commissie voor Varend Erfgoed".
```

### flemish-heritage-government-decree-2014 p-8e33d7f64b9de0cd057f9a03 (context by lk-59598462)

```text
Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet.
In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-33f5711c42b4b1332dc0958f (cited by lk-59598462)

```text
Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk.
```

### flemish-heritage-government-decree-2014 p-2905d5a3998b336ab474fd56 (context by lk-59598462)

```text
Als het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente het archeologisch vooronderzoek met ingreep in de bodem weigert of er voorwaarden aan koppelt, kan de initiatiefnemer of de daartoe door hem aangestelde erkende archeoloog een georganiseerd administratief beroep instellen bij de minister volgens de procedure, vermeld in afdeling 6.
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (context by lk-608a44c2)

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

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (cited by lk-608a44c2)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-061c4657a18aae944a0f6e5a (context by lk-608a44c2)

```text
Een beheersovereenkomst is een overeenkomst tussen de beheersdienst en een zakelijkrechthouder of een beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap, waarbij die zich er vrijwillig toe verbindt om gedurende een bepaalde termijn een of meer maatregelen uit de beheerspakketten uit te voeren tegen betaling van een vooraf bepaalde vergoeding, binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap.
De beheersdienst kan geen beheersovereenkomst sluiten met de diensten en agentschappen die afhangen van het Vlaamse Gewest, de besturen, alsook de publiekrechtelijke en privaatrechtelijke rechtspersonen die in het Vlaamse Gewest belast zijn met taken van openbaar nut.
```

### flemish-heritage-government-decree-2014 p-a1b1e86a90b94ed025eb06d0 (context by lk-6993e460)

```text
Een premienemer wordt geacht afstand te doen van de erfgoedpremie als hij niet verzoekt om de uitbetaling ervan als vermeld in artikel 11.2.25, binnen een termijn van drie jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden met maximaal drie jaar. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (cited by lk-6993e460)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (context by lk-6993e460)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-72433e81)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-72433e81)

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

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-72433e81)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-96be122a3f1783eeaaccada9 (context by lk-754851ae)

```text
De aanvraag van een onderzoekspremie kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen waarvoor een onderzoekspremie wordt aangevraagd. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot negentig dagen.
In voorkomend geval, stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-16a66fbf8fb65b92670da869 (cited by lk-754851ae)

```text
Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag.
In geval van akkoord wordt de onderzoekspremie vastgelegd, waarna een kopie van dit besluit schriftelijk of via het daarvoor voorziene digitale platform aan de aanvrager wordt bezorgd, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het dossier niet in aanmerking komt voor een onderzoekspremie of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan.
```

### flemish-heritage-government-decree-2014 p-6b22a87927cd505a937a3d86 (context by lk-754851ae)

```text
Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-77fe6f8a602c328974197906 (context by lk-7d7bc025)

```text
Naargelang de ernst, de omvang en het permanente karakter van de niet-naleving legt de beheersdienst de volgende sancties op:
1° de beheersvergoeding voor het betreffende jaar wordt verlaagd of niet uitbetaald;
2° de reeds betaalde beheersvergoedingen worden gedeeltelijk of volledig teruggevorderd;
3° de beheersovereenkomst of een deel van de beheersovereenkomst wordt onmiddellijk beëindigd en de reeds betaalde beheersvergoedingen worden gedeeltelijk of volledig teruggevorderd.
De minister kan nadere regels vaststellen voor de controle en de toe te passen sancties.
```

### flemish-heritage-government-decree-2014 p-db3f3cb66a0cab79ce2a24c7 (cited by lk-7d7bc025)

```text
Uiterlijk op 1 oktober van het jaar voor het gewenste aanvangsjaar van de beheersovereenkomst wordt de aanvraag tot het sluiten van de beheersovereenkomst ingediend bij de beheersdienst.
De minister bepaalt de gegevens die de aanvraag moet bevatten. In voorkomend geval laat de beheersdienst aan de zakelijkrechthouder of de beheerder weten welke gegevens in de aanvraag ontbreken of een nadere toelichting vereisen.
De beheersdienst kan een model van aanvraagformulier ter beschikking stellen.
```

### flemish-heritage-government-decree-2014 p-9527032ff4643bd1c64189e7 (context by lk-7d7bc025)

```text
De zakelijkrechthouder, de beheerder of zijn rechtsopvolger kan een gemotiveerde aanvraag indienen om de beheersovereenkomst of een deel van de beheersovereenkomst vervroegd te beëindigen wegens overmacht of uitzonderlijke omstandigheid. De aanvraag wordt schriftelijk ingediend bij de beheersdienst.
De beheersdienst beslist of het meegedeelde geval overmacht of een uitzonderlijke omstandigheid is. In geval van overmacht of uitzonderlijke omstandigheid eindigt de beheersovereenkomst of het betreffende deel van de beheersovereenkomst.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-807c8edb)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-0271f1cea554d337fc53ddc4 (cited by lk-807c8edb)

```text
De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen. Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap. Die aanvraag bevat, als dat van toepassing is:
1° de bestelling van de werken of diensten;
2° een afschrift van het aanvangsbevel;
3° het borgstellingbewijs;
4° het rekeningnummer waarop de premie moet worden gestort;
5° de data van de werfvergaderingen.
```

### flemish-heritage-government-decree-2014 p-bdf9a33f4a7128579a1a079a (context by lk-807c8edb)

```text
Het in totaal uit te keren bedrag van een erfgoedpremie ligt niet hoger dan het definitieve premiebedrag dat aan de premienemer is meegedeeld in de toekenning of het besluit van de leidend ambtenaar van het agentschap, als het bedrag van de erfgoedpremie met toepassing van artikel 11.2.35 is verlaagd.
Bij de afrekening van een toegekende erfgoedpremie neemt de premienemer bijgevolg de aanvullende kosten voor de meer- en bijwerken voor zijn rekening voor als het bedrag van de eindafrekening hoger is dan het definitieve premiebedrag dat aan de premienemer is meegedeeld.
```

### flemish-heritage-government-decree-2014 p-12ce13a2bcfa48d9512c7c28 (context by lk-817088d2)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van het erkende onroerenderfgoeddepot en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-02d7a34c81b894e1c92135f5 (cited by lk-817088d2)

```text
Vanaf het sluiten van de beheersovereenkomst moet de zakelijkrechthouder of de beheerder de beheersovereenkomst naleven, zich onderwerpen aan de controle van de naleving ervan en alle gegevens die nodig zijn om de evaluatie van de maatregelen mogelijk te maken aan de beheersdienst ter beschikking stellen.
```

### flemish-heritage-government-decree-2014 p-5bac4a744f9f81e57bce4ed7 (context by lk-817088d2)

```text
In de beheerspakketten worden beheersmaatregelen opgenomen, die wezenlijk bijdragen tot de instandhouding en bescherming van de erfgoedkenmerken en de erfgoedwaarden.
De minister bepaalt voor elk beheerspakket de beheersmaatregelen en voorwaarden.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-89c13456)

```text
...
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-89c13456)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (context by lk-89c13456)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

