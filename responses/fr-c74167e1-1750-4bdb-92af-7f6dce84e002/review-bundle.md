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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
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

## lk-0b160003-a110-4e16-8016-00000000d22d

- inputSha256: `31b6ede4afc838241e0037269885a4c74231e2f1fdc553e234cd21b57d2dfe30`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d22d",
 "kind": "reference",
 "title": "Heritage enforcement supervisor designation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-25754708c1ca94c44241bdb1",
   "versionId": "1538252",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld."
  }
 ],
 "actor": {
  "text": "Flemish minister responsible for justice and enforcement",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Designate competent heritage supervisors for status under article 22(1) first paragraph of enforcement framework decree on nomination by appointing entity.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 12.3.1. (Codex version 1538252; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-6990ad8c09d6ebb73e2b4ff1 (context)

```text
§2. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3° en 4°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn alleen bevoegd voor het grondgebied van de gemeente waarvoor ze zijn aangewezen.
```

### flemish-heritage-government-decree-2014 p-25754708c1ca94c44241bdb1 (cited)

```text
§3. Met uitzondering van de inspecteurs Onroerend Erfgoed en de toezichthouders, vermeld in artikel 8, §2, eerste lid, 5°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, verkrijgen toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, de hoedanigheid van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders als vermeld in paragraaf 1, eerste lid verkrijgen voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013 de hoedanigheid van toezichthouder als vermeld in artikel 87, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de leidend ambtenaar van het agentschap, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
```

### flemish-heritage-government-decree-2014 p-41d72102ebe98881f530324e (context)

```text
De minister, of de gemachtigde van de minister, wijst de personeelsleden van het agentschap aan die optreden als beboetingsinstantie.
```

## lk-0b160003-a110-4e16-8016-00000000d2f2

- inputSha256: `fa6663811681681f5f3610ec2bdb35feb88287547dd9f0d97a9fbdcc22908a45`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d2f2",
 "kind": "threshold",
 "title": "Heritage restoration settlement ratification threshold",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-cba319dad494228b7a3cbef5",
   "versionId": "1538255",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister."
  }
 ],
 "actor": {
  "text": "Agency head or delegate; minister",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ratify restoration settlements through agency head or delegate; minister ratifies if estimated financial equivalent of public damage left unrestored exceeds EUR 500,000.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 12.6.1. (Codex version 1538255; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-d98ebb007273675add6b76fb (context)

```text
§1. Binnen de grenzen van hun bevoegdheid als herstelinstantie kunnen ook de burgemeester of zijn plaatsvervanger herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (cited)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (context)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het tweede lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

## lk-0b160003-a110-4e16-8016-00000000d420

- inputSha256: `a804e711e33ba64ecac9c314fde178361d6da57c0852c60efab4881a218780b5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d420",
 "kind": "deadline",
 "title": "Unclaimed property removed in heritage restoration",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-69c9bbbed96f5ceb486df204",
   "versionId": "1538258",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-69c9bbbed96f5ceb486df204",
   "versionId": "1538258",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-69c9bbbed96f5ceb486df204",
   "versionId": "1538258",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."
  }
 ],
 "actor": {
  "text": "Bailiff, supervisor or restoration authority",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "May sell unclaimed stored items after ninety days from removal, or transfer free or destroy if sale impossible; disproportionate storage and disposal costs permit earlier action with reasonable identification and notice efforts. No disposal within fourteen days of copy delivery unless dangerous or perishable substances.",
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
  "Draft reading of archived Article 12.6.4. (Codex version 1538258; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-2a8380afe148dd87f508d443 (context)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie zorgt voor de bewaring van de opgeslagen zaken en geeft die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van de bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of als houder van rechten als vermeld in artikel 71, §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van de bewaring.
```

### flemish-heritage-government-decree-2014 p-69c9bbbed96f5ceb486df204 (cited)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-heritage-government-decree-2014 p-02c51cb94b8fc2381a0d77b9 (context)

```text
Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

## lk-0b160003-a110-4e16-8016-00000000d481

- inputSha256: `e862cf4bd56da2fba8609f7dc4841da75e5d6dd7bc440ed6f585b989a74fedba`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d481",
 "kind": "financial",
 "title": "Municipal share of heritage administrative enforcement receipts",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-02c51cb94b8fc2381a0d77b9",
   "versionId": "1538259",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-02c51cb94b8fc2381a0d77b9",
   "versionId": "1538259",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-02c51cb94b8fc2381a0d77b9",
   "versionId": "1538259",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden."
  }
 ],
 "actor": {
  "text": "Municipality where violation was established",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Receives 60% of annual proceeds after forced-recovery costs if qualifying municipal, intermunicipal or local police personnel drew up the underlying report.",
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
  "Draft reading of archived Article 12.7.1. (Codex version 1538259; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-69c9bbbed96f5ceb486df204 (context)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-heritage-government-decree-2014 p-02c51cb94b8fc2381a0d77b9 (cited)

```text
Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-heritage-government-decree-2014 p-1ee2ae6b22200c6ad057c0c8 (context)

```text
De minister en de Vlaamse minister, bevoegd voor justitie en handhaving, stellen, elk wat hem of haar betreft, de algemene beleidslijnen, vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, vast bij ministerieel besluit als ze alleen de gewenste toepassing of de voorgenomen interpretatie betreffen van de regels voor de handhavingvan het Onroerenderfgoeddecreet van 12 juli 2013 en het decreet van 29 maart 2002 tot bescherming van varend erfgoed.
De algemene beleidslijnen, vermeld in het eerste lid, kunnen worden aangevuld en geconcretiseerd in een handhavingsprogramma Onroerend Erfgoed.
Het handhavingsprogramma Onroerend Erfgoed wordt vastgesteld door de Vlaamse regering. Het goedgekeurde handhavingsprogramma Onroerend Erfgoed wordt bekendgemaakt op de website van het agentschap. De minister kan het handhavingsprogramma Onroerend Erfgoed verder aanvullen of verfijnen.
De minister rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het handhavingsprogramma Onroerend Erfgoed, vermeld in het eerste tot en met derde lid, in een handhavingsrapport Onroerend Erfgoed.
```

## lk-0b160003-a110-4e16-8016-00000000d5ad

- inputSha256: `1c2165dcf487db91990ceded395f47d948380128d778829cae586bc4931233ce`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d5ad",
 "kind": "exception",
 "title": "Heritage call project subsidy public entity exclusion",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-f711f36dd8a991feffb13f01",
   "versionId": "1542441",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-f711f36dd8a991feffb13f01",
   "versionId": "1542441",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie."
  }
 ],
 "actor": {
  "text": "Minister and project subsidy applicant",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Minister may grant call subsidy within budget credits; Belgian state, federal institutions, federated entities and Flemish Government are ineligible except educational institutions.",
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
  "Draft reading of archived Article 10.3.1. (Codex version 1542441; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-7e02fb5b4a1c6816165d255c (context)

```text
Het ensemble is licht verstoord en het interieur is licht verstoord. OF
Het ensemble is volledig bewaard, maar het interieur van de meeste onderdelen van de site is verdwenen. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is verdwenen.
4 Het ensemble is heel licht verstoord. De ingrepen in het interieur brengen het ensemble niet in het gedrang.
Het ensemble van de site is volledig bewaard met een deels verstoord interieur. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is beperkt verstoord.
5 Het ensemble is volledig bewaard Het volledige interieur is bewaard.
Alle onderdelen van de site zijn bewaard én het interieur van de meeste gebouwen is behouden.
5° contextwaarde
Contextwaarde geeft aan in welke mate er tussen het onroerend goed en zijn directe of ruimere omgeving een sterke relatie is op landschappelijk, stedenbouwkundig of esthetisch vlak. Er wordt daarvoor gekeken naar de huidige context van het beschermde goed.
1 Ruimere omgeving heeft geen contextwaarde: de historische context is volledig verstoord.
2 De ruimere omgeving is deels aangetast.
3 De ruimere omgeving is niet aangetast, maar is ook niet uitgesproken waardeversterkend.
4 De ruimere omgeving ondersteunt de erfgoedwaarden van het beschermde goed.
5 De ruimere omgeving is waardeversterkend, heeft zelf erfgoedwaarden en is dus beschermd of beschermingswaardig.
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (cited)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (context)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

## lk-0b160003-a110-4e16-8016-00000000d7a1

- inputSha256: `3bd8bf8c121243dd906557b21b1fbda678be42b1135fc82c9b17639a338dcce0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d7a1",
 "kind": "reference",
 "title": "Heritage project call publication and content",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-36d769862251ffbb050f7b50",
   "versionId": "1542446",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-36d769862251ffbb050f7b50",
   "versionId": "1542446",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "In de projectoproep bepaalt de minister al de volgende elementen:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-36d769862251ffbb050f7b50",
   "versionId": "1542446",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "1° het thema, de doelstellingen en de doelgroep van de oproep;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-36d769862251ffbb050f7b50",
   "versionId": "1542446",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "2° het subsidiepercentage;"
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Publish project call at least on agency website and specify theme, objectives, target audience and subsidy rate among required elements.",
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
  "Draft reading of archived Article 10.3.6. (Codex version 1542446; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-fdc6de8f31d40275c970a804 (context)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (cited)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (context)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

## lk-0b160003-a110-4e16-8016-00000000d931

- inputSha256: `7c0532409c3c7565f43b657659e3b0e81796b4512ef95b203641b7a36fcfba35`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000d931",
 "kind": "deadline",
 "title": "Heritage project selection decision",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-07165031a254463291158cde",
   "versionId": "1542455",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn. Het agentschap brengt de indieners van de projectvoorstellen schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing van de minister."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-07165031a254463291158cde",
   "versionId": "1542455",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "Aan de geselecteerde projecten kent de minister een projectsubsidie toe."
  }
 ],
 "actor": {
  "text": "Minister and agency",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Minister selects projects by date in call and awards subsidy to selected projects; agency notifies applicants in writing or via designated digital platform.",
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
  "Draft reading of archived Article 10.3.10. (Codex version 1542455; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-13496f4057487c85ddaaaa27 (context)

```text
De minister kan de projectvoorstellen die voldoen aan de deelnemingsvoorwaarden die zijn opgenomen in de projectoproep, voor advies voorleggen aan het agentschap of aan een jury.
De minister bepaalt in de projectoproep de nadere regels over de selectieprocedure en in voorkomend geval de samenstelling van en de nadere regels voor de werking en de organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-07165031a254463291158cde (cited)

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

### flemish-heritage-government-decree-2014 p-8ea9f458f1f09c736dcf97b5 (context)

```text
Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:
1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;
2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is.
```

