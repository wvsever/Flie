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
  "seconds": 9.2,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.7,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000e039

- inputSha256: `4137f7c41aa75d1f6c4c1275ef235eb95f31393b2638de746efef4f5c7a80506`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000e039",
 "kind": "financial",
 "title": "Heritage operating subsidy payment schedule",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-24edd3d08255af35aa6b27c8",
   "versionId": "1553526",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-24edd3d08255af35aa6b27c8",
   "versionId": "1553526",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "1° een of meer voorschotten;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-24edd3d08255af35aa6b27c8",
   "versionId": "1553526",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55."
  },
  {
   "id": "e4",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-24edd3d08255af35aa6b27c8",
   "versionId": "1553526",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen."
  }
 ],
 "actor": {
  "text": "Subsidy awarding authority",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Pay at dates fixed in award decision in one or more advances and balance after supervision; minister may prescribe specific payment modalities.",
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
  "Draft reading of archived Article 10.1.51. (Codex version 1553526; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (context)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (cited)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-b798339e976fafd3154c55f9 (context)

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

## lk-0b160003-a110-4e16-8016-00000000e165

- inputSha256: `24f1957518728487eea7d51f28ce3e3b46d5c46d7e106217d43d228521ad1f54`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000e165",
 "kind": "financial",
 "title": "Heritage operating subsidy withdrawal for misuse",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-094aa5d3b1d12073fa2f9e18",
   "versionId": "1553529",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-094aa5d3b1d12073fa2f9e18",
   "versionId": "1553529",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd."
  }
 ],
 "actor": {
  "text": "Agency",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Supervise use and evaluate on award-decision dates; withdraw entire subsidy, withhold unpaid amounts and recover payments if beneficiary breaches award conditions or uses funds for other purposes.",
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
  "Draft reading of archived Article 10.1.54. (Codex version 1553529; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

## lk-0b160003-a110-4e16-8016-00000000e167

- inputSha256: `60013e6b15f26d3f7b3bf5510ad8dbeb5f12b13faaa212a043ad4923784602e3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0b160003-a110-4e16-8016-00000000e167",
 "kind": "financial",
 "title": "Heritage operating subsidy unsupported and lower costs",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-094aa5d3b1d12073fa2f9e18",
   "versionId": "1553529",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-094aa5d3b1d12073fa2f9e18",
   "versionId": "1553529",
   "versionStart": "2026-12-03",
   "versionEnd": "",
   "quote": "Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd."
  }
 ],
 "actor": {
  "text": "Agency",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Withhold unsupported share and recover overpayment; if evidenced total costs below total awarded subsidies, proportionally reduce operating subsidy and recover excess.",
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
  "Draft reading of archived Article 10.1.54. (Codex version 1553529; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

## lk-0c201a87-3068-484f-9f62-e711e2b57bc3

- inputSha256: `865724e6f2acd79c875c22972a07e16e92fe1f4f47529a7263dc0c3936e24087`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0c201a87-3068-484f-9f62-e711e2b57bc3",
 "kind": "deadline",
 "title": "Heritage administrative restoration appeal",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-798e391529c6e653609bad7b",
   "versionId": "1538256",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-798e391529c6e653609bad7b",
   "versionId": "1538256",
   "versionStart": "2026-02-06",
   "versionEnd": "",
   "quote": "Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."
  }
 ],
 "actor": {
  "text": "Offender subject to administrative public restoration or restrictive measure",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Appeal to the minister within twenty days of notification through measures register or secure delivery; appeal does not suspend the decision.",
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
  "Draft reading of archived Article 12.6.2. (Codex version 1538256; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (context)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (cited)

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

### flemish-heritage-government-decree-2014 p-15d59917c630ae697df22b43 (context)

```text
§2. De minister neemt kennis van het hersteldossier via het maatregelenregister.
In geval van technische onmogelijkheid wordt de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan de minister binnen de termijn die de minister bepaalt.
```

## lk-0d9c65dd-c752-4340-9c4f-007601cb3456

- inputSha256: `3aab917f2c678516fadbee6c28d0eb5c04631cc1fb6f83210a856063712e990d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0d9c65dd-c752-4340-9c4f-007601cb3456",
 "kind": "financial",
 "title": "Heritage municipality recognition condition",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-1d4e1708303a07c48419d413",
   "versionId": "1455999",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."
  }
 ],
 "actor": {
  "text": "Municipality seeking subsidy under a cooperation agreement",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Recognition under article 3.2.4 is required; withdrawal triggers loss of subsidy for that year and immediate repayment of amounts already paid for the current year.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.1.31. (Codex version 1455999; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (cited)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

## lk-0f393d6f-36b7-4d03-85be-537160d11ef9

- inputSha256: `d11b9d604e8a388b8aa44ec2581e7afe0e737a2b9bcb2cac4d74276d81540a09`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0f393d6f-36b7-4d03-85be-537160d11ef9",
 "kind": "deadline",
 "title": "Heritage depot financial reporting",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-75b805081738a7dd016d9f15",
   "versionId": "1455995",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-75b805081738a7dd016d9f15",
   "versionId": "1455995",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april."
  }
 ],
 "actor": {
  "text": "Recognized heritage depot",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Submit financial report to agency by 30 April for annual supervision.",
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
  "Draft reading of archived Article 10.1.26. (Codex version 1455995; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-d1c40e98803deaf7add4df47 (context)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (cited)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context)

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

## lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f

- inputSha256: `1292bd1ded52a926bc354222524e8baa4ab4b38f25dc5b7f3268cd987c4ba442`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f",
 "kind": "deadline",
 "title": "Intermunicipal heritage subsidy financial reporting",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-bf6b82922ffbc318adf3997a",
   "versionId": "1455987",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-bf6b82922ffbc318adf3997a",
   "versionId": "1455987",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april."
  }
 ],
 "actor": {
  "text": "Recognized intermunicipal heritage service",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Submit financial report to agency by 30 April for annual supervision.",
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
  "Draft reading of archived Article 10.1.12. (Codex version 1455987; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-bf514198076aa2d8e7efceb0 (context)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-bf6b82922ffbc318adf3997a (cited)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-f08b50d4fb362637d64f88e5 (context)

```text
Het agentschap voert driejaarlijks een evaluatie uit op de naleving van de samenwerkingsoverkomst
1° een tussentijdse evaluatie, tenzij de samenwerkingsovereenkomst een looptijd van drie jaar heeft;
2° een eindevaluatie.
De erkende intergemeentelijke onroerenderfgoeddienst bezorgt de volgende documenten aan het agentschap voor de evaluaties vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van de, in voorkomend geval, tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

## lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7

- inputSha256: `ae174620f743766833c5290d24b2113ded6aa96f881949ffb759b4fe59e4d398`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7",
 "kind": "financial",
 "title": "Intermunicipal heritage service annual subsidy amount",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-703e5af54f6932e46926809c",
   "versionId": "1455985",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel."
  }
 ],
 "actor": {
  "text": "Recognized intermunicipal heritage service under the cooperation agreement scheme",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Archived article sets the annual subsidy at EUR 120,000 including personnel resources for own staff.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 10.1.10. (Codex version 1455985; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-798bdbf3d81c48168e9818bb (context)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.12;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.13;
5° een afsprakennota met de te bereiken doelstellingen;
6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13.
```

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (cited)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

### flemish-heritage-government-decree-2014 p-bf514198076aa2d8e7efceb0 (context)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten.
```

## lk-21b7f3cc-fb84-4353-8755-f368fdf153d8

- inputSha256: `1bcf65dc426bbf7e244dfe6a09da9890e6522c0d021310a8139ecf7fd737533e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-21b7f3cc-fb84-4353-8755-f368fdf153d8",
 "kind": "threshold",
 "title": "One human remains archaeology premium per mandatory investigation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-22ab96f8afee967a364b0a6e",
   "versionId": "1456029",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-22ab96f8afee967a364b0a6e",
   "versionId": "1456029",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren."
  }
 ],
 "actor": {
  "text": "Premium applicant",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "At most one premium for all required human inhumation remains research methods under applicable code, archaeology note or note.",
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
  "Draft reading of archived Article 11.11.5. (Codex version 1456029; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-22ab96f8afee967a364b0a6e (cited)

```text
In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (context)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

## lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe

- inputSha256: `5f5d5aac600334beca0456aab7848320101138c688ae805263cb01caf47f130c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe",
 "kind": "financial",
 "title": "Heritage premium public funding cap and disclosure",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-467b84663d4bffd011691638",
   "versionId": "1542463",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten."
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-467b84663d4bffd011691638",
   "versionId": "1542463",
   "versionStart": "2026-04-15",
   "versionEnd": "",
   "quote": "Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen."
  }
 ],
 "actor": {
  "text": "Heritage or research premium beneficiary",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Combined public contributions including EU funds cannot exceed demonstrated actual cost; disclose other public contributions when requesting the balance; reduce the premium if the cap is exceeded.",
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
  "Draft reading of archived Article 11.1.2. (Codex version 1542463; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

