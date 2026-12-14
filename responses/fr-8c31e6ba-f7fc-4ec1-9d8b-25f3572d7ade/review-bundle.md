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
  "seconds": 11.9,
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

## lk-13cce71a-6438-4fd3-9af7-12e141ab1517

- inputSha256: `dd888532207b183310341def920534cb2b715d6c908e908c67c539a105eb8c76`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-13cce71a-6438-4fd3-9af7-12e141ab1517",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Protected customer premium uplift termination for article 6.4.1/1/4",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-405f8d94dd88e368ff31ed07",
   "versionId": "1508262",
   "versionStart": "2024-03-31",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid is de verhoging voor beschermde afnemers niet meer van toepassing op aanvragen voor de uitbetaling van de premie, vermeld in artikel 6.4.1/1/4, die worden ingediend vanaf 1 januari 2025."
  }
 ],
 "actor": {
  "text": "Protected customers applying for payout under article 6.4.1/1/4",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The protected-customer uplift no longer applies to payout applications submitted from 1 January 2025",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.4.1/6/2., publisher version 1508262, recorded start 2024-03-31T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-f8e4c49a6ceae211c344beb7 (context)

```text
§ 2. ...
```

### flemish-energy-decree-2010 p-405f8d94dd88e368ff31ed07 (cited)

```text
Voor beschermde afnemers worden de premies, vermeld in artikel 6.4.1/1/2 en artikel 6.4.1/1/4 met 20% verhoogd. Voor beschermde afnemers worden de premies, vermeld in artikel 6.4.1/1/3 met 50% verhoogd.
In afwijking van het eerste lid is de verhoging voor beschermde afnemers niet meer van toepassing op aanvragen voor de uitbetaling van de premie, vermeld in artikel 6.4.1/1/4, die worden ingediend vanaf 1 januari 2025.
```

### flemish-energy-decree-2010 p-026fe68fc159023369393b31 (context)

```text
...
```

## lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048

- inputSha256: `8fcad8c370a380ca457df2d0e849f5f9ff39403d0217c8f1bdad2ecf604bb68e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Network operator designation announcement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-7a118786f210724941727f8f",
   "versionId": "1512664",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Het opstarten van de procedure tot aanwijzing van een of meer netbeheerders wordt door de Vlaamse Nutsregulator bekendgemaakt in het Belgisch Staatsblad met een aankondiging."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Announce the start of the network-operator designation procedure in the Belgian Official Gazette",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 3.1.21., publisher version 1512664, recorded start 2025-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-92168719ab3a03746d6a5535 (context)

```text
De Vlaamse Nutsregulator kan beslissen dat er geen blijk van professionele betrouwbaarheid wordt gegeven door degene :
1° die zelf, of waarvan een bestuurs- of directielid, bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld is geweest voor een misdrijf dat zijn professionele integriteit aantast;
2° die bij zijn beroepsuitoefening een ernstige fout heeft begaan, vastgesteld op elke grond die de Vlaamse Nutsregulator aannemelijk kan maken;
3° die niet voldaan heeft aan de verplichtingen inzake de betaling van de bijdragen voor de sociale zekerheid die op hem rusten overeenkomstig de Belgische wetgeving of de wetgeving van het land waar hij gevestigd is;
4° die niet voldaan heeft aan de verplichtingen inzake de betaling van belastingen die op hem rusten overeenkomstig de Belgische wetgeving of de wetgeving van het land waar hij gevestigd is;
5° die zich schuldig heeft gemaakt aan het afleggen van valse verklaringen bij het verstrekken van inlichtingen die op grond van titels IV, V, VI en hoofdstuk I tot en met IV van titel VII van het Energiedecreet van 8 mei 2009, en de uitvoeringsbesluiten
ervan verstrekt moeten worden;
6° die een gerechtelijk akkoord heeft verkregen, voor wie een procedure van gerechtelijk akkoord aanhangig is, of die het voorwerp is van een soortgelijke procedure die bestaat in de wetgevingen en reglementeringen van de lidstaten van de Europese Unie.
```

### flemish-energy-decree-2010 p-7a118786f210724941727f8f (cited)

```text
Het opstarten van de procedure tot aanwijzing van een of meer netbeheerders wordt door de Vlaamse Nutsregulator bekendgemaakt in het Belgisch Staatsblad met een aankondiging.
De aankondiging vermeldt onder meer :
1° de naam, het adres, het telefoon- en faxnummer van de Vlaamse Nutsregulator;
2° de termijn waarin de aanvragen tot aanwijzing als netbeheerder ingediend moeten worden;
3° de stukken die nodig zijn om na te gaan of de kandidaat-netbeheerder :
a) over een voldoende technische, financiële en organisatorische capaciteit beschikt;
b) voldoet aan de voorwaarden betreffende professionele betrouwbaarheid;
c) over de volle eigendom of een exploitatierecht over het distributienet of het plaatselijk vervoernet van elektriciteit beschikt of zal beschikken op het ogenblik van zijn aanwijzing;
d) voldoet aan de voorwaarden betreffende beheersmatige en juridische onafhankelijkheid ten aanzien van producenten, invoerders van buitenlands aardgas, houders van een leveringsvergunning, aanbieders van energiediensten, ESCO's en aggregatoren;
e) beschikt over een voldoende capaciteit om bij de uitoefening van zijn activiteiten inzake databeheer te voldoen aan de vereisten van de algemene verordening gegevensbescherming;
f) beschikt over een voldoende capaciteit om de uniforme voorwaarden na te leven voor een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen.
4° de wijze waarop het dossier van de kandidaat-netbeheerders samengesteld moet zijn.
Met behoud van de toepassing van de bepalingen in lid 2, 3°, bevat het dossier minstens :
1° een schriftelijk en door de gemeente of groep van gemeenten ondertekend voorstel tot aanwijzing, als de kandidaat-netbeheerder, overeenkomstig artikel 4.1.1 van het Energiedecreet van 8 mei 2009, voorgesteld wordt door een gemeente of een groep van gemeenten;
2° een gedetailleerde omschrijving van het gebied waarop de aanvraag betrekking heeft.
```

### flemish-energy-decree-2010 p-b910213a19f419e86a64ebb7 (context)

```text
De aanvraag tot aanwijzing als netbeheerder wordt gericht aan de Vlaamse Nutsregulator, en wordt ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs.
```

## lk-19c705ef-3a8f-4c64-9658-fbc352194ae4

- inputSha256: `12a146c2d92ef68bcbe37cbaf2d74ccfee51b0d793c0e990e0cc30d0722e60c6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-19c705ef-3a8f-4c64-9658-fbc352194ae4",
 "kind": "reference",
 "title": "Flemish Energiebesluit: Electricity origin reference source designation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-7f40700ee1f3ee4005aa690a",
   "versionId": "1512777",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "De Vlaamse Nutsregulator bepaalt de referentiebronnen waarnaar moet worden verwezen conform artikel 7.4.1, eerste lid, 2°, van het Energiedecreet van 8 mei 2009."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Determine the reference sources under the cited Energy Decree provision",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.3.4., publisher version 1512777, recorded start 2025-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-60b6e0d8fb531270c0963807 (context)

