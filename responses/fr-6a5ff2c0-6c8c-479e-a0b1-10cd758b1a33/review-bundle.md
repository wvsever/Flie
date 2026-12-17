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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-17915250-6cd2-41f4-b088-a46d43abdce1

- inputSha256: `ed8e25b885b9d2cbe118acbc5aba6a327399617fc25bab8c8872011d9998a746`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17915250-6cd2-41f4-b088-a46d43abdce1","kind":"exception","title":"VLAREBO: risk-land transfer assumption of obligations","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid."}],"actor":{"text":"Acquirer, legally entitled person or third party","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The pre-transfer duties under Bodemdecreet articles 102–112 can be assumed by the listed persons subject to notifications and consent or valid-title evidence.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Acquirer or third party: notification of mutual consent with transferor/representative; valid-title holder: notify OVAM and attach copy of title.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"For accelerated transfer, transferor or third party may provide financial security with notification of mutual consent.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356525. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-1d4800d5-c6f7-4cec-ad9e-0771e27fefe0

- inputSha256: `a984afce6d573284dfb6180e0320d0f1e115a7d6e5a87ec540d97e38de7b029c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-31fd4f99d7f488c72d355ecb (context), flemish-vlarebo-2007/p-d90202769edaa939dbd1c1a3 (cited), flemish-vlarebo-2007/p-ab35b416214ad9db68ca4d0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d4800d5-c6f7-4cec-ad9e-0771e27fefe0","kind":"obligation","title":"VLAREBO: recognised remediation organisation procurement","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d90202769edaa939dbd1c1a3","versionId":"1106187","versionStart":"2008-06-01","quote":"Een erkende bodemsaneringsorganisatie moet de reglementering inzake overheidsopdrachten naleven voor alle aannemingen van werken, leveringen en diensten die ze in het kader van haar opdracht gunt met betrekking tot het onderzoek en de sanering van bodemverontreiniging die veroorzaakt is door de activiteit waarvoor de bodemsaneringsorganisatie is opgericht."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1"]},"action":{"text":"Comply with public procurement rules when awarding works, supplies and services for investigation and remediation of contamination caused by the activity for which it was established.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1106187. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-30ce6cb7-70a0-42d9-9668-a3349544aa41

- inputSha256: `8568a4f27712735b2628711e5859f485921d953a2fb19ab6145ce5e26864ea48`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-84e6ef5b5beb0db627133272 (context), flemish-vlarebo-2007/p-61f94e0923bdfb8e9952685b (cited), flemish-vlarebo-2007/p-10950bc071fc0f987e5915e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-30ce6cb7-70a0-42d9-9668-a3349544aa41","kind":"definition","title":"VLAREBO: activities eligible for recognised remediation organisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-61f94e0923bdfb8e9952685b","versionId":"1335848","versionStart":"2018-04-15","quote":"Voor de volgende activiteiten kan een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, worden opgericht:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-61f94e0923bdfb8e9952685b","versionId":"1335848","versionStart":"2018-04-15","quote":"1° de chemische reiniging van textiel, alsook alle industriële of commerciële activiteiten waarbij VOS worden gebruikt in een installatie voor het schoonmaken van kleren, meubelstoffen en soortgelijke consumptiegoederen, met uitzondering van het handmatig verwijderen van vlekken in de textiel- en de kledingindustrie;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-61f94e0923bdfb8e9952685b","versionId":"1335848","versionStart":"2018-04-15","quote":"2° constructie-, herstel- en onderhoudswerkzaamheden die garage-, koetswerk- en aanverwante bedrijven uitvoeren aan motorvoertuigen in de ruimste zin zoals auto's, moto's, vrachtwagens, bestelwagens, landbouwmachines, bussen en aanhangwagens."}],"actor":{"text":"Persons establishing a remediation organisation under article 95 §1","evidenceIds":["e1","e2","e3"]},"action":{"text":"The provision lists textile dry cleaning and specified VOC cleaning activities, and vehicle construction, repair and maintenance work by garages, body shops and related businesses.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Manual textile and clothing stain removal is excluded from the first category.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Codex version 1335848. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-3d855568-a057-4ac9-99a1-a71b9fc143fe

- inputSha256: `38a2697b358ef977023a0c3f0da9e8ff38e06d01e7465ed586b6f7c546ae9906`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ab35b416214ad9db68ca4d0c (context), flemish-vlarebo-2007/p-44f6ff320a4bdfcfda93b296 (cited), flemish-vlarebo-2007/p-79a70d33c33fd32dcb954ac4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d855568-a057-4ac9-99a1-a71b9fc143fe","kind":"deadline","title":"VLAREBO: OVAM information provision deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-44f6ff320a4bdfcfda93b296","versionId":"1106188","versionStart":"2008-06-01","quote":"§ 2. De documenten en informatie, vermeld in § 1, moeten op verzoek van de OVAM binnen een door haar bepaalde termijn worden meegedeeld."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1"]},"action":{"text":"Supply documents and information under article 131 §1 upon OVAM request.","evidenceIds":["e1"]},"timing":[{"text":"Within the deadline set by OVAM.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-53d95109-e1f9-47c7-9287-96e750bf046d

- inputSha256: `6a614ee61ba3c6e19619699f53aaa259bd82932312b7413c0d7e7d0ebfbf3dcc`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d90202769edaa939dbd1c1a3 (context), flemish-vlarebo-2007/p-ab35b416214ad9db68ca4d0c (cited), flemish-vlarebo-2007/p-44f6ff320a4bdfcfda93b296 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-53d95109-e1f9-47c7-9287-96e750bf046d","kind":"obligation","title":"VLAREBO: OVAM information requests","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ab35b416214ad9db68ca4d0c","versionId":"1106188","versionStart":"2008-06-01","quote":"§ 1. De OVAM kan elk onderzoek uitvoeren dat ze noodzakelijk acht bij de uitoefening van haar bevoegdheden, vermeld in het Bodemdecreet en dit besluit. De OVAM kan daarvoor op elk moment een erkende bodemsaneringsorganisatie vragen om mondeling of schriftelijk alle inlichtingen te verstrekken over de uitvoering van haar taken, vermeld in artikel 96 of 97 van het Bodemdecreet. De OVAM kan alle documenten en gegevens van een erkende bodemsaneringsorganisatie opvragen. De bestuurders en de personeelsleden van een bodemsaneringsorganisatie moeten aan de OVAM alle toelichtingen en elke vorm van informatie verschaffen als ze daarom verzoekt."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ab35b416214ad9db68ca4d0c","versionId":"1106188","versionStart":"2008-06-01","quote":"De OVAM heeft het recht zich de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage te laten voorleggen. De OVAM kan ook een erkende bodemsaneringsorganisatie verzoeken om in haar bijzijn en met haar uitrusting kopieën te maken in de door de OVAM gewenste vorm van het geheel of een deel van de voormelde gegevens, evenals om de informaticabewerkingen te verrichten die nodig worden geacht om de controle uit te oefenen op de naleving van de verplichtingen, vermeld in het Bodemdecreet en dit besluit."}],"actor":{"text":"Directors and staff of recognised soil remediation organisation","evidenceIds":["e1","e2"]},"action":{"text":"Provide requested explanations and information to OVAM; OVAM may request oral or written task information, documents and data.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926

- inputSha256: `72a362b67c6fc85116b415ff57f03dfa97937c607790583a7a1e76e56dccad1a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e729a6f21542d3d075ada050 (context), flemish-vlarebo-2007/p-ff3a727b860c52aa3e5e2868 (cited), flemish-vlarebo-2007/p-9df2e3d32325086257a04cd3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926","kind":"reference","title":"VLAREBO: project environmental impact report advisory consultation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ff3a727b860c52aa3e5e2868","versionId":"1533809","versionStart":"2025-12-01","quote":"Als de persoon die tot bodemsanering overgaat overeenkomstig artikel 47ter, § 2, van het Bodemdecreet, de OVAM verzoekt een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg van de verplichting inzake project-MER moet bevatten, raadpleegt de OVAM in dat verband de persoon die tot bodemsanering overgaat het VECM en de adviesverlenende instanties, vermeld in artikel 83, 1° en 2°, en artikel 84, voor ze haar advies uitbrengt."}],"actor":{"text":"OVAM and person requesting advice under article 47ter §2 of Bodemdecreet","evidenceIds":["e1"]},"action":{"text":"Article 78/1 concerns consultation before OVAM advises on information that the remediation project must contain due to project environmental impact assessment obligation.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1533809. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Archived syntax of consultation clause is irregular. Verify actor list and authentic wording before turning this into a deadline or workflow."]}
```

## lk-75da83f0-3cbf-4675-bd06-023bd07e1f87

- inputSha256: `3d6bab81d79373cb7e4bfe83a339da0791cfc79fe2c791ecd75f6e289ba13fb1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-19bbe353cad48f89cf244c05 (context), flemish-vlarebo-2007/p-f1a67f4fc60d69e5aa39048f (cited), flemish-vlarebo-2007/p-e63850c47b43d5e85b149356 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75da83f0-3cbf-4675-bd06-023bd07e1f87","kind":"reference","title":"VLAREBO: OVAM verification of organisation tasks","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f1a67f4fc60d69e5aa39048f","versionId":"1106188","versionStart":"2008-06-01","quote":"§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Verify performance of entrusted tasks and information required under the Bodemdecreet or VLAREBO.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-7e985126-a3ba-44d8-96c9-60c5bf945218

