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
  "seconds": 15.8,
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

## lk-69ff8703-6f35-467e-831f-accd937bb11b

- inputSha256: `49ea35bff308a3d69cf71ac668dbdd0ebe144f8e53b90f0a6f96a4ac1b8399cf`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-69ff8703-6f35-467e-831f-accd937bb11b",
 "kind": "deadline",
 "title": "Surveyor insurance cancellation notice",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-51cb3af4b6e610df2a75dd09",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt."
  }
 ],
 "actor": {
  "text": "Insurance undertaking or surveyor-expert.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify the Federal Council by registered mail before cancellation takes effect and communicate the cancellation date.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At latest fifteen days before cancellation takes effect.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (cited)

```text
Art. 13. � 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie ge�ist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `b7db074843dc6f25f4899ee60a1b262ec185982b0c71bd6f965bc24982d06f9b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0",
 "kind": "deadline",
 "title": "Professional insurance administrative fine procedure decision after prosecution referral",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-64b3d5dff0545d8db522019b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."
  }
 ],
 "actor": {
  "text": "Competent officials under Economic Law Code article XV.60/4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Decide whether to start the administrative fine procedure.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "This is one of the triggers under article 19/2; consult the preceding alternatives.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "If the public prosecutor has made no decision within three months of receiving the infringement report.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition rejected by Fable; no executable rule. Empty claims do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (context)

```text
Art. 19/1. [1 � 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1� de toepassing van de transactieprocedure bedoeld in artikel 19;
2� een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3� een strafrechtelijke vervolging.
� 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 191, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-64b3d5dff0545d8db522019b (cited)

```text
Art. 19/2. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-c2e14b3ace1749ca47ec82f9 (context)

```text
Art. 19/3. [1 Indien het openbaar ministerie afziet van een strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van het Wetboek van strafvordering voor te stellen, bezorgt het een afschrift van de procedurestukken van het aanvullend opsporingsonderzoek aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 193, 002; Inwerkingtreding : 31-03-2024>
```

## lk-84de28ce-e750-4067-979b-662591f31b3c

- inputSha256: `b911992e4bbc44f371d3148789d26f6264b1bbfc273b7ed8e1422feb4baef16b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-84de28ce-e750-4067-979b-662591f31b3c",
 "kind": "obligation",
 "title": "Surveyor service contract council contact information",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-51cb3af4b6e610df2a75dd09",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht."
  }
 ],
 "actor": {
  "text": "Parties preparing a surveyor-expert services agreement.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include contact details for the Federal Council of surveyors-experts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (cited)

```text
Art. 13. � 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie ge�ist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

## lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548

- inputSha256: `6e34e3ab30a689c25098f86a7aab799ef87f127d74f5fbc5f1559ee683199576`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548",
 "kind": "obligation",
 "title": "Professional insurance compensation fund joint contribution obligation",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-7b5a14f1f0db0017e80fc5e4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10."
  }
 ],
 "actor": {
  "text": "Insurers offering the specified operating and construction professional civil liability insurance.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Jointly contribute amounts required for the compensation fund's mission and operating costs for risks priced under article 10.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (context)

```text
Art. 10. � 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
� 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorie�n die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
� 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (cited)

```text
Art. 11. � 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
� 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
� 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
� 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

## lk-ed3839c4-8dd3-45a6-b4f3-534907370e31

- inputSha256: `e34b920f52373c529c4fdbbfd90ad9ebe6f6a0cbfd0d497c991e0741e7dca548`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ed3839c4-8dd3-45a6-b4f3-534907370e31",
 "kind": "financial",
 "title": "Professional insurance architect settlement offer ceiling",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-13ad20cbb7c05652c4593104",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht."
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-13ad20cbb7c05652c4593104",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen."
  }
 ],
 "actor": {
  "text": "Officials appointed by the minister responsible for Economy.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May propose a settlement to the architect under Economic Law Code article XV.61.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Settlement amount cannot exceed maximum criminal fine for the established infringement plus statutory surcharges.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-37159422a96ab75abb419214 (context)

```text
Art. 18. Wanneer zij een inbreuk vaststellen op deze wet of haar uitvoeringsbesluiten, kunnen de in artikel 17, � 1, bedoelde ambtenaren aan de overtreder een waarschuwing richten waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.
```

### construction-liability-insurance-act-2019 p-13ad20cbb7c05652c4593104 (cited)

```text
Art. 19.De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht.
[1 Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
De betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.]1
----------
(1)<W 2024-02-09/19, art. 190, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (context)

```text
Art. 19/1. [1 � 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1� de toepassing van de transactieprocedure bedoeld in artikel 19;
2� een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3� een strafrechtelijke vervolging.
� 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 191, 002; Inwerkingtreding : 31-03-2024>
```

