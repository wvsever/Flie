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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-4d1060e7-be03-4f2d-9692-2a395586ba97

- inputSha256: `5bac01cb17e33e74538c67fc48dc7c07a02c04c06d9cb5894e8212e153f10367`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f87c981b39ae3fbed6c64c0e (cited), flemish-heritage-government-decree-2014/p-eb3ed4001b511622f43a785c (cited), flemish-heritage-government-decree-2014/p-53cb26466235b178258738e4 (context), flemish-heritage-government-decree-2014/p-f3b85661ad32fd3382228216 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d1060e7-be03-4f2d-9692-2a395586ba97","kind":"obligation","title":"Heritage contractor quality label: evidence of education or experience","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-eb3ed4001b511622f43a785c","versionId":"1255229","versionStart":"2015-01-01","quote":"Om als onroerenderfgoedondernemer een kwaliteitslabel toegekend te krijgen en te behouden moet een natuurlijk persoon een aanvraag indienen bij het agentschap"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-eb3ed4001b511622f43a785c","versionId":"1255229","versionStart":"2015-01-01","quote":"de persoon heeft een geschikte opleiding genoten in de betreffende discipline of heeft een ruime ervaring opgebouwd in de betreffende discipline en kan dat aantonen op basis van diploma's, getuigschriften of referentieprojecten;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f87c981b39ae3fbed6c64c0e","versionId":"1255227","versionStart":"2015-01-01","quote":"Een natuurlijk persoon of rechtspersoon kan een kwaliteitslabel toegekend krijgen voor een of meer disciplines."}],"actor":{"text":"Natural person seeking or retaining the heritage contractor quality label","evidenceIds":["e1","e2"]},"action":{"text":"Apply to the agency and demonstrate relevant training or extensive experience using diplomas, certificates or reference projects.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Natural person seeking to obtain or retain the optional heritage-contractor quality label in the relevant discipline; not a blanket qualification for every heritage contractor.","evidenceIds":["e1","e3"]}],"limitations":["Unreviewed research from archived Art. 3.7.2; version 1255229 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Education or experience is only one of the minimum award conditions under Article 3.7.2; ministerial guidelines, applicable international standards and the separate ten-year conviction criterion also apply. A legal person is governed by Article 3.7.3."]}
```

## lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60

- inputSha256: `5262246e266aaa4ab174041a29e1f24a6241c658a3adcef297b9ebe4b10e408f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-27be64831982b30a913b27e0 (cited), flemish-heritage-government-decree-2014/p-3666e905fdaa5f47c6426334 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60","kind":"threshold","title":"Archived standard heritage premium annual and five-year limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden."}],"actor":{"text":"Applicant for standard-procedure heritage premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"For the same protected property, heritage landscape or independent part, at most one standard-procedure heritage premium may be applied for in the same calendar year, subject to the EUR 500,000 total accepted cost-estimate ceiling over five consecutive years; reduce the accepted cost estimate of the last application if the combined amount exceeds the ceiling.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"For works or services on the same protected cultural-historical landscape, heritage landscape or independent part, a beneficiary may qualify for two standard-procedure premiums in one calendar year, subject to the same EUR 500,000 aggregate accepted cost-estimate ceiling over five consecutive years.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Generally one application per calendar year; accepted cost estimates not exceeding EUR 500,000 over five consecutive years; latest accepted estimate reduced if exceeded. Not a current entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.2.14; version 1413721 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The ceiling is on accepted cost estimates, not the amount of premiums actually paid."]}
```

## lk-4fbf01be-8364-4297-993d-3db84b8afbc5

- inputSha256: `356fc32c2317677f59dd36b7e6c99daeef4a8236d0116f4ee4bb41364bad63f5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context), flemish-heritage-government-decree-2014/p-719229bce3d96ed2b866c7e1 (cited), flemish-heritage-government-decree-2014/p-4206944b4c7fc9e5dfdcf3b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4fbf01be-8364-4297-993d-3db84b8afbc5","kind":"financial","title":"Heritage project subsidy eligible cost percentage","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-719229bce3d96ed2b866c7e1","versionId":"1542444","versionStart":"2026-04-15","quote":"§1. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in artikel 10.3.2, komen in aanmerking voor subsidiëring. In de projectoproep, vermeld in artikel 10.3.2 wordt het subsidiepercentage bepaald en kunnen de nadere modaliteiten bepaald worden over de subsidiabele en niet-subsidiabele projectkosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-719229bce3d96ed2b866c7e1","versionId":"1542444","versionStart":"2026-04-15","quote":"De projectsubsidie bedraagt minimaal 60% en maximaal 90% van de totale aanvaardbare projectkosten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-719229bce3d96ed2b866c7e1","versionId":"1542444","versionStart":"2026-04-15","quote":"De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten."}],"actor":{"text":"Applicant under article 10.3.2 project call","evidenceIds":["e1","e2","e3"]},"action":{"text":"Only directly and exclusively related project costs qualify; subsidy is 60–90% of accepted costs, restricted to costs not financed by other specified public bodies and subject to aggregate public funding cap.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.3.4. (Codex version 1542444; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db

- inputSha256: `e366dfa69ec8f05249991a4836594f949fffda867c0c0ee54d8ff4b24dff8a0f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-272760a4740992a96812d71a (context), flemish-heritage-government-decree-2014/p-c5e203b990d0e081a1464465 (cited), flemish-heritage-government-decree-2014/p-5cf0838dd232939e43c0bee6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db","kind":"obligation","title":"Intermunicipal heritage service composition change","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"Als de samenstelling van een erkende intergemeentelijke onroerenderfgoeddienst wijzigt, vraagt de erkende intergemeentelijke onroerenderfgoeddienst een aanpassing van de erkenning aan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"De aanvraag beschrijft de wijziging en toont aan hoe de intergemeentelijke onroerenderfgoeddienst door de wijziging blijft voldoen aan de voorwaarden, vermeld in artikel 3.3.1. en 3.3.2 door middel van een aanvulling van de aanvraag op basis waarvan de intergemeentelijke onroerenderfgoeddienst erkend werd. De procedure verloopt overeenkomstig de erkenningsprocedure, vermeld in artikel 3.3.3 tot en met 3.3.7."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"Als de intergemeentelijke onroerenderfgoeddienst door de wijziging niet meer voldoet aan de voorwaarden vermeld in artikel 3.3.1 en 3.3.2, wordt de erkenning ingetrokken overeenkomstig artikel 3.3.14 en 3.3.15."}],"actor":{"text":"Recognized intermunicipal heritage service","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply to adjust recognition after composition changes; show continuing compliance with recognition conditions; failure to meet them triggers withdrawal.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 3.3.17. (Codex version 1455943; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312

- inputSha256: `727bddb661f9f796bcb1b8d4f68a4067a391d9c587a4cbeb6c3ab1c6219c2bbd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (context)

```json
{"schemaVersion":"1.2.0","id":"lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312","kind":"deadline","title":"Archived standard heritage premium decision time and incomplete dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."}],"actor":{"text":"Minister or delegated heritage agency; applicant if dossier incomplete","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Minister decides on award after the agency's substantive agreement within 120 days; the agency has delegated award authority up to and including EUR 50,000 within the same period. For an incomplete or insufficiently assessable dossier the agency may request missing material within 60 days and set a supplementation period, suspending the award-decision deadline for that period; failure to supplement in time entails deemed refusal.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Application for a heritage premium under the standard procedure.","evidenceIds":["e1","e6"]}],"timing":[{"text":"Award decision: 120 days from the day after filing; missing-material request: 60 days from the day after filing. The award decision period is suspended for the supplementation period.","evidenceIds":["e1","e3","e4","e7"]}],"quantities":[{"text":"Agency delegation up to and including EUR 50,000 premium.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Art. 11.2.20; version 1413726 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 11.2.20 separately requires agency refusal within 120 days from the day after filing where the dossier does not qualify for the standard procedure or guarantees of competent execution are insufficient. This record concerns award and incomplete-dossier timing; refusal and notice must remain separately accounted for."]}
```

## lk-55a1460e-fd70-432a-a166-5d2dae8525c0

- inputSha256: `ad15ce4ddb677cbdf36a6e4c5b3d94e2615d34e70b339c63122d6825b3c868bb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cbb746f23df7306ca7cdea96 (context), flemish-heritage-government-decree-2014/p-9050505082f6f37c7ae63d9c (cited), flemish-heritage-government-decree-2014/p-ec6d03273a888d12ed1e738c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55a1460e-fd70-432a-a166-5d2dae8525c0","kind":"deadline","title":"Excessive excavation cost premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9050505082f6f37c7ae63d9c","versionId":"1278867","versionStart":"2016-01-01","quote":"De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna."}],"actor":{"text":"Applicant for excessive archaeological excavation cost premium","evidenceIds":["e1"]},"action":{"text":"Apply for the premium within the archived application period.","evidenceIds":["e1"]},"timing":[{"text":"From submission of the archaeological report until 120 days afterwards.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.8; version 1278867 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-57a67ef1-c183-4c55-89c1-585db4d61122

- inputSha256: `95c0554cc1b94712b0e44391548c5b96f9f9a4aaffa22f6384a1c5daa2fed489`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (context), flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (cited), flemish-heritage-government-decree-2014/p-31175e6dd360ca70838c5888 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57a67ef1-c183-4c55-89c1-585db4d61122","kind":"deadline","title":"Multi-year heritage premium advance request","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-efb5f03a4245bd41c8ed551e","versionId":"1413768","versionStart":"2020-12-15","quote":"De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Request payment of the allocated funds for the relevant year before 1 September; advance payment is conditional on agency approval.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.4.11. (Codex version 1413768; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-59598462-892e-40c5-9da9-4748cd5af218

- inputSha256: `9822ecb000a4d8d8ffa468121d9aa8be5fb5bdcca823ec085da453b0d10f1d10`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8e33d7f64b9de0cd057f9a03 (context), flemish-heritage-government-decree-2014/p-33f5711c42b4b1332dc0958f (cited), flemish-heritage-government-decree-2014/p-2905d5a3998b336ab474fd56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59598462-892e-40c5-9da9-4748cd5af218","kind":"exception","title":"Sufficient non-intrusive archaeological preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-33f5711c42b4b1332dc0958f","versionId":"1278803","versionStart":"2016-04-01","quote":"Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk."}],"actor":{"text":"Party arranging archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"No subsequent intrusive investigation is required if the non-intrusive investigation generates adequate information for a compliant note.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.2; version 1278803 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24

- inputSha256: `a0dee3f2731e4b021a6fa9b19282a55a41359c0d073653059aafc50c7991bb56`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-government-decree-2014/p-5a9477eef7b5422f448b026e (cited), flemish-heritage-government-decree-2014/p-0312a5e83c656965f9bcf6df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24","kind":"deadline","title":"Intermunicipal heritage cooperation agreement application","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-5a9477eef7b5422f448b026e","versionId":"1455980","versionStart":"2026-01-01","quote":"De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-5a9477eef7b5422f448b026e","versionId":"1455980","versionStart":"2026-01-01","quote":"De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd."}],"actor":{"text":"Subsidy applicant","evidenceIds":["e1","e2"]},"action":{"text":"Apply by 15 January of first or fourth local policy-cycle year for six- or three-year agreement respectively; agreement starts 1 January following approval year.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.2. (Codex version 1455980; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9

- inputSha256: `e676b1c9ac76af31415b2d34dd4c75dec13fbbe3e439c9b854a5903510479501`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (context), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (cited), flemish-heritage-government-decree-2014/p-061c4657a18aae944a0f6e5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9","kind":"deadline","title":"Incomplete protected works authorisation dossier: supplementary request and deemed refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-805fbfb4f46c6145ebb86833","versionId":"1413696","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd."}],"actor":{"text":"Agency or recognised heritage municipality and applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Authority may request missing material within twenty days; failure to supply it within the specified supplementary period results in deemed refusal.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Incomplete application or one not allowing substantive examination.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Authority request within twenty days starting the day after submission; applicant deadline set by authority.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 6.3.3; version 1413696 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8

- inputSha256: `4eb22e6ce1b54c8723a50fbfeafb81eadaf88ffe08eb0c6694ce2cecc0738d4a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (cited), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8","kind":"deadline","title":"Heritage municipality cooperation application","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8206755bd00c21209306e2af","versionId":"1455998","versionStart":"2023-01-01","quote":"De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8206755bd00c21209306e2af","versionId":"1455998","versionStart":"2023-01-01","quote":"De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd."}],"actor":{"text":"Municipality subsidy applicant","evidenceIds":["e1","e2"]},"action":{"text":"Apply by 15 January in year one or four of local policy cycle for six- or three-year agreement; agreement begins 1 January following approval year.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.30. (Codex version 1455998; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-65a31ef4-9b05-4f81-87c5-4d726f133490

- inputSha256: `c0e1fdf21c7feed24caf7acf432dbbd9220f91df58e472b85de9b60829b5bee6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-22ab96f8afee967a364b0a6e (context), flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (cited), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65a31ef4-9b05-4f81-87c5-4d726f133490","kind":"obligation","title":"Human remains archaeology premium application form","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen."}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit application to agency with completed signed form; minister may prescribe further dossier rules.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.11.6. (Codex version 1456030; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-68c2172c-d75c-45d2-8000-df758de35ff1

- inputSha256: `11b8d50c7dc9b4c9c452e289d01966b2c57ed047e7277fa88e3361d2068bb1b9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-4bca3fa844743fcd2438773c (context), flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (cited), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68c2172c-d75c-45d2-8000-df758de35ff1","kind":"financial","title":"Heritage municipality advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten."}],"actor":{"text":"Subsidized heritage municipality","evidenceIds":["e1","e2","e3"]},"action":{"text":"80% advance by 1 April of operating year; balance after annual supervision based on substantiated costs.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.1.39. (Codex version 1456007; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-6993e460-eb30-48f8-a323-9f198666c7f4

- inputSha256: `c86e8b06cf990ce089132ee7562d61dded72e45a9bf25feb2681d2abde94a5f8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-a1b1e86a90b94ed025eb06d0 (context), flemish-heritage-government-decree-2014/p-2177b6017a1ad215767bc56c (cited), flemish-heritage-government-decree-2014/p-32fd83054b57e561b74ae892 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6993e460-eb30-48f8-a323-9f198666c7f4","kind":"prohibition","title":"Heritage premium via call: no start before award","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2177b6017a1ad215767bc56c","versionId":"1413732","versionStart":"2020-12-15","quote":"De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan."}],"actor":{"text":"Party seeking a heritage premium via call","evidenceIds":["e1"]},"action":{"text":"Do not start the relevant works or services before the award, on pain of loss of the premium.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.27/1; version 1413732 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-72433e81-7dd9-4825-87a6-c415cafdab96

- inputSha256: `cf419d6f89b652874302d19c0845e3ddad0140152345ccf5fba35693127fcbd3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (context), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72433e81-7dd9-4825-87a6-c415cafdab96","kind":"obligation","title":"Recognised archaeologist: fieldwork identification","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Be able to present a copy of recognised archaeologist identification during fieldwork.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-72eadc8c-4ea3-422e-9e27-56a10b168c76

- inputSha256: `2912642c1f07e9fe48c4d42965ec1726906dd258c2535f1c97c42c0a4f60d6f6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (context), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-5d959453f7cab7b537f9c2e0 (context), flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (cited), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72eadc8c-4ea3-422e-9e27-56a10b168c76","kind":"deadline","title":"Protected townscape notification and conditional waiting period","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd."}],"actor":{"text":"Person planning listed publicly visible works in a protected townscape or village view","evidenceIds":["e1"]},"action":{"text":"Submit written or digital notification to the municipal executive. If the executive timely notifies the applicant of interference with essential properties, the notification becomes an authorization procedure and work requires authorization.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The works are listed in Article 6.2.5 or the protection decision and visible from the public road.","evidenceIds":["e1"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"Approved management plan expressly exempts the intervention from authorization or notification.","evidenceIds":["e1"]},{"text":"Notification procedure does not apply if overlapping monument, cultural-historical landscape or archaeological-site protection also requires authorization.","evidenceIds":["e4"]},{"text":"Full or partial demolition, erection, placement or rebuilding of a building or construction in the protected townscape or village view is subject to the separate authorization procedure under Article 6.3.12, last paragraph, rather than notification alone; Article 6.4.7 additionally requires that heritage value not be substantially impaired.","evidenceIds":["e6","e7"]}],"timing":[{"text":"For works actually within the notification route, and absent earlier adverse notification, commencement is permitted from the thirtieth day after notification; this waiting period is not sufficient for the separately authorized acts.","evidenceIds":["e2","e6"]},{"text":"After timely adverse notification, commencement requires authorization under Articles 6.3.2–6.3.11, including the deemed approval rule in Article 6.3.5; the authorization decision period begins on referral to the agency or, in a recognized heritage municipality, dispatch of the adverse notification to the notifier. Expiry of the original notification period alone does not grant authorization.","evidenceIds":["e3","e8"]}],"limitations":["Draft reading of archived Article 6.3.12. (Codex version 1455978; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The notification file contents, referral procedure and separate authorization for demolition, erection, placement or rebuilding are separate requirements under Article 6.3.12; the waiting period is not a general permission to commence."]}
```

## lk-754851ae-3e75-4af0-87c4-5c0cae936f48

- inputSha256: `41b4d3d89f007717a46d7ee8825d1057b45a41554694cd58ad28e724e27f03ff`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-96be122a3f1783eeaaccada9 (context), flemish-heritage-government-decree-2014/p-16a66fbf8fb65b92670da869 (cited), flemish-heritage-government-decree-2014/p-6b22a87927cd505a937a3d86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-754851ae-3e75-4af0-87c4-5c0cae936f48","kind":"deadline","title":"Research premium decision and prior investigation start notice","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan."}],"actor":{"text":"Heritage agency and beneficiary of prior investigation","evidenceIds":["e1","e2","e3"]},"action":{"text":"Agency decides within ninety days of application; for prior investigation the beneficiary gives advance notice of start and fixed execution period.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Decision clock suspended during specified supplementation period.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Ninety days from day after application; start notice at least fifteen days before prior investigation.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.3.10; version 1413756 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71

- inputSha256: `0fae13963c0fd9aa43274e08e8ad20cd825be114093552b81ec6bb1e90727b73`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","kind":"financial","title":"Increased heritage premium for specified categories","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"3° onderwijsgebouwen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4."}],"actor":{"text":"Premium beneficiary for listed eligible protected goods or activities","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Increased premium is 60% of the accepted cost estimate excluding VAT for the enumerated categories, subject to the category-specific restrictions and other scheme requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Draft reading of archived Article 11.2.10. (Codex version 1497983; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13

- inputSha256: `e0fb4ca33790c83a43be970f99969bfbd01adf9bf2bb50ec7c6dc536f83cee73`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-77fe6f8a602c328974197906 (context), flemish-heritage-government-decree-2014/p-db3f3cb66a0cab79ce2a24c7 (cited), flemish-heritage-government-decree-2014/p-9527032ff4643bd1c64189e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13","kind":"deadline","title":"Heritage management agreement application timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-db3f3cb66a0cab79ce2a24c7","versionId":"1255573","versionStart":"2015-01-01","quote":"Uiterlijk op 1 oktober van het jaar voor het gewenste aanvangsjaar van de beheersovereenkomst wordt de aanvraag tot het sluiten van de beheersovereenkomst ingediend bij de beheersdienst."}],"actor":{"text":"Rights holder or manager seeking a management agreement","evidenceIds":["e1"]},"action":{"text":"Submit the application to the management service.","evidenceIds":["e1"]},"timing":[{"text":"No later than 1 October of the year preceding the intended start year.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.2.12; version 1255573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-7ead6225-7e4d-4f14-8443-9165860f1e19

- inputSha256: `9b0b109187062c8b86dd30bf177bfdf0ee072572b0e45462ff455faa057ba6fd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-b798339e976fafd3154c55f9 (cited), flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ead6225-7e4d-4f14-8443-9165860f1e19","kind":"obligation","title":"Operating subsidy balance reports","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"1° een inhoudelijk rapport met daarin minstens de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"a) een overzicht van de gesubsidieerde activiteiten;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;"}],"actor":{"text":"Operating subsidy beneficiary under article 10.1.44","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Submit substantive and financial reports on use of subsidy when requesting balance, including activities and achievement of objectives and indicators.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.1.52. (Codex version 1553527; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60)

```text
...
```

### flemish-heritage-government-decree-2014 p-27be64831982b30a913b27e0 (cited by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60)

```text
Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is.
In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken en diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer is dan 500.000 euro voor hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt.
Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden.
```

### flemish-heritage-government-decree-2014 p-3666e905fdaa5f47c6426334 (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60)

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

### flemish-heritage-government-decree-2014 p-e4739f06d7c97adcce7f7b7f (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
...
```

### flemish-heritage-government-decree-2014 p-719229bce3d96ed2b866c7e1 (cited by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
§1. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in artikel 10.3.2, komen in aanmerking voor subsidiëring. In de projectoproep, vermeld in artikel 10.3.2 wordt het subsidiepercentage bepaald en kunnen de nadere modaliteiten bepaald worden over de subsidiabele en niet-subsidiabele projectkosten.
De projectsubsidie bedraagt minimaal 60% en maximaal 90% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
```

### flemish-heritage-government-decree-2014 p-4206944b4c7fc9e5dfdcf3b6 (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
§ 2. De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-272760a4740992a96812d71a (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Het agentschap deelt de beslissingen, vermeld in artikel 3.3.12, vierde lid en artikel 3.3.13 onverwijld per beveiligde zending mee aan de intergemeentelijke onroerenderfgoeddienst. De intrekking of aanpassing van de erkenning of de opheffing van de schorsing gaat in op de dag die volgt op de dag van de kennisgeving van de beslissing aan de intergemeentelijke onroerenderfgoeddienst.
Als de minister geen beslissing neemt binnen de termijn, vermeld in artikel 3.3.12 of 3.3.13, wordt de erkenning geacht niet te zijn ingetrokken of aangepast en in voorkomend geval de schorsing te zijn opgeheven.
```

### flemish-heritage-government-decree-2014 p-c5e203b990d0e081a1464465 (cited by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Als de samenstelling van een erkende intergemeentelijke onroerenderfgoeddienst wijzigt, vraagt de erkende intergemeentelijke onroerenderfgoeddienst een aanpassing van de erkenning aan.
De aanvraag beschrijft de wijziging en toont aan hoe de intergemeentelijke onroerenderfgoeddienst door de wijziging blijft voldoen aan de voorwaarden, vermeld in artikel 3.3.1. en 3.3.2 door middel van een aanvulling van de aanvraag op basis waarvan de intergemeentelijke onroerenderfgoeddienst erkend werd. De procedure verloopt overeenkomstig de erkenningsprocedure, vermeld in artikel 3.3.3 tot en met 3.3.7.
Als de intergemeentelijke onroerenderfgoeddienst door de wijziging niet meer voldoet aan de voorwaarden vermeld in artikel 3.3.1 en 3.3.2, wordt de erkenning ingetrokken overeenkomstig artikel 3.3.14 en 3.3.15.
Als door een wijziging van zijn samenstelling de erkende intergemeentelijke onroerenderfgoeddienst niet meer voldoet aan de voorwaarde vermeld in artikel 3.3.1, eerste lid, 3°, blijft de erkenning, in afwijking van het derde lid, nog gelden voor twee jaar vanaf de wijziging van de samenstelling, als al de volgende voorwaarden zijn vervuld:
1° met uitzondering van de voormelde voorwaarde, zijn alle andere voorwaarden vermeld in artikel 3.3.1 en 3.3.2 vervuld;
2° de erkende intergemeentelijke onroerenderfgoeddienst kan aantonen dat hij binnen twee jaar opnieuw kan voldoen aan de voorwaarde vermeld in artikel 3.3.1, eerste lid, 3°.
Na afloop van de termijn van twee jaar vermeld in het vierde lid wordt de erkenning ingetrokken conform artikel 3.3.14 en 3.3.15 als de intergemeentelijke onroerenderfgoeddienst op dat moment nog altijd niet voldoet aan al de voorwaarden vermeld in artikel 3.3.1 en 3.3.2.
```

### flemish-heritage-government-decree-2014 p-5cf0838dd232939e43c0bee6 (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Het agentschap bezorgt, binnen een termijn van vijftien dagen, die ingaat op de dag na de ontvangst van de aanvraag, een afschrift van de ontvankelijke aanvraag aan de provincie op het grondgebied waarvan de depotinfrastructuur ligt, als de aanvrager niet beheerd wordt door de provincie. De provincie formuleert over de aanvraag een advies en bezorgt dat binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het afschrift aan het agentschap. Als deze termijn wordt overschreden, mag aan de adviesvereiste worden voorbijgegaan.
Het agentschap kan het advies van de Commissie inwinnen over de aanvraag tot erkenning van het onroerenderfgoeddepot. De Commissie bezorgt haar advies aan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de adviesvraag. Als er niet tijdig advies wordt verleend, wordt aan de adviesvraag voorbijgegaan.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (context by lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-cbb746f23df7306ca7cdea96 (context by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
Een premienemer dient de aanvraag voor een premie voor buitensporige opgravingskosten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-9050505082f6f37c7ae63d9c (cited by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-ec6d03273a888d12ed1e738c (context by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor buitensporige opgravingskosten zal worden opgeschort als de premienemer tijdens de archeologische opgraving of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor buitensporige opgravingskosten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-09e529ee3ec0e2e28b53ae70 (context by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid.
In voorkomend geval stuurt het agentschap een kopie van de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten.
```

### flemish-heritage-government-decree-2014 p-efb5f03a4245bd41c8ed551e (cited by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden.
```

### flemish-heritage-government-decree-2014 p-31175e6dd360ca70838c5888 (context by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst.
Als de premienemer nalaat een einddossier in te dienen binnen de daarvoor vastgelegde termijn in de meerjarenpremieovereenkomst, kan het agentschap de reeds uitbetaalde voorschotten terugvorderen.
```

### flemish-heritage-government-decree-2014 p-8e33d7f64b9de0cd057f9a03 (context by lk-59598462-892e-40c5-9da9-4748cd5af218)

```text
Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet.
In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-33f5711c42b4b1332dc0958f (cited by lk-59598462-892e-40c5-9da9-4748cd5af218)

```text
Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk.
```

### flemish-heritage-government-decree-2014 p-2905d5a3998b336ab474fd56 (context by lk-59598462-892e-40c5-9da9-4748cd5af218)

```text
Als het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente het archeologisch vooronderzoek met ingreep in de bodem weigert of er voorwaarden aan koppelt, kan de initiatiefnemer of de daartoe door hem aangestelde erkende archeoloog een georganiseerd administratief beroep instellen bij de minister volgens de procedure, vermeld in afdeling 6.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-5a9477eef7b5422f448b026e (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-0312a5e83c656965f9bcf6df (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:
1° erkend zijn overeenkomstig artikel 3.3.5;
2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst.
Als de erkenning van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.3.12 of 3.3.13, heeft hij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is hij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als de samenstelling van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst gewijzigd wordt als vermeld in artikel 3.3.17, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (context by lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9)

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

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (cited by lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-061c4657a18aae944a0f6e5a (context by lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9)

```text
Een beheersovereenkomst is een overeenkomst tussen de beheersdienst en een zakelijkrechthouder of een beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap, waarbij die zich er vrijwillig toe verbindt om gedurende een bepaalde termijn een of meer maatregelen uit de beheerspakketten uit te voeren tegen betaling van een vooraf bepaalde vergoeding, binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap.
De beheersdienst kan geen beheersovereenkomst sluiten met de diensten en agentschappen die afhangen van het Vlaamse Gewest, de besturen, alsook de publiekrechtelijke en privaatrechtelijke rechtspersonen die in het Vlaamse Gewest belast zijn met taken van openbaar nut.
```

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (context by lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (cited by lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (context by lk-64bfe8f3-9f60-4c5d-8c71-359d132893c8)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-22ab96f8afee967a364b0a6e (context by lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (cited by lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-4bca3fa844743fcd2438773c (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De subsidie omvat personeelsmiddelen voor eigen personeel en bedraagt:
1° als de subsidie wordt aangevraagd door Antwerpen, Brugge, Gent, Leuven en Mechelen: 90.000 euro;
2° als de subsidie wordt aangevraagd door een centrumstad als vermeld in artikel 19ter decies van het decreet van 5 juli 2002 tot vaststelling van de regels inzake de dotatie en de verdeling van het Vlaams Gemeentefonds, of door een gemeente waarin minstens twee werelderfgoederen gelegen zijn, met uitzondering van de steden, vermeld in punt 1° : 50.000 euro;
3° als de subsidie wordt aangevraagd door een gemeente die niet is vermeld in punt 1° of 2° : 10.000 euro.
In het eerste lid, 2° wordt verstaan onder werelderfgoed: een onroerend goed dat erkend is als werelderfgoed conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972.
```

### flemish-heritage-government-decree-2014 p-78bc76eedd9c834497c1448d (cited by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-3a22c9fe35168d6061fd595d (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-a1b1e86a90b94ed025eb06d0 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
Een premienemer wordt geacht afstand te doen van de erfgoedpremie als hij niet verzoekt om de uitbetaling ervan als vermeld in artikel 11.2.25, binnen een termijn van drie jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden met maximaal drie jaar. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (cited by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-72433e81-7dd9-4825-87a6-c415cafdab96)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-72433e81-7dd9-4825-87a6-c415cafdab96)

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

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-72433e81-7dd9-4825-87a6-c415cafdab96)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-5d959453f7cab7b537f9c2e0 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De minister stelt een code van goede praktijk vast voor de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren als vermeld in artikel 5.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-96be122a3f1783eeaaccada9 (context by lk-754851ae-3e75-4af0-87c4-5c0cae936f48)

```text
De aanvraag van een onderzoekspremie kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen waarvoor een onderzoekspremie wordt aangevraagd. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot negentig dagen.
In voorkomend geval, stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-16a66fbf8fb65b92670da869 (cited by lk-754851ae-3e75-4af0-87c4-5c0cae936f48)

```text
Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag.
In geval van akkoord wordt de onderzoekspremie vastgelegd, waarna een kopie van dit besluit schriftelijk of via het daarvoor voorziene digitale platform aan de aanvrager wordt bezorgd, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het dossier niet in aanmerking komt voor een onderzoekspremie of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan.
```

### flemish-heritage-government-decree-2014 p-6b22a87927cd505a937a3d86 (context by lk-754851ae-3e75-4af0-87c4-5c0cae936f48)

```text
Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-77fe6f8a602c328974197906 (context by lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13)

```text
Naargelang de ernst, de omvang en het permanente karakter van de niet-naleving legt de beheersdienst de volgende sancties op:
1° de beheersvergoeding voor het betreffende jaar wordt verlaagd of niet uitbetaald;
2° de reeds betaalde beheersvergoedingen worden gedeeltelijk of volledig teruggevorderd;
3° de beheersovereenkomst of een deel van de beheersovereenkomst wordt onmiddellijk beëindigd en de reeds betaalde beheersvergoedingen worden gedeeltelijk of volledig teruggevorderd.
De minister kan nadere regels vaststellen voor de controle en de toe te passen sancties.
```

### flemish-heritage-government-decree-2014 p-db3f3cb66a0cab79ce2a24c7 (cited by lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13)

```text
Uiterlijk op 1 oktober van het jaar voor het gewenste aanvangsjaar van de beheersovereenkomst wordt de aanvraag tot het sluiten van de beheersovereenkomst ingediend bij de beheersdienst.
De minister bepaalt de gegevens die de aanvraag moet bevatten. In voorkomend geval laat de beheersdienst aan de zakelijkrechthouder of de beheerder weten welke gegevens in de aanvraag ontbreken of een nadere toelichting vereisen.
De beheersdienst kan een model van aanvraagformulier ter beschikking stellen.
```

### flemish-heritage-government-decree-2014 p-9527032ff4643bd1c64189e7 (context by lk-7d7bc025-1210-4e34-ac8a-ed585ccb9f13)

```text
De zakelijkrechthouder, de beheerder of zijn rechtsopvolger kan een gemotiveerde aanvraag indienen om de beheersovereenkomst of een deel van de beheersovereenkomst vervroegd te beëindigen wegens overmacht of uitzonderlijke omstandigheid. De aanvraag wordt schriftelijk ingediend bij de beheersdienst.
De beheersdienst beslist of het meegedeelde geval overmacht of een uitzonderlijke omstandigheid is. In geval van overmacht of uitzonderlijke omstandigheid eindigt de beheersovereenkomst of het betreffende deel van de beheersovereenkomst.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-b798339e976fafd3154c55f9 (cited by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:
1° een inhoudelijk rapport met daarin minstens de volgende elementen:
a) een overzicht van de gesubsidieerde activiteiten;
b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;
2° een financieel rapport met daarin minstens de volgende elementen:
a) een gedetailleerde financiële afrekening;
b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;
c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;
d) bijkomende stavingstukkenstukken als het agentschap die opvraagt.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen. De nadere modaliteiten voor tussentijdse rapportering worden bepaald in het toekenningsbesluit, vermeld in artikel 10.1.48.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

