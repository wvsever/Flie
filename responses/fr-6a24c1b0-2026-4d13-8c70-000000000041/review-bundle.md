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
  "seconds": 16.0,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 }
]
```

## lk-172709be-0dd8-4438-a9f1-5e76e73dce22

- inputSha256: `b6d6c8e00afc9c51d6da3a829e14e8a64bd27725e783c4c3ff028f2c4c4750eb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-172709be-0dd8-4438-a9f1-5e76e73dce22",
 "kind": "reference",
 "title": "Book 7: judicial termination of sequestration",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-d27fa1d8533d104492d82cbb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De rechter kan het sekwester op vordering van elke belanghebbende be�indigen. Hij bepaalt aan wie het goed moet worden overhandigd."
  }
 ],
 "actor": {
  "text": "Judge on application by an interested party.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May end sequestration and determine to whom the property must be handed over.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Book 7 enactment: verify commencement, transitional rules and current text before applying.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.",
  "Replacement characters reflect the canonical extraction; inspect the readable archive before review."
 ]
}
```

### civil-code-book-7-act-2026 p-60121aaf059fd7c3113c2539 (context)

```text
Art. 7.7.7. Kosten
De rechter bepaalt welke partij de kosten en het loon van de sekwester draagt en, desgevallend, zij die ze voorschiet.
```

### civil-code-book-7-act-2026 p-d27fa1d8533d104492d82cbb (cited)

```text
Art. 7.7.8. Tenietgaan
De rechter kan het sekwester op vordering van elke belanghebbende be�indigen. Hij bepaalt aan wie het goed moet worden overhandigd.
Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen. Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast.
Ondertitel 2. Dading
```

### civil-code-book-7-act-2026 p-08a4d86b6805754460f6547b (context)

```text
Art. 7.7.9. Definitie
Dading is een contract waarbij de partijen, door wederzijdse toegevingen, een geschil be�indigen of vermijden.
```

## lk-1a0e6b24-778e-44cf-8bc0-aad162799b18

- inputSha256: `280669e07195d7563e5af0d79fcc13a1476b9d8f01bb2e92fb72d8d7f7c32058`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1a0e6b24-778e-44cf-8bc0-aad162799b18",
 "kind": "deadline",
 "title": "Book 7: hotel guest damage notification",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-bdf044f7ab7e59dc5b980492",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-bdf044f7ab7e59dc5b980492",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen."
  }
 ],
 "actor": {
  "text": "Hotel guest.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify damage; failure to notify immediately entails loss of the specified right to hold the hotelkeeper liable.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Damage caused by attributable non-performance of hotelkeeper or auxiliaries.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "Immediately upon becoming aware of damage.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Book 7 enactment: verify commencement, transitional rules, applicable contractual regime, current legislation and interpretation before applying. No present applicability is inferred.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### civil-code-book-7-act-2026 p-b5eb8640b8bd10de19b9e754 (context)

```text
Art. 7.4.51. Verpakking
De hotelhouder kan verlangen dat de hem door de hotelgast toevertrouwde zaken in een afgesloten of verzegelde verpakking zijn opgeborgen.
```

### civil-code-book-7-act-2026 p-bdf044f7ab7e59dc5b980492 (cited)

```text
Art. 7.4.52. Kennisgevingstermijn
De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft.
Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen.
```

### civil-code-book-7-act-2026 p-d1d700e7bfe239958ba97678 (context)

```text
Art. 7.4.53. Uitsluitingen
De artikelen 7.4.47 tot 7.4.52 zijn niet van toepassing op:
1� voertuigen en de zaken die tot hun lading behoren en ter plaatse zijn achtergelaten; en
2� levende dieren.
```

## lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9

- inputSha256: `18ca821171cc7932aa7fbe8133a5d6756d448ef5efe1b24a253aceef2fa3656f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9",
 "kind": "financial",
 "title": "Book 7 digital-product refunds after dissolution",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57."
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken."
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderneming rekent de consument voor die terugbetaling geen enkele kost aan."
  },
  {
   "id": "e5",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden."
  }
 ],
 "actor": {
  "text": "Undertaking supplying a covered digital product to a consumer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.59 provides repayment of amounts received after dissolution, with proportional treatment of paid periods where the product had been conforming. Required refunds must be made without delay and within 14 days of notice of the consumer's decision invoking article 7.2.57, without fees and ordinarily using the same payment method.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "For qualifying partially conforming paid continuous contracts, refund the nonconforming period and prepaid remaining period rather than all payments.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.",
  "Distinguish dissolution from ordinary cancellation. The exact statutory trigger and B2C scope require review.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-e267b33b237d4a2f27e05cb0 (context)

```text
Art. 7.2.58. Subsidiaire sancties bij een huisdier
� 1. Onverminderd de toepassing van artikel 7.2.57, maakt de consument bij een conformiteitsgebrek van een huisdier aanspraak op prijsvermindering of ontbinding als:
1� uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat het huisdier niet zal genezen of niet zonder ernstige overlast voor het huisdier of voor de consument zal worden vervangen;
2� het huisdier als gevolg van een conformiteitsgebrek is overleden; of
3� de kostprijs om het huisdier te genezen, hoger is dan de wettelijke beperking in artikel 7.2.56, � 1.
� 2. De consument is niet gehouden het huisdier terug te bezorgen aan de onderneming als het door een conformiteitsgebrek overleden is. In dit geval betaalt de onderneming de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de onderneming aansprakelijk is. De consument die zich op deze paragraaf wil beroepen, stelt de onderneming vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke deskundige die hij met de autopsie wil belasten.
```

### civil-code-book-7-act-2026 p-6d4cf7182e8a0e67d6a90262 (cited)

```text
Art. 7.2.59. Subsidiaire sancties bij een digitaal product
� 1. Na de ontbinding ziet de consument af van het gebruik van het digitale product en van de terbeschikkingstelling daarvan aan derden.
� 2. Als de digitale inhoud op een materi�le gegevensdrager werd geleverd, geeft de consument deze op verzoek en op kosten van de onderneming onverwijld terug. Als de onderneming besluit om teruggave van de materi�le gegevensdrager te verzoeken, moet zij haar verzoek binnen 14 dagen indienen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om te ontbinden.
� 3. De consument is niet gehouden te betalen voor het gebruik of genot van het digitale product in de periode voorafgaand aan de ontbinding waarin het digitale product niet conform was.
� 4. Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug.
In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode v��r de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden.
De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57.
De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken.
De onderneming rekent de consument voor die terugbetaling geen enkele kost aan.
� 5. De onderneming kan elk verder gebruik van het digitale product door de consument beletten, met name door het digitale product voor de consument ontoegankelijk te maken of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd de rechten van de consument met betrekking tot de persoonsgegevens.
De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecre�erd bij het gebruik van het geleverde digitale product, behalve als die inhoud:
1� geen nut heeft buiten de context van het geleverde digitale product;
2� alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
Behalve in de situaties bedoeld in het tweede lid, 1� tot 3�, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd.
De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming.
```

### civil-code-book-7-act-2026 p-cced0ed69bf11b4cf7fdee4b (context)

```text
Art. 7.2.60. Buitengerechtelijke inwerkingstelling van sancties
De sancties bepaald in de artikelen 7.2.54 tot 7.2.59 kunnen buitengerechtelijk in werking worden gesteld door middel van een schriftelijke kennisgeving op risico van de consument.
```

## lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a

- inputSha256: `05c50974c414069e1c09b0515197ebb3ac4763a1a4389807ee9c1bd7346e7d65`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a",
 "kind": "exception",
 "title": "Book 7 conditional free and open-source software exclusion",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-91183db713c34dbf3392c9a9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:"
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-91183db713c34dbf3392c9a9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;"
  }
 ],
 "actor": {
  "text": "Undertaking supplying software to a consumer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.40 excludes qualifying free/open-licensed software from the digital-product contract rules only under the stated price and personal-data conditions.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Free and open licence, no consumer price and personal data processed only for the specified security, compatibility or interoperability purposes.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-a0bff649abcccae705c8ef04f7f374d5. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50. Archived Justel text lists subsequent amendments; verify current consolidated and authentic texts.",
  "Not a general exemption from consumer law, GDPR, paid hosting/support or other obligations. Verify the actual service and data uses; no automatic applicability to Flie.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-a5640cb7f37f664b9a0f6970 (context)

```text
Art. 7.2.39. Toepassingsgebied
� 1. Deze afdeling is van toepassing op:
1� de verkoop van een consumptiegoed door een onderneming aan een consument;
2� de verkoop van een huisdier door een onderneming aan een consument; en
3� het contract tot levering van een digitaal product door een onderneming aan een consument.
� 2. De bepalingen van deze afdeling met betrekking tot de verkoop van een consumptiegoed zijn ook van toepassing op:
1� de levering van een te vervaardigen of voort te brengen consumptiegoed al dan niet volgens de specificaties van degene die ze bestelt; en
2� de levering van een digitaal product dat is ge�ntegreerd in of onderling verbonden is met een goed met digitale elementen, en dat wordt meegeleverd met dit goed met digitale elementen op grond van een koopcontract, ongeacht of het digitaal product wordt geleverd door de onderneming of een derde.
Bij twijfel of de levering van een verwerkt of het onderling verbonden digitaal product deel uitmaakt van het koopcontract, wordt het digitale product vermoed onder het koopcontract te vallen.
� 3. De regels van deze afdeling met betrekking tot de levering van een digitaal product zijn ook van toepassing op de verkoop van een materi�le gegevensdrager die uitsluitend dient als drager van digitale inhoud.
� 4. Wanneer een contract zowel de levering van een digitaal product als elementen van andere diensten of goederen omvat, zijn de regels van deze afdeling met betrekking tot digitale producten alleen van toepassing op de elementen van het contract die betrekking hebben op het digitaal product.
� 5. Deze afdeling is van toepassing gedurende de vrijwaringstermijnen bepaald in artikel 7.2.50.
Na het verstrijken van de vrijwaringstermijnen bepaald in artikel 7.2.50, behoudt de consument zijn rechten tegenover de onderneming op basis van de gemeenrechtelijke vrijwaring voor conformiteit bedoeld in de artikelen 7.2.30 tot 7.2.37, onverminderd een eventuele commerci�le garantie als bedoeld in de artikelen 7.2.63 tot 7.2.69.
```

### civil-code-book-7-act-2026 p-91183db713c34dbf3392c9a9 (cited)

```text
Art. 7.2.40. Uitsluitingen eigen aan de levering van een digitaal product
De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:
1� het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;
2� elektronische communicatiediensten, met uitzondering van nummeronafhankelijke interpersoonlijke communicatiediensten als bedoeld in artikel 2, 5/4�, van de wet van 13 juni 2005 betreffende de elektronische communicatie;
3� gezondheidsdiensten die gezondheidswerkers aan pati�nten verstrekken om de gezondheidstoestand van deze laatsten te beoordelen, te behouden of te herstellen, waaronder het voorschrijven, het verstrekken en het leveren van geneesmiddelen en medische hulpmiddelen;
4� kansspelen in de zin van artikel 2, eerste lid, 1�, van de wet van 7 mei 1999 op de kansspelen, de weddenschappen, de kansspelinrichtingen en de bescherming van de spelers die elektronisch worden aangeboden of met andere communicatietechnologie�n en op individueel verzoek van een afnemer van zulke diensten;
5� financi�le diensten als bedoeld in artikel I.8, 18�, van het Wetboek van economisch recht;
6� software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;
7� de levering van digitale inhoud waarbij de digitale inhoud aan het grote publiek beschikbaar wordt gesteld op een andere wijze dan via het overbrengen van signalen als onderdeel van een optreden of evenement, zoals digitale filmvertoningen; en
8� de levering van digitale inhoud door overheidsorganen overeenkomstig de wet van 4 mei 2016 inzake open data en het hergebruik van overheidsinformatie.
```

### civil-code-book-7-act-2026 p-c828c2b1535ab4194a1e0fea (context)

```text
Art. 7.2.41. Statuut
Deze afdeling is van dwingend recht ten voordele van de consument.
Onderafdeling 2. Conformiteitsbegrip
```

## lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7

- inputSha256: `647667927046a2bf97b579b838cfa5229f3faebdc0f57e52a779ce329ba34191`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7",
 "kind": "obligation",
 "title": "Book 7 digital-product changes beyond conformity maintenance",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-40c9d47f5349a42df7fb80f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het contract staat dergelijke wijzigingen toe en geeft er een gegronde reden voor;"
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-40c9d47f5349a42df7fb80f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dergelijke wijzigingen worden aangebracht zonder extra kosten voor de consument;"
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-40c9d47f5349a42df7fb80f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de consument is op duidelijke en begrijpelijke wijze van de wijziging in kennis gesteld;"
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-40c9d47f5349a42df7fb80f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de consument wordt in de gevallen bedoeld in paragraaf 2 binnen een redelijke termijn van tevoren op een duurzame gegevensdrager in kennis gesteld van de kenmerken en het tijdstip van de wijziging, en van zijn ontbindingsrecht overeenkomstig paragraaf 2 of van de mogelijkheid tot behoud van het digitale product zonder wijziging overeenkomstig paragraaf 4."
  },
  {
   "id": "e5",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-40c9d47f5349a42df7fb80f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat."
  }
 ],
 "actor": {
  "text": "Undertaking supplying a digital product to a consumer for an agreed period.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.62 permits changes beyond maintaining conformity only if contractually permitted with valid reason, no extra costs, clear notice and applicable advance durable-medium information.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Specified bundled communications offerings excluded.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50; verify authentic current text and transition.",
  "Check article 7.2.40 scope exclusions and article 7.2.62(2–4) on termination and retaining the conforming unchanged product. No automatic application to Flie.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-0d8a5a7fd073816c3f34ca80 (context)

```text
Art. 7.2.61. Verhaal
Als de onderneming tegenover de consument aansprakelijk is wegens een conformiteitsgebrek dat toe te schrijven is aan een persoon in een eerdere schakel van de contractketen die tot de contractsluiting geleid heeft, kan de onderneming tegen deze persoon verhaal nemen op grond van diens contractuele aansprakelijkheid met betrekking tot het consumptiegoed, huisdier of digitale product, zonder dat een contractueel beding dat die aansprakelijkheid beperkt of opheft, haar kan worden tegengeworpen.
Onderafdeling 5. Wijziging van een digitaal product
```

### civil-code-book-7-act-2026 p-40c9d47f5349a42df7fb80f4 (cited)

```text
Art. 7.2.62. Wijziging van een digitaal product
� 1. Wanneer het contract bepaalt dat het digitale product geleverd of beschikbaar wordt gesteld aan de consument gedurende een bepaalde periode, kan de onderneming het digitale product maar onderwerpen aan wijzigingen die verder gaan dan wat nodig is om de conformiteit van het digitale product overeenkomstig de artikelen 7.2.42 tot 7.2.49 te handhaven, als aan de volgende voorwaarden is voldaan:
1� het contract staat dergelijke wijzigingen toe en geeft er een gegronde reden voor;
2� dergelijke wijzigingen worden aangebracht zonder extra kosten voor de consument;
3� de consument is op duidelijke en begrijpelijke wijze van de wijziging in kennis gesteld; en
4� de consument wordt in de gevallen bedoeld in paragraaf 2 binnen een redelijke termijn van tevoren op een duurzame gegevensdrager in kennis gesteld van de kenmerken en het tijdstip van de wijziging, en van zijn ontbindingsrecht overeenkomstig paragraaf 2 of van de mogelijkheid tot behoud van het digitale product zonder wijziging overeenkomstig paragraaf 4.
� 2. De consument heeft het recht het contract te ontbinden als de wijziging negatieve gevolgen heeft voor zijn toegang of het gebruik van het digitale product, tenzij die negatieve gevolgen onvoldoende ernstig zijn. In dat geval heeft hij het recht het contract kosteloos en binnen dertig dagen vanaf ontvangst van de informatie, of vanaf het tijdstip waarop de ondernemer het digitale product heeft gewijzigd, als dat later is, te ontbinden.
� 3. Als de consument het contract ontbindt overeenkomstig paragraaf 2, is artikel 7.2.59 van overeenkomstige toepassing.
� 4. De paragrafen 2 en 3 zijn niet van toepassing als de onderneming de consument de mogelijkheid heeft geboden om zonder extra kosten het digitale product zonder de wijziging te behouden, en het digitale product conform blijft.
� 5. Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat.
Onderafdeling 6. Commerci�le garantie
```

### civil-code-book-7-act-2026 p-599039b70c357e263520644f (context)

```text
Art. 7.2.63. Definitie
Een commerci�le garantie is iedere verbintenis van de onderneming met inbegrip van een producent, hierna de garant genoemd, om boven wat hij wettelijk verplicht is vanuit de conformiteitsgarantie, aan de consument de prijs terug te betalen of het goed op enigerlei wijze te vervangen, te herstellen of te onderhouden als het niet voldoet aan de specificaties of aan andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de reclame ten tijde van of v��r de contractsluiting.
```

## lk-98f04a28-a263-43c6-9a57-8a463f6159c2

- inputSha256: `fb4ddaaa3749f970640f037d3b6306a1f6170070ac280624084bb79a0bbbb744`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-98f04a28-a263-43c6-9a57-8a463f6159c2",
 "kind": "deadline",
 "title": "Public procurement, yearly reporting of low-value contracts per supplier (Public Procurement Act of 17 June 2016, art. 165 § 2, from 1 January 2025): by 15 February each year every contracting authority or entity reports to the federal contact point the total value of low-value contracts concluded in the previous year, split per beneficiary enterprise (identified for Belgian enterprises by their enterprise number in the Crossroads Bank for Enterprises) and by works, supplies or services, using the federal electronic form; contracts awarded below EUR 3,000 are excluded and compliance indicators are published per authority",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163"
  },
  {
   "id": "e2",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten."
  },
  {
   "id": "e3",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen."
  },
  {
   "id": "e4",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro."
  },
  {
   "id": "e5",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder."
  },
  {
   "id": "e6",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>"
  },
  {
   "id": "e7",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zij maken hiervoor gebruik van het elektronisch formulier"
  }
 ],
 "actor": {
  "text": "Every contracting authority or entity (aanbesteder) that concluded low-value contracts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Reports the total value of low-value contracts of the previous year, split per beneficiary enterprise and by works, supplies or services, using the federal electronic form.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Compliance indicators are published per authority on an electronic platform.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Contracts with an award amount below EUR 3,000 are not covered.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "By 15 February of each year, for contracts concluded in the previous year; paragraph in force from 1 January 2025.",
   "evidenceIds": [
    "e1",
    "e6"
   ]
  }
 ],
 "quantities": [
  {
   "text": "EUR 3,000 award amount floor.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-81c1ec0e2346e387bee68c82ddccba4a (public-procurement-act-2016). Assigned passages p-4d33ff4369b92fe151669e06.",
  "Source: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (Wet inzake overheidsopdrachten), text updated to 16 February 2026. On 9 December 2026 Justel served this text byte-identical to the archived copy (still 'updated to 16 February 2026', last consolidated amending act 2026-02-10/01). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette.",
  "Encoding: the Justel copy is ISO-8859-1 and the index reads it as UTF-8, so '§', '°' and accented letters appear as '�' in the extracted text. Quotes are exact substrings of the extracted text; where wording with such characters matters, it is given here from the original read as ISO-8859-1.",
  "Art. 165 is in title 4 and covers title 2 and title 3 buyers. The duty is the buyer's; contractors only appear in the data under their enterprise number. Combinations of operators that cannot be split are reported separately (second paragraph, not quoted).",
  "For Flie: no duty for the company; the public buyer's reports may later be compared with the company's own records of small public jobs, which is the office's affair.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### public-procurement-act-2016 p-9bee65ebdc82a292a5ee8ae0 (context)

```text
4� in voorkomend geval, de redenen voor het gebruik van niet-elektronische communicatiemiddelen bij het indienen van offertes;
5� in voorkomend geval, de in artikel 52, � 1, bedoelde passende maatregelen.
Indien de aankondiging van gegunde opdracht, opgesteld overeenkomstig artikel 143 of artikel 160, � 3, de in deze paragraaf vereiste informatie bevat, mogen de aanbestedende entiteiten naar die aankondiging verwijzen.
� 3. De in de paragrafen 1 en 2 bedoelde informatie of de belangrijkste elementen daarvan worden desgevraagd aan het in artikel 163, � 2, bedoelde aanspreekpunt, aan de gemeenschaps- of gewestregeringen of aan de betrokken toezichthoudende instanties bezorgd.
� 4. De aanbesteders documenteren het verloop van alle plaatsingsprocedures, ongeacht of deze al dan niet elektronisch worden verricht. Daartoe zien zij erop toe dat zij voldoende documentatie bijhouden om de besluiten in alle stadia van de plaatsingsprocedures te kunnen motiveren, zoals documentatie over de communicatie met ondernemers en interne beraadslagingen, het opstellen van de opdrachtdocumenten, de eventuele dialoog of onderhandeling, en de selectie en gunning van de opdracht. Deze documentatie wordt ten minste gedurende tien jaar bewaard vanaf de datum van sluiting van de opdracht en in ieder geval tot het einde van de waarborgtermijn, onverminderd het bepaalde in wetten, decreten en ordonnanties inzake archieven.
De onderhavige paragraaf is van toepassing op elke opdracht of raamovereenkomst die onder het toepassingsgebied van titel 2 of 3 valt, ook op de opdrachten waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking. De onderhavige paragraaf is echter niet van toepassing op de in de hoofdstuk 7 van titel 2 of in hoofdstuk 7 van titel 3 bedoelde overheidsopdrachten van beperkte waarde.
Statistische verplichtingen
```

### public-procurement-act-2016 p-4d33ff4369b92fe151669e06 (cited)

```text
Art. 165. � 1. De aanbesteders bezorgen het in artikel 163, � 2, bedoelde aanspreekpunt desgevraagd alle statistische inlichtingen en gegevens die nodig zijn voor het opmaken van statistieken betreffende de overheidsopdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking.
� 2. [1 Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163, � 2, bedoelde aanspreekpunt de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten. De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen. Zij maken hiervoor gebruik van het elektronisch formulier dat met dit oogmerk is ontwikkeld en wordt ter beschikking gesteld door de federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten. De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro.
Indien er meerdere begunstigde ondernemingen zijn ingevolge de tussenkomst van een combinatie van ondernemers en de aanbesteder de totale waarde van de opdracht niet kan opsplitsen per begunstigde onderneming voor de betreffende opdracht, maakt hij hier melding van. Meer bepaald vermeldt de aanbesteder het aantal opdrachten waarvoor het niet mogelijk was de waarde op te splitsen en de totale waarde van deze opdrachten, opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten.
De federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder. De methode om deze indicatoren te ontwikkelen wordt door de Koning bepaald na advies van het Comit� opgericht door artikel 163/1.]1
----------
(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>
Administratieve samenwerking
```

### public-procurement-act-2016 p-27304a211036f3b04282f2a8 (context)

```text
Art. 166. De bevoegde overheden verstrekken, ieder wat hem betreft, de inlichtingen die opgevraagd worden in het kader van het informatiesysteem interne markt, hierna "IMI", ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie, teneinde de informatie uit te wisselen zoals bedoeld in de artikelen 53 tot 55, 67 tot 70, 73, 75, 77 en 84, voor de klassieke sectoren, en in de artikelen 133, 5�, 152 en 153, eerste lid, 3�, gelezen in samenhang met de artikelen 55, 77 en 84, voor de speciale sectoren.
Op vraag van een gemeenschaps- of gewestregering, of van het in artikel 163, � 2, bedoelde aanspreekpunt, verstrekken de aanbesteders de in het eerste lid bedoelde inlichtingen.
TITEL 5. - Slot-, wijzigings-, opheffings- en diverse bepalingen
HOOFDSTUK 1. - Diverse bepalingen
Berekening termijnen
```

## lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352

- inputSha256: `a2ab875c09adc4b6aaeb7e00882c3c60feef2c912d5092e4becf44bdf5d49315`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352",
 "kind": "obligation",
 "title": "Book 7: sequestration handover following attachment release or forced sale",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-d27fa1d8533d104492d82cbb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-d27fa1d8533d104492d82cbb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast."
  }
 ],
 "actor": {
  "text": "Sequestrator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hand over property to the person subject to attachment when the underlying attachment is lifted.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Release of the underlying attachment terminates sequestration by operation of law.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "For forced sale in the context of attachment, follow instructions of the bailiff or notary responsible for the sale.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Book 7 enactment: verify commencement, transitional rules and current text before applying.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### civil-code-book-7-act-2026 p-60121aaf059fd7c3113c2539 (context)

```text
Art. 7.7.7. Kosten
De rechter bepaalt welke partij de kosten en het loon van de sekwester draagt en, desgevallend, zij die ze voorschiet.
```

### civil-code-book-7-act-2026 p-d27fa1d8533d104492d82cbb (cited)

```text
Art. 7.7.8. Tenietgaan
De rechter kan het sekwester op vordering van elke belanghebbende be�indigen. Hij bepaalt aan wie het goed moet worden overhandigd.
Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen. Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast.
Ondertitel 2. Dading
```

### civil-code-book-7-act-2026 p-08a4d86b6805754460f6547b (context)

```text
Art. 7.7.9. Definitie
Dading is een contract waarbij de partijen, door wederzijdse toegevingen, een geschil be�indigen of vermijden.
```

## lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101

- inputSha256: `279f429c444098a178dde1fd01020b0a76b891c3cbf5aeaa16211f239fbf4335`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101",
 "kind": "deadline",
 "title": "Book 7 digital-product defect proof presumption",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode."
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten."
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn."
  }
 ],
 "actor": {
  "text": "Undertaking supplying a digital product to a consumer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.49 presumes a digital defect appearing within one year of delivery existed at delivery for single or separate deliveries; for continuous supply the presumption runs throughout the agreed period.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Presumption does not apply when the undertaking proves technical incompatibility and clear precontractual disclosure.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.",
  "Further cooperation and burden-shifting conditions in the same paragraph must be read in full. Not an entitlement to invasive diagnostics.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-3a3533433baab0ee5b8417ee (context)

```text
Art. 7.2.48. Bewijslast bij een conformiteitsgebrek van een huisdier
Het conformiteitsgebrek bij een huisdier dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, bij de levering te hebben bestaan.
```

### civil-code-book-7-act-2026 p-390e0805b7582151bd7f8986 (cited)

```text
Art. 7.2.49. Bewijslast bij een conformiteitsgebrek van een digitaal product
� 1. Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering.
Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode.
� 2. Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten.
Om na te gaan of de oorzaak van een conformiteitsgebrek van het digitale product toe te schrijven is aan de digitale omgeving van de consument op de tijdstippen bepaald in paragraaf 1, werkt de consument samen met de onderneming, voor zover dit redelijkerwijze mogelijk en noodzakelijk is. De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn. Als de consument verzuimt samen te werken en als de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze van deze vereiste op de hoogte heeft gesteld, draagt de consument de bewijslast van het bestaan van het conformiteitsgebrek op de tijdstippen bepaald in paragraaf 1.
Onderafdeling 3. Termijnen
```

### civil-code-book-7-act-2026 p-2cd9d0ddcc634f5eb610801b (context)

```text
Art. 7.2.50. Vrijwaringstermijnen
� 1. Bij de verkoop van een consumptiegoed door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar te rekenen vanaf de dag van de levering.
Als de consument kiest voor herstelling van een consumptiegoed overeenkomstig artikel 7.2.54, wordt de vrijwaringstermijn in het eerste lid eenmaal met een jaar verlengd.
In het geval van een goed met digitale elementen, wanneer het contract voorziet in continue levering van een digitaal product gedurende een bepaalde periode, is de onderneming ook aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Als het contract voorziet in continue levering gedurende meer dan twee jaar, is de onderneming aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of kenbaar wordt in de periode gedurende welke het digitaal product volgens het contract moet worden geleverd.
In afwijking van het eerste en het derde lid kunnen de onderneming en de consument bij de verkoop van een tweedehands consumptiegoed een kortere termijn overeenkomen zonder dat die korter mag zijn dan een jaar.
� 2. Bij de verkoop van een huisdier door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van een jaar te rekenen vanaf de dag van de levering.
In afwijking van het eerste lid is de termijn twee jaar als de onderneming de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft nageleefd.
� 3. Bij een contract tot levering van een digitaal product door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar vanaf de dag van de levering, wanneer het contract voorziet in een enkele levering of in een reeks afzonderlijke leveringen, of binnen de contractueel bepaalde leveringstermijn, wanneer het contract voorziet in continue levering gedurende een periode.
� 4. De termijnen bedoeld in dit artikel worden geschorst tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van voldoende ernstige onderhandelingen tussen de onderneming en de consument.
```

## lk-f9547b27-8111-4f15-b752-f041d732adba

- inputSha256: `7e0a77714f2ddcb69ec5130d5211e3650ff052e0ef14e313887736da6dd45c2e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f9547b27-8111-4f15-b752-f041d732adba",
 "kind": "amendment",
 "title": "Book 7 enactment: default risk allocation for contributions in ownership",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-9ce86beda78f17f9b5f64360",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom."
  }
 ],
 "actor": {
  "text": "Company receiving a contribution in ownership.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Bears risk of contributed property according to Civil Code article 5.80.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Unless otherwise agreed.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### civil-code-book-7-act-2026 p-d9fb4c78db4e9194bc4c2584 (context)

```text
Art. 20. In artikel 2277 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 21 december 2018, worden de woorden "huren van huizen en pachten van landeigendommen" opgeheven.
Afdeling 3. - Wijzigingen van het Wetboek van vennootschappen en verenigingen
```

### civil-code-book-7-act-2026 p-9ce86beda78f17f9b5f64360 (cited)

```text
Art. 21. In artikel 1:10 van het Wetboek van vennootschappen en verenigingen, gewijzigd bij de wet van 28 april 2022, wordt paragraaf 1 als volgt vervangen:
" � 1. Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom.".
```

### civil-code-book-7-act-2026 p-c4d2c8801e3706b46a720969 (context)

```text
Art. 22. In artikel 5:51, � 1, van hetzelfde Wetboek worden de woorden "de artikelen 1984 tot 2010" vervangen door de woorden "artikel 1.8".
```

## lk-fb78d612-27a7-4af7-adea-575cf340fdf1

- inputSha256: `7f481afb4a426bc9086e3c4adec5c247b7aac1a5d07c9e6bb3300fdcf7b3175f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fb78d612-27a7-4af7-adea-575cf340fdf1",
 "kind": "obligation",
 "title": "Book 7 digital content retrieval after dissolution",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming."
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geen nut heeft buiten de context van het geleverde digitale product;"
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;"
  },
  {
   "id": "e5",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten;"
  }
 ],
 "actor": {
  "text": "Undertaking and consumer following dissolution of a covered digital-product supply contract.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.59 provides retrieval on request of qualifying nonpersonal content supplied or created by the consumer, free of charge within a reasonable time, in a commonly used machine-readable format without barriers.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Specified contextual, activity-only and inseparably aggregated content exceptions apply to retrieval.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.",
  "Not identical to GDPR portability. Jointly generated content has a different continued-use exception; review the full paragraph. Legacy encoding replacement in evidence.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-e267b33b237d4a2f27e05cb0 (context)

```text
Art. 7.2.58. Subsidiaire sancties bij een huisdier
� 1. Onverminderd de toepassing van artikel 7.2.57, maakt de consument bij een conformiteitsgebrek van een huisdier aanspraak op prijsvermindering of ontbinding als:
1� uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat het huisdier niet zal genezen of niet zonder ernstige overlast voor het huisdier of voor de consument zal worden vervangen;
2� het huisdier als gevolg van een conformiteitsgebrek is overleden; of
3� de kostprijs om het huisdier te genezen, hoger is dan de wettelijke beperking in artikel 7.2.56, � 1.
� 2. De consument is niet gehouden het huisdier terug te bezorgen aan de onderneming als het door een conformiteitsgebrek overleden is. In dit geval betaalt de onderneming de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de onderneming aansprakelijk is. De consument die zich op deze paragraaf wil beroepen, stelt de onderneming vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke deskundige die hij met de autopsie wil belasten.
```

### civil-code-book-7-act-2026 p-6d4cf7182e8a0e67d6a90262 (cited)

```text
Art. 7.2.59. Subsidiaire sancties bij een digitaal product
� 1. Na de ontbinding ziet de consument af van het gebruik van het digitale product en van de terbeschikkingstelling daarvan aan derden.
� 2. Als de digitale inhoud op een materi�le gegevensdrager werd geleverd, geeft de consument deze op verzoek en op kosten van de onderneming onverwijld terug. Als de onderneming besluit om teruggave van de materi�le gegevensdrager te verzoeken, moet zij haar verzoek binnen 14 dagen indienen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om te ontbinden.
� 3. De consument is niet gehouden te betalen voor het gebruik of genot van het digitale product in de periode voorafgaand aan de ontbinding waarin het digitale product niet conform was.
� 4. Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug.
In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode v��r de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden.
De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57.
De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken.
De onderneming rekent de consument voor die terugbetaling geen enkele kost aan.
� 5. De onderneming kan elk verder gebruik van het digitale product door de consument beletten, met name door het digitale product voor de consument ontoegankelijk te maken of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd de rechten van de consument met betrekking tot de persoonsgegevens.
De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecre�erd bij het gebruik van het geleverde digitale product, behalve als die inhoud:
1� geen nut heeft buiten de context van het geleverde digitale product;
2� alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
Behalve in de situaties bedoeld in het tweede lid, 1� tot 3�, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd.
De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming.
```

### civil-code-book-7-act-2026 p-cced0ed69bf11b4cf7fdee4b (context)

```text
Art. 7.2.60. Buitengerechtelijke inwerkingstelling van sancties
De sancties bepaald in de artikelen 7.2.54 tot 7.2.59 kunnen buitengerechtelijk in werking worden gesteld door middel van een schriftelijke kennisgeving op risico van de consument.
```