```text
De Vlaamse Nutsregulator gaat na of de informatie die de leverancier tijdens het voorgaande kalenderjaar, correct is en in overeenstemming is met de bepalingen van dit hoofdstuk. De leverancier dient voor de controle, vermeld in het eerste lid, jaarlijks voor 31 maart de nodige verantwoordingsstukken in bij de Vlaamse Nutsregulator. De Vlaamse Nutsregulator beoordeelt die en maakt het resultaat van zijn controle bekend in de vorm van een rapport op de website van de Vlaamse Nutsregulator, samen met de percentages voor de oorsprong van de elektriciteit die de leveranciers aanleveren en hanteren.
```

### flemish-energy-decree-2010 p-7f40700ee1f3ee4005aa690a (cited)

```text
De Vlaamse Nutsregulator bepaalt de referentiebronnen waarnaar moet worden verwezen conform artikel 7.4.1, eerste lid, 2°, van het Energiedecreet van 8 mei 2009.
```

### flemish-energy-decree-2010 p-53b2a4435472952e72d502e5 (context)

```text
§ 1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit immobiliseren van het gemiddeld aantal certificaten die ze in de periode 1 november 2011 tot 1 november 2012 in hun bezit hadden :
1° een totaal van 1 500 000 groenestroomcertificaten, te weten :
a) een totaal van 650 000 groenestroomcertificaten tot 1 juli 2016;
b) een totaal van 850 000 groenestroomcertificaten tot 1 juli 2016;
2° een totaal van 1 000 000 warmtekrachtcertificaten, te weten :
a) een totaal van 450 000 warmtekrachtcertificaten tot 1 juli 2016;
b) een totaal van 550 000 warmtekrachtcertificaten tot 1 juli 2016.
```