- inputSha256: `a7c8bb3ce50af16210fdb417c3d5944015fce2f3a12407338c7a7c8bc918570a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-96e1d4c02782262e0270e4fe (context), flemish-vlarebo-2007/p-c4859bcdb8f21300d8d9494a (cited), flemish-vlarebo-2007/p-7785481123e2fc18448b01c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e985126-a3ba-44d8-96c9-60c5bf945218","kind":"obligation","title":"VLAREBO: recognised remediation organisation insurance","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"Een erkende bodemsaneringsorganisatie is gehouden tot :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"1° het blijven voldoen aan de voorwaarden van de erkenning, vermeld in artikel 126;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"2° het verstrekken van alle relevante informatie op afdoende en tijdige wijze;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c4859bcdb8f21300d8d9494a","versionId":"1335851","versionStart":"2018-04-15","quote":"3° het sluiten van een verzekeringscontract tot dekking van de schade die voortvloeit uit de uitoefening van de taken, vermeld in artikel 96 en 97 van het Bodemdecreet, binnen een termijn van dertig dagen na de bekendmaking in het Belgisch Staatsblad van de beslissing over de erkenning als bodemsaneringsorganisatie;"}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Conclude insurance covering damage arising from tasks under articles 96 and 97 of the Bodemdecreet.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Within 30 days after publication of the recognition decision in the Belgian Official Gazette.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1335851. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-a64b99d2-c1d2-476f-8a81-41e212bc62be

- inputSha256: `858c9ab4f2ccf8fa3d8a241de6d4659188f76c3b68652ab669bcbe6c59f71f81`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-61f94e0923bdfb8e9952685b (context), flemish-vlarebo-2007/p-10950bc071fc0f987e5915e6 (cited), flemish-vlarebo-2007/p-64514ea019097174a0773b8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a64b99d2-c1d2-476f-8a81-41e212bc62be","kind":"obligation","title":"VLAREBO: recognition application dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"§ 1. De aanvraag tot erkenning wordt ingediend bij de minister. Om ontvankelijk te zijn, moet de aanvraag minstens de volgende gegevens bevatten :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"1° een kopie van de statuten zoals bekendgemaakt in het Belgisch Staatsblad ;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"2° een financieel plan waarin onder meer de volgende gegevens zijn opgenomen :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"a) de wijze waarop de financieringsmiddelen geïnd worden;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"b) de wijze waarop de opbrengsten worden toegewezen ten voordele van de werking van de bodemsaneringsorganisatie;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"c) een schatting van de uitgaven, inclusief de werkingskosten;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"d) de financieringswijze van eventuele tekorten;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"3° de wijze waarop aan het algemeen bodempreventieplan invulling wordt gegeven;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"4° een model van overeenkomst als vermeld in artikel 97, § 1, van het Bodemdecreet, met de gegevens, vermeld in artikel 132, § 2;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"5° een ondernemingsplan;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"6° de vermelding van de activiteit waarvoor de bodemsaneringsorganisatie werd opgericht;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"7° het bewijs van de representativiteit van de organisaties, vermeld in artikel 95, § 2, van het Bodemdecreet;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-10950bc071fc0f987e5915e6","versionId":"1335849","versionStart":"2018-04-15","quote":"8° een bewijs van goed zedelijk gedrag van de bestuurders en oprichters van de bodemsaneringsorganisatie en van de personen die de bodemsaneringsorganisatie kunnen verbinden."}],"actor":{"text":"Applicant for recognition as remediation organisation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"action":{"text":"Submit recognition application to minister with the minimum specified information, including published statutes, financing plan, prevention plan approach and model agreement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"limitations":["Unreviewed research from archived Codex version 1335849. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Read the full article for all mandatory dossier elements; list in claim is not exhaustive."]}
```

## lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2

- inputSha256: `60726f7f3cd712a8e75b21fd0fd6f473064e5e59ab6d00f27268a2158a2e3f99`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-dff8d4fa6c5770679e23e75c (context), flemish-vlarebo-2007/p-1d504e2d0df8cef99c9e1869 (cited), flemish-vlarebo-2007/p-be535c0623892a52ab3706cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2","kind":"obligation","title":"VLAREBO: model remediation agreement minimum information","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"§ 2. Het model van overeenkomst, vermeld in artikel 127, § 1, 4°, moet minstens de volgende gegevens vermelden :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"1° de naam van de partijen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"2° de uitdrukkelijke vermelding ter uitvoering van welke decretale bepaling de overeenkomst wordt gesloten;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"3° de verplichtingen van de bodemsaneringsorganisatie, en minstens :"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"a) de omschrijving van de bodemverontreiniging waarvoor de verplichting of het engagement tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan de erkende bodemsaneringsorganisatie wordt overgedragen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"b) de voorwaarden van kennisgeving van de contractant door de bodemsaneringsorganisatie over de uitvoering van de overeenkomst;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"c) de wijze van informatieverlening aan de contractant;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"d) de wijze van betaling door de contractant;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"e) de wijze van zekerheidstelling door de contractant;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"f) het jaarlijks inlichten van de contractant over de verwachte uitvoeringsdatum van de onderzoeken en de bodemsanering;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"g) het feit dat de contractant ingelicht zal worden over de eventuele schorsing of intrekking van de erkenning van de bodemsaneringsorganisatie en de wijze waarop dat in voorkomend geval zal gebeuren;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"4° de looptijd van de overeenkomst;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"5° ...;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"6° de verplichtingen van de contractant :"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"a) de tijdige en correcte betaling van de overeengekomen bedragen volgens de te bepalen voorwaarden;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"b) de uitdrukkelijke aanvaarding van het saneringsprogramma en de saneringswijze, vermeld in het conform verklaarde bodemsaneringsproject;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"c) de meldingsplicht over het bestaan van de overeenkomst door de contractant aan derden-belanghebbenden;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"d) de tijdige schriftelijke mededeling aan de bodemsaneringsorganisatie van alle informatie die van belang kan zijn voor of bij de uitvoering van de overeenkomst;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"7° de sancties bij niet-naleving van de verbintenissen door de partijen, onder andere de terugkeer van de saneringsplicht in geval van tekortkomingen van de contractant;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-1d504e2d0df8cef99c9e1869","versionId":"1335852","versionStart":"2018-04-15","quote":"8° ..."}],"actor":{"text":"Recognised soil remediation organisation preparing agreement model","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"Include parties, legal provision implemented and specified obligations including contamination scope and contracting party notification terms.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"limitations":["Unreviewed research from archived Codex version 1335852. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Article 132 §2 contains further required model information; no complete contract template is implied."]}
```

## lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3

- inputSha256: `ed615b9c6fbf2a52e1e5d9110908f1200f70907dc2c3dc570b89c1b4205a6c5f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-be4ac5a4ce957d8c4afbff6b (context), flemish-vlarebo-2007/p-0375420be48b0da3a0b4acb5 (cited), flemish-vlarebo-2007/p-84f8ee8d30090de187bffe15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3","kind":"obligation","title":"VLAREBO: additional waterbed investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Impose supplementary investigation and determine its completion and reporting deadline if the waterbed investigation is not compliant with article 125.","evidenceIds":["e1"]},"exceptions":[{"text":"If not or insufficiently performed, the minister may instruct OVAM to carry out supplementary investigations ex officio.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106213. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-cd341b92-185c-4512-a33d-6ec338d6e3e3

