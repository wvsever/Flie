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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 8aff18631bdd5ac9056da9f84bd47e9a165ba9f2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8aff18631bdd5ac9056da9f84bd47e9a165ba9f2"
 }
]
```

## lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7

- inputSha256: `8c32fb65434f9cba45903f88840a35be111f40a7a235d9af48e0bf66d35d86dd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7",
 "kind": "deadline",
 "title": "Flemish EPB declaration submission deadlines",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b2ed84fcd3c122ab99417df9",
   "versionId": "1540858",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart."
  }
 ],
 "actor": {
  "text": "EPB reporter acting on behalf of the declarant for a building subject to EPB requirements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 11.1.8(1) sets a twelve-month period for new construction from the first of occupation or completion of permit/notification-required works, with a six-year outer deadline after permit or notification. Occupation is at latest first domiciliation or registered-office establishment. Paragraph 1/1 sets six years for other covered buildings. Expressly phased permits have specific per-phase computation rules; the 2006 permit-application cohort has a specific rule.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "Check type of building, applicable version, actual trigger, phased permit and historic transitional rule. Do not equate every construction project with EPB scope.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-b2ed84fcd3c122ab99417df9 (cited)

```text
§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;
2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen.
De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend.
In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart.
Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA.
§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding.
Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart.
```

### flemish-energy-decree-2009 p-5316a914f85d802719b99a05 (context)

```text
§ 2. De verslaggever houdt gedurende vijf jaar van elke door hem opgestelde EPB-aangifte een exemplaar, de bijbehorende plannen en bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De verslaggever stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking van het VEKA.
De aangifteplichtige houdt gedurende tien jaar een exemplaar van de EPB-aangifte, de bijhorende plannen en de bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De aangifteplichtige stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking aan het VEKA.
```

## lk-8748ce22-93c8-4aee-b9c3-362b725f28fc

- inputSha256: `c3aa5c2c54b861db48e9a71f28062c682fd8fc98519800d300629f9efd2453ed`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-8748ce22-93c8-4aee-b9c3-362b725f28fc",
 "kind": "reference",
 "title": "EPB reporter examination and recognition sanctions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3a5f79baf5c9e7e478f5bfe",
   "versionId": "1540877",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3a5f79baf5c9e7e478f5bfe",
   "versionId": "1540877",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3a5f79baf5c9e7e478f5bfe",
   "versionId": "1540877",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3a5f79baf5c9e7e478f5bfe",
   "versionId": "1540877",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing."
  }
 ],
 "actor": {
  "text": "EPB reporters and, for legal-person reporters, specified natural persons.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.7/1 permits VEKA to require repeatedly erring reporters to pass an examination within a set period; failure suspends activities until passing. Manifest incompetence, recognition-condition breaches or specified prohibited activities may lead to suspension or permanent withdrawal of recognition. Additional examination or lifting conditions may apply.",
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
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Do not apply to ordinary construction contractors; verify recognition conditions, designated individuals and implementing rules.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (context)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (cited)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

## lk-93e64d05-e69e-4eab-bc84-10c85051a9be

- inputSha256: `a95b80e3d7166ccdf006096ce4bf70e53fb1a0f1a982e95d405f0c55cd28a167`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-93e64d05-e69e-4eab-bc84-10c85051a9be",
 "kind": "financial",
 "title": "Missing valid EPC sanctions and repeated compliance deadlines",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-60fe4db55083fa2bcfd7bdaf",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-60fe4db55083fa2bcfd7bdaf",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-60fe4db55083fa2bcfd7bdaf",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan."
  }
 ],
 "actor": {
  "text": "Owner or user required to possess a valid EPC.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.10(2) requires a fine of EUR 500–5,000 when a required valid EPC is absent after hearing or proper summons. VEKA may set a new compliance deadline; continued default triggers renewed fines in the same range and new deadlines until compliance.",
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
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Establish actual underlying EPC obligation under article 11.2.1(1), applicable certificate type and notice.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (context)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (cited)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (context)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

## lk-b17a0795-2dba-4595-82a5-ab35f77c115c

- inputSha256: `2a0b955631f0dee0bff1ba2763479c7ee1dc304450dffa10f986b4941afdda58`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b17a0795-2dba-4595-82a5-ab35f77c115c",
 "kind": "deadline",
 "title": "Energy-house service data retention periods",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "3° de EAN-code en de gebouweenheids-ID van de woning;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "5° de gegevens over het behoren tot een van de volgende doelgroepen:"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "a) beschermde klant;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "b) budgetmeter;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9fb54e94cb792bff29921f22",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd."
  }
 ],
 "actor": {
  "text": "Energy houses acting as controllers for article 9.1.4(4) statutory tasks.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 9.1.4(4) permits processing enumerated customer data. Data in items 1, 2 and 5 are retained for five years; items 3 and 4 for fifteen years, after which personal data in the latter category are anonymised. Item 4 concerns monthly home energy use over the last five years.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "The five-year measurement history and fifteen-year retention are different periods. This is actor- and purpose-specific, not a generic Flie retention schedule.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-9cf48cdf4d190e5c6b76ea97 (context)

```text
§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening.
De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd.
Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (cited)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-b2ed84fcd3c122ab99417df9 (context)

```text
§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;
2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen.
De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend.
In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart.
Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA.
§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding.
Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart.
```

## lk-b4597a03-85f4-4a1f-99e5-d48725186264

- inputSha256: `fc892abd03c88258952f908b56277f85a24ecfbe165ba765b78751a6999021b3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b4597a03-85f4-4a1f-99e5-d48725186264",
 "kind": "deadline",
 "title": "Flemish energy database retention and identifier exception",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7aa588bc5ffbf8b49bffbcea",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 4. Met het oog op de wetenschappelijke en statistische verwerking ervan worden de gegevens gedurende een periode van vijftig jaar bewaard. Na die periode worden de persoonsgegevens geanonimiseerd."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7aa588bc5ffbf8b49bffbcea",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid wordt het rijksregisternummer of het BIS-nummer, vermeld in paragraaf 1, eerste lid, niet langer bewaard dan noodzakelijk voor de uitvoering en afwerking van de taken waarvoor het werd verzameld en verwerkt."
  }
 ],
 "actor": {
  "text": "VEKA as controller for the statutory energy use and generation database.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 12.5.1(4) specifies fifty years' retention for scientific and statistical processing, then anonymisation of personal data. National register or BIS numbers must not be kept longer than necessary for completion of the tasks for which they were collected.",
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
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "Not a general fifty-year personal-data retention rule for Flie or construction firms. Check other statutory derogations, purpose and identifier minimisation.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-eb020533096177daaadc3140 (context)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens.
```

### flemish-energy-decree-2009 p-7aa588bc5ffbf8b49bffbcea (cited)

```text
§ 4. Met het oog op de wetenschappelijke en statistische verwerking ervan worden de gegevens gedurende een periode van vijftig jaar bewaard. Na die periode worden de persoonsgegevens geanonimiseerd.
In afwijking van het eerste lid wordt het rijksregisternummer of het BIS-nummer, vermeld in paragraaf 1, eerste lid, niet langer bewaard dan noodzakelijk voor de uitvoering en afwerking van de taken waarvoor het werd verzameld en verwerkt.
```

### flemish-energy-decree-2009 p-35aa759fca39a15e48f17e38 (context)

```text
§ 5. In het kader van de beleidsvoorbereiding, monitoring, controle en handhaving van de energieprestaties van gebouwen, en het gebruiksvriendelijker maken van elektronische toepassingen, kan het VEKA de gegevens in de databank voor energiegebruik en energieproductie koppelen aan de gebouwenpas en aan de beschikbare gegevens in andere databanken van de Vlaamse of de federale overheid, de netbeheerder of zijn werkmaatschappij en de beheerder van het vervoersnet.
```

## lk-c2aa8b65-c10e-4897-920d-812c06035795

- inputSha256: `644c50fa9416913223657f19ea4d7528574640a57a7ecda03a20ec06e830ef31`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c2aa8b65-c10e-4897-920d-812c06035795",
 "kind": "financial",
 "title": "Flemish EPC-related statutory notification default",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8d7f090abb031386d317df53",
   "versionId": "1540887",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als het VEKA vaststelt dat de meldingen, vermeld in artikel 11.2.1, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn die meldingsplicht na te leven."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8d7f090abb031386d317df53",
   "versionId": "1540887",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8d7f090abb031386d317df53",
   "versionId": "1540887",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing."
  }
 ],
 "actor": {
  "text": "Legal person subject to the notification duty referenced in article 11.2.1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.18 requires VEKA notice to comply within a set period; continued default after that period results in EUR 100/day coercive payment, derogating from the specified article 13.4.11 provision. Article 13.4.8 procedure applies by analogy.",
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
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Identify the exact underlying notification obligation and liable entity. Do not infer this applies to every EPC holder.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-f8e4841e26f61d692e7076e2 (context)

```text
§2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-8d7f090abb031386d317df53 (cited)

```text
Als het VEKA vaststelt dat de meldingen, vermeld in artikel 11.2.1, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn die meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-e15c65576398bd03640e220e (context)

```text
§ 1. Bij niet-naleving van de door de Vlaamse Regering in toepassing van artikel 14.2.2 opgelegde eisen inzake de consistentie, volledigheid en accuraatheid van de te rapporteren gegevens, kan de Vlaamse Belastingdienst de toegangshouder een administratieve geldboete opleggen die niet lager is dan 150 euro, en niet hoger dan 20.000 euro.
```

## lk-c4884cdb-4c93-4a83-9165-2bcf92755208

- inputSha256: `09640b68a0a0c5bafbe637f31192d07d9c412f4d63bf1344effdc29aa140e321`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c4884cdb-4c93-4a83-9165-2bcf92755208",
 "kind": "financial",
 "title": "Enterprise rational energy use and renewable technology enforcement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "Enterprise, non-commercial institution or public-law entity subject to article 7.7.2 obligations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.14(1) permits EUR 1,000–500,000 fines for breach of government-set energy rationalisation or renewable technology obligations, with new deadlines and possible repeated fines until compliance. Paragraph 1/1 imposes EUR 100/day for continued default after notice on the specified paragraph 10 reporting duty.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Verify implementing duties and liable actor. The reporting coercive payment and substantive fine are different pathways.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-3697a1e0154b824ae878e05b (context)

```text
§ 7. Op het dwangbevel zijn de bepalingen van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging van toepassing.
```

### flemish-energy-decree-2009 p-9a082e4e22c8a6cf80bc3cc0 (cited)

```text
§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro.
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan.
§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (context)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

## lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a

- inputSha256: `2bc2ad3d1a5eb738cfdfd34200868a9936568451a8ae2c1096a603b75b384649`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a",
 "kind": "financial",
 "title": "Flemish general energy regulatory fine and coercive payment bounds",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-151e38afd70b887a2ec0ad18",
   "versionId": "1540868",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-151e38afd70b887a2ec0ad18",
   "versionId": "1540868",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-151e38afd70b887a2ec0ad18",
   "versionId": "1540868",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator and infringer in scope of article 13.3.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Unless a specific administrative sanction exists, article 13.3.2 permits an administrative fine, daily or otherwise; daily fine is EUR 250–250,000, total capped at the lower of EUR 5 million or 3% of the infringer's Flemish energy-market turnover in the last completed financial year. A coercive payment for continued default after the regulator-set deadline has the same daily bounds and total cap.",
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
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "These are statutory bounds, not predicted fines or a general construction penalty. Verify specific sanctions, proportionality, procedure, turnover basis and authority.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-ff0f15a36ec0b5a096c3dfcb (context)

```text
§ 8. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald is bij de artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (cited)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (context)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

## lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103

- inputSha256: `3f9a41dc44187f670b347b3d299069fd7ecb88488f3f924120e862c166f8e11f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103",
 "kind": "obligation",
 "title": "Energy-house statutory loan data disclosures and controllers",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "1° de identificatiegegevens van de kredietnemers;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "4° de energiegegevens van het gebouw;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "5° het certificaatnummer van het energieprestatiecertificaat;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "1° de identificatiegegevens van de kredietnemers;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen."
  }
 ],
 "actor": {
  "text": "Energy houses, VEKA and Wonen in Vlaanderen.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 9.1.4(2) requires the specified loan, borrower, building, energy, EPC and acquisition data to be supplied to VEKA for loan types determined by the Flemish Government. Paragraph 3 permits specified borrower, building and loan data disclosures to Wonen in Vlaanderen for stated tasks or subsidy-condition checking; each recipient is controller for its stated further processing.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11",
   "e12",
   "e13",
   "e14",
   "e15"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "No general contractor or Flie entitlement to those data. Distinguish mandatory VEKA communication from permitted Wonen in Vlaanderen communication and implementing loan-type conditions.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-8f33e9edb49017a8d2c32ce2 (cited)

```text
§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;
4° de energiegegevens van het gebouw;
5° het certificaatnummer van het energieprestatiecertificaat;
6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt.
De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd.
Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA.
```

### flemish-energy-decree-2009 p-9cf48cdf4d190e5c6b76ea97 (context)

```text
§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening.
De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd.
Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

## lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6

- inputSha256: `93b50f7f1dc9fd2285b89a7a8c2008195d50dbcb9044f0a04ef8bb692379965b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6",
 "kind": "financial",
 "title": "EPB corrective declaration default fines",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-794cdb4818d644fb950addef",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-794cdb4818d644fb950addef",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "EPB reporter subject to article 13.4.7(5).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "After VEKA notice and continued default on the specified corrective-submission obligation, VEKA imposes EUR 500 per missing or late new declaration, sets a further deadline and imposes EUR 10 per day of continued default beyond it.",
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
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Requires the specified paragraph 3 or 4 obligation and notices; not an immediate fine for any error.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-7d068f2266a4f7e42d388716 (context)

```text
§ 4. Als het VEKA vaststelt dat de EPB-aangifte niet in overeenstemming is met de as-builtsituatie op de datum van de indiening van de EPB-aangifte of met de gemaakte controlevaststellingen, verplicht het VEKA de verslaggever om binnen de 60 dagen een nieuwe EPB-aangifte in te dienen die in overeenstemming is met zijn controlevaststellingen.
Als het VEKA vaststelt dat de indeling van het bouwproject in EPB-eenheden in de EPB-aangifte niet correct is gebeurd, verplicht het VEKA de verslaggever om binnen 60 dagen een nieuwe EPB-aangifte in te dienen volgens de correcte indeling in EPB-eenheden.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor het herindienen van de EPB-aangifte zijn volledig ten laste van de verslaggever.
```

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (cited)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (context)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