## lk-25e7344b-1f73-48fa-a24c-fd4d617273ec

- inputSha256: `a214c9f4aa818adcf5f273bf8cfa32bcf3cf2ab6023cf9692a5b045c9359787c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-25e7344b-1f73-48fa-a24c-fd4d617273ec",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Large non-residential EPC label E baseline from 2030",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-250ccb99a9311fb47c8e0214",
   "versionId": "1508362",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt."
  }
 ],
 "actor": {
  "text": "Large non-residential unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Continuously hold a valid non-residential EPC showing at least label E from 1 January 2030 under the baseline provision",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "From 1 January 2030",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Minimum label E",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 9.2.6/3., publisher version 1508362, recorded start 2024-07-05T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "Earlier or different requirements apply to specified public-sector units in subsequent wording; do not apply baseline universally."
 ]
}
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (context)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (cited)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

### flemish-energy-decree-2010 p-26c8c70646ccbcfd45e8f678 (context)

```text
Elk klein niet-residentieel gebouw of elke kleine niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen waaruit blijkt dat, afhankelijk van het type bebouwing, het volgende minimale label behaald is:
2030 2035 2040
kleine niet-residentiële eenheid (kNR) in gebouw met meerdere eenheden of kNR in een gesloten bebouwing D C C
kNR in open of half open bebouwing E D C
In afwijking van het eerste lid kunnen kleine niet-residentiële eenheden er ook voor kiezen om vanaf 1 januari 2030 te voldoen aan de verplichting, vermeld in artikel 9.2.6/3, die wordt opgelegd aan grote niet-residentiële eenheden.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar of als er een erfpacht of opstalrecht op het kleine niet-residentiële gebouw of de kleine niet-residentiële gebouweenheid bestaat, door respectievelijk de erfpachter of de opstalhouder van de kleine niet-residentiële gebouwen en de kleine niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid dienen kleine niet-residentiële eenheden die in hun geheel afgebroken worden, niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de kleine niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens een kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
```

## lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1

- inputSha256: `e6ec894e09c662e155ebcafafe80867fa49fbda764606fe588086116a252d50f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1",
 "kind": "prohibition",
 "title": "Flemish Energiebesluit: Pre-July 2025 invoice reuse restriction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-8b96a4e8fc53106f21a3956f",
   "versionId": "1527401",
   "versionStart": "2025-07-01",
   "versionEnd": "2026-12-31",
   "quote": "Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling."
  }
 ],
 "actor": {
  "text": "Applicant for a similar energy premium",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cannot reuse invoices or invoice portions already taken into account for the identified premium or housing allowance where the prior application was submitted before 1 July 2025",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.4.1/6., publisher version 1527401, recorded start 2025-07-01T00:00:00, recorded end 2026-12-31T00:00:00; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "The quoted version is replaced by a later version; see successor lk-ffd6353d-e799-4525-a826-e03746455450. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.",
  "Art. 66 of the decree of 29 May 2026 keeps this version of art. 6.4.1/6 (with art. 6.4.1/5/2) applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; for other applications the successor applies from that date."
 ]
}
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (context)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (cited)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-628195a9b5698b859f4e8212 (context)

