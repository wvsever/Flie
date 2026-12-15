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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 8da8cd48f789a3f94de96878d848e68a34592b8f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 8da8cd48f789a3f94de96878d848e68a34592b8f"
 }
]
```

## lk-0b160003-b110-4e16-8016-00000000529d

- inputSha256: `16c6ae944306b53b6a64f29411b4e3cfd8e69a2740d008b7e639df8459c4ab8d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-00000000529d",
 "kind": "deadline",
 "title": "Soil dossier and land register data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-c8be7638ee59ce44ecbdb628",
   "versionId": "1548632",
   "versionStart": "2026-08-20",
   "versionEnd": "",
   "quote": "§7. De persoonsgegevens worden bewaard tot maximaal 10 jaar na de afhandeling van het dossier of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-c8be7638ee59ce44ecbdb628",
   "versionId": "1548632",
   "versionStart": "2026-08-20",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid worden de gegevens van het grondeninformatieregister, vermeld in artikel 5, §1, bewaard zolang de decretale taak duurt."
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
  "text": "Personal data retained at most ten years after dossier handling or one year after limitation expiry if longer; land register data retained as long as statutory task lasts.",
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

### flemish-soil-decree-2006 p-82808c1b0ccd3fe2dce39cff (context)

```text
§6. De OVAM en de Vlaamse Regering kunnen de persoonsgegevens, vermeld in paragraaf 5, verstrekken aan:
1° natuurlijke personen of rechtspersonen aan wie gegevens ter beschikking moeten worden gesteld in het kader van de uitvoering van dit decreet;
2° Europese, internationale, Belgische en Vlaamse instellingen waaraan de OVAM of de Vlaamse Regering moeten rapporteren;
3° toezichthouders die belast zijn met het toezicht op de bepalingen van dit decreet;
4° professionele raadgevers van de betrokkenen, vermeld in paragraaf 6, 1°, of van de OVAM of andere belanghebbenden;
5° bodemsaneringsdeskundigen, het Fonds, vermeld in artikel 82bis, 2°, of de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II;
6° derden wanneer de OVAM of de Vlaamse Regering een verplichting heeft om de persoonsgegevens te verstrekken;
7° de Vlaamse Milieumaatschappij;
8° het Departement Omgeving van de Vlaamse overheid;
9° het Departement Mobiliteit en Openbare Werken van de Vlaamse overheid;
10° de overheidsdiensten aan wie de OVAM of de Vlaamse Regering gegevens verstrekt in het kader van haar bevoegdheden.
```

### flemish-soil-decree-2006 p-c8be7638ee59ce44ecbdb628 (cited)

```text
§7. De persoonsgegevens worden bewaard tot maximaal 10 jaar na de afhandeling van het dossier of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
In afwijking van het eerste lid worden de gegevens van het grondeninformatieregister, vermeld in artikel 5, §1, bewaard zolang de decretale taak duurt.
```

### flemish-soil-decree-2006 p-951d4e895821464fccfa67ab (context)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de bodemsaneringsdeskundige in het kader van dit decreet en de uitvoeringsbesluiten ervan, en in het kader van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de uitvoeringsbesluiten ervan.
De bodemsaneringsdeskundige treedt op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door de bodemsaneringsdeskundige zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

## lk-0b160003-b110-4e16-8016-0000000052ea

