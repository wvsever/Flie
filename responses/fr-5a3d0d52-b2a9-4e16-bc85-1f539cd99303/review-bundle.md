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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at c031cb02ac34921980926c688a98245b195f5da9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at c031cb02ac34921980926c688a98245b195f5da9"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000d995

- inputSha256: `e189463323b3e6adaa9189b5d4c7aca81d934f1136336e18b1cd24814077ca00`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d995",
 "kind": "threshold",
 "title": "Heritage call financial inspection advice",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-8ea9f458f1f09c736dcf97b5",
   "versionId": "1542456",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-8ea9f458f1f09c736dcf97b5",
   "versionId": "1542456",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-8ea9f458f1f09c736dcf97b5",
   "versionId": "1542456",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is."
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Prior Finance Inspectorate advice required for launching call; before individual award by ministerial decision it is required only if grant exceeds EUR 500,000.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.3.10/1. (Codex version 1542456; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-07165031a254463291158cde (context)

```text
De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn. Het agentschap brengt de indieners van de projectvoorstellen schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing van de minister.
Aan de geselecteerde projecten kent de minister een projectsubsidie toe.
De beslissing tot toekenning van een projectsubsidie bevat al de volgende elementen:
1° het maximale subsidiebedrag voor het project;
2° de uitvoeringstermijn en de uiterste startdatum van het project;
3° de termijn vermeld in de projectoproep waarin het inhoudelijke en financiële eindrapport vermeld in artikel 10.3.13 moet worden ingediend;
4° de eventuele specifieke voorwaarden voor de uitvoering van het project;
5° de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-8ea9f458f1f09c736dcf97b5 (cited)

```text
Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:
1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;
2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is.
```

### flemish-heritage-government-decree-2014 p-3078ae4cf23f00e2a7b9c3b8 (context)

```text
De begunstigde van de projectsubsidie brengt het agentschap schriftelijk op de hoogte van de start van het project en, in voorkomend geval, de te rapporteren mijlpalen van het project als vermeld in de projectoproep. In de beslissing tot toekenning van de projectsubsidie kunnen specifieke modaliteiten over de rapportage over het project worden bepaald.
```

## lk-0b160003-a110-4e16-8016-00000000dacb

- inputSha256: `a377460f0a107ca241e3ef9ec2ce762079411a83144d00db526fc719746c7ba1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dacb",
 "kind": "financial",
 "title": "Heritage project subsidy unsupported expense reduction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-f16daf121e88784c9277c1ae",
   "versionId": "1542459",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-f16daf121e88784c9277c1ae",
   "versionId": "1542459",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden."
  }
 ],
 "actor": {
  "text": "Agency and beneficiary",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Agency may request clarification or cost evidence for final reports at any time and sets response deadline; failure to respond may reduce subsidy for unsupported costs.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-b372020f58867e622e9a5aab (context)

```text
§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten zijn gemaakt;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (cited)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (context)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

## lk-0b160003-a110-4e16-8016-00000000dacd

- inputSha256: `08bf4e439e688fd9b9daa5a2a8f77e0ee784a178ee2f91e99809fa386c26b194`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dacd",
 "kind": "reference",
 "title": "Heritage project call payment implementing details",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-4316a6e3300c809ae3e128b7",
   "versionId": "1542459",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2."
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May specify payment, balance calculation and required information and documents for final substantive and financial reports in project call.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (context)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (cited)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-government-decree-2014 p-03782631fcdef38084e23b09 (context)

```text
§5. Teveel uitbetaalde bedragen worden teruggevorderd.
```

## lk-0b160003-a110-4e16-8016-00000000dbee

- inputSha256: `91101bde16e7a9c76937e386b065f91bdfd6014ba7fa9222d392d5fce87433e9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dbee",
 "kind": "financial",
 "title": "Specific heritage project subsidy eligible costs and rate",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-e400b4feb485097dc06fd806",
   "versionId": "1542462",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-e400b4feb485097dc06fd806",
   "versionId": "1542462",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten."
  }
 ],
 "actor": {
  "text": "Project subsidy beneficiary",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Only costs directly and exclusively connected to projects in paragraph 1 qualify; subsidy ranges from 60% to 100% of accepted total project costs.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (context)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (cited)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-00f9810c74fc1742a3ef2d40 (context)

```text
§3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
```

## lk-0b160003-a110-4e16-8016-00000000dbfb

- inputSha256: `5627b31e514a4eb749fdd64ecf410d63dc8b5e5c7a32993f53fd32bab2a0473d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dbfb",
 "kind": "threshold",
 "title": "Specific heritage project subsidy financial advice threshold",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-9a60d94269add89c9e541fa6",
   "versionId": "1542462",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro."
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Prior Finance Inspectorate advice before award by ministerial decision required only when subsidy exceeds EUR 500,000.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (context)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (cited)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context)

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

## lk-0b160003-a110-4e16-8016-00000000dbfc

- inputSha256: `a6ff65b844b1bd4516e1fa361383c8d446ed6a83ab239d229c680967ae76d2cb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dbfc",
 "kind": "financial",
 "title": "Specific heritage project subsidy advance and final report",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-e72595d9cb3b4855121149cf",
   "versionId": "1542462",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-e72595d9cb3b4855121149cf",
   "versionId": "1542462",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:"
  }
 ],
 "actor": {
  "text": "Project subsidy beneficiary",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Advance of 70% of maximum award paid at project start; for balance submit substantive final report within award-decision period starting day after project ends.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (context)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (cited)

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

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

## lk-0b160003-a110-4e16-8016-00000000dcc9

- inputSha256: `59364d317351bda11963e0d5a825a30eb1bb0ce1174ca5a0f2f4e3ae1eec5770`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dcc9",
 "kind": "exception",
 "title": "Heritage enforcement training transitional applicability",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-46721395f8e96006163e0385",
   "versionId": "1549970",
   "versionStart": "2026-09-08",
   "versionEnd": "",
   "quote": "§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-46721395f8e96006163e0385",
   "versionId": "1549970",
   "versionStart": "2026-09-08",
   "versionEnd": "",
   "quote": "De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-46721395f8e96006163e0385",
   "versionId": "1549970",
   "versionStart": "2026-09-08",
   "versionEnd": "",
   "quote": "De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."
  }
 ],
 "actor": {
  "text": "Heritage enforcement personnel",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Specified training requirements apply one year after qualifying training institutions recognized; cited operational police and other specified persons have exceptions, including appointees from 1 April 2026 before requirements applied, subject to training on summons where prescribed.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-e06504cb59f2890049f8783a (context)

```text
§8. Het agentschap of de instellingen die de opleiding of de modules, vermeld in paragraaf 2 en 5, hebben verstrekt, verlenen een attest als bewijs dat de opleidingen of modules zijn gevolgd.
```

### flemish-heritage-government-decree-2014 p-46721395f8e96006163e0385 (cited)

```text
§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5.
De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

## lk-0b160003-a110-4e16-8016-00000000dccf

- inputSha256: `4bc9dfe67f95b3f09e1941dcf61d7c9b4f79eddbf522849f61f8f37fdb68af91`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dccf",
 "kind": "exception",
 "title": "Temporary appointment of heritage enforcement personnel without required training",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-176f37940c6bc8c09f702a42",
   "versionId": "1549970",
   "versionStart": "2026-09-08",
   "versionEnd": "",
   "quote": "§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar."
  }
 ],
 "actor": {
  "text": "Appointing authority",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May appoint suitably knowledgeable persons not yet trained as supervisor or heritage inspector for nonrenewable five-year period, subject to paragraph 9.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

### flemish-heritage-government-decree-2014 p-176f37940c6bc8c09f702a42 (cited)

```text
§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (context)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

## lk-0b160003-a110-4e16-8016-00000000dcd0

- inputSha256: `f1484abb62bc410cd3c9e239ab459f50750e0322bae0cc951e3c768e33882cd7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000dcd0",
 "kind": "obligation",
 "title": "Heritage enforcement continuing training",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-4bfb23d3c2d746b86d67265e",
   "versionId": "1549970",
   "versionStart": "2026-09-08",
   "versionEnd": "",
   "quote": "§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-4bfb23d3c2d746b86d67265e",
   "versionId": "1549970",
   "versionStart": "2026-09-08",
   "versionEnd": "",
   "quote": "Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."
  }
 ],
 "actor": {
  "text": "Heritage supervisors",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Attend specified continuing training when summoned by Justice and Enforcement Agency or heritage agency; operational police personnel excepted.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-176f37940c6bc8c09f702a42 (context)

```text
§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (cited)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context)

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

