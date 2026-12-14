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
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-0b160003-b110-4e16-8016-0000000049e6

- inputSha256: `ece554e34a1270685894070c8b4584abd15fea458cc0a77755fff9902ab6e8ea`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-0000000049e6",
 "kind": "deadline",
 "title": "Municipal risk land inventory personal data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-868a0f8149318d9b4f9a5d09",
   "versionId": "1505165",
   "versionStart": "2024-06-22",
   "versionEnd": "",
   "quote": "§6. De persoonsgegevens die de gemeente in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, verwerkt, worden door de gemeente bewaard tot maximaal zolang de grond is opgenomen in de gemeentelijke inventaris, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn."
  }
 ],
 "actor": {
  "text": "Municipality",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Retain personal data for risk land inventory at most while land is listed, or at most one year after expiry of applicable limitation periods if longer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 174ter (Codex version 1505165; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-ec56218ff3b2ef3571de3675 (context)

```text
§5. De gemeente kan de persoonsgegevens, vermeld in paragraaf 1, verstrekken aan:
1° de OVAM in het kader van artikel 7, §2;
2° derden als de gemeente een wettelijke verplichting heeft of een taak van algemeen belang om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-868a0f8149318d9b4f9a5d09 (cited)

```text
§6. De persoonsgegevens die de gemeente in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, verwerkt, worden door de gemeente bewaard tot maximaal zolang de grond is opgenomen in de gemeentelijke inventaris, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
De persoonsgegevens die in het kader van het optreden van de burgemeester als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid, worden verwerkt, worden door de gemeente bewaard tot maximaal 10 jaar na het afhandelen van het dossier, of tot maximaal 1 jaar na het verstrijken van de toe- passelijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-30cc16c83841819c2ed605a6 (context)

```text
§1. Het Fonds, vermeld in artikel 82bis, 2°, treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door het Fonds, vermeld in artikel 82bis, 2°, zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

## lk-0b160003-b110-4e16-8016-0000000049e7

- inputSha256: `470268c2ffe2a26cb8c5009e71c86d7336c2727144f1dcbed423e8d4eb7a71f6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-0000000049e7",
 "kind": "deadline",
 "title": "Municipal soil incident personal data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-868a0f8149318d9b4f9a5d09",
   "versionId": "1505165",
   "versionStart": "2024-06-22",
   "versionEnd": "",
   "quote": "De persoonsgegevens die in het kader van het optreden van de burgemeester als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid, worden verwerkt, worden door de gemeente bewaard tot maximaal 10 jaar na het afhandelen van het dossier, of tot maximaal 1 jaar na het verstrijken van de toe- passelijke verjaringstermijnen als die termijnen langer zijn."
  }
 ],
 "actor": {
  "text": "Municipality",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Retain personal data processed for mayor's competent-authority incident role at most ten years after dossier closure, or one year after expiry of applicable limitation periods if longer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 174ter (Codex version 1505165; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-ec56218ff3b2ef3571de3675 (context)

```text
§5. De gemeente kan de persoonsgegevens, vermeld in paragraaf 1, verstrekken aan:
1° de OVAM in het kader van artikel 7, §2;
2° derden als de gemeente een wettelijke verplichting heeft of een taak van algemeen belang om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-868a0f8149318d9b4f9a5d09 (cited)

```text
§6. De persoonsgegevens die de gemeente in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, verwerkt, worden door de gemeente bewaard tot maximaal zolang de grond is opgenomen in de gemeentelijke inventaris, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
De persoonsgegevens die in het kader van het optreden van de burgemeester als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid, worden verwerkt, worden door de gemeente bewaard tot maximaal 10 jaar na het afhandelen van het dossier, of tot maximaal 1 jaar na het verstrijken van de toe- passelijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-30cc16c83841819c2ed605a6 (context)

```text
§1. Het Fonds, vermeld in artikel 82bis, 2°, treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door het Fonds, vermeld in artikel 82bis, 2°, zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

## lk-0b160003-b110-4e16-8016-000000004a47

- inputSha256: `8fe6796bd0b6b520fccaec3a0e30bdd7dbc083b6e6e5dc88c3ed9e03f697c608`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004a47",
 "kind": "deadline",
 "title": "Heating oil fund personal data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-c113b957f6106c2711d243af",
   "versionId": "1505178",
   "versionStart": "2024-06-22",
   "versionEnd": "",
   "quote": "§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de in paragraaf 2 vermelde werkzaamheden van het Fonds, vermeld in artikel 82bis, 2°, of tot maximaal 1 jaar na het verstrijken van de toepas- selijke verjaringstermijnen als die termijnen langer zijn."
  }
 ],
 "actor": {
  "text": "Fund",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May retain personal data at most ten years after end of paragraph 2 activities, or one year after applicable limitation periods expire if longer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 174sexies (Codex version 1505178; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-74bd8b37bc203754fa4818fb (context)

```text
§5. Het Fonds, vermeld in artikel 82bis, 2°, kan de persoonsgegevens, vermeld in paragraaf 3, verstrekken aan:
1° de OVAM;
2° derden als het voormelde Fonds een wettelijke of decretale verplichting heeft om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-c113b957f6106c2711d243af (cited)

```text
§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de in paragraaf 2 vermelde werkzaamheden van het Fonds, vermeld in artikel 82bis, 2°, of tot maximaal 1 jaar na het verstrijken van de toepas- selijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-4694bdb4bd75042b283cd921 (context)

```text
§ 1. De Vlaamse Regering kan de toegankelijkheid van het grondeninformatieregiser afhankelijk stellen van de betaling van een retributie.
```

## lk-0b160003-b110-4e16-8016-000000004a9f

- inputSha256: `46749363102a61f21b9b6d52394956e619bd35b9ad3e1642361b424ddea7f1cc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004a9f",
 "kind": "financial",
 "title": "Soil remediation exemption request fee authority",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-37282d8925691ffa34bff62f",
   "versionId": "1507022",
   "versionStart": "2026-04-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 3. De Vlaamse Regering kan de beoordeling van een aanvraag tot vrijstelling van de saneringsplicht afhankelijk stellen van de betaling van een retributie."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May make assessment of remediation obligation exemption request conditional on payment of a fee.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 162. (Codex version 1507022; publisher start 2026-04-01T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-c09dd3ba1121843ccd952a79 (context)

```text
§ 2. De Vlaamse Regering kan de beoordeling van een verslag van oriënterend bodemonderzoek, een verslag van site-onderzoek, een verslag van beschrijvend bodemonderzoek, een verslag van oriënterend en beschrijvend bodemonderzoek, een verslag van aanvullende onderzoeksverrichtingen, evenals een bodemsaneringsproject, een beperkt bodemsaneringsproject, een aangevuld of gewijzigd bodemsaneringsproject ", een eindevaluatieonderzoek afhankelijk stellen van de betaling van een retributie.
```

### flemish-soil-decree-2006 p-37282d8925691ffa34bff62f (cited)

```text
§ 3. De Vlaamse Regering kan de beoordeling van een aanvraag tot vrijstelling van de saneringsplicht afhankelijk stellen van de betaling van een retributie.
```

### flemish-soil-decree-2006 p-aa8e345e7bfd7028ff3ed62e (context)

```text
§ 4. De Vlaamse Regering kan de beoordeling van een aanvraag tot cofinanciering en van de aanvraag tot toepassing van de draagkrachtregeling afhankelijk stellen van de betaling van een retributie.
```

## lk-0b160003-b110-4e16-8016-000000004aa5

- inputSha256: `c5cf2b45cf567c4ae10ff928bad3161c39fb98ccc9e388a3055c20d0dd1ca4b8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004aa5",
 "kind": "obligation",
 "title": "Soil procedure proof of fee payment",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-0ee9eca6a4e3e0c6d34032f2",
   "versionId": "1507022",
   "versionStart": "2026-04-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 9. Als de Vlaamse Regering in de gevallen, vermeld in § 1 tot en met § 7, een retributie vaststelt, moet, op straffe van onontvankelijkheid, het bewijs van betaling van de retributie gevoegd worden :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-0ee9eca6a4e3e0c6d34032f2",
   "versionId": "1507022",
   "versionStart": "2026-04-01",
   "versionEnd": "2999-12-31",
   "quote": "2° bij het verslag van oriënterend bodemonderzoek, het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek, het verslag van aanvullende onderzoeksverrichtingen, het bodemsaneringsproject, het beperkt bodemsaneringsproject, het aangevuld of gewijzigd bodemsaneringsproject, het eindevaluatieonderzoek;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-0ee9eca6a4e3e0c6d34032f2",
   "versionId": "1507022",
   "versionStart": "2026-04-01",
   "versionEnd": "2999-12-31",
   "quote": "3° bij het verzoek, vermeld in § 2, of bij de aanvraag, vermeld in § 3 tot en met § 6;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-0ee9eca6a4e3e0c6d34032f2",
   "versionId": "1507022",
   "versionStart": "2026-04-01",
   "versionEnd": "2999-12-31",
   "quote": "4° bij het beroep, vermeld in § 7."
  }
 ],
 "actor": {
  "text": "Person filing covered report, request or appeal",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "When government fixes fee under paragraphs 1–7, attach proof of payment to listed investigation reports, remediation project documents, requests and appeals on pain of inadmissibility.",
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
  "Draft reading of archived Article 162. (Codex version 1507022; publisher start 2026-04-01T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-7923a086af1165197c53afde (context)

```text
§ 8. Als de OVAM ambtshalve optreedt overeenkomstig artikelen 157 of 158 van dit decreet, of artikel 16.4.7, § 1, 3°, of 71 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 zijn de ingebrekeblijvende plichtige of de aansprakelijke personen een retributie verschuldigd aan de OVAM.
```

### flemish-soil-decree-2006 p-0ee9eca6a4e3e0c6d34032f2 (cited)

```text
§ 9. Als de Vlaamse Regering in de gevallen, vermeld in § 1 tot en met § 7, een retributie vaststelt, moet, op straffe van onontvankelijkheid, het bewijs van betaling van de retributie gevoegd worden :
1° ...;
2° bij het verslag van oriënterend bodemonderzoek, het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek, het verslag van aanvullende onderzoeksverrichtingen, het bodemsaneringsproject, het beperkt bodemsaneringsproject, het aangevuld of gewijzigd bodemsaneringsproject, het eindevaluatieonderzoek;
3° bij het verzoek, vermeld in § 2, of bij de aanvraag, vermeld in § 3 tot en met § 6;
4° bij het beroep, vermeld in § 7.
```

### flemish-soil-decree-2006 p-914542e12ac3518b63b9c837 (context)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van dit decreet en de uitvoerings-besluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

## lk-0b160003-b110-4e16-8016-000000004cfa

- inputSha256: `2b011c3ebf28257396da17266d5227a718ffbd7c09c8ef7466db74388836e4d5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004cfa",
 "kind": "exception",
 "title": "Soil ex officio execution legal mortgage bankruptcy exception",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f02d650f177625ccc07565eb",
   "versionId": "1510496",
   "versionStart": "2024-07-20",
   "versionEnd": "",
   "quote": "§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring."
  }
 ],
 "actor": {
  "text": "OVAM and persons subject to cost recovery",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Economic Law Code article XX.113 second paragraph does not apply to statutory mortgage for ex officio execution costs when OVAM decided and notified article 160 persons before bankruptcy judgment.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 161. (Codex version 1510496; publisher start 2024-07-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-fcbf867f5787355454ad36d1 (context)

```text
§ 4. De hypotheek wordt ingeschreven op verzoek van de ambtenaar daartoe aangewezen door de Vlaamse Regering.
De inschrijving heeft plaats, niettegenstaande beroep, op voorlegging van een afschrift van de beslissing van de OVAM tot ambtshalve uitvoering krachtens de bepalingen van dit decreet, die eensluidend wordt verklaard door die ambtenaar en die melding maakt van de betekening ervan.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (cited)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (context)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

## lk-0b160003-b110-4e16-8016-000000004dbe

- inputSha256: `ce9406b1ffec3430476c01e159f9330855769e40d12031d1d1d9c7b2e86f34c1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004dbe",
 "kind": "reference",
 "title": "Soil remediation project MER preliminary advice and content",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-69ce5045289f876e7699f356",
   "versionId": "1514081",
   "versionStart": "2025-12-01",
   "versionEnd": "",
   "quote": "§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-69ce5045289f876e7699f356",
   "versionId": "1514081",
   "versionStart": "2025-12-01",
   "versionEnd": "",
   "quote": "In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."
  }
 ],
 "actor": {
  "text": "Person undertaking remediation and OVAM",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Before notifying project, person may request OVAM advice on required information; OVAM consults person and designated authorities, may later request more information; project must include cited article 4.4.5 paragraph 2 data.",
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
  "Draft reading of archived Article 47ter. (Codex version 1514081; publisher start 2025-12-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-9ac023e6425904203235d8f3 (context)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld, gelden, in afwijking van artikel 4.4.3, 4.4.5, §2, artikel 4.4.7, 4.4.9 en 4.5.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, de bepalingen, vastgesteld bij en krachtens dit decreet, en zijn artikel 4.3.3, §5 en §6, artikel 4.3.6, §1, en artikel 4.4.3, §6, van het voormelde decreet van overeenkomstige toepassing, met dien verstande dat "initiatiefnemer" gelezen moet worden als "de persoon die tot bodemsanering overgaat".
```

### flemish-soil-decree-2006 p-69ce5045289f876e7699f356 (cited)

```text
§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken.
In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-f80d129330c5a1eba447b446 (context)

```text
§ 1. Na afloop van het openbaar onderzoek en na ontvangst van de adviezen, vermeld in artikel 49, en uiterlijk negentig dagen na ontvangst van het ontvankelijk en volledig bodemsaneringsproject, spreekt de OVAM zich uit over de conformiteit van het bodemsaneringsproject met de bepalingen van dit decreet. De OVAM legt aanvullingen op of wijzigingen aan het bodemsaneringsproject op, of levert een conformiteitsattest af.
```

## lk-0b160003-b110-4e16-8016-000000004eea

- inputSha256: `0be99edf1a1e2400af5829b3c37c27e5b3eb452759e4982b6f470c484905f0e2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004eea",
 "kind": "reference",
 "title": "Soil quality target values policy",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f432ce9c7e03aed3e51b577d",
   "versionId": "1540452",
   "versionStart": "2026-03-23",
   "versionEnd": "",
   "quote": "§ 2. Het beleid inzake bodemsanering is er op gericht om zoveel mogelijk de richtwaarden voor bodemkwaliteit te realiseren. Deze richtwaarden worden door de Vlaamse Regering vastgesteld en beantwoorden aan het gehalte aan verontreinigende stoffen of organismen op of in de bodem, dat toelaat dat de bodem al zijn functies kan vervullen zonder dat enige beperking moet worden opgelegd. Als het vanwege wetenschappelijk-technische vaststellingen of socio-economische overwegingen niet haalbaar is om dit multifunctionele kwaliteitsniveau volledig te waarborgen, kan de Vlaamse Regering richtwaarden vaststellen die het voormelde kwaliteitsniveau zoveel als redelijkerwijze mogelijk is, te benaderen, rekening houdend met voormelde vaststellingen en overwegingen."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Set remediation target values permitting unrestricted soil functions; where infeasible for technical or socioeconomic reasons may set values reasonably approaching multifunctional quality.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 3. (Codex version 1540452; publisher start 2026-03-23T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-c755b3cabfb0f7fb15bca131 (context)

```text
§ 1. Het bodembeleid is het beleid gericht op een duurzaam bodembeheer waarbij tegemoet gekomen wordt aan de behoeften van de huidige generaties zonder de mogelijkheden van toekomstige generaties om aan hun behoeften te voldoen in gedrang te brengen. Daarvoor dient het beleid de kwaliteit van de bodem door bodemsanering en bodembescherming te verzekeren, te behouden en te herstellen, zodat onze bodems in de toekomst nog zoveel mogelijk functies kunnen uitoefenen en er nog verschillende types landgebruik mogelijk blijven. Tevens is het bodembeleid er op gericht een zo breed mogelijk maatschappelijk draagvlak te scheppen, waarbij educatie en voorlichting van de doelgroepen inzake bodembeheer wordt gestimuleerd.
```

### flemish-soil-decree-2006 p-f432ce9c7e03aed3e51b577d (cited)

```text
§ 2. Het beleid inzake bodemsanering is er op gericht om zoveel mogelijk de richtwaarden voor bodemkwaliteit te realiseren. Deze richtwaarden worden door de Vlaamse Regering vastgesteld en beantwoorden aan het gehalte aan verontreinigende stoffen of organismen op of in de bodem, dat toelaat dat de bodem al zijn functies kan vervullen zonder dat enige beperking moet worden opgelegd. Als het vanwege wetenschappelijk-technische vaststellingen of socio-economische overwegingen niet haalbaar is om dit multifunctionele kwaliteitsniveau volledig te waarborgen, kan de Vlaamse Regering richtwaarden vaststellen die het voormelde kwaliteitsniveau zoveel als redelijkerwijze mogelijk is, te benaderen, rekening houdend met voormelde vaststellingen en overwegingen.
```

### flemish-soil-decree-2006 p-fa7ae2b45e6e0cc3b482b6af (context)

```text
§ 3. Het beleid inzake bodembescherming is er op gericht de bodem te beschermen tegen verontreiniging en verstoring, en de waardevolle bodems te vrijwaren. De bescherming van de bodem tegen verontreiniging heeft tot doel zoveel mogelijk de streefwaarden voor bodemkwaliteit te behouden. Deze streefwaarden worden door de Vlaamse Regering vastgesteld en beantwoorden aan het gehalte aan verontreinigende stoffen of organismen op of in de bodem, dat als normale achtergrond in niet-verontreinigde bodems met vergelijkbare bodemkenmerken teruggevonden wordt.
```

## lk-0b160003-b110-4e16-8016-000000004f51

- inputSha256: `2fcfed5d6913d6d0854b1d5a7c38a8fe9cd39d9a27fc754ab517030747ec29ef`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000004f51",
 "kind": "exception",
 "title": "Soil damage incident exclusion from ordinary contamination provisions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-c131c6ea2ae4af0d11c30f14",
   "versionId": "1540453",
   "versionStart": "2026-03-23",
   "versionEnd": "",
   "quote": "§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."
  }
 ],
 "actor": {
  "text": "Person treating soil damage incident",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 9 paragraphs 2 and 4 do not apply to incidents treated in accordance with articles 74–82.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 9. (Codex version 1540453; publisher start 2026-03-23T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-b90ecb9ce532f1fb744acb67 (context)

```text
§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2.
```

### flemish-soil-decree-2006 p-c131c6ea2ae4af0d11c30f14 (cited)

```text
§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld.
```

### flemish-soil-decree-2006 p-78c424dada467c41a117b496 (context)

```text
§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen en de taken die een bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum en inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 139 hierbij vervult.
Bij het bepalen van nadere regels betreffende de voorwaarden voor het gebruik van bodemmaterialen, vermeld in het eerste lid, kan de Vlaamse Regering waarden voor het gebruik van bodemmaterialen vaststellen.
De waarden voor vrij gebruik van bodemmaterialen zijn gelijk aan de richtwaarden voor bodemkwaliteit, vermeld in artikel 3, §2.
```

## lk-0b160003-b110-4e16-8016-00000000526f

- inputSha256: `b91fdf65fec55d6504aea87463e9818471148b32af1e03e65c617d9b61de3d2b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-00000000526f",
 "kind": "definition",
 "title": "OVAM and Flemish Government data controller roles",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-486b62f5fbd3a4617881197f",
   "versionId": "1548632",
   "versionStart": "2026-08-20",
   "versionEnd": "",
   "quote": "§2. Met behoud van de toepassing van het tweede lid en artikel 174ter en 174quater en tenzij uitdrukkelijk elders bepaald, treedt de OVAM op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevens- bescherming voor verwerkingen van persoonsgegevens beschreven in of volgend uit dit decreet en haar uitvoeringsbesluiten."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-486b62f5fbd3a4617881197f",
   "versionId": "1548632",
   "versionStart": "2026-08-20",
   "versionEnd": "",
   "quote": "De Vlaamse Regering verwerkt persoonsgegevens in het kader van het administratief beroep en in het kader van artikel 95, 98, 139, 164 en 165. Ze treedt daarbij op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming."
  }
 ],
 "actor": {
  "text": "OVAM and Flemish Government",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "OVAM generally acts as controller for processing under decree subject to stated exceptions; Flemish Government acts as controller for administrative appeals and cited articles.",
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
  "Draft reading of archived Article 174bis (Codex version 1548632; publisher start 2026-08-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-41d3e33e8faad16a3d971093 (context)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de verwerkingsverantwoordelijken, vermeld in paragraaf 2, in het kader van dit decreet en haar uitvoeringsbesluiten.
De verwerking van persoonsgegevens in het kader van dit decreet en haar uitvoeringsbesluiten is noodzakelijk voor de vervulling van een wettelijke of decretale verplichting overeenkomstig artikel 6, eerste lid, c), van de algemene verordening gegevensbescherming of voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-486b62f5fbd3a4617881197f (cited)

