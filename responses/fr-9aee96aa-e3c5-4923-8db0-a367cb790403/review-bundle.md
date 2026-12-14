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
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 }
]
```

## lk-02aac12d-12e9-43ee-8f26-25f9a8756907

- inputSha256: `11c806e61dc4ff036ea1ad5cc86351193ecf29db51fbbb1a3b5d15ad7053e01c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-02aac12d-12e9-43ee-8f26-25f9a8756907",
 "kind": "financial",
 "title": "Heritage operating subsidy cumulative funding restriction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-8ea11c1604ad00e674658a09",
   "versionId": "1553525",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-8ea11c1604ad00e674658a09",
   "versionId": "1553525",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-8ea11c1604ad00e674658a09",
   "versionId": "1553525",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten."
  }
 ],
 "actor": {
  "text": "Operating subsidy beneficiary under article 10.1.44",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "No double subsidization; combined public funding for same activities cannot exceed demonstrated costs; reduce subsidy if cap exceeded and do not cumulate heritage decree premiums, subsidies and fiscal advantages for identical activities, works or services.",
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
  "Draft reading of archived Article 10.1.50. (Codex version 1553525; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (cited)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

## lk-0b160003-a110-4e16-8016-00000000c8c9

- inputSha256: `e432e74a13e1617c7167e80e79250a1ec31f44abcf2ef3c98e67e004c35c3df6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000c8c9",
 "kind": "financial",
 "title": "Human remains archaeology premium suspension and forfeiture",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-2c0791efe746f563b79f3956",
   "versionId": "1456033",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-2c0791efe746f563b79f3956",
   "versionId": "1456033",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden."
  }
 ],
 "actor": {
  "text": "Premium awarding authority",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Suspend award or payment when beneficiary is accused of participation in cited heritage offence during or after archaeological research; definitive finding of guilt forfeits entitlement and triggers recovery.",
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
  "Draft reading of archived Article 11.11.9. (Codex version 1456033; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (context)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (cited)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context)

```text
...
```

## lk-0b160003-a110-4e16-8016-00000000ccb1

- inputSha256: `03b6915a3f7bf22bc04ce14d0f3ea0f23aceaceb088a737d9cf83af0189f43a2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000ccb1",
 "kind": "obligation",
 "title": "Heritage research premium application core documents",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-1c5fe1719a41a30b19368126",
   "versionId": "1497987",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-1c5fe1719a41a30b19368126",
   "versionId": "1497987",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-1c5fe1719a41a30b19368126",
   "versionId": "1497987",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "2° een beschrijving van de geplande handelingen;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-1c5fe1719a41a30b19368126",
   "versionId": "1497987",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "3° een motivering van de geplande handelingen;"
  }
 ],
 "actor": {
  "text": "Research premium applicant",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Submit dossier to agency including completed signed form, description and justification of planned interventions; other required dossier elements remain applicable.",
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
  "Draft reading of archived Article 11.3.8. (Codex version 1497987; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (context)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-1c5fe1719a41a30b19368126 (cited)

```text
De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de geplande handelingen;
3° een motivering van de geplande handelingen;
4° een kostenraming;
5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-ebe6ac59d8d20add35b3bfae (context)

```text
...
```