```text
In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In afwijking van het tweede lid worden de verhogingen, vermeld in artikel 6.4.1/1, derde, vierde en zesde lid, alleen toegekend voor premieaanvragen die vóór 1 juli 2025 zijn ingediend
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.
```

## lk-33906a1a-0bb3-4e59-944f-fdba85b7f304

- inputSha256: `be36ba0a5acedaa68d9d8771e791513e008394381e55021edc7d044a89464e57`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-33906a1a-0bb3-4e59-944f-fdba85b7f304",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Agricultural building potential EPB exemptions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-861e5094a466b0dcb66f7439",
   "versionId": "1483052",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."
  }
 ],
 "actor": {
  "text": "Low-energy agricultural buildings and agricultural buildings used by a sector covered by an energy performance policy agreement",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May be exempted from one or more EPB requirements; EPW and EPN units are excluded from this provision",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1483052, recorded period 2023-09-07T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-7baaf2b6af4214a392e95e10 (context)

```text
§ 7. De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de procedure tot het aanvragen van de uitbetaling.
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (cited)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (context)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

## lk-39c9e953-6784-4cda-82e2-6f2358b91764

- inputSha256: `63c517f21ff56428ddfaa3b8c8ac38d4f52147b6ef9ec91ab65a28bc187976e1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-39c9e953-6784-4cda-82e2-6f2358b91764",
 "kind": "financial",
 "title": "Flemish Energiebesluit: Selected renewable energy project security",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-b719c1c8ac02a8a777a3f678",
   "versionId": "1526516",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "Voor alle geselecteerde projecten wordt een borg gesteld ten gunste van het Vlaamse Gewest. De borg bedraagt 7,5% van het steunbedrag dat is opgenomen in de beslissing, vermeld in § 3, tiende lid, en bedraagt minstens 2000 euro."
  }
 ],
 "actor": {
  "text": "Selected project beneficiary",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide security in favour of the Flemish Region",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Selected project",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "7.5% of the support amount and at least EUR 2,000",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 7.11.3., publisher version 1526516, recorded start 2025-05-20T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-ecf43a8fbdd277a399c90840 (context)

```text
Het steunbedrag dat wordt uitbetaald, is gelijk aan de aangevraagde steun, vermeld in paragraaf 1, tweede lid, 7°. Dat steunbedrag wordt gestaafd met facturen. Het steunbedrag dat wordt uitbetaald, ligt in geen geval hoger dan het maximaal toegekende steunbedrag uit de beslissing, vermeld in het tiende lid, en ligt in geen geval hoger dan toegelaten overeenkomstig artikel 7.1.1.
Het steunbedrag kan nooit meer bedragen dan 100% van de kosten, die in aanmerking komen vermeld in het zesde lid. Projecten met een steunbedrag dat meer bedraagt dan 100% van de kosten die in aanmerking komen, vermeld in het zesde lid, komen niet in aanmerking voor steun.
```

### flemish-energy-decree-2010 p-b719c1c8ac02a8a777a3f678 (cited)

```text
§ 4. Voor alle geselecteerde projecten wordt een borg gesteld ten gunste van het Vlaamse Gewest. De borg bedraagt 7,5% van het steunbedrag dat is opgenomen in de beslissing, vermeld in § 3, tiende lid, en bedraagt minstens 2000 euro. Uiterlijk zestig dagen na de betekening van de beslissing, vermeld in § 3, tiende lid, stelt de begunstigde de borg en bezorgt deze digitaal via een elektronisch formulier op de website van het VEKA aan het VEKA. Als de aanvrager de borg niet stelt binnen de vooropgestelde termijn, wordt hij voor een jaar vanaf de datum van de betekening van de beslissing uitgesloten van deelname aan de call voor de ondersteuning van middelgrote installaties op basis van zonne-energie en kleine en middelgrote windturbines.
```

### flemish-energy-decree-2010 p-334463479cb2deee4dc8f1bd (context)

```text
§ 5. Projecten op basis van zonne-energie en projecten op basis van windenergie kunnen alleen aanspraak maken op het volledige aangevraagde steunbedrag, vermeld in paragraaf 3, als ze uiterlijk respectievelijk achttien maanden en vierentwintig maanden na de datum van de beslissing, vermeld in paragraaf 3, tiende lid, in dienst genomen zijn.
Het steunbedrag wordt met 20% verminderd voor projecten die in het daaropvolgende jaar in dienst genomen zijn. Dat is voor projecten op basis van zonne-energie achttien tot dertig maanden na de datum van de beslissing, vermeld in § 3, tiende lid, en voor projecten op basis van windenergie in het derde jaar na de datum van de beslissing, vermeld in § 3, tiende lid. Projecten op basis van zonne-energie en projecten op basis van windenergie die langer dan respectievelijk dertig maanden en drie jaar na de datum van de beslissing, vermeld in § 3, tiende lid, in dienst genomen zijn, verliezen hun recht op steun volledig.
```

## lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241

- inputSha256: `1fbfe770a903588b0f77246837ca19af847231d3475c1ff9b3f225e6e927ed39`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241",
 "kind": "financial",
 "title": "Flemish Energiebesluit: Distribution operator compensation for actual reported premiums",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d2505459edb5af57390eb267",
   "versionId": "1527403",
   "versionStart": "2025-07-01",
   "versionEnd": "2899-12-31",
   "quote": "Alleen effectief toegekende en gerapporteerde premies komen in aanmerking voor de vergoedingen waarvoor de elektriciteitsdistributienetbeheerder een schuldvordering indient."
  }
 ],
 "actor": {
  "text": "Electricity distribution network operator compensation claims",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Only actually granted and reported premiums qualify for compensation under this paragraph",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.4.1/12., publisher version 1527403, recorded start 2025-07-01T00:00:00, recorded end 2899-12-31T00:00:00; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-836e4cdf30c5caa455bb4429 (context)

```text
§4. In afwijking van paragraaf 1 wordt aan de elektriciteitsdistributienetbeheerder een vergoeding toegekend ten laste van de uitgavenbegroting van de Vlaamse Gemeenschap, of ten laste van de middelen die in het Energiefonds beschikbaar zijn om de verplichtingen, vermeld in artikel 6.4.1/6/1, van dit besluit, uit te voeren voor de premies voor de werken, vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de vergoedingen, vermeld in artikel 5.192 van het voormelde besluit, en met uitzondering van de kosten waarvoor andere vergoedingen van de Vlaamse overheid voor diezelfde actieverplichtingen zijn ontvangen. De minister bepaalt jaarlijks het bedrag van de voormelde vergoeding.
De vergoeding, vermeld in het eerste lid, kan per elektriciteitsdistributienetbeheerder niet hoger zijn dan de premiebedragen die in het lopende kalenderjaar zijn uitbetaald, verminderd met de kosten waarvoor andere vergoedingen van de Vlaamse overheid voor diezelfde actieverplichtingen zijn ontvangen. De effectieve vergoeding per elektriciteitsdistributienetbeheerder wordt pro rata verdeeld op basis van het bedrag dat is uitbetaald in het verband met de verplichtingen, vermeld in het eerste lid, voor het lopende kalenderjaar.
```

### flemish-energy-decree-2010 p-d2505459edb5af57390eb267 (cited)

```text
§5. Alleen effectief toegekende en gerapporteerde premies komen in aanmerking voor de vergoedingen waarvoor de elektriciteitsdistributienetbeheerder een schuldvordering indient.
De elektriciteitsdistributienetbeheerder dient conform artikel 6.4.15, periodiek een functionele en financiële verantwoording in voor de activiteit waarvoor de vergoedingen worden toegekend. Er hoeven geen andere verantwoordings- of bewijsstukken te worden ingediend.
```

### flemish-energy-decree-2010 p-23fdbe1732ce294369a3aab8 (context)

```text
§6. Met behoud van de toepassing van paragraaf 1 tot en met 5 kan de minister, binnen de beschikbare middelen op de uitgavenbegroting van de Vlaamse Gemeenschap of in het Energiefonds, voorschotten geven voor een of meer van de vergoedingen, vermeld in dit artikel.
Elk voorschot wordt uitbetaald per elektriciteitsdistributienetbeheerder pro rata het totaalbedrag dat is uitbetaald door de elektriciteitsdistributienetbeheerders in het kader van de verplichtingen, vermeld in paragraaf 1, eerste lid, met uitzondering van de kosten waarvoor andere vergoedingen van de Vlaamse overheid voor diezelfde actieverplichtingen zijn ontvangen, in het lopend kalenderjaar.
De uitbetaalde voorschotten worden in mindering gebracht van de kosten die voor de vergoedingen, vermeld in dit artikel, in aanmerking komen. Als voor een elektriciteitsdistributienetbeheerder het bedrag van de voorschotten die in een bepaalde periode worden uitbetaald, groter is dan het bedrag van de kosten die voor de vergoedingen, vermeld in dit artikel, in aanmerking komen, wordt het resterende bedrag als voorschot gehanteerd voor de kosten in de volgende periode, waar ze in mindering worden gebracht van de kosten die voor die volgende periode in aanmerking komen.
```

## lk-3fb0bfc9-f87b-47c5-8cb6-d59f6d923e83

- inputSha256: `6abb6098832c27681f24716d199dfc9b9991caf54b5d64765b07636cc3b28ce6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-3fb0bfc9-f87b-47c5-8cb6-d59f6d923e83",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Preliminary banding factor decision period",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-91c618555dacf9fc1322c65f",
   "versionId": "1526507",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "Het VEKA neemt binnen de 6 weken na ontvangst van de informatie bedoeld in het vorige lid een principebeslissing over een voorlopige bandingfactor en legt de berekening van de voorlopige bandingfactor alsook de berekeningsmethodiek van de definitieve bandingfactor ter goedkeuring voor aan de minister."
  }
 ],
 "actor": {
  "text": "VEKA",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Make a preliminary banding factor decision within six weeks after receiving the requested information and submit the calculation and final methodology to the minister for approval",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.2/1.7., publisher version 1526507, recorded start 2025-05-20T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-ad4bc4bb137cf2ddbb61f370 (context)

```text
§ 1. Voor nieuwe projecten met startdatum vanaf 1 januari 2013 wordt voor de volgende categorieën door het VEKA een projectspecifieke onrendabele top en een projectspecifieke bandingfactor berekend voor groenestroomcertificaten en/of warmtekrachtcertificaten op basis van de meest kostenefficiënte en performante installaties :
0/1° ...
1° ...;
2° windenergie op land, met een bruto nominaal vermogen per turbine groter dan 7,5 MWe;
3° ...
4° kwalitatieve warmtekrachtinstallaties op verbranding van biogas dat geen biomethaan betreft voor zover ze een bruto nominaal vermogen hebben groter dan 20 MWe;
5° een productie-installatie met startdatum voor 1 januari 2013 die reeds groenestroomcertificaten ontvangt en die wordt omgebouwd tot een kwalitatieve warmtekrachtinstallatie met startdatum vanaf 1 januari 2013;
6° ...;
7° nieuwe installaties met betrekking tot windenergie op land, met een bruto nominaal vermogen per turbine groter dan 300 kWe tot en met 7,5 MWe, en die injecteren in een directe lijn die de eigen site overschrijdt;
8° nieuwe biogasinstallaties met een bruto nominaal vermogen groter dan 10 kWe tot en met 20 MWe, en die injecteren in een directe lijn die de eigen site overschrijdt:
a) voor de vergisting van mest- en/of land- en tuinbouwgerelateerde stromen of van andere organisch-biologische stoffen of afvalstoffen, met uitsluiting van:
1) biogasinstallaties op stortgas,
2) biogasinstallaties met vergisting van afvalwater, afvalwaterzuiveringsslib, rioolwater of rioolwaterzuiveringsslib;
3) biogasinstallaties voor GFT-vergisting bij een bestaande composteringsinstallatie;
b) voor GFT-vergisting bij een bestaande composteringsinstallatie:
9° ...;
10° ...;
11° ...;
12° kwalitatieve warmte-krachtinstallaties op de verbranding van biogas dat geen biomethaan betreft die injecteren in een directe lijn die de eigen site overschrijdt, en met een bruto nominaal vermogen groter dan 10 kWe tot en met 20 MWe.
13° kwalitatieve warmte-krachtinstallaties op de verbranding van biomassa dat geen biomethaan betreft, op voorwaarde dat ze niet behoren tot de categorieën, vermeld in punt 4° en 12°, met een bruto nominaal vermogen groter dan 5 MWe.
```

### flemish-energy-decree-2010 p-91c618555dacf9fc1322c65f (cited)

```text
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/3.
De eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen dient hiertoe bij het VEKA een principe-aanvraag in.
Op eenvoudig verzoek van het VEKA stelt de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen binnen een door het VEKA gestelde termijn alle noodzakelijke informatie ter beschikking van het agentschap.
Het VEKA neemt binnen de 6 weken na ontvangst van de informatie bedoeld in het vorige lid een principebeslissing over een voorlopige bandingfactor en legt de berekening van de voorlopige bandingfactor alsook de berekeningsmethodiek van de definitieve bandingfactor ter goedkeuring voor aan de minister. De minister valideert bij ministerieel besluit de in het voorstel van het VEKA vervatte berekening en voorlopige bandingfactor binnen de 30 dagen. Als de minister wenst af te wijken van dit voorstel, dan legt zij aan de Vlaamse Regering een gemotiveerd voorstel tot beslissing voor. De beslissing van de minister of van de Vlaamse Regering wordt vervolgens betekend aan de aanvrager wat expertisedossiers betreft aan de Vlaamse Nutsregulator.
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen.
```

### flemish-energy-decree-2010 p-a6ee3c456c1540db4c9b53bd (context)

```text
§ 2. Projecten die na het toekennen van de voorlopige bandingfactor, vermeld in § 1, vijfde lid, niet aan de volgende voorwaarden voldoen verliezen hun recht op steun volgens deze voorlopige bandingfactor :
1° indien nodig, uiterlijk binnen een jaar na de datum van de principebeslissing een bewijs van de start van de procedure tot het bekomen van een milieueffectrapport, als vermeld in titel IV van het DABM, of een ontvankelijk verklaarde aanvraag tot het bekomen van een milieuvergunning, een stedenbouwkundige vergunning of een omgevingsvergunning voorleggen;
2° uiterlijk binnen twee jaar na de datum van de principebeslissing voor de verdere duur van de periode van steuntoekenning beschikken over de vereiste milieuvergunningen, stedenbouwkundige vergunningen of omgevingsvergunningen in eerste aanleg of in beroep.
De steunaanvrager dient binnen een maand na het verkrijgen van de laatste vergunning een definitieve aanvraag in bij het VEKA. Op eenvoudig verzoek van het VEKA stelt de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen hiervoor binnen een door het VEKA gestelde termijn alle noodzakelijke informatie ter beschikking van het agentschap.
Indien een voorlopige bandingfactor, vermeld in paragraaf 1, vijfde lid, werd aangevraagd, vervalt deze voorlopige bandingfactor en de gevalideerde berekeningsmethodiek als de definitieve gegevens van de installatie door de steunaanvrager niet binnen een termijn van uiterlijk negen maanden na de aanvraag van de definitieve bandingfactor zijn aangeleverd, of als de steunaanvrager bij de eerste aanvraag van een definitieve bandingfactor deze aanvraag niet heeft ingediend binnen een maand na het verkrijgen van de laatste vergunning. De aanvraag van de definitieve bandingfactor vervalt als de definitieve gegevens van de installatie door de steunaanvrager niet binnen een termijn van uiterlijk negen maanden na de aanvraag van de definitieve bandingfactor zijn aangeleverd.
Het VEKA berekent op basis van de actuele energie- en brandstofprijzen en definitieve gegevens van de installatie binnen de 6 weken de definitieve bandingfactor (volgens de gevalideerde berekeningsmethode in het geval er een voorlopige bandingfactor werd aangevraagd) en legt de berekende definitieve bandingfactor ter goedkeuring voor aan de minister. De minister valideert bij ministerieel besluit de in het voorstel van het VEKA vervatte berekening en definitieve bandingfactor binnen de 30 dagen. Als de minister wenst af te wijken van dit voorstel, dan legt zij aan de Vlaamse Regering een gemotiveerd voorstel tot beslissing voor. De beslissing van de minister of van de Vlaamse Regering wordt vervolgens betekend aan de aanvrager wat expertisedossiers betreft aan de Vlaamse Nutsregulator.
De aanvrager kan ook onmiddellijk een definitieve aanvraag indienen om een definitieve bandingfactor te verkrijgen volgens de procedure vermeld in § 2. In het geval het project geen omgevingsvergunning nodig heeft blijft de definitieve bandingfactor voor een nieuw project geldig voor zover de startdatum niet later is dan 18 maanden na de betekening van de beslissing. Wanneer de bandingfactor voor het project niet langer geldig is, dient een nieuwe aanvraag te worden ingediend volgens de procedure vermeld in § 2.
De definitieve bandingfactor blijft voor een nieuw project dat wel over een omgevingsvergunning dient te beschikken geldig voor zover de startdatum niet later is dan 6 maanden na de betekening van de beslissing. Wanneer de bandingfactor voor het project niet langer geldig is, dient een nieuwe definitieve aanvraag, vermeld in § 2, te worden ingediend.
```

## lk-492b7768-e98f-4664-9e95-bc29906b500c

- inputSha256: `aec5531053036ecb7a7a6ed16afc4396d6a3d0f6443cd3f4e2785a2d814ebec9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-492b7768-e98f-4664-9e95-bc29906b500c",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Industrial new-build technical installation requirements",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-0866e6ca03d8162001af2680",
   "versionId": "1508359",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd."
  }
 ],
 "actor": {
  "text": "New industrial building installations",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Comply with technical installation requirements in Annex XII",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Notification or relevant permit application from 1 March 2017",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.12/4., publisher version 1508359, recorded start 2024-07-05T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-9177b466a33dfa6340995d62 (context)

```text
In afwijking van het eerste tot en met vierde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in het eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c). Systemen die in dergelijke gebouwen, geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b), 2°, b), 3°, a) en 4°, a). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° tot 5°, wordt in dat geval berekend conform de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen voor een systeem van externe warmtelevering, fRE,dh, en het aandeel restwarmte voor een systeem van externe warmtelevering, fWH,dh kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%.
In afwijking van het eerste tot en met vijfde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1°, 2° en 6°. Systemen die in dergelijke gebouwen geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b) en 2°, b). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° en 2°, wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd.
In afwijking van het vijfde en het zesde lid, voldoet een participant, vermeld in het eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid:
a) minimaal 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023;
b) minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025.
Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het eerste lid, 6° wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (cited)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (context)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