```text
§2. Met behoud van de toepassing van het tweede lid en artikel 174ter en 174quater en tenzij uitdrukkelijk elders bepaald, treedt de OVAM op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevens- bescherming voor verwerkingen van persoonsgegevens beschreven in of volgend uit dit decreet en haar uitvoeringsbesluiten.
De Vlaamse Regering verwerkt persoonsgegevens in het kader van het administratief beroep en in het kader van artikel 95, 98, 139, 164 en 165. Ze treedt daarbij op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-97e356c581d8b16eb736c282 (context)

```text
§3. De persoonsgegevens worden verwerkt voor de volgende doeleinden:
1° de opvolging van de bodemdossiers;
2° het beheer van bodeminformatie;
3° het beheer van ambtshalve opdrachten;
4° de behandeling van bodemrapporten;
5° de behandeling van financiële instrumenten;
6° het beheer van doelgroepgerichte instrumenten;
7° de aflevering van erkenningen in het kader van het bodembeheer;
8° de ontsluiting en verspreiding van bodeminformatie;
9° het toezicht op de bodemsaneringsdeskundigen en de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, en de bevordering van de kwaliteit van de uitvoering van hun taken;
10° de rapportage aan het Vlaams Parlement;
11° het beheer van het administratief beroep;
12° het beheer van het toezicht en de handhaving;
13° de beveiliging van systemen in het kader van de bovenstaande doelstellingen.
```

