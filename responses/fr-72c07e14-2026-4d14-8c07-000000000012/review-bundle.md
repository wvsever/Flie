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
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30

- inputSha256: `ccda6208398b44fb39e44d0e70e1f72af9be7a61bb0015583967d40d6b6fc571`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30",
 "kind": "deadline",
 "title": "Appeal against specified Flemish Utilities Regulator decisions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-da003c3b939323a00dcfa9a2",
   "versionId": "1507366",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-da003c3b939323a00dcfa9a2",
   "versionId": "1507366",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-da003c3b939323a00dcfa9a2",
   "versionId": "1507366",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-da003c3b939323a00dcfa9a2",
   "versionId": "1507366",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden."
  }
 ],
 "actor": {
  "text": "Interested person challenging qualifying regulator decision",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "File signed petition with Brussels Court of Appeal registry in number of copies corresponding to parties.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Interest demonstrated; decision under title IV chapter I section XII.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Late appeal inadmissible ex officio; court may exceptionally preserve effects of annulled decision under specified conditions.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "30 days from notification, or for non-notified interested persons from publication or, absent publication, knowledge.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 4.1.34. Verify jurisdiction, precise trigger and procedural counting; not every regulator decision is covered.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-2fc1b10550c8ae872d6e48f9 (context)

```text
§ 4. De tarieven die van toepassing zijn, kunnen niet met terugwerkende kracht worden aangepast, zonder echter afbreuk te doen aan de verrekening van de saldi, of de compensatiemaatregelen na voorlopige tarieven.
```

### flemish-energy-decree-2009 p-da003c3b939323a00dcfa9a2 (cited)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding.
Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn.
Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten.
Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden.
```

### flemish-energy-decree-2009 p-c58e20c97c2dee36e7c9c6f7 (context)

```text
Partijen die een klacht hebben over de verplichtingen van een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder, de beheerder van het plaatselijk vervoernet van elektriciteit of een beheerder van een gesloten distributienet op grond van titel IV, V, VI en VII, hoofdstuk I tot en met IV, van dit decreet of de uitvoeringsbepalingen ervan, kunnen het geschil schriftelijk ter bemiddeling voorleggen aan de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt de bemiddelingsprocedure vast.
De Vlaamse Nutsregulator is niet verplicht om te bemiddelen als: 1° de indiener geen belang kan aantonen;
2° de klacht kennelijk ongegrond is; 3° de klacht kennelijk onredelijk is;
4° de klacht betrekking heeft op feiten:
a) waarover de indiener eerder een klacht heeft ingediend die conform de toepasselijke decretale regeling is behandeld;
b) waarover al een klacht in behandeling is bij de Vlaamse Ombudsdienst.
```

## lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a

- inputSha256: `00eb6fffe0fd8122de9629b033dff9a987942ecc5e027311e04aeebec6b0b1e6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a",
 "kind": "reference",
 "title": "Authorised thermal network expropriation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3bd50d4cd71b20e17f90d157",
   "versionId": "1313775",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3bd50d4cd71b20e17f90d157",
   "versionId": "1313775",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden."
  }
 ],
 "actor": {
  "text": "Heat or cooling network operator authorised by Flemish Government",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "May expropriate real property in own name and at own expense when necessary for direct achievement of its purpose, using the specified expropriation procedure.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Government authorisation and public-purpose expropriation requirements.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Regional public domain excluded.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 4/1.1.10 §1. Verify operative expropriation procedure and authorisation.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-72b2eb98162eedd6fa3af3ca (context)

```text
De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie.
De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (cited)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-f9defd775221b5d354d2f9b2 (context)

```text
§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder.
```

## lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4

- inputSha256: `3ac0ecafb1490dc146f556222b38a1383daff4a80fab21a71d02991a5450751c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4",
 "kind": "prohibition",
 "title": "Closed distribution network operator storage and charging restrictions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-83e0d08655584ec53710c2f2",
   "versionId": "1424828",
   "versionStart": "2021-06-07",
   "versionEnd": "",
   "quote": "De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-83e0d08655584ec53710c2f2",
   "versionId": "1424828",
   "versionStart": "2021-06-07",
   "versionEnd": "",
   "quote": "Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-83e0d08655584ec53710c2f2",
   "versionId": "1424828",
   "versionStart": "2021-06-07",
   "versionEnd": "",
   "quote": "Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn."
  }
 ],
 "actor": {
  "text": "Closed distribution network operator",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "May undertake electricity and gas production or supply if network serves fewer than 100,000 downstream customers; must not own, develop, manage or operate electricity storage facilities or EV charging points.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Private charging points solely for own consumption excepted from charging-point prohibition.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Fewer than 100,000 downstream customers for supply/production activities.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Article 4.6.4. Verify network classification and scope of private charging exception; distinguish operator from independent site user.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-927258782300066d2303876b (context)

```text
De aanbieders van energiediensten, dienstverleners van flexibiliteit en aggregatoren verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op klantbeheer en het aanbieden van diensten.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, zijn de aanbieders van energiediensten de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-83e0d08655584ec53710c2f2 (cited)

```text
De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient.
Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn.
```

### flemish-energy-decree-2009 p-529410c9bf64c567f14a77e5 (context)

```text
De beheerder van het gesloten distributienet onthoudt zich van elke vorm van discriminatie tussen aardgasinvoerders, evenwichtsverantwoordelijken, bevrachters, leveranciers, aanbieders van energiediensten met inbegrip van aggregatoren en dienstverleners van flexibiliteit, tussenpersonen, achterliggende netgebruikers en categorieën van achterliggende netgebruikers.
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

## lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69

- inputSha256: `ec24e2750bc4c4e27301e36213591906e4e23b53ebec2defca4d4af5eb407997`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69",
 "kind": "reference",
 "title": "Data subject control over meter personal data",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4401169bac2bcbdf9ef1d677",
   "versionId": "1375229",
   "versionStart": "2019-06-21",
   "versionEnd": "",
   "quote": "De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet."
  }
 ],
 "actor": {
  "text": "Data subject",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Retains control over personal data from digital, electronic and analogue meters in accordance with statutory rights and duties.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Cases, conditions and safeguards provided by or under law or decree.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 4.1.22/4. Not a declaration of absolute ownership or consent as sole lawful basis.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (context)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (cited)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-0685277ae76d36fe52e451f7 (context)

```text
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken inzake databeheer die hem worden opgelegd in artikel 4.1.8/2.
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken als beheerder van het distributienet en het plaatselijk vervoernet van elektriciteit, die hem worden opgelegd in de artikelen 4.1.6 en 4.1.22, eerste lid, 2° en 4°.
De technische gegevens, de relationele gegevens en de meetgegevens, vermeld in het eerste en tweede lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste, tweede en derde lid, is de netbeheerder de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De personeelsleden van de netbeheerder die zijn aangesteld als functionaris voor gegevensbescherming ontvangen bij de uitvoering van de aan hen of hun werkmaatschappij in het kader van de algemene verordening gegevensbescherming opgelegde verplichtingen geen directe instructies van de raad van bestuur van de netbeheerder, de Vlaamse overheid of van de publieke of particuliere rechtspersonen, vermeld in artikelen 4.1.22/7 tot en met 4.1.22/12.
```

## lk-380869e8-7604-4f99-88ca-de90b0932d39

- inputSha256: `6e6a84083b5d7da33ace37c9a38b4c5e717501bf8b40642494373f488fcce358`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-380869e8-7604-4f99-88ca-de90b0932d39",
 "kind": "reference",
 "title": "Delegated public-utility rights for lines and equipment on private property",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a5f6bb7c19b6c336645e7c0b",
   "versionId": "1445178",
   "versionStart": "2022-04-09",
   "versionEnd": "",
   "quote": "3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren."
  }
 ],
 "actor": {
  "text": "Flemish Government and network operator",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7"
  ]
 },
 "action": {
  "text": "Government may determine public-utility cases and conditions for laying lines on undeveloped private land or placing distribution equipment on private property; operator then has the specified installation, supervision, maintenance and repair rights.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Relevant government public-utility determination and conditions.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 4.1.23 §§3 and 3/1. Distinguish the two property categories; verify applicable decision and land rights.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (context)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (cited)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-78bd27882ef3bd0999971848 (context)

```text
§ 4. De aangelegde installaties, kabels, lijnen, leidingen en de bijbehorende uitrustingen blijven eigendom van de netbeheerder. Hij is ertoe gemachtigd alle nodige instandhoudingswerken daarvoor uit te voeren.
```

## lk-b665b45a-a5e1-4db4-b725-83cc051b99d1

- inputSha256: `db2862f72b83251de594c90b259708a58f9b4f9a310efabc901b30ba5a59bea0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b665b45a-a5e1-4db4-b725-83cc051b99d1",
 "kind": "reference",
 "title": "Delegated qualifications and independence of energy experts",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-91cbd65472e6cb22cbe7bbc8",
   "versionId": "1239472",
   "versionStart": "2014-05-06",
   "versionEnd": "",
   "quote": "In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-91cbd65472e6cb22cbe7bbc8",
   "versionId": "1239472",
   "versionStart": "2014-05-06",
   "versionEnd": "",
   "quote": "1° diploma's en opleiding;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-91cbd65472e6cb22cbe7bbc8",
   "versionId": "1239472",
   "versionStart": "2014-05-06",
   "versionEnd": "",
   "quote": "2° beroepskennis en -ervaring;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-91cbd65472e6cb22cbe7bbc8",
   "versionId": "1239472",
   "versionStart": "2014-05-06",
   "versionEnd": "",
   "quote": "3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "May set candidate energy-expert conditions covering diplomas, training, professional knowledge and experience, and independence from clients and commercial interests.",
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
  "Article 10.1.1. Verify actual recognition and independence requirements in implementing measures.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-7d14118ddba6c764bb3b670c (context)

```text
De tegemoetkomingen die op basis van de steunprogramma's in deze titel kunnen worden toegekend ter bevordering van het rationeel energiegebruik, het rationeel energiebeheer, het gebruik van hernieuwbare energiebronnen, worden toegekend binnen de perken van de beschikbare kredieten van het Energiefonds of de algemene uitgavenbegroting.
```

### flemish-energy-decree-2009 p-91cbd65472e6cb22cbe7bbc8 (cited)

```text
In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :
1° diploma's en opleiding;
2° beroepskennis en -ervaring;
3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen.
```

### flemish-energy-decree-2009 p-c2539e5a19a4f300d06a0927 (context)

```text
...
```

## lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8

- inputSha256: `3402a3f944c8d8acad6fe910afeb44763b44c39fc31cac92e8164cf78255f9a9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8",
 "kind": "reference",
 "title": "Electricity and gas network regional public-domain authorisations",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-edcdce3b6fbc14d5990fd1b0",
   "versionId": "1315788",
   "versionStart": "2018-01-01",
   "versionEnd": "",
   "quote": "§ 2. In afwijking van § 1 kan de Vlaamse Regering aan de netbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor het privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of via decreet aangestelde domeinbeheerder."
  }
 ],
 "actor": {
  "text": "Flemish Government",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May grant domain authorisations, private-use permits or concessions to network operator through instruction of designated domain manager.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Regional public domain.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 4.1.26 §2. Verify authorisation and other necessary permits.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-1264e0de415deb31096f9318 (context)

```text
§ 1. Met uitzondering voor het gewestelijk openbaar domein kunnen netbeheerders, daartoe gemachtigd door de Vlaamse Regering, overeenkomstig de reglementering betreffende de onteigening ten algemenen nutte, in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn.
De onteigeningen, vermeld in het eerste lid, worden uitgevoerd conform de bepalingen van het Vlaams Onteigeningsdecreet van 24 februari 2017.
```

### flemish-energy-decree-2009 p-edcdce3b6fbc14d5990fd1b0 (cited)

```text
§ 2. In afwijking van § 1 kan de Vlaamse Regering aan de netbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor het privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of via decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-41377e6e5d04cbb43b827612 (context)

```text
§ 1. Vanaf heffingsjaar 2018 wordt een maandelijkse heffing vastgesteld per afnamepunt gelegen in het Vlaamse Gewest:
1° op het elektriciteitsdistributienet;
2° op het plaatselijk vervoersnet van elektriciteit;
3° op een gesloten distributienet van elektriciteit;
4° op het transmissienet, met inbegrip van de netten vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

## lk-9aac156d-bae7-4a74-970a-bd61a285b1eb

- inputSha256: `482cfc2426b856f111bf9631379f55acff4093a9775898eee74bf8af3648ca2b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9aac156d-bae7-4a74-970a-bd61a285b1eb",
 "kind": "reference",
 "title": "Energy fraud findings and objections",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA."
  }
 ],
 "actor": {
  "text": "Designated network operator or operating-company personnel; network operator",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Detect and record energy fraud using observations or metering data in a findings report; transfer final report to VEKA for referenced offences.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Designation within Government-set limits; report concerns article 13.4.11 points 1–4 for transfer.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 13.1.7. Government may specify report form and notification; determines objection conditions. Verify offence definitions and procedure.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```

