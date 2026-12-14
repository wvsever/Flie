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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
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

## lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66

- inputSha256: `c721e117438a0d31aa176f999082f7881566548b0ac5183fdfa016ccb486eb17`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66",
 "kind": "obligation",
 "title": "Energy renovation support linked to energy savings and qualification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7e65f209c2a3d0345de9a3cd",
   "versionId": "1409341",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7e65f209c2a3d0345de9a3cd",
   "versionId": "1409341",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7e65f209c2a3d0345de9a3cd",
   "versionId": "1409341",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7e65f209c2a3d0345de9a3cd",
   "versionId": "1409341",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7e65f209c2a3d0345de9a3cd",
   "versionId": "1409341",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "4° de resultaten van een energieaudit;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7e65f209c2a3d0345de9a3cd",
   "versionId": "1409341",
   "versionStart": "2020-12-05",
   "versionEnd": "",
   "quote": "5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont."
  }
 ],
 "actor": {
  "text": "Flemish Government, Flemish public services and local authorities",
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
  "text": "Link financial support for building energy-efficiency renovations to intended or achieved energy savings using one or more listed criteria: equipment/material energy performance, standard savings values, before/after EPC comparison, audit results or another relevant transparent proportionate method.",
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
   "text": "Financial support for energy-efficiency improvements in building renovation.",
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
  "Article 8.1.2. Where the first criterion is used, equipment or material must be installed by an installer with the corresponding certification or qualification level. Do not infer universal installer certification or a current grant entitlement.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (context)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-7e65f209c2a3d0345de9a3cd (cited)

```text
De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:
1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;
2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;
3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;
4° de resultaten van een energieaudit;
5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont.
```

### flemish-energy-decree-2009 p-67a10ba374d41ff87d93d8c3 (context)

```text
De Vlaamse Regering evalueert minstens om de vijf jaar de EPB-eisen, rekening houdende met het kostenoptimale niveau van het peil van primair energieverbruik, de berekeningsmethodiek en de te volgen procedures en de administratieve lasten van de regelgeving en past die in voorkomend geval aan.
```

## lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c

- inputSha256: `8f70fb3541b977e1146704f442ffea988ce849646a76fd8fac96992955793283`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c",
 "kind": "financial",
 "title": "Energy renovation support programme for new owners",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f0e8b18df85f5b378bf72b36",
   "versionId": "1423146",
   "versionStart": "2021-04-22",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f0e8b18df85f5b378bf72b36",
   "versionId": "1423146",
   "versionStart": "2021-04-22",
   "versionEnd": "",
   "quote": "Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie."
  }
 ],
 "actor": {
  "text": "Flemish Government.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "May establish a support programme for energy renovation, potentially as an interest subsidy.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "New owners of non-energy-efficient homes or dwelling units.",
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
  "Article 8.2.3 §1; enabling provision only, not proof of available support or eligibility.",
  "Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (cited)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-cb4a823dbdc8570525ded8d1 (context)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waartegen de rentesubsidie wordt toegekend. Tussen de Vlaamse Regering en de kredietgevers wordt een samenwerkingsprotocol gesloten.
```

## lk-4ce4b13b-258d-473d-897c-538d9ee7bb28

- inputSha256: `fb4b1130c0e856fe4e49db43bad75939c08255fdc396175e30a8d123a6dad27e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4ce4b13b-258d-473d-897c-538d9ee7bb28",
 "kind": "reference",
 "title": "Energy-house cooperation agreements for home renovation lending",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-a24546719eb4616f617c6803",
   "versionId": "1463228",
   "versionStart": "2023-01-23",
   "versionEnd": "",
   "quote": "§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."
  }
 ],
 "actor": {
  "text": "Flemish Government and Flemish Region",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Set minimum conditions for energy houses in referenced loan channel; conclude cooperation agreement with each energy house; Government may contribute to personnel and operating costs.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 8.2.2 §2. Verify implementing agreements and conditions.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (context)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (cited)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-2b29d20d97477736145639b0 (context)

```text
§ 3. ...
```

## lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c

- inputSha256: `526aaf601f428133e1efd046d257af6f309858748853f17c66000b4f78a1b040`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c",
 "kind": "reference",
 "title": "EPB reporter ventilation supply measurement at control",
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
   "quote": "Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d084547c0ac56381162fe3ad",
   "versionId": "1490046",
   "versionStart": "2023-12-17",
   "versionEnd": "",
   "quote": "° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd."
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
   "e12"
  ]
 },
 "action": {
  "text": "Determine observed supply flow by summing eligible supply provisions, only outdoor-air provisions if required; set noncompliant adjustable supply opening flow to zero and exclude adjustable transfer opening flow; apply specified residential room selection and exceptions.",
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
   "e12"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Door gap flow 3,600 times observed gap area in m2 at 2 Pa or 8,000 times area at 10 Pa, in m3/h.",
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
    "e12"
   ]
  }
 ],
 "limitations": [
  "Annex part 2 supply-flow measurement rules; not the complete fine formula.",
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

## lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb

- inputSha256: `dfc020ec14ba5d72f6d3cb8e4a96d957481f093f34e06c4395f52d897e3076c3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb",
 "kind": "obligation",
 "title": "EPB supporting-document retention and personal-data controller",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-214b4d1298619976687b3c3d",
   "versionId": "1443348",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard."
  }
 ],
 "actor": {
  "text": "VEKA and EPB reporter within delegated submission rules",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Keep article 11.1.13 documents and specified individual supporting documents in energy performance database; Government determines supporting documents submitted by reporter; VEKA is responsible for personal-data processing.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Supporting documents retained for ten years.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 11.1.14 §2. Database retention is not automatically a contractor retention requirement; verify article 11.1.13 and implementing rules.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-214b4d1298619976687b3c3d (cited)

```text
§ 2. De Vlaamse Regering bepaalt welke gegevens uit de melding, de aanvraag voor de omgevingsvergunning voor stedenbouwkundige handelingen en de omgevingsvergunning voor stedenbouwkundige handelingen door de overheid die de omgevingsvergunning voor stedenbouwkundige handelingen heeft verleend, elektronisch worden bijgehouden. Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden. Deze gegevens worden opgenomen in de energieprestatiedatabank. De Vlaamse Regering legt vast in welke vorm die gegevens uitgewisseld worden.
Wanneer de gemeente strengere eisen vastlegt, als bedoeld in artikel 11.1.1, § 1/1, dan vermeld zij op de lijst, vermeld in het eerste lid, tevens voor welke stedenbouwkundige vergunningen deze strengere eisen van toepassing zijn.
Elke aangifteplichtige of verslaggever, woonachtig of met zetel in België, wordt in de energieprestatiedatabank uniek geïdentificeerd aan de hand van het ondernemingnummer, het rijksregisternummer of het vreemdelingennummer. De Vlaamse Regering kan voor aangifteplichtigen of verslaggevers die niet woonachtig zijn of een zetel hebben in België een alternatieve identificatiemethode vastleggen. De Vlaamse Regering bepaalt de manier waarop deze gegevens in de energieprestatiedatabank worden opgenomen.
In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard.
De gegevens in de energieprestatiedatabank, met uitzondering van de individuele stavingstukken zoals bepaald door de Vlaamse Regering, zijn alleen toegankelijk voor de diensten van de Vlaamse overheid en de betrokken vergunningverlenende overheid. De verslaggever en de aangifteplichtige hebben alleen toegang tot de gegevens van hun eigen dossiers. De Vlaamse Regering bepaalt tot welke delen van de EPB-aangifte de eigenaar van het gebouw, die geen aangifteplichtige is, toegang heeft. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiedatabank. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het vijfde lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiedatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiedatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

## lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95

- inputSha256: `38f05be45a8cbec06269bcb3883179d9573d49921ea91d2b14d59f38d764f931`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95",
 "kind": "exception",
 "title": "Historical EPB reporter recognition transition",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-bd8a28f7da5626fe4dac17c3",
   "versionId": "1413993",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f59e1d969695e84931599d6",
   "versionId": "1413993",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken."
  }
 ],
 "actor": {
  "text": "Flemish Government, EPB reporters and VEKA",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Government may allow exceptions to recognition conditions for qualifying pre-2015 reporters; historical transition allowed time to relinquish incompatible functions and adapt statutes, with possible withdrawal of recognition for failure.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Registered before 1 January 2015 and submitted at least one start declaration or EPB declaration for recognition exception.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Incompatibility transition deadline 30 June 2017 inclusive.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 15.3.5/6. Historical delegated exceptions not a current general recognition waiver.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-a45050259a14c5d617c6cb0e (context)

```text
§ 2. De procedure omschreven in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-bd8a28f7da5626fe4dac17c3 (cited)

```text
§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (context)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

## lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9

- inputSha256: `c3943a6824c2ed907062e44fb623f36732a5ce4c7011f49bd3efbbe0fa238b67`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9",
 "kind": "obligation",
 "title": "Monthly EPB-related records from permitting authorities",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-214b4d1298619976687b3c3d",
   "versionId": "1443348",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden."
  }
 ],
 "actor": {
  "text": "Authority competent to issue urban planning environmental permits or register notifications",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Send VEKA an electronic list of the relevant EPB-subject works, modifications or acts with the statuses identified in the source.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Works, modifications or acts subject to EPB requirements.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Monthly.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 11.1.14 §2: public authority duty, not a contractor's filing duty; exact data exchange format and municipal additional requirements require separate verification.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-214b4d1298619976687b3c3d (cited)

```text
§ 2. De Vlaamse Regering bepaalt welke gegevens uit de melding, de aanvraag voor de omgevingsvergunning voor stedenbouwkundige handelingen en de omgevingsvergunning voor stedenbouwkundige handelingen door de overheid die de omgevingsvergunning voor stedenbouwkundige handelingen heeft verleend, elektronisch worden bijgehouden. Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden. Deze gegevens worden opgenomen in de energieprestatiedatabank. De Vlaamse Regering legt vast in welke vorm die gegevens uitgewisseld worden.
Wanneer de gemeente strengere eisen vastlegt, als bedoeld in artikel 11.1.1, § 1/1, dan vermeld zij op de lijst, vermeld in het eerste lid, tevens voor welke stedenbouwkundige vergunningen deze strengere eisen van toepassing zijn.
Elke aangifteplichtige of verslaggever, woonachtig of met zetel in België, wordt in de energieprestatiedatabank uniek geïdentificeerd aan de hand van het ondernemingnummer, het rijksregisternummer of het vreemdelingennummer. De Vlaamse Regering kan voor aangifteplichtigen of verslaggevers die niet woonachtig zijn of een zetel hebben in België een alternatieve identificatiemethode vastleggen. De Vlaamse Regering bepaalt de manier waarop deze gegevens in de energieprestatiedatabank worden opgenomen.
In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard.
De gegevens in de energieprestatiedatabank, met uitzondering van de individuele stavingstukken zoals bepaald door de Vlaamse Regering, zijn alleen toegankelijk voor de diensten van de Vlaamse overheid en de betrokken vergunningverlenende overheid. De verslaggever en de aangifteplichtige hebben alleen toegang tot de gegevens van hun eigen dossiers. De Vlaamse Regering bepaalt tot welke delen van de EPB-aangifte de eigenaar van het gebouw, die geen aangifteplichtige is, toegang heeft. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiedatabank. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het vijfde lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiedatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiedatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

## lk-3c5a893f-265b-48c6-823d-5583be6d2077

- inputSha256: `9eacb51707b6b7b2090b4f3b6c8f13281bc975a9e3274c9179c04c70c5dc5836`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3c5a893f-265b-48c6-823d-5583be6d2077",
 "kind": "financial",
 "title": "Payment of energy expert or EPB reporter fee",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4d75801e13e1667bd954725a",
   "versionId": "1410207",
   "versionStart": "2011-12-15",
   "versionEnd": "",
   "quote": "§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."
  }
 ],
 "actor": {
  "text": "EPB reporter or energy expert",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Pay the applicable fee, for which the reporter or expert is jointly and severally liable, to the designated recipients within the government-set period.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Fee applicable under article 11.3.1.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within period determined by Flemish Government.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 11.3.1 §3. Only assigned passage cited; verify paragraphs 1–2, fee triggers and tariff.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

