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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at a96b335ee1285e5d052a61a11f638d280db6aaae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at a96b335ee1285e5d052a61a11f638d280db6aaae"
 }
]
```

## lk-3d025e88-6a6d-4030-a982-7ca43277b72e

- inputSha256: `50094ce0c2550ac30a3e7f8495cd609197f0576b285d95d594369d1f2130aa35`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context), flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (cited), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d025e88-6a6d-4030-a982-7ca43277b72e","kind":"financial","title":"Heritage depot subsidy base and adjustment criteria","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De subsidie bevat personeelsmiddelen voor eigen personeel."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"3° de grootte van de collectie."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De minister stelt de eenheidsprijzen per criterium vast."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."}],"actor":{"text":"Recognised heritage depot that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e7"]},"action":{"text":"The yearly base subsidy is at least EUR 85,000, increased by an amount linked to the number of inhabitants and the area of the territory served and to the size of the collection. The subsidy includes staff funds for own personnel.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The minister sets the unit price per criterion.","evidenceIds":["e6"]}],"timing":[{"text":"Reference date for the criteria: 1 January of the year in which the admissible subsidy application is approved.","evidenceIds":["e2"]}],"quantities":[{"text":"Base: at least EUR 85,000 per year, before indexation.","evidenceIds":["e2"]},{"text":"Criteria: (1) inhabitants registered in the population registers of the municipalities in the territory where the depot provides its receptive services; (2) the area of that territory; (3) the size of the collection.","evidenceIds":["e3","e4","e5"]}],"limitations":["Draft reading of archived Article 10.1.24. (Codex version 1455993; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The ministerial decree with the unit prices per criterion is not archived, so the increase above EUR 85,000 is UNKNOWN and cannot be calculated.","The yearly indexation (Article 10.1.43, first paragraph) is in lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c.","LR5 improvement 2026-12-23: reference date, third criterion and ministerial unit prices added with quotations; indexation record linked (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57

- inputSha256: `e87f5995e854bafff59ab59d08126d8020c993b501727abf268574bcfa0f6c0b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (context), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (cited), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (cited), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57","kind":"financial","title":"Heritage depot annual advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald."}],"actor":{"text":"Subsidised heritage depot, as recipient of the payments; the article does not name the paying authority","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives the yearly subsidy, during the term of the cooperation agreement, as an advance of 80% of the yearly amount and a balance on the basis of substantiated costs.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"If the yearly supervision finds serious shortcomings, the balance is not paid or only partly paid (Article 10.1.26, last paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Advance: by 1 April of the current operating year at the latest.","evidenceIds":["e2"]},{"text":"Balance: after the yearly supervision of the use of the subsidy under Article 10.1.26.","evidenceIds":["e3"]}],"quantities":[{"text":"Advance: 80% of the yearly subsidy amount.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.25. (Codex version 1455994; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text does not define serious shortcomings and sets no date for the payment of the balance.","LR5 improvement 2026-12-23: refusal or reduction of the balance after serious shortcomings added; the recipient distinguished from the unnamed payer (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60

- inputSha256: `5262246e266aaa4ab174041a29e1f24a6241c658a3adcef297b9ebe4b10e408f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-27be64831982b30a913b27e0 (cited), flemish-heritage-government-decree-2014/p-3666e905fdaa5f47c6426334 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60","kind":"threshold","title":"Archived standard heritage premium annual and five-year limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden."}],"actor":{"text":"Applicant for standard-procedure heritage premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"For the same protected property, heritage landscape or independent part, at most one standard-procedure heritage premium may be applied for in the same calendar year, subject to the EUR 500,000 total accepted cost-estimate ceiling over five consecutive years; reduce the accepted cost estimate of the last application if the combined amount exceeds the ceiling.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"For works or services on the same protected cultural-historical landscape, heritage landscape or independent part, a beneficiary may qualify for two standard-procedure premiums in one calendar year, subject to the same EUR 500,000 aggregate accepted cost-estimate ceiling over five consecutive years.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Generally one application per calendar year; accepted cost estimates not exceeding EUR 500,000 over five consecutive years; latest accepted estimate reduced if exceeded. Not a current entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.2.14; version 1413721 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The ceiling is on accepted cost estimates, not the amount of premiums actually paid."]}
```

## lk-55a1460e-fd70-432a-a166-5d2dae8525c0

- inputSha256: `ad15ce4ddb677cbdf36a6e4c5b3d94e2615d34e70b339c63122d6825b3c868bb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cbb746f23df7306ca7cdea96 (context), flemish-heritage-government-decree-2014/p-9050505082f6f37c7ae63d9c (cited), flemish-heritage-government-decree-2014/p-ec6d03273a888d12ed1e738c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55a1460e-fd70-432a-a166-5d2dae8525c0","kind":"deadline","title":"Excessive excavation cost premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9050505082f6f37c7ae63d9c","versionId":"1278867","versionStart":"2016-01-01","quote":"De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna."}],"actor":{"text":"Applicant for excessive archaeological excavation cost premium","evidenceIds":["e1"]},"action":{"text":"Apply for the premium within the archived application period.","evidenceIds":["e1"]},"timing":[{"text":"From submission of the archaeological report until 120 days afterwards.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.8; version 1278867 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-807c8edb-c78c-4986-8277-95ddc27f9184

- inputSha256: `4861911516b78d94dcb8a258ff8ffc9e60d260b18a18c90343df38a0765a9b36`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context), flemish-heritage-government-decree-2014/p-0271f1cea554d337fc53ddc4 (cited), flemish-heritage-government-decree-2014/p-bdf9a33f4a7128579a1a079a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-807c8edb-c78c-4986-8277-95ddc27f9184","kind":"financial","title":"Heritage premium via call: advance payment request","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Request an advance at the start of works or services by written or designated digital application.","evidenceIds":["e1","e2"]},"timing":[{"text":"At start of work or services.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"50% of awarded heritage premium.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.36; version 1413748 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-81c25356-4c21-4aab-9a77-9875111d1d4f

- inputSha256: `85613aad9c80750c81df6634b1c211f5930bafd812e8eca284da30010c125199`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (cited), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (cited), flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81c25356-4c21-4aab-9a77-9875111d1d4f","kind":"financial","title":"Premium for archaeological investigation of human inhumation remains: 60% of the amount from the ministerial variables, only from EUR 25,000 and up to EUR 500,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro."},{"id":"e8","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."}],"actor":{"text":"Authority calculating human inhumation remains research premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Applies the variables that match the investigation carried out, as fixed by the minister and in force when the archaeological excavation started, and multiplies the result by 60%. The premium is at most EUR 500,000. A calculated premium below EUR 25,000 gives no premium.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree.","evidenceIds":["e4"]},{"text":"The calculated amount of the premium is at least EUR 25,000.","evidenceIds":["e4","e7"]},{"text":"The excavation was carried out in accordance with the Heritage Decree of 12 July 2013, the government decree, the code of good practice and the description in the archaeology note or note of which formal notice was taken.","evidenceIds":["e4","e5"]},{"text":"In the last ten years the beneficiary was not found guilty, by a final judicial or administrative decision, of taking part in an infringement or offence under the heritage legislation listed in Article 11.11.2, 2°, or under the heritage legislation of a Member State of the European Union.","evidenceIds":["e4","e6"]},{"text":"The fieldwork of the investigation starts after 1 January 2023 (Article 88 of the Flemish Government decree of 2 September 2022).","evidenceIds":["e8"]}],"quantities":[{"text":"Rate: 60% of the amount that follows from the variables.","evidenceIds":["e1"]},{"text":"Minimum calculated premium: EUR 25,000 (inclusive).","evidenceIds":["e7"]},{"text":"Maximum premium: EUR 500,000.","evidenceIds":["e3"]}],"limitations":["Draft reading of archived Article 11.11.3. (Codex version 1456027; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Article 11.11.2, 3°, refers for the calculation to Article 11.11.4, but the calculation is in Article 11.11.3; Article 11.11.4 is about other public contributions. The reference is read here as meaning Article 11.11.3. This is an interpretation.","The ministerial decision that fixes the variables is not archived, so the amounts behind the calculation are UNKNOWN. The premium also depends on the available budget (Article 11.11.1). The limit of one premium per compulsory investigation is in lk-21b7f3cc-fb84-4353-8755-f368fdf153d8.","Negative scenario: a calculated premium of EUR 24,000 gives no premium.","LR5 improvement 2026-12-23: the EUR 25,000 minimum, the other cumulative conditions of Article 11.11.2 and the start date of Article 88 added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-a648c473-f87d-4f95-9904-21f54f3528fe

- inputSha256: `bc5a981a3e3278abc3d07411ba1459651053070cfad95313ae17283c2a1023a2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-820345ccf8b2d808f58f2cd6 (context), flemish-heritage-government-decree-2014/p-efe9cf2492bb78ddb18ec208 (cited), flemish-heritage-government-decree-2014/p-cbb746f23df7306ca7cdea96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a648c473-f87d-4f95-9904-21f54f3528fe","kind":"threshold","title":"One excessive excavation cost premium per compulsory excavation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-efe9cf2492bb78ddb18ec208","versionId":"1278865","versionStart":"2016-01-01","quote":"In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden."}],"actor":{"text":"Applicant for compulsory archaeological excavation premium","evidenceIds":["e1"]},"action":{"text":"At most one excessive excavation cost premium may be awarded for a compulsory excavation.","evidenceIds":["e1"]},"quantities":[{"text":"At most one premium.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.6; version 1278865 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710

- inputSha256: `7ac38c7ab59f749358f7a6a82aed5f2a9ab1b6ba3d0443651f40525963426a34`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-fd556e00dc9b31e175109d85 (context), flemish-heritage-government-decree-2014/p-f6e80181ad0c2f1d712c3fef (cited), flemish-heritage-government-decree-2014/p-e1b1e708a57b1e7d67d86582 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710","kind":"deadline","title":"Heritage premium under the standard procedure: notice to the agency at least fifteen days before the start, with the fixed execution term","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f6e80181ad0c2f1d712c3fef","versionId":"1413742","versionStart":"2020-12-15","quote":"De premienemer stelt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten."}],"actor":{"text":"Beneficiary of a heritage premium under the standard procedure","evidenceIds":["e1","e2","e4"]},"action":{"text":"Notifies the agency, in writing or through the designated digital platform, of the start of the works or services and of the fixed execution term.","evidenceIds":["e1"]},"conditions":[{"text":"The premium was granted by a decision under Article 11.2.20, first paragraph, in the standard procedure for heritage premiums.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A heritage premium via call has its own notice rule (Article 11.2.33): also at least fifteen days in advance, but only of the start of the works or services.","evidenceIds":["e5"]}],"timing":[{"text":"At least fifteen days in advance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The rule stands in the subsection on the standard procedure (Articles 11.2.18 to 11.2.21). The one-year term to start is in lk-21e5db3d-bbee-424c-831f-090c527c9160. The article states no sanction for a late notice.","Negative scenario: the beneficiary of a premium via call does not have to notify the fixed execution term under this article.","LR5 improvement 2026-12-23: scope limited to the standard procedure and the separate rule for calls named (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712

- inputSha256: `a2de8783dc0957b65339fab158e0a8ef9b3ad09656e445d0d702a4376f26c585`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b9ff0c2fda25ee176a8890ea (context), flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (cited), flemish-heritage-government-decree-2014/p-d30d097e1e11ce7d3a2d0d07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712","kind":"obligation","title":"Heritage premium works must follow approved dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-da82019de8efe7b13f5c36e0","versionId":"1255613","versionStart":"2015-01-01","quote":"De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Complete the requested works according to the approved dossier; submit any changes for prior agency approval.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.16; version 1255613 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-db025104-4dc2-417c-93c0-69111e7fc95d

- inputSha256: `40cee511aecd6eddc83f74dc78877df0c48f9cdb8b20dad4b128c9b2ee2d9841`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (context), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (cited), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context), flemish-heritage-government-decree-2014/p-642c44062755c9113d630f8b (context), flemish-heritage-government-decree-2014/p-7325e8e5d016e5634481ffb2 (cited), flemish-heritage-government-decree-2014/p-01d03c028596980b0e05e7b0 (cited), flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db025104-4dc2-417c-93c0-69111e7fc95d","kind":"obligation","title":"Standard heritage premium application dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"Het premiedossier bevat de volgende elementen, als die van toepassing zijn:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"2° een beschrijving van de huidige staat van het goed;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"3° een beschrijving van de geplande handelingen;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De minister kan de nadere regels voor de inhoud van het premiedossier bepalen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-7325e8e5d016e5634481ffb2","versionId":"1413709","versionStart":"2020-12-15","quote":"De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-01d03c028596980b0e05e7b0","versionId":"1413709","versionStart":"2020-12-15","quote":"die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit the application to the agency in writing or via the designated digital platform, with a premium dossier that contains, as far as applicable: (1) the completed and signed application form from the website of the agency; (2) a description of the current condition of the property; (3) a description of the planned acts; (4) the reasons for the planned acts; (5) a cost estimate itemised per post, or a detailed reference to the list of flat-rate works set by the minister; and the documents of points 6 to 8 in the cases listed under conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Every element is required only if it applies.","evidenceIds":["e2"]},{"text":"Point 4: where applicable, the reasons refer clearly to the relevant provisions of the approved management plan, or explain why a management plan is not needed.","evidenceIds":["e6"]},{"text":"Point 6, for a protected monument intended for Roman Catholic worship: the current church policy plan of the municipality.","evidenceIds":["e8"]},{"text":"Point 7, where applicable (supplementary premium for consistent maintenance, Article 11.2.12, § 1): an extract of the maintenance log for the six years before the application.","evidenceIds":["e9","e12"]},{"text":"Point 8, in the case of Article 11.2.12, § 2 (works by or for a foundation or association with legal personality that has the restoration and management of protected property or heritage landscapes as its purpose): its statutes, proof that the management of the property was assigned to it in writing for at least five years, and an overview of the immovable property that it manages.","evidenceIds":["e10","e13"]},{"text":"Any further rules that the minister sets on the contents of the premium dossier also apply.","evidenceIds":["e11"]}],"limitations":["Draft reading of archived Article 11.2.18. (Codex version 1497984; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The minister can set further rules on the contents of the dossier (Article 11.2.18, last paragraph); none are archived here, so their existence and content are UNKNOWN. The list of flat-rate works is not archived here.","The amending decree behind the version of 1 January 2025 is not archived; which version governs applications filed before that date is UNKNOWN.","Negative scenario: this list is for the standard procedure; the premium dossier after a call has its own list in Article 11.2.28.","LR5 improvement 2026-12-23: points 4 to 8 of the list and the power of the minister to set further rules added with quotations (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-85d41d0c735a9dffb9b88126 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-9a35cbd4771ae8af9758125d (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
De samenwerkingsovereenkomst heeft een looptijd van zes jaar.
De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (cited by lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Het agentschap evalueert driejaarlijks de naleving van de samenwerkingsoverkomst op basis van:
1° een tussentijdse evaluatie;
2° een eindevaluatie.
Het erkend onroerenderfgoeddepot bezorgt de volgende documenten aan het agentschap voor de evaluaties, vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van de tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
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

### flemish-heritage-government-decree-2014 p-cbb746f23df7306ca7cdea96 (context by lk-55a1460e-fd70-432a-a166-5d2dae8525c0, lk-a648c473-f87d-4f95-9904-21f54f3528fe)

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

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-0271f1cea554d337fc53ddc4 (cited by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen. Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap. Die aanvraag bevat, als dat van toepassing is:
1° de bestelling van de werken of diensten;
2° een afschrift van het aanvangsbevel;
3° het borgstellingbewijs;
4° het rekeningnummer waarop de premie moet worden gestort;
5° de data van de werfvergaderingen.
```

### flemish-heritage-government-decree-2014 p-bdf9a33f4a7128579a1a079a (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Het in totaal uit te keren bedrag van een erfgoedpremie ligt niet hoger dan het definitieve premiebedrag dat aan de premienemer is meegedeeld in de toekenning of het besluit van de leidend ambtenaar van het agentschap, als het bedrag van de erfgoedpremie met toepassing van artikel 11.2.35 is verlaagd.
Bij de afrekening van een toegekende erfgoedpremie neemt de premienemer bijgevolg de aanvullende kosten voor de meer- en bijwerken voor zijn rekening voor als het bedrag van de eindafrekening hoger is dan het definitieve premiebedrag dat aan de premienemer is meegedeeld.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-government-decree-2014 p-820345ccf8b2d808f58f2cd6 (context by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
De archeologische opgraving mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan het product van de forfaitaire basiskosten en de variabelen die overeenstemmen met de aangetroffen toestand, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-efe9cf2492bb78ddb18ec208 (cited by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-605529a659812006b0cb54e0 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
Bij de uitbetaling van de erfgoedpremie volgens de standaardprocedure wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.20 uitgevoerd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-fd556e00dc9b31e175109d85 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
...
```

### flemish-heritage-government-decree-2014 p-f6e80181ad0c2f1d712c3fef (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer stelt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-e1b1e708a57b1e7d67d86582 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer brengt het agentschap minstens vijftien dagen voor de aanvang van de werken schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start ervan en van de vastgelegde uitvoeringstermijn.
```

### flemish-heritage-government-decree-2014 p-b9ff0c2fda25ee176a8890ea (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (cited by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d30d097e1e11ce7d3a2d0d07 (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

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

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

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

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-642c44062755c9113d630f8b (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden. De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen.
```

### flemish-heritage-government-decree-2014 p-7325e8e5d016e5634481ffb2 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend als het goed, waarvoor de premie wordt aangevraagd, gedurende de periode van zes jaar voor de aanvraag en de periode tussen de aanvraag en de toekenning van de premie, aantoonbaar consequent en kwaliteitsvol is onderhouden.
De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag.
```

### flemish-heritage-government-decree-2014 p-01d03c028596980b0e05e7b0 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten aan beschermde goederen of erfgoedlandschappen:
1° die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;
2° waarvan minstens de helft van de gebouwde onroerende goederen in het beheer van die stichting of vereniging met rechtspersoonlijkheid beschermd is;
3° en waarbij het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk is toegewezen aan die stichting of vereniging met rechtspersoonlijkheid .
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