## lk-0b160003-a110-4e16-8016-00000000df0d

- inputSha256: `73f779dfaed7865078ce504255a44cc43c963ad698dfeadd702cf758b39261d3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000df0d",
 "kind": "reference",
 "title": "Heritage operating subsidy award objectives and indicators",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-47d40336cadd2450c2e15833",
   "versionId": "1553523",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-47d40336cadd2450c2e15833",
   "versionId": "1553523",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "1° de beoogde doelstellingen die met de subsidie ondersteund worden;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-47d40336cadd2450c2e15833",
   "versionId": "1553523",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-47d40336cadd2450c2e15833",
   "versionId": "1553523",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "3° de indicatoren voor de evaluatie;"
  }
 ],
 "actor": {
  "text": "Awarding authority",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Award decision specifies supported objectives, activities and evaluation indicators among minimum elements.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.1.48. (Codex version 1553523; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-20c4ef40ed914b607787d283 (context)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, bezorgt de volgende stukken voorafgaand aan de toekenning schriftelijk aan het agentschap:
1° een actieplan, dat minstens een beschrijving bevat van de doelstellingen en de activiteiten, en waarin de indicatoren zijn opgenomen;
2° een globale kostenraming. Als ook andere overheidsbijdragen aangevraagd worden, voegt de begunstigde een volledig overzicht van die andere overheidsbijdragen bij de globale kostenraming.
```