- inputSha256: `aaf14060267dbaca8420f9421efe8c12b85b92ca1f6ad23eafe529e670d3a655`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (cited), flemish-vlarebo-2007/p-15e4d207450cb8abac0a457b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd341b92-185c-4512-a33d-6ec338d6e3e3","kind":"obligation","title":"VLAREBO: soil management organisation recognition conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"a) een klachtenregister;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;"}],"actor":{"text":"Soil management organisation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"To obtain and maintain recognition satisfy article 202 conditions including non-profit legal form, sector representation and specified statutory purpose.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"limitations":["Unreviewed research from archived Codex version 1520658. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Full article contains additional conditions; not an exhaustive recognition checklist."]}
```

## lk-d136d973-f3f2-4f76-bb7e-0372a781f679

- inputSha256: `d20f2db58566028397fd52bb8d3920419ca0ebb3f08ab33d7ec0714a430e8f53`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cee1ee24391133d50df32770 (context), flemish-vlarebo-2007/p-91fca202adce2e4604458146 (cited), flemish-vlarebo-2007/p-5bc464a427ef2b2ed9074390 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d136d973-f3f2-4f76-bb7e-0372a781f679","kind":"financial","title":"VLAREBO: specific information fee calculation hourly rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-91fca202adce2e4604458146","versionId":"1520660","versionStart":"2025-01-23","quote":"§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-91fca202adce2e4604458146","versionId":"1520660","versionStart":"2025-01-23","quote":"Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2"]},"action":{"text":"Estimate work hours needed to provide requested information, multiply by staff-level hourly tariff based on average level cost including overhead, publish tariffs and provide on request.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1520660. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5

- inputSha256: `98e04909491e8eb802568bd440def010eddf9d478c01657fb908436d36f17e27`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-d4d76ff88a70c20acd83373a (cited), flemish-vlarebo-2007/p-4fc2bfc4af2f7289ea659fb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5","kind":"deadline","title":"VLAREBO: permit-related remediation project advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d76ff88a70c20acd83373a","versionId":"1310287","versionStart":"2017-02-23","quote":"Als het bodemsaneringsproject de exploitatie van ingedeelde inrichtingen omvat die overeenkomstig artikel 6, eerste lid, van het decreet betreffende de omgevingsvergunning vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de volgende instanties :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d76ff88a70c20acd83373a","versionId":"1310287","versionStart":"2017-02-23","quote":"1° het college van burgemeester en schepenen van de gemeente waar de gronden gelegen zijn waarop de vergunningsplichtige inrichtingen worden gevestigd;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d76ff88a70c20acd83373a","versionId":"1310287","versionStart":"2017-02-23","quote":"2° de andere overheidsorganen die krachtens artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning aangewezen zijn om advies uit te brengen over een omgevingsvergunningsaanvraag voor die inrichtingen, met uitzondering van de OVAM."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2","e3"]},"action":{"text":"Refer an admissible and complete remediation project for advice to the municipal executive and other specified advisory authorities when it involves installations requiring an environmental permit.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"OVAM itself is excluded from the other advisory authorities.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Within 14 days of receipt.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Codex version 1310287. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-17915250-6cd2-41f4-b088-a46d43abdce1)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (cited by lk-17915250-6cd2-41f4-b088-a46d43abdce1)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-17915250-6cd2-41f4-b088-a46d43abdce1)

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

### flemish-vlarebo-2007 p-31fd4f99d7f488c72d355ecb (context by lk-1d4800d5-c6f7-4cec-ad9e-0771e27fefe0)

```text
De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken :
1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren;
2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving.
```

### flemish-vlarebo-2007 p-d90202769edaa939dbd1c1a3 (cited by lk-1d4800d5-c6f7-4cec-ad9e-0771e27fefe0, lk-53d95109-e1f9-47c7-9287-96e750bf046d)

```text
Een erkende bodemsaneringsorganisatie moet de reglementering inzake overheidsopdrachten naleven voor alle aannemingen van werken, leveringen en diensten die ze in het kader van haar opdracht gunt met betrekking tot het onderzoek en de sanering van bodemverontreiniging die veroorzaakt is door de activiteit waarvoor de bodemsaneringsorganisatie is opgericht.
```

### flemish-vlarebo-2007 p-ab35b416214ad9db68ca4d0c (cited by lk-1d4800d5-c6f7-4cec-ad9e-0771e27fefe0, lk-3d855568-a057-4ac9-99a1-a71b9fc143fe, lk-53d95109-e1f9-47c7-9287-96e750bf046d)

```text
§ 1. De OVAM kan elk onderzoek uitvoeren dat ze noodzakelijk acht bij de uitoefening van haar bevoegdheden, vermeld in het Bodemdecreet en dit besluit. De OVAM kan daarvoor op elk moment een erkende bodemsaneringsorganisatie vragen om mondeling of schriftelijk alle inlichtingen te verstrekken over de uitvoering van haar taken, vermeld in artikel 96 of 97 van het Bodemdecreet. De OVAM kan alle documenten en gegevens van een erkende bodemsaneringsorganisatie opvragen. De bestuurders en de personeelsleden van een bodemsaneringsorganisatie moeten aan de OVAM alle toelichtingen en elke vorm van informatie verschaffen als ze daarom verzoekt.
De OVAM heeft het recht zich de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage te laten voorleggen. De OVAM kan ook een erkende bodemsaneringsorganisatie verzoeken om in haar bijzijn en met haar uitrusting kopieën te maken in de door de OVAM gewenste vorm van het geheel of een deel van de voormelde gegevens, evenals om de informaticabewerkingen te verrichten die nodig worden geacht om de controle uit te oefenen op de naleving van de verplichtingen, vermeld in het Bodemdecreet en dit besluit.
```

### flemish-vlarebo-2007 p-84e6ef5b5beb0db627133272 (context by lk-30ce6cb7-70a0-42d9-9668-a3349544aa41)

```text
...
```

### flemish-vlarebo-2007 p-61f94e0923bdfb8e9952685b (cited by lk-30ce6cb7-70a0-42d9-9668-a3349544aa41, lk-a64b99d2-c1d2-476f-8a81-41e212bc62be)

```text
Voor de volgende activiteiten kan een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, worden opgericht:
1° de chemische reiniging van textiel, alsook alle industriële of commerciële activiteiten waarbij VOS worden gebruikt in een installatie voor het schoonmaken van kleren, meubelstoffen en soortgelijke consumptiegoederen, met uitzondering van het handmatig verwijderen van vlekken in de textiel- en de kledingindustrie;
2° constructie-, herstel- en onderhoudswerkzaamheden die garage-, koetswerk- en aanverwante bedrijven uitvoeren aan motorvoertuigen in de ruimste zin zoals auto's, moto's, vrachtwagens, bestelwagens, landbouwmachines, bussen en aanhangwagens.
```

### flemish-vlarebo-2007 p-10950bc071fc0f987e5915e6 (cited by lk-30ce6cb7-70a0-42d9-9668-a3349544aa41, lk-a64b99d2-c1d2-476f-8a81-41e212bc62be)

```text
§ 1. De aanvraag tot erkenning wordt ingediend bij de minister. Om ontvankelijk te zijn, moet de aanvraag minstens de volgende gegevens bevatten :
1° een kopie van de statuten zoals bekendgemaakt in het Belgisch Staatsblad ;
2° een financieel plan waarin onder meer de volgende gegevens zijn opgenomen :
a) de wijze waarop de financieringsmiddelen geïnd worden;
b) de wijze waarop de opbrengsten worden toegewezen ten voordele van de werking van de bodemsaneringsorganisatie;
c) een schatting van de uitgaven, inclusief de werkingskosten;
d) de financieringswijze van eventuele tekorten;
3° de wijze waarop aan het algemeen bodempreventieplan invulling wordt gegeven;
4° een model van overeenkomst als vermeld in artikel 97, § 1, van het Bodemdecreet, met de gegevens, vermeld in artikel 132, § 2;
5° een ondernemingsplan;
6° de vermelding van de activiteit waarvoor de bodemsaneringsorganisatie werd opgericht;
7° het bewijs van de representativiteit van de organisaties, vermeld in artikel 95, § 2, van het Bodemdecreet;
8° een bewijs van goed zedelijk gedrag van de bestuurders en oprichters van de bodemsaneringsorganisatie en van de personen die de bodemsaneringsorganisatie kunnen verbinden.
```

### flemish-vlarebo-2007 p-44f6ff320a4bdfcfda93b296 (cited by lk-3d855568-a057-4ac9-99a1-a71b9fc143fe, lk-53d95109-e1f9-47c7-9287-96e750bf046d)

```text
§ 2. De documenten en informatie, vermeld in § 1, moeten op verzoek van de OVAM binnen een door haar bepaalde termijn worden meegedeeld.
```

### flemish-vlarebo-2007 p-79a70d33c33fd32dcb954ac4 (context by lk-3d855568-a057-4ac9-99a1-a71b9fc143fe)

```text
§ 3. De OVAM kan te allen tijde de boekhouding laten nazien door een bedrijfsrevisor die ze aanstelt. Die opdracht wordt dan uitgevoerd op kosten van de erkende bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-e729a6f21542d3d075ada050 (context by lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926)

