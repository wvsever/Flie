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
  "seconds": 16.1,
  "detail": "run by the remote factory executor at d44285ae181572f19e917830e26ed7d9d43a577d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at d44285ae181572f19e917830e26ed7d9d43a577d"
 }
]
```

## lk-0d49028c-48ef-4efb-8499-abd8483ae572

- inputSha256: `82590615f451bf8aa0ac3292b9a3dcd7b6e69c0d0cbf60d5d5022494bd1f342e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0d49028c-48ef-4efb-8499-abd8483ae572",
 "kind": "reference",
 "title": "Alternative EPB calculation for innovative building concepts",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e4ac82810b81b45132459c17",
   "versionId": "1312297",
   "versionStart": "2017-03-30",
   "versionEnd": "",
   "quote": "De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e4ac82810b81b45132459c17",
   "versionId": "1312297",
   "versionStart": "2017-03-30",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1."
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
  "text": "Establish energy performance calculation methodology; may allow an alternative calculation for innovative building concepts or technologies and derogations from the declaration submission deadline.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Building uses innovative concepts or technologies for the optional alternative methodology.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 11.1.5. This is delegated authority, not automatic permission; verify applicable calculation method and article 11.1.8 §1.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (cited)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `de33b724d7da9b5395833891cd0dc5f7d125ade2b32bccd99f3ddd77cca52f6f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f",
 "kind": "obligation",
 "title": "Closed distribution network across site boundaries needs authorisation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7acb51fee039c93c0d61c2e7",
   "versionId": "1507377",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."
  }
 ],
 "actor": {
  "text": "Developer of a closed distribution network crossing the own-site boundary.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Obtain prior authorisation from the Flemish Utilities Regulator, which seeks advice from the relevant network operator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Closed distribution network crosses own-site boundaries.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Prior to construction.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 4.6.1 §2; verify closed network criteria, tacit authorisation provisions and public domain crossing procedures.",
  "Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-c3f613257eaab63d48fce4fa (context)

```text
§1. De aanleg en het beheer van een gesloten distributienet op eigen site is toegelaten na voorafgaande melding aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-7acb51fee039c93c0d61c2e7 (cited)

```text
§2. De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint. De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen. De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel. Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend.
De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden.
De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan.
Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is.
```

### flemish-energy-decree-2009 p-6252877070c7aa6127bc6086 (context)

```text
§3. De Vlaamse Nutsregulator kan de nadere modaliteiten vastleggen voor de melding, de toekenning en de opheffing van de toelating, onverminderd wat bepaald is in paragraaf 2, eerste lid.
```

## lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0

- inputSha256: `32b95cbf456ec54a9555cb81128459b492e4d8d865ee051f675b1990f6eecc2d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0",
 "kind": "deadline",
 "title": "Combined electricity or gas domain and planning permit procedure",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-087d19dd62d67cb0224086aa",
   "versionId": "1445181",
   "versionStart": "2022-04-09",
   "versionEnd": "2999-12-31",
   "quote": "§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-087d19dd62d67cb0224086aa",
   "versionId": "1445181",
   "versionStart": "2022-04-09",
   "versionEnd": "2999-12-31",
   "quote": "Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-087d19dd62d67cb0224086aa",
   "versionId": "1445181",
   "versionStart": "2022-04-09",
   "versionEnd": "2999-12-31",
   "quote": "1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-087d19dd62d67cb0224086aa",
   "versionId": "1445181",
   "versionStart": "2022-04-09",
   "versionEnd": "2999-12-31",
   "quote": "2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-087d19dd62d67cb0224086aa",
   "versionId": "1445181",
   "versionStart": "2022-04-09",
   "versionEnd": "2999-12-31",
   "quote": "Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-087d19dd62d67cb0224086aa",
   "versionId": "1445181",
   "versionStart": "2022-04-09",
   "versionEnd": "2999-12-31",
   "quote": "De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."
  }
 ],
 "actor": {
  "text": "Applicant, permit-granting authority and affected domain managers",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "action": {
  "text": "Submit both applications together when both permits are needed; authority requests domain decisions and communicates decisions by registered or otherwise secure delivery.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Planned works under article 4.1.27 §1 require both domain authorisation and environmental permit for urban planning acts.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "If domain manager does not decide within the applicable period, domain authorisation is deemed granted; this does not establish grant of the environmental permit.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "Authority requests decisions within 10 days of receipt; decision notification within 30 days from day after public inquiry ends, or otherwise day after request received; latter period may be extended once by reasoned 15 days.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 4.1.27 §2. Verify valid application, procedural triggers, implementing rules and exact counting; do not infer permission to begin works.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (context)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (cited)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-decree-2009 p-1dd889999a5643fed6bf7dd0 (context)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

## lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6

- inputSha256: `579ebfc6fb4d8017300f1d3fbaedce98f5ee452423c4a203b7ba148e4ff9a54d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6",
 "kind": "deadline",
 "title": "Combined thermal network domain and planning permit procedure",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5d18ae878df0162c81bbf12a",
   "versionId": "1490017",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag van een domeintoelating samengevoegd met de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5d18ae878df0162c81bbf12a",
   "versionId": "1490017",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn, om een domeintoelating als vermeld in paragraaf 1, te verlenen of af te wijzen. De domeinbeheerders op wie het verzoek betrekking heeft, brengen het vergunningverlenende bestuursorgaan op de hoogte van hun beslissing en ze houden daarbij rekening met de volgende regelingen:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5d18ae878df0162c81bbf12a",
   "versionId": "1490017",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "1° als de vergunningsaanvraag onderworpen is aan een openbaar onderzoek als vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag nadat het openbaar onderzoek is afgesloten;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5d18ae878df0162c81bbf12a",
   "versionId": "1490017",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2° in alle andere gevallen wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. Die termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5d18ae878df0162c81bbf12a",
   "versionId": "1490017",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag van de domeintoelating geacht te zijn toegestaan."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5d18ae878df0162c81bbf12a",
   "versionId": "1490017",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Het vergunningverlenende bestuursorgaan brengt de aanvrager op de hoogte van de beslissingen over het verlenen van de domeintoelatingen en de omgevingsvergunning voor stedenbouwkundige handelingen met een aangetekende brief of met een andere beveiligde zending als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."
  }
 ],
 "actor": {
  "text": "Applicant, permit-granting authority and affected domain managers",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "action": {
  "text": "Submit domain authorisation and planning environmental permit applications together where both are required; authority requests affected domain decisions and notifies applicant by registered or other secure delivery.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Planned thermal network works under article 4/1.1.13 §1 require both authorisations.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Failure by domain manager to decide within applicable period means domain authorisation is deemed granted; not automatic environmental permission.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "Authority request within 10 days of application receipt; domain decision notification within 30 days from day after public inquiry ends or, otherwise, day after receipt of request; latter period may be extended once by reasoned 15 days.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 4/1.1.13 §2. Verify procedural references, current implementing rules, and other required permits.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-2ec506c44a92fe106a3feb51 (context)

```text
§ 1. De warmte- of koudenetbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van leidingen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen als hij over een voorafgaande domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
```

### flemish-energy-decree-2009 p-5d18ae878df0162c81bbf12a (cited)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag van een domeintoelating samengevoegd met de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn, om een domeintoelating als vermeld in paragraaf 1, te verlenen of af te wijzen. De domeinbeheerders op wie het verzoek betrekking heeft, brengen het vergunningverlenende bestuursorgaan op de hoogte van hun beslissing en ze houden daarbij rekening met de volgende regelingen:
1° als de vergunningsaanvraag onderworpen is aan een openbaar onderzoek als vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag nadat het openbaar onderzoek is afgesloten;
2° in alle andere gevallen wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. Die termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag van de domeintoelating geacht te zijn toegestaan.
Het vergunningverlenende bestuursorgaan brengt de aanvrager op de hoogte van de beslissingen over het verlenen van de domeintoelatingen en de omgevingsvergunning voor stedenbouwkundige handelingen met een aangetekende brief of met een andere beveiligde zending als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

