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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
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

## lk-019a77dd-79b3-484e-91dd-b17b8a074d06

- inputSha256: `bb83ed1273d478307f3a7ffe47f7691e3c47438ed182660c86109a4cf78012ea`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-019a77dd-79b3-484e-91dd-b17b8a074d06",
 "kind": "reference",
 "title": "Delegated EPB requirements for works not requiring a planning permit or notification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ae682ffec70ff4ff862bf4ff",
   "versionId": "1312295",
   "versionStart": "2017-03-30",
   "versionEnd": "",
   "quote": "§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Determine EPB requirements for existing buildings when works, modifications or acts determining energy performance do not require the specified environmental planning permit application or notification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Existing building; energy-performance-determining work; no specified permit application or notification required.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 11.1.1 §2. Absence of permit does not by itself establish absence of EPB requirements; verify implementing rules.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (context)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (cited)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

## lk-9972e52d-3d6c-4c75-9e44-4c104986450e

- inputSha256: `ad04bd56961a7f89391b604e250754a3c9d7fdd322cb7963850112bcfd939a97`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9972e52d-3d6c-4c75-9e44-4c104986450e",
 "kind": "reference",
 "title": "Delegated technical conditions for EV charging installations",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ece2138c7fba1978dc5c6c4a",
   "versionId": "1409363",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May determine conditions for electrical installation components, including charging points, conduits, cable trays, connection and switchboards.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 11/1.1.1 §4. Delegation only; verify implementing regulations and electrical installation requirements.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-11c1666eff56d1bbe1a20e1a (context)

```text
§ 3. De Vlaamse Regering kan uitzonderingen bepalen op de verplichtingen, vermeld in paragraaf 1 en paragraaf 2.
```

### flemish-energy-decree-2009 p-ece2138c7fba1978dc5c6c4a (cited)

```text
§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen.
```

### flemish-energy-decree-2009 p-83fd66b81172fddba6f832a4 (context)

```text
§ 1. De Vlaamse Regering kan de deelname aan examens of opleidingen afhankelijk stellen van de betaling van een retributie.
```

## lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb

- inputSha256: `cc3a54f9ab1224372834d7ca7b1f8792d11e6c5abd8d605e5147590a472ef14d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb",
 "kind": "reference",
 "title": "EPB reporter central heating generator efficiency deviation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2.7.11. Opwekkers voor centrale verwarming"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2."
  }
 ],
 "actor": {
  "text": "Authority calculating administrative fine for EPB reporter",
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
  "text": "Calculate deviation in m2 from declared minus observed installation efficiency multiplied by declared gross floor area.",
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
   "text": "Observed installation efficiency lower than declared.",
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
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Annex part 2 section 2.7.11; deviation is not itself monetary penalty.",
  "Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-27a644f55a03dc047ab48af8 (context)

```text
3° Ainst,vent,net,vaststelling: de bij controle vastgestelde waarde van de netto vloeroppervlakte die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de betreffende ventilatie-installatie;
2° Als bij controle de vastgestelde waarde van de systeemfactor voor centrale ventilatiesystemen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, als volgt bepaald:
(f sys,vent,aangifte - fsys,vent,vaststelling) . Asys,vent,net,vaststelling)
waarbij:
1° f sys,vent,aangifte: de waarde van de systeemfactor van het centrale ventilatiesysteem die in de EPB-aangifte vermeld is, (-);
2° fsys,vent,vaststelling: de waarde van de systeemfactor van het centrale ventilatiesysteem die bij controle vastgesteld is, (-);
3° Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de ventilatie-installatie in kwestie.
2.7.8. Verlichting
Als bij controle voor een ruimte de vastgestelde waarde van het equivalente specifiek geïnstalleerd vermogen voor verlichting groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen voor die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
wequiv,rm r,vaststelling - wequiv,rm r,aangifte) . Alight,net,vaststelling
waarbij:
1° wequiv,rm r,vaststelling: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die bij controle vastgesteld is, uitgedrukt in W;
2° wequiv,rm r,aangifte: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
3° Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin de waarde van het equivalente specifiek geïnstalleerd vermogen die in de EPB-aangifte vermeld is, afwijkt ten opzichte van de waarde van het equivalente specifiek geïnstalleerd vermogen die bij controle vastgesteld is.
2.7.9. Energieverbruiksmeters
Als bij controle blijkt dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters (er is geen meter geplaatst of de meter voldoet niet aan de minimaal vereiste karakteristieken) in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan Ainst,heat,net,vaststelling, zoals bepaald in 2.7.1, in geval van warmteproductie en gelijk aan Ainst,cool,net,vaststelling, zoals bepaald in 2.7.6, in geval van koeling.
2.7.10. Systemen van externe warmtelevering en alle andere opwekkers
Als bij controle de vastgestelde waarde van de systeemfactor voor een systeem van externe warmtelevering en andere opwekkers kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,aangifte - fsys,vaststelling . Asys,net,vaststelling)
waarbij:
```

### flemish-energy-decree-2009 p-53ef370658e8681c41bc845a (cited)

```text
1° fsys,aangifte: de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
2° fsys,vaststelling: de waarde van de systeemfactor die bij controle vastgesteld is, (-);
3° Asys,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de verwarmingsinstallatie in kwestie.
2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden
Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
Af,gross,aangifte - Af,gross,vaststelling
waarbij:
1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;
2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:
Asys,heat,net,vaststelling - Asys,heat,net,aangifte
waarbij:
a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
```

### flemish-energy-decree-2009 p-791d3810c9b2ef9d3faff237 (context)

```text
b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:
Asys,cool,net,vaststelling - Asyss,cool,net,aangifte
waarbij:
a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen:
Asys,vent,net,vaststelling - Asys,vent,net,aangifte
waarbij:
a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting:
Alight,net,vaststelling - Alight,net,aangifte
waarbij:
a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;
b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
:
2.9. Afwijkingen bij de bepaling van de lengte van circulatieleidingen en combilussen
Als bij controle de vastgestelde waarde van de lengte van een circulatieleiding of combilus meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in meter, op de volgende wijze bepaald:
waarbij:
```

## lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1

- inputSha256: `b24d70e490768f61c6125c3a348ebcfa2b24a42221eb1aa4639f1869bbbd31af`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1",
 "kind": "reference",
 "title": "EPB reporter exhaust flow overstatement deviation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2.4.3 Afvoervoorzieningen"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Vafvoer, aangifte - Vafvoer, vastgesteld"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "• Zoniet dient het minimum genomen te worden van volgende debieten:"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening"
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "3600 . Aafvoerkanaal, vastgesteld"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2."
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa"
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa"
  },
  {
   "id": "e20",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2."
  },
  {
   "id": "e21",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fe6395be419e2e5ca84d71dd",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd."
  }
 ],
 "actor": {
  "text": "Authority calculating administrative fine for EPB reporter",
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
   "e15",
   "e16",
   "e17",
   "e18",
   "e19",
   "e20",
   "e21"
  ]
 },
 "action": {
  "text": "Where declared exhaust exceeds observed exhaust, determine deviation as declared minus observed exhaust; sum eligible exhaust provisions, count only direct-outside exhaust if required, set noncompliant adjustable openings to zero, otherwise use minimum of observed nominal and associated duct flow; apply specified room-selection exceptions.",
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
   "e15",
   "e16",
   "e17",
   "e18",
   "e19",
   "e20",
   "e21"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Duct flow equals 3,600 times observed duct area in m2; door gap coefficients 3,600 at 2 Pa and 8,000 at 10 Pa.",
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
    "e15",
    "e16",
    "e17",
    "e18",
    "e19",
    "e20",
    "e21"
   ]
  }
 ],
 "limitations": [
  "Annex part 2 section 2.4.3; source has inconsistent supply/exhaust wording in blocks 96 and 101, so verify authentic text before implementing.",
  "Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-ec2e7e92ddaafb741e8fe41c (context)

```text
(Ioververhitting, vaststelling - Ioververhitting, aangifte)Vvaststelling
Waarin:
Ioververhitting, vaststelling de bij controle vastgestelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting, aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
2.4 Afwijking door niet correct te rapporteren op het vlak van ventilatie
2.4.1 Bepaling van de eisen
Als bij controle vastgesteld wordt dat voor een ruimte het geëiste minimale debiet in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking voor die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Veis, min, vastgesteld - Veis, min, aangifte
Waarin:
Veis, min, vastgesteld het opgelegde minimale nominale debiet voor die ruimte, zoals die op basis van de EPB-eis is bepaald bij controle, in m3/h;
Veis, min, aangifte het opgelegde minimale nominale debiet voor die ruimte, zoals opgegeven in de EPB-aangifte, in m3/h.
Als bij controle vastgesteld wordt dat voor een afvoerkanaal de geëiste minimale sectie in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking, uitgedrukt in m3/h, als volgt bepaald:
3600 (Aeis, min, vastgesteld - Aeis, min, aangifte)
Waarin:
Aeis, min, vastgesteld de opgelegde minimale sectie van het afvoerkanaal, zoals die op basis van de EPB-eis is vastgesteld bij controle, in m3/h;
Aeis, min, aangifte de opgelegde minimale sectie van het afvoerkanaal, zoals opgegeven in de EPB-aangifte, in m3/h
2.4.2 Toevoervoorzieningen
Als bij controle vastgesteld wordt dat het totale toevoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, aangifte - Vtoevoer, vastgesteld
```

### flemish-energy-decree-2009 p-d084547c0ac56381162fe3ad (cited)

```text
Waarin:
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;
Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h.
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte.
° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen.
° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd.
2.4.3 Afvoervoorzieningen
Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vafvoer, aangifte - Vafvoer, vastgesteld
Hierin zijn:
Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;
Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h.
```

### flemish-energy-decree-2009 p-fe6395be419e2e5ca84d71dd (context)

```text
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte.
° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen.
° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:
• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul.
• Zoniet dient het minimum genomen te worden van volgende debieten:
- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening
- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als
3600 . Aafvoerkanaal, vastgesteld
Met
Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin:
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd.
2.5. Afwijkingen bij het bepalen van de brutovloeroppervlakte
Als bij controle de vastgestelde waarde van de brutovloeroppervlakte meer dan 5 procent kleiner blijkt te zijn dan in de EPB-aangifte vermeld is, dan wordt de afwijking, uitgedrukt in m2, als volgt bepaald :
```

### flemish-energy-decree-2009 p-b4a8bb3e5ae5dfc767266746 (context)

```text
Abruto aangifte - Abruto vaststelling
waarin :
Abruto aangifte - Abruto vaststelling
waarin :
Abruto aangifte de in de EPB-aangifte vermelde waarde van de bruto-oppervlakte, in m2.
Abruto vastselling de bij controle vastgestelde bruto-oppervlakte, in m2. ».
2.6. Afwijkingen op het vlak van de netto-energiebehoefte voor verwarming
Als bij controle wordt vastgesteld dat de netto-energiebehoefte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking op het vlak van de netto-energiebehoefte voor verwarming, uitgedrukt in kWh/jaar, als volgt bepaald :
(Q heat net spec, vastgesteld - Qheat net spec, aangifte) Af,gross vastgesteld
waarin :
Qheat net spec, aangifte-de in de EPB-aangifte vermelde waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/m2.jaar;
Q heat net spec, vastgesteld de bij controle vastgestelde netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/ m2.jaar;
Af,gross vastgesteld de bij controle vastgestelde brutovloeroppervlakte in m2.
2.7. Afwijkingen van niet-conformiteit met de EPB-eisen op het vlak van de eisen voor technische installaties
2.7.1. Ketels op gasvormige en vloeibare brandstof
Als bij controle de vastgestelde waarde van het systeemrendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,aangifte - ηsys,vaststelling) Asys,heat,net,vaststelling
waarbij:
1° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
2° ηsys,vaststelling: de waarde van het systeemrendement die bij controle vastgesteld is, (-);
```

## lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae

- inputSha256: `f7544841d407202603800a945026175b3cbfc43051ecfa84619907fffdd8b0f2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae",
 "kind": "reference",
 "title": "EPB reporter multi-unit K-level reporting corrections",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Kvaststelling de bij controle vastgestelde waarde van het K-peil;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e2a362024e5a3027fd87faa6",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering"
  }
 ],
 "actor": {
  "text": "Authority calculating administrative fine for EPB reporter",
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
 "action": {
  "text": "Allocate K-level reporting deviation pro rata by unit heat-loss area excluding common parts; correct declared areas differing by more than 5% and incorrect protected-volume boundary when calculating established K-level; for incorrectly calculated or omitted building junctions under specified methods use Government-defined default values.",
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
 "conditions": [
  {
   "text": "Control of EPB declaration; applicable multi-unit K-level volume or building-junction method.",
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
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Area correction threshold strictly greater than 5% difference.",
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
  }
 ],
 "limitations": [
  "Annex part 2 sections 2.1.2 and 2.1.3; complete building-junction formula not asserted.",
  "Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2009 p-e2a362024e5a3027fd87faa6 (cited)

```text
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
AT, vaststelling de bij controle vastgestelde waarde van de warmteverliesoppervlakte van de betreffende bestemming, in m2.
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel.
Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :
0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)
waarin :
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;
AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;
AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2.
In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling.
Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling.
In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling.
Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling.
2.1.3 Afwijkingen bij de berekening van koudebruggen
Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering
- HTjunctions,controle = HT junctions,aangifte - HT junctions,foutief + ∑mk = lkcontrole bkΨ e,kcontrole / nk ∑rl = 1 bl χe, lcontrole / nl [W/K]
met :
- HTjunctions,contrôle de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen bepaald bij een controle, in W/K;
```

### flemish-energy-decree-2009 p-ecb578f928c47ecd5f837215 (context)

```text
- HTjunctions,aangifte de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen zoals bepaald in de EPB-aangifte, in W/K;
- HTunctions,foutief de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen die foutief werden bepaald in de EPB-aangifte, in W/K. De invloed van een bouwknoop is foutief bepaald in volgende gevallen :
- de bouwknoop is foutief gecatalogiseerd als een EPB-aanvaarde bouwknoop;
psiee of Xe is foutief berekend;
- lk,contrôle de totale lengte van de lineaire bouwknoop waarvan de invloed foutief bepaald of vergeten werd, bepaald met buitenafmetingen, in m;
- Ψe,controle de waarde bij ontstentenis uit tabel 2 voor de lineaire warmtedoorgangscoëfficiënt van de bouwknoop waarvan de invloed foutief bepaald of vergeten werd, in W/mK;
- Xe,controle de waarde bij ontstentenis uit tabel 3 voor de puntwarmtedoorgangscoëfficiënt van de bouwknoop waarvan de invloed foutief bepaald of vergeten werd, in W/K;
- bk temperatuurreductiefactoren bepaald volgens nadere specificaties vanwege de minister.
- nk en nl het aantal energiesectoren en delen van het gebouw met een andere bestemming waaraan de lineaire bouwknoop k of puntbouwknoop l grenst.
Als alleen de lengte van een lineaire bouwknoop of de reductiefactor b niet overeenstemt met de uitgevoerde situatie en de psie of Xe correct berekend zijn in de EPB-aangifte, zullen bij de berekening van Kvaststelling de foutieve lengtes waarmee HTjunctions,aangifte werd berekend, worden gecorrigeerd door de vastgestelde lengtes.
Als bij een controle van een EPB-aangifte wordt vastgesteld dat de invloed van bouwknopen niet in rekening is gebracht, of als de numerieke berekening niet voldoet aan de bepalingen zoals vastgelegd in het betreffende ministerieel besluit, wordt de invloed van de bouwknopen voor het berekenen van Kvaststelling bepaald aan de hand van de forfaitaire toeslag, vastgesteld door de Vlaamse Regering.
De maximale afwijking ten gevolge van een verkeerde berekening van de invloed van bouwknopen kan nooit meer bedragen dan de invloed van de bouwknopen voor het project berekend aan de hand van optie C.
2.2 Afwijking door niet correct te rapporteren op het vlak van de globale energetische prestatie
Als bij controle de vastgestelde waarde van het E-peil voor één of meerdere bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van de globale energetische prestatie, uitgedrukt in MJ/jaar, als volgt bepaald:
Ekarakteristiek jaarlijks primair energieverbruik, vaststelling - Ekarakteristiek jaarlijks primair energieverbruik, aangifte
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, vaststelling de bij controle vastgestelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar.
2.3 Afwijking door niet correct te rapporteren op het vlak van het risico op oververhitting
Als bij controle de vastgestelde waarde voor het risico op oververhitting groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
```

## lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93

- inputSha256: `f785af3c3460c64886e3a8da3180910115aeba1fdb03b2d8043863dbe402509c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93",
 "kind": "prohibition",
 "title": "EPB reporter must not solicit energy supply or compliance measures",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5ab220046569b68baec21c40",
   "versionId": "1312298",
   "versionStart": "2017-03-30",
   "versionEnd": "",
   "quote": "Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen."
  }
 ],
 "actor": {
  "text": "EPB reporter",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Refrain from commercial proposals about energy supply to the building or measures to achieve EPB compliance.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "During contact with the declarant.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 11.1.6/1 §1; distinguish independent technical advice from commercial proposals.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

## lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6

- inputSha256: `34e3257a3c6a0a7f755d61fbcccc0c77b1fd00811f5a4d8ef6a36d02ccfb95e6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6",
 "kind": "obligation",
 "title": "EPB reporter qualifying diploma requirement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "1° architect;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "2° burgerlijk ingenieur-architect;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "3° burgerlijk ingenieur;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "4° industrieel ingenieur;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "5° technisch ingenieur;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "6° bio-ingenieur;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "8° architect-assistent;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "9° bachelor in de Bouw(kunde);"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "11° bachelor in de (Toegepaste) Architectuur;"
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "12° interieurarchitect;"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "13° master in de Architectuur;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "14° master in de Ingenieurswetenschappen;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;"
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "16° master in de Industriële Wetenschappen;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "17° master in de Bio-ingenieurswetenschappen."
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f2a7d9c97fd201e67b1907c0",
   "versionId": "1445194",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties."
  }
 ],
 "actor": {
  "text": "Natural person acting as EPB reporter, or manager, director or employee of legal person acting as reporter",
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
   "e15",
   "e16",
   "e17",
   "e18",
   "e19"
  ]
 },
 "action": {
  "text": "Hold one of the listed diplomas or an equivalent diploma, without prejudice to delegated training, professional knowledge and experience conditions.",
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
   "e15",
   "e16",
   "e17",
   "e18",
   "e19"
  ]
 },
 "conditions": [
  {
   "text": "Acting as EPB reporter.",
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
    "e15",
    "e16",
    "e17",
    "e18",
    "e19"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Government may extend list with recognised professional qualifications under referenced qualifications decree.",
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
    "e15",
    "e16",
    "e17",
    "e18",
    "e19"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 10.1.3 §1. The source's numbered point 7 is omitted; verify exact diploma equivalence, recognised qualifications, registration and other recognition requirements.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-6fd57c7c437469d5a7faecf5 (context)

```text
Een groenestroomcertificaat of warmtekracht-certificaat dat ingediend wordt in het kader van de certificatenverplichting, in de zin van artikel 7.1.5, § 1, in de periode van 1 mei van het jaar n tot en met 30 april van het jaar n+1, wordt geacht te zijn ingediend in het kader van de certificatenverplichting van het jaar n.
```

### flemish-energy-decree-2009 p-f2a7d9c97fd201e67b1907c0 (cited)

```text
§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring.
Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:
1° architect;
2° burgerlijk ingenieur-architect;
3° burgerlijk ingenieur;
4° industrieel ingenieur;
5° technisch ingenieur;
6° bio-ingenieur;
7° ...;
8° architect-assistent;
9° bachelor in de Bouw(kunde);
10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;
11° bachelor in de (Toegepaste) Architectuur;
12° interieurarchitect;
13° master in de Architectuur;
14° master in de Ingenieurswetenschappen;
15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;
16° master in de Industriële Wetenschappen;
17° master in de Bio-ingenieurswetenschappen.
Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties.
```

### flemish-energy-decree-2009 p-31920b88fcf382af3ecb1f48 (context)

```text
Onverminderd artikel 11.1.6/1, § 1, tweede en derde lid, kan de Vlaamse Regering bijkomende voorwaarden vastleggen betreffende de onafhankelijke wijze van handelen van de verslaggever ten aanzien van opdrachtgevers en commerciële belangen.
De Vlaamse Regering kan categorieën van verslaggevers bepalen.
De Vlaamse Regering legt de procedure voor de erkenning van de verslaggevers vast.
```

## lk-7eaa04e3-ff32-4232-9946-605172e05bd7

- inputSha256: `2bf945f84239b05b738516d82f9f95729e2c2321528d9958d3741c5361b7a1e5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7eaa04e3-ff32-4232-9946-605172e05bd7",
 "kind": "reference",
 "title": "EPB reporter technical-installation floor-area deviations",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Af,gross,aangifte - Af,gross,vaststelling"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Asys,heat,net,vaststelling - Asys,heat,net,aangifte"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-53ef370658e8681c41bc845a",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Asys,cool,net,vaststelling - Asyss,cool,net,aangifte"
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "3° in geval van energieprestatie van ventilatiesystemen:"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Asys,vent,net,vaststelling - Asys,vent,net,aangifte"
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;"
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "4° in geval van verlichting:"
  },
  {
   "id": "e20",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Alight,net,vaststelling - Alight,net,aangifte"
  },
  {
   "id": "e21",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;"
  },
  {
   "id": "e22",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-791d3810c9b2ef9d3faff237",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt."
  }
 ],
 "actor": {
  "text": "Authority calculating administrative fine for EPB reporter",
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
   "e15",
   "e16",
   "e17",
   "e18",
   "e19",
   "e20",
   "e21",
   "e22"
  ]
 },
 "action": {
  "text": "Determine deviation for specified direct electric heating and water heating gross floor area as declared minus observed area where observed gross area more than 5% smaller; for specified heating, cooling, ventilation and lighting net areas where observed area more than 5% greater, calculate observed minus declared served area according to system category.",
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
   "e15",
   "e16",
   "e17",
   "e18",
   "e19",
   "e20",
   "e21",
   "e22"
  ]
 },
 "conditions": [
  {
   "text": "Applicable technical-installation requirements and stated direction of area discrepancy.",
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
    "e15",
    "e16",
    "e17",
    "e18",
    "e19",
    "e20",
    "e21",
    "e22"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Strictly greater than 5% discrepancy in relevant direction.",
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
    "e15",
    "e16",
    "e17",
    "e18",
    "e19",
    "e20",
    "e21",
    "e22"
   ]
  }
 ],
 "limitations": [
  "Annex part 2 section 2.8; use original area definitions and verify typographic variable spellings in authentic version.",
  "Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-27a644f55a03dc047ab48af8 (context)

```text
3° Ainst,vent,net,vaststelling: de bij controle vastgestelde waarde van de netto vloeroppervlakte die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de betreffende ventilatie-installatie;
2° Als bij controle de vastgestelde waarde van de systeemfactor voor centrale ventilatiesystemen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, als volgt bepaald:
(f sys,vent,aangifte - fsys,vent,vaststelling) . Asys,vent,net,vaststelling)
waarbij:
1° f sys,vent,aangifte: de waarde van de systeemfactor van het centrale ventilatiesysteem die in de EPB-aangifte vermeld is, (-);
2° fsys,vent,vaststelling: de waarde van de systeemfactor van het centrale ventilatiesysteem die bij controle vastgesteld is, (-);
3° Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de ventilatie-installatie in kwestie.
2.7.8. Verlichting
Als bij controle voor een ruimte de vastgestelde waarde van het equivalente specifiek geïnstalleerd vermogen voor verlichting groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen voor die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
wequiv,rm r,vaststelling - wequiv,rm r,aangifte) . Alight,net,vaststelling
waarbij:
1° wequiv,rm r,vaststelling: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die bij controle vastgesteld is, uitgedrukt in W;
2° wequiv,rm r,aangifte: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
3° Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin de waarde van het equivalente specifiek geïnstalleerd vermogen die in de EPB-aangifte vermeld is, afwijkt ten opzichte van de waarde van het equivalente specifiek geïnstalleerd vermogen die bij controle vastgesteld is.
2.7.9. Energieverbruiksmeters
Als bij controle blijkt dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters (er is geen meter geplaatst of de meter voldoet niet aan de minimaal vereiste karakteristieken) in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan Ainst,heat,net,vaststelling, zoals bepaald in 2.7.1, in geval van warmteproductie en gelijk aan Ainst,cool,net,vaststelling, zoals bepaald in 2.7.6, in geval van koeling.
2.7.10. Systemen van externe warmtelevering en alle andere opwekkers
Als bij controle de vastgestelde waarde van de systeemfactor voor een systeem van externe warmtelevering en andere opwekkers kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,aangifte - fsys,vaststelling . Asys,net,vaststelling)
waarbij:
```

### flemish-energy-decree-2009 p-53ef370658e8681c41bc845a (cited)

```text
1° fsys,aangifte: de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
2° fsys,vaststelling: de waarde van de systeemfactor die bij controle vastgesteld is, (-);
3° Asys,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de verwarmingsinstallatie in kwestie.
2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden
Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
Af,gross,aangifte - Af,gross,vaststelling
waarbij:
1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;
2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:
Asys,heat,net,vaststelling - Asys,heat,net,aangifte
waarbij:
a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
```

### flemish-energy-decree-2009 p-791d3810c9b2ef9d3faff237 (context)

```text
b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:
Asys,cool,net,vaststelling - Asyss,cool,net,aangifte
waarbij:
a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen:
Asys,vent,net,vaststelling - Asys,vent,net,aangifte
waarbij:
a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting:
Alight,net,vaststelling - Alight,net,aangifte
waarbij:
a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;
b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
:
2.9. Afwijkingen bij de bepaling van de lengte van circulatieleidingen en combilussen
Als bij controle de vastgestelde waarde van de lengte van een circulatieleiding of combilus meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in meter, op de volgende wijze bepaald:
waarbij:
```

### flemish-energy-decree-2009 p-967fd5c5400304fc6fc6e85a (context)

```text
lcirc,vaststelling - lcirc,aangifte
1° lcirc,vaststelling: de lengte die bij controle vastgesteld is, uitgedrukt in meter, van de circulatieleiding of combilus;
2° lcirc,aangifte: de waarde van de lengte die in de EPB-aangifte vermeld is, uitgedrukt in meter, van de circulatieleiding of combilus.
:
2.10. Afwijking bij de rapportering van de geldende eisen voor technische installaties
Als bij controle blijkt dat een eis voor technische installaties van toepassing is in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking, uitgedrukt in m2, per geldende eis die niet gerapporteerd is, gelijk aan:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties: Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties: Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen: Asys,vent,net,vaststelling de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting: Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimtes waarvoor de eis voor technische installaties voor verlichting van toepassing is;
5° in geval van directe elektrische verwarming en elektrische doorstroomtoestellen en boilers: Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
:
2.11. Afwijking bij de rapportering van circulatieleidingen en combilussen
Als bij controle blijkt dat een circulatieleiding of combilus geplaatst is in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan de lengte in meter van de circulatieleiding of combilus die bij controle vastgesteld is.
2.12. Afwijking door niet correct te rapporteren op het vlak van het S-peil
Als bij controle de vastgestelde waarde van het S-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Svaststelling - Saangifte)Abol, vaststelling
waarin:
Svaststelling de bij controle vastgestelde waarde van het S-peil, in kWh/m²;
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
```

## lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5

- inputSha256: `c9537a035e5db8df04587636a5aac832b4cf566b31802b61f471875c4454c901`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5",
 "kind": "reference",
 "title": "Renewable energy minimum within EPB requirements",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-95fcd55aa066ad48c1b4f0ac",
   "versionId": "1182024",
   "versionStart": "2011-12-15",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald."
  }
 ],
 "actor": {
  "text": "Flemish Government.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May set a minimum renewable energy level when determining EPB requirements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "New buildings and existing buildings undergoing major renovation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 11.1.3 delegates authority; it does not itself specify the minimum or create a universal contractor obligation.",
  "Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-72d21364964cc45207ea6dea (context)

```text
Bij nieuwe gebouwen wordt, voordat met de bouw gestart wordt, de technische, milieutechnische en economische haalbaarheid in aanmerking genomen van alter- natieve systemen zoals :
1° gedecentraliseerde systemen voor energievoorziening die gebaseerd zijn op hernieuwbare energiebronnen;
2° kwalitatieve warmte-krachtinstallatie;
3° stads- of blokverwarming of -koeling, indien beschikbaar;
4° warmtepompen.
De Vlaamse Regering kan bepalen dat die haalbaarheidsstudie kan worden verricht voor afzonderlijke gebouwen of groepen van soortgelijke gebouwen of voor soortgelijke ge- bouwen in hetzelfde gebied.
```

### flemish-energy-decree-2009 p-95fcd55aa066ad48c1b4f0ac (cited)

```text
De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald.
```

### flemish-energy-decree-2009 p-cefa83e9874726dd1fde6a12 (context)

```text
Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren.
Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum.
```