- inputSha256: `4c20dde3e92250c76844cfc31d060cf558ac03573decaadbc1e976fb8f6b8992`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-0000000052ea",
 "kind": "deadline",
 "title": "Soil remediation expert personal data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-c0f48091c372d35699b337af",
   "versionId": "1548634",
   "versionStart": "2026-08-20",
   "versionEnd": "",
   "quote": "§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de bodemsaneringsdeskundige, vermeld in paragraaf 2, of tot maximaal 1 jaar na het verstrijken van de toepasselijke ver- jaringstermijnen als die termijnen langer zijn."
  }
 ],
 "actor": {
  "text": "Soil remediation expert",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May retain personal data at most ten years after paragraph 2 work ends or one year after applicable limitation periods expire if longer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 174quater (Codex version 1548634; publisher start 2026-08-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-b93c3cc6b6d29eba36901813 (context)

```text
§5. De bodemsaneringsdeskundige kan de persoonsgegevens, vermeld in paragraaf 1, verstrekken aan:
1° de OVAM;
2° derden als de bodemsaneringsdeskundige een wettelijke of decretale verplichting heeft om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-c0f48091c372d35699b337af (cited)

```text
§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de bodemsaneringsdeskundige, vermeld in paragraaf 2, of tot maximaal 1 jaar na het verstrijken van de toepasselijke ver- jaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-65932e48a1ab600a0e08cd65 (context)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, in het kader van dit decreet en de uitvoeringsbesluiten ervan.
De organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

## lk-0b160003-b110-4e16-8016-000000005346

- inputSha256: `e952c4f8cc409c649d8a5fea1abb3eadbb4c8f5efe7494478dc44650d382c941`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-b110-4e16-8016-000000005346",
 "kind": "deadline",
 "title": "Recognized soil organization personal data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-99e259364e287a571dcfece9",
   "versionId": "1548635",
   "versionStart": "2026-08-20",
   "versionEnd": "",
   "quote": "§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn."
  }
 ],
 "actor": {
  "text": "Organizations under cited title III chapter XIII section II",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May retain personal data at most ten years after work ends or one year after applicable limitation periods expire if longer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 174quinquies (Codex version 1548635; publisher start 2026-08-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-e7ed922426d4d04a81d6debc (context)

```text
§5. De organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, kunnen de persoonsgegevens, vermeld in paragraaf 3, verstrekken aan:
1° de OVAM;
2° derden als de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, een wettelijke of decretale verplichting hebben om de persoonsgegevens te verstrekken.
```

### flemish-soil-decree-2006 p-99e259364e287a571dcfece9 (cited)

```text
§6. De persoonsgegevens kunnen worden bewaard tot maximaal 10 jaar na de beëindiging van de werkzaamheden van de organisaties, vermeld in titel III, hoofdstuk XIII, afdeling II, of tot maximaal 1 jaar na het verstrijken van de toepasselijke verjaringstermijnen als die termijnen langer zijn.
```

### flemish-soil-decree-2006 p-a193f828e9cfdf7050d7f61b (context)

```text
§ 1. De erkende organisaties, vermeld in artikel 95, treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor de doeleinden, vermeld in paragraaf 2.
De verwerkingen door de erkende organisaties, vermeld in artikel 95, zijn noodzakelijk om de taken van algemeen belang te vervullen overeenkomstig artikel 6, lid 1, e), van de algemene verordening gegevensbescherming.
```

## lk-0caf2eab-46d3-4e71-bff6-b34cd0dce7bb

- inputSha256: `19247e89011cff1e673123dbb9566aae75fb3731ac9281bca35160cc48f36920`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0caf2eab-46d3-4e71-bff6-b34cd0dce7bb",
 "kind": "obligation",
 "title": "Designated waterbed investigation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-e4ae794f5db6c5d9d931cb9b",
   "versionId": "1083103",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "§ 1. De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren."
  }
 ],
 "actor": {
  "text": "Waterbed manager",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "For waterbeds designated by Flemish Government carry out investigation on own initiative and at own cost within government-set period; another person may also undertake investigation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 124. (Codex version 1083103; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-d9c7daf7a5710d6d64bb7bd2 (context)

```text
Afstand van het eigendomsrecht of van de andere zakelijke rechten, vermeld in artikel 2, 18°, ontslaat de houder van het zakelijk recht niet van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die op hem rusten krachtens de bepalingen van dit decreet.
```

### flemish-soil-decree-2006 p-e4ae794f5db6c5d9d931cb9b (cited)

```text
§ 1. De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
```

### flemish-soil-decree-2006 p-22d069a8d846f4560aca6038 (context)

```text
§ 2. Een waterbodemonderzoek kan worden uitgevoerd door een andere persoon dan de beheerder van de waterbodem.
```

## lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502

- inputSha256: `87f27da1b895fa452da23cd7067854ceedccef69ca87cb6e9040d40178db38bc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502",
 "kind": "reference",
 "title": "Mixed soil contamination governing regime",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-bcb362d4612071d6ae150623",
   "versionId": "1248593",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-bcb362d4612071d6ae150623",
   "versionId": "1248593",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing."
  }
 ],
 "actor": {
  "text": "OVAM",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "If historical portion is greater or equal to newer portion apply historical contamination provisions exclusively; check full article for other allocation.",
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
  "Draft reading of archived Article 27. (Codex version 1248593; publisher start 2015-01-01T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (context)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (cited)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-bacf8683910d5749eca62bf4 (context)

```text
De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.
Onder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging.
```

## lk-101b714a-cc72-4ae3-836a-5bd982212da1

- inputSha256: `fcfe873d99c9a220a117f17b5ebe640dbd817f4a2021d4e657d3318a44a1412d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-101b714a-cc72-4ae3-836a-5bd982212da1",
 "kind": "reference",
 "title": "Soil administrative appeal scope of review",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-ee692fe745af6021a41f48ef",
   "versionId": "1548630",
   "versionStart": "2026-08-20",
   "versionEnd": "2999-12-31",
   "quote": "§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."
  }
 ],
 "actor": {
  "text": "Appellant under article 153",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Full appeal concerns designation or exemption of responsible person except OVAM expert decisions; other cases involve marginal review for manifest unreasonableness.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 155. (Codex version 1548630; publisher start 2026-08-20T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

## lk-216b9f11-c8db-4eb8-912f-dafcb32d8c64

- inputSha256: `32ddcedf410229aabbdf2066ab0738cc5382395ed923fb722c2c0f17f73aaf15`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-216b9f11-c8db-4eb8-912f-dafcb32d8c64",
 "kind": "exception",
 "title": "Transfer of remediation obligation to recognized organization",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b7dee78342a150a7d160f838",
   "versionId": "1329965",
   "versionStart": "2018-02-12",
   "versionEnd": "",
   "quote": "§ 1. De persoon, vermeld in artikel 11 of 22, die saneringsplichtig is voor bodemverontreiniging die het gevolg is van een activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, kan minstens voor de historische bodemverontreiniging die veroorzaakt is door die activiteit, de verplichting tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan die erkende bodemsaneringsorganisatie overdragen, op voorwaarde dat hij hiervoor met die erkende bodemsaneringsorganisatie een overeenkomst sluit, volgens de voorwaarden die de Vlaamse Regering vaststelt. Door die overeenkomst komt de plicht tot beschrijvend bodemonderzoek of bodemsanering voor de bodemverontreiniging zoals vervat in de overeenkomst te liggen bij de erkende bodemsaneringsorganisatie. In geval van beëindiging van de overeenkomst keert de plicht tot beschrijvend bodemonderzoek of bodemsanering terug."
  }
 ],
 "actor": {
  "text": "Responsible person under article 11 or 22",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May transfer at least historic contamination investigation or remediation obligation from covered activity to recognized remediation organization under agreement satisfying government conditions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 97. (Codex version 1329965; publisher start 2018-02-12T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-18b08dfce1907daa969b7dbc (context)

```text
Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht :
1° het opmaken van een algemeen bodempreventieplan;
2° het stimuleren en optimaliseren van onderzoeks-en saneringsconcepten;
3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, § 1.
```

### flemish-soil-decree-2006 p-b7dee78342a150a7d160f838 (cited)

```text
§ 1. De persoon, vermeld in artikel 11 of 22, die saneringsplichtig is voor bodemverontreiniging die het gevolg is van een activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, kan minstens voor de historische bodemverontreiniging die veroorzaakt is door die activiteit, de verplichting tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan die erkende bodemsaneringsorganisatie overdragen, op voorwaarde dat hij hiervoor met die erkende bodemsaneringsorganisatie een overeenkomst sluit, volgens de voorwaarden die de Vlaamse Regering vaststelt. Door die overeenkomst komt de plicht tot beschrijvend bodemonderzoek of bodemsanering voor de bodemverontreiniging zoals vervat in de overeenkomst te liggen bij de erkende bodemsaneringsorganisatie. In geval van beëindiging van de overeenkomst keert de plicht tot beschrijvend bodemonderzoek of bodemsanering terug.
Een persoon die overeenkomstig de bepalingen van artikel 92 als saneringswillige wenst over te gaan tot beschrijvend bodemonderzoek of bodemsanering, kan dit engagement tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering aan de erkende bodemsaneringsorganisatie overdragen, op voorwaarde dat hij hiervoor een overeenkomst sluit met die erkende bodemsaneringsorganisatie, volgens de voorwaarden die de Vlaamse Regering vaststelt.
De Vlaamse Regering kan een termijn bepalen waarin de overeenkomsten, vermeld in het eerste en het tweede lid, moeten worden gesloten.
```

### flemish-soil-decree-2006 p-53e6c903270f6ba36db6b2ec (context)

```text
§ 2. De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform § 1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig § 1. De Vlaamse Regering kan de nadere regels vaststellen met betrekking tot de verplichte inhoud en de goedkeuringsprocedure van het saneringsprogramma.
```

## lk-2343e65a-b31d-4681-ba68-d53355eeef30

- inputSha256: `1f5444d5f89c0cd60d48300049e72c4ee0cd7a4245b41f08c76dfbde496f27c1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2343e65a-b31d-4681-ba68-d53355eeef30",
 "kind": "obligation",
 "title": "Mixed soil contamination historical and new allocation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-9d20fa8782c8bd5c6a173584",
   "versionId": "1248593",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-9d20fa8782c8bd5c6a173584",
   "versionId": "1248593",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."
  }
 ],
 "actor": {
  "text": "Soil remediation expert and OVAM",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Expert reasonably allocates contamination to before 29 October 1995 and after 28 October 1995; OVAM decides on reasoned report and interested persons may appeal.",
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
  "Draft reading of archived Article 27. (Codex version 1248593; publisher start 2015-01-01T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-d39862839ecea9f602fc9987 (context)

```text
...
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (cited)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (context)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

## lk-2866505c-373e-4eeb-8f3c-fca2c20b572a

- inputSha256: `a19369bd6a4d52954bb4b52736d0d823418a5dfe5b9098055cc191987098c4a3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2866505c-373e-4eeb-8f3c-fca2c20b572a",
 "kind": "reference",
 "title": "Flemish Government site designation and derogation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-ea7c1ab433fc8f6b0b2ad8c5",
   "versionId": "1248666",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "§ 2. De Vlaamse Regering kan een site vaststellen op basis van andere factoren dan bodemverontreiniging of potentiële bodemverontreiniging, na advies van de OVAM over de bodemverontreiniging of potentiële bodemverontreiniging. Bij die vaststelling kan een potentiële nabestemming gevoegd zijn en ze wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-ea7c1ab433fc8f6b0b2ad8c5",
   "versionId": "1248666",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "In de vaststelling, vermeld in het eerste lid, kan de Vlaamse Regering afwijken van de regeling, vastgesteld krachtens artikel 138. In dat geval kan de Vlaamse Regering bepalen dat artikel 141 niet van toepassing is op de site."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "May designate site on other factors following OVAM advice on contamination, publish extract and derogate from article 138 implementing regime.",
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
  "Draft reading of archived Article 140. (Codex version 1248666; publisher start 2015-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-826913472e6f9978d714cb7c (context)

```text
§ 1. De OVAM kan een site vaststellen op basis van bodemverontreiniging of potentiële bodemverontreiniging. Die vaststelling wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-soil-decree-2006 p-ea7c1ab433fc8f6b0b2ad8c5 (cited)

```text
§ 2. De Vlaamse Regering kan een site vaststellen op basis van andere factoren dan bodemverontreiniging of potentiële bodemverontreiniging, na advies van de OVAM over de bodemverontreiniging of potentiële bodemverontreiniging. Bij die vaststelling kan een potentiële nabestemming gevoegd zijn en ze wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
In de vaststelling, vermeld in het eerste lid, kan de Vlaamse Regering afwijken van de regeling, vastgesteld krachtens artikel 138. In dat geval kan de Vlaamse Regering bepalen dat artikel 141 niet van toepassing is op de site.
```

### flemish-soil-decree-2006 p-e534a73a551ea978e1634366 (context)

```text
De vaststelling als site heeft van rechtswege tot gevolg dat de OVAM een siteonderzoek uitvoert.
Met behoud van de toepassing van het eerste lid kan een andere persoon dan de OVAM beslissen om het siteonderzoek vrijwillig uit te voeren.
Het siteonderzoek wordt uitgevoerd binnen de termijn die in het sitebesluit is vastgelegd.
```

## lk-2cae53a1-2916-4255-b7c3-27f0249fe348

- inputSha256: `7ddc46b61f8ec35ee17eadddd69ea9a78000e223299b0d8ff9e91eebc0be3c2f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2cae53a1-2916-4255-b7c3-27f0249fe348",
 "kind": "exception",
 "title": "Heating oil tank contamination special procedure",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-db7e0e4a2354de8ca182a79a",
   "versionId": "1368943",
   "versionStart": "2019-04-07",
   "versionEnd": "",
   "quote": "De bodemverontreiniging, vermeld in artikel 82ter, wordt behandeld conform de procedure, vermeld in artikel 82quinquies tot en met 82decies. Als die procedure wordt gevolgd, zijn artikel 9, § 2 tot en met § 4, en artikel 19 niet van toepassing."
  }
 ],
 "actor": {
  "text": "Person handling contamination under article 82ter",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Follow articles 82quinquies through 82decies; if that procedure is followed article 9 paragraphs 2–4 and article 19 do not apply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 82quater. (Codex version 1368943; publisher start 2019-04-07T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-4178dc85b1f1addb25eeefc2 (context)

```text
De bepalingen van deze afdeling zijn alleen van toepassing op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-db7e0e4a2354de8ca182a79a (cited)

```text
De bodemverontreiniging, vermeld in artikel 82ter, wordt behandeld conform de procedure, vermeld in artikel 82quinquies tot en met 82decies. Als die procedure wordt gevolgd, zijn artikel 9, § 2 tot en met § 4, en artikel 19 niet van toepassing.
```

### flemish-soil-decree-2006 p-38afe03527504390fc5d4617 (context)

```text
§ 1. Een gasolietankgerelateerd bodemonderzoek wordt uitgevoerd en het verslag ervan bezorgd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan een dergelijke standaardprocedure wordt het gasolietankgerelateerde bodemonderzoek uitgevoerd volgens een code van goede praktijk.
```