```text
c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;
d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;
e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;
f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;
h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;
i) de eventuele nazorg en de termijn waarvoor die van kracht is;
6° de volgende gegevens over eventuele meldings- of vergunningsplichtige inrichtingen, activiteiten of handelingen in het kader van de bodemsaneringswerken :
a) als de uitvoering van de bodemsaneringswerken activiteiten omvat die krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 meldings- of vergunningsplichtig zijn : de relevante gegevens over die meldings- of vergunningsplichtige inrichtingen, activiteiten of handelingen;
b) als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.3., §1, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld : een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;
c) als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 47bis, § 2, van het Bodemdecreet of artikel 4.3.3., §1, 1°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-MER moet worden opgesteld : de gegevens, vermeld in artikel 4.4.5, van het voormelde decreet van 5 april 1995;
d) als de uitvoering van de bodemsaneringswerken het exploiteren of het veranderen van een inrichting impliceert waarvoor een omgevingsveiligheidsrapport vereist is krachtens de geldende wetgeving : de relevante gegevens daarover;
7° in voorkomend geval, het gemotiveerde verzoek, vermeld in artikel 52 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-ff3a727b860c52aa3e5e2868 (cited by lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926)

```text
Als de persoon die tot bodemsanering overgaat overeenkomstig artikel 47ter, § 2, van het Bodemdecreet, de OVAM verzoekt een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg van de verplichting inzake project-MER moet bevatten, raadpleegt de OVAM in dat verband de persoon die tot bodemsanering overgaat het VECM en de adviesverlenende instanties, vermeld in artikel 83, 1° en 2°, en artikel 84, voor ze haar advies uitbrengt.
```

### flemish-vlarebo-2007 p-9df2e3d32325086257a04cd3 (context by lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926)

```text
Als het bodemsaneringsproject werken omvat waarvoor een project-MER vereist is, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan het VECM.
Als het bodemsaneringsproject werken omvat waarvoor een omgevingsveiligheidsrapport vereist is, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de afdeling, bevoegd voor veiligheidsrapportage.
```

### flemish-vlarebo-2007 p-19bbe353cad48f89cf244c05 (context by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (cited by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (context by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

### flemish-vlarebo-2007 p-96e1d4c02782262e0270e4fe (context by lk-7e985126-a3ba-44d8-96c9-60c5bf945218)

```text
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over de erkenning aan de Vlaamse Regering. De Vlaamse Regering neemt een beslissing over de erkenning binnen een termijn van negentig dagen na de verzending van het ontvangstbewijs van de aanvraag waarbij die ook ontvankelijk werd verklaard.
Binnen een termijn van tien dagen na het nemen van de beslissing, wordt de beslissing van de Vlaamse Regering over de erkenning bij aangetekende brief tegen ontvangstbewijs aan de aanvrager betekend. De beslissing wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
De beslissing over de erkenning als bodemsaneringsorganisatie blijft van rechtswege geschorst tot aan de voorlegging van de verzekeringsovereenkomst, vermeld in artikel 129, 3°.
Een bodemsaneringsorganisatie wordt erkend voor een periode van maximaal dertig jaar.
```

### flemish-vlarebo-2007 p-c4859bcdb8f21300d8d9494a (cited by lk-7e985126-a3ba-44d8-96c9-60c5bf945218)

```text
Een erkende bodemsaneringsorganisatie is gehouden tot :
1° het blijven voldoen aan de voorwaarden van de erkenning, vermeld in artikel 126;
2° het verstrekken van alle relevante informatie op afdoende en tijdige wijze;
3° het sluiten van een verzekeringscontract tot dekking van de schade die voortvloeit uit de uitoefening van de taken, vermeld in artikel 96 en 97 van het Bodemdecreet, binnen een termijn van dertig dagen na de bekendmaking in het Belgisch Staatsblad van de beslissing over de erkenning als bodemsaneringsorganisatie;
4° het beschikken over een algemeen bodempreventieplan en het jaarlijks voor 31 december aan de OVAM voorleggen van een omstandig verslag over de implementatie van het algemeen bodempreventieplan in het afgelopen jaar en de geplande uitvoering ervan in het komende jaar;
5° jaarlijks voor 31 december en voor het eerst het jaar na de erkenning het opmaken en ter goedkeuring voorleggen aan de OVAM van een saneringsprogramma als vermeld in artikel 97, § 2, van het Bodemdecreet. Het jaarlijks saneringsprogramma moet minstens de volgende documenten bevatten :
a) een lijst van alle taken waartoe de bodemsaneringsorganisatie zich verbonden heeft overeenkomstig artikel 97, § 1, van het Bodemdecreet;
b) een evaluatie van de prioriteit van de tijdens het werkingsjaar uit te voeren taken, gesteund op het risico van de vastgestelde verontreiniging voor mens en milieu, socio-economische overwegingen, en de financiële draagkracht van de bodemsaneringsorganisatie;
c) een raming van de globale kostprijs van de tijdens het werkingsjaar uit te voeren taken;
d) een omstandig verslag betreffende de tenuitvoerlegging van het vorige saneringsprogramma, met inbegrip van een toelichting van de eventuele afwijkingen van dat programma;
e) een gedetailleerd overzicht van de uitgevoerde werken die voor subsidiëring in aanmerking kwamen;
6° jaarlijks voor 15 maart en voor het eerst in het jaar dat volgt na de bekendmaking in het Belgisch Staatsblad van de beslissing over de erkenning als bodemsaneringsorganisatie, het indienen bij de OVAM van de volgende documenten :
a) een financieel jaarverslag, geattesteerd door een bedrijfsrevisor;
b) een verklaring door een bedrijfsrevisor dat de boekhouding volgens de juiste principes is gehouden;
c) een verslag van een bedrijfsrevisor over de balansen en resultatenrekeningen van het voorbije jaar;
d) de begroting voor het volgende jaar;
7° het jaarlijks indienen bij de OVAM van alle nuttige gegevens en prognoses over de uitvoering en de financiering van de bodemsaneringen in het voorbije en het lopende werkingsjaar. De informatie moet gebundeld worden als bijlage bij het jaarlijkse saneringsprogramma. Eventuele afwijkingen tussen de uitgevoerde taken en wat vooropgesteld was in het saneringsprogramma van het voorgaande jaar, moeten verantwoord worden. Onder nuttige gegevens worden onder andere begrepen :
a) het aantal uitgevoerde bodemonderzoeken, opgestelde bodemsaneringsprojecten, gestarte bodemsaneringswerken en afgesloten bodemsaneringen, voorzorgsmaatregelen en nazorg;
b) een statistisch verslag over de resultaten van de bodemonderzoeken;
c) een statistisch verslag over de kostprijs van de bodemonderzoeken, de bodemsaneringsprojecten en de bodemsaneringswerken, waarbij een onderscheid wordt gemaakt tussen het vaste deel van de aarde en het grondwater;
```

### flemish-vlarebo-2007 p-7785481123e2fc18448b01c2 (context by lk-7e985126-a3ba-44d8-96c9-60c5bf945218)

```text
d) een statistisch verslag over de gebruikte bodemsaneringstechnieken en de frequentie waarmee ze gebruikt worden;
e) een statistisch verslag over de grondbalans per terrein waarop bodemsaneringswerken plaatsvinden of hebben plaatsgevonden met een overzicht van de hoeveelheid uitgegraven bodem, alsook de plaats en wijze van verwerking;
8° het meedelen aan de minister van elke wijziging van de statuten, samenstelling van de algemene vergadering of raad van bestuur binnen een termijn van vijf werkdagen;
9° het bijhouden van een klachtenregister dat ter inzage ligt van de OVAM;
10° het bijhouden van alle relevante documenten en gegevens over de uitvoering van de taken, vermeld in artikelen 96 en 97 van het Bodemdecreet, op digitale drager volgens een formaat dat bepaald wordt door de OVAM.
```

### flemish-vlarebo-2007 p-64514ea019097174a0773b8e (context by lk-a64b99d2-c1d2-476f-8a81-41e212bc62be)

```text
§ 2. Op advies van de OVAM stuurt de minister binnen een termijn van dertig dagen na ontvangst van de erkenningsaanvraag een ontvangstbewijs naar de aanvrager waarbij de minister zich ook uitspreekt over de ontvankelijkheid van de aanvraag. De minister verklaart de aanvraag ontvankelijk of verzoekt om de nodige wijzigingen of aanvullingen. Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag naar de minister gestuurd. De minister verzendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag het ontvangstbewijs naar de aanvrager, waarbij de minister zich op advies van de OVAM ook uitspreekt over de ontvankelijkheid van de aangepaste aanvraag.
```

### flemish-vlarebo-2007 p-dff8d4fa6c5770679e23e75c (context by lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2)

```text
§ 1. ...
```

### flemish-vlarebo-2007 p-1d504e2d0df8cef99c9e1869 (cited by lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2)

```text
§ 2. Het model van overeenkomst, vermeld in artikel 127, § 1, 4°, moet minstens de volgende gegevens vermelden :
1° de naam van de partijen;
2° de uitdrukkelijke vermelding ter uitvoering van welke decretale bepaling de overeenkomst wordt gesloten;
3° de verplichtingen van de bodemsaneringsorganisatie, en minstens :
a) de omschrijving van de bodemverontreiniging waarvoor de verplichting of het engagement tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan de erkende bodemsaneringsorganisatie wordt overgedragen;
b) de voorwaarden van kennisgeving van de contractant door de bodemsaneringsorganisatie over de uitvoering van de overeenkomst;
c) de wijze van informatieverlening aan de contractant;
d) de wijze van betaling door de contractant;
e) de wijze van zekerheidstelling door de contractant;
f) het jaarlijks inlichten van de contractant over de verwachte uitvoeringsdatum van de onderzoeken en de bodemsanering;
g) het feit dat de contractant ingelicht zal worden over de eventuele schorsing of intrekking van de erkenning van de bodemsaneringsorganisatie en de wijze waarop dat in voorkomend geval zal gebeuren;
4° de looptijd van de overeenkomst;
5° ...;
6° de verplichtingen van de contractant :
a) de tijdige en correcte betaling van de overeengekomen bedragen volgens de te bepalen voorwaarden;
b) de uitdrukkelijke aanvaarding van het saneringsprogramma en de saneringswijze, vermeld in het conform verklaarde bodemsaneringsproject;
c) de meldingsplicht over het bestaan van de overeenkomst door de contractant aan derden-belanghebbenden;
d) de tijdige schriftelijke mededeling aan de bodemsaneringsorganisatie van alle informatie die van belang kan zijn voor of bij de uitvoering van de overeenkomst;
7° de sancties bij niet-naleving van de verbintenissen door de partijen, onder andere de terugkeer van de saneringsplicht in geval van tekortkomingen van de contractant;
8° ...
```

### flemish-vlarebo-2007 p-be535c0623892a52ab3706cb (context by lk-b57cc4c3-b328-43ac-93c6-e1d2dc3b5dd2)

```text
§ 3. De contractant, vermeld in § 2, 6°, is degene die een overeenkomst met de erkende bodemsaneringsorganisatie sluit als vermeld in artikel 127, § 1, 4°.
```

### flemish-vlarebo-2007 p-be4ac5a4ce957d8c4afbff6b (context by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, § 4, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-vlarebo-2007 p-0375420be48b0da3a0b4acb5 (cited by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren.
```