### flemish-heritage-government-decree-2014 p-47d40336cadd2450c2e15833 (cited)

```text
Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:
1° de beoogde doelstellingen die met de subsidie ondersteund worden;
2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;
3° de indicatoren voor de evaluatie;
4° de periode waarin de gesubsidieerde activiteiten plaatsvinden;
5° het bedrag van de subsidie en de eventuele indexering van de subsidie;
6° de subsidiabele en niet-subsidiabele kosten;
7° de eventuele nadere regels voor de rapportering, het toezicht en de evaluatie van de subsidie;
8° de eventuele specifieke modaliteiten over de uitbetaling;
9° de eventuele nadere voorwaarden voor het gebruik van de subsidie en voor de gesubsidieerde activiteiten.
Bij de bepaling van het bedrag van de werkingssubsidie, vermeld in het eerste lid, 5°, worden minstens de volgende criteria in overweging genomen:
1° de wijze waarop en mate waarin de gesubsidieerde activiteiten bijdragen aan het Vlaamse onroerenderfgoedbeleid;
2° de haalbaarheid, het realiteitsgehalte en de transparantie van de kostenraming, vermeld in artikel 10.1.47, 2°.
Gedurende de looptijd van een subsidieperiode kan de begunstigde het actieplan en de kostenraming, vermeld in artikel 10.1.47, aanpassen na goedkeuring of op verzoek van de minister. Als de aanpassing geen budgettaire impact heeft en als alleen het actieplan gewijzigd wordt, is alleen de toelating van het agentschap vereist.
De minister kan de bedragen, vermeld in het eerste lid, 5°, gedurende de looptijd van een meerjarige subsidie bijstellen omdat er beleidswijzigingen of besparingsmaatregelen zijn.
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