### flemish-vlarebo-2007 p-84f8ee8d30090de187bffe15 (context by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
De OVAM stelt de opdrachtgever van het waterbodemonderzoek in kennis van de beslissingen, vermeld in artikelen 155 en 156.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (cited by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-15e4d207450cb8abac0a457b (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
14° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :
a) de informatie over verontreinigde gronden;
b) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;
c) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
De grondige kennis, vermeld in het eerste lid, 4°, wordt aangetoond met academische diploma's, diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.
De ervaring, vermeld in het eerste lid, 5°, 7° en 8°, wordt aangetoond aan de hand van een curriculum vitae.
De grondige kennis, vermeld in het eerste lid, 6° en 8°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM.
```

### flemish-vlarebo-2007 p-cee1ee24391133d50df32770 (context by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
§ 1. Het bedrag van de retributie voor specifieke informatie als vermeld in artikel 19 is gelijk aan de kosten voor het verstrekken van de gevraagde informatie en wordt bepaald door de OVAM na de beoordeling van de ontvankelijkheid van de vraag tot maatwerk.
```

### flemish-vlarebo-2007 p-91fca202adce2e4604458146 (cited by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden.
Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt.
```

### flemish-vlarebo-2007 p-5bc464a427ef2b2ed9074390 (context by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
...
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-d4d76ff88a70c20acd83373a (cited by lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5)

```text
Als het bodemsaneringsproject de exploitatie van ingedeelde inrichtingen omvat die overeenkomstig artikel 6, eerste lid, van het decreet betreffende de omgevingsvergunning vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de volgende instanties :
1° het college van burgemeester en schepenen van de gemeente waar de gronden gelegen zijn waarop de vergunningsplichtige inrichtingen worden gevestigd;
2° de andere overheidsorganen die krachtens artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning aangewezen zijn om advies uit te brengen over een omgevingsvergunningsaanvraag voor die inrichtingen, met uitzondering van de OVAM.
```

### flemish-vlarebo-2007 p-4fc2bfc4af2f7289ea659fb3 (context by lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5)

```text
Als het bodemsaneringsproject stedenbouwkundige handelingen omvat die overeenkomstig artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de gewestelijke omgevingsambtenaar.
```

