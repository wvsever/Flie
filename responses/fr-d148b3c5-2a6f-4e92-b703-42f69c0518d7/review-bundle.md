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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 }
]
```

## lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011

- inputSha256: `35448ef067377081ea4249e8eff8b5535d75e1c5c08d559958d5c5c4842ebc88`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011",
 "kind": "prohibition",
 "title": "HFC production rights",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-7fe7a9b03eb815628f1e1989",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-7fe7a9b03eb815628f1e1989",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend."
  }
 ],
 "actor": {
  "text": "HFC producer",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Produce HFCs only to extent of Commission-allocated production rights.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Article 14(5) interim exception if no implementing act in force before 1 January 2025; verify actual implementing acts.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj",
  "Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (context)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (cited)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-490fc77ea106711239c4d58f (context)

```text
Artikel 15
Overdracht van en toestemming voor productierechten met het oog op industriële rationalisering
1.
Met het oog op de industriële rationalisering binnen een lidstaat kunnen de producenten hun productierechten geheel of gedeeltelijk overdragen aan elke andere onderneming in die lidstaat, op voorwaarde dat de berekende productieniveaus van de partijen bij het protocol in acht worden genomen. Overdrachten worden goedgekeurd door de Commissie en de relevante bevoegde autoriteiten en verwerkt via het F-gasportaal.
2.
Met het oog op de industriële rationalisering tussen de lidstaten onderling kan de Commissie, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van een producent plaatsvindt als de bevoegde autoriteit van de lidstaat waar een overmaat aan berekend productieniveau bestaat uit hoofde van het protocol, die producent via het F-gasportaal toestemming geven om zijn in artikel 14, lid 3, bedoelde productierechten met een bepaalde hoeveelheid te overschrijden, rekening houdend met de in het protocol vastgelegde voorwaarden.
3.
De Commissie kan een producent, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van die producent plaatsvindt als de bevoegde autoriteit van het betrokken derde land, toestemming geven om de in artikel 14 vastgestelde productierechten met het oog op industriële rationalisering met een derde land te combineren met de berekende productieniveaus die voor een producent in dat derde land zijn toegestaan uit hoofde van het protocol en het nationale recht, mits de combinatie van de productie van de twee producenten niet leidt tot een overschrijding van de berekende productieniveaus van de twee partijen bij het protocol, en het desbetreffende nationale recht wordt nageleefd.
```

## lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005

- inputSha256: `5cf7b74b70134075aacb0f86a61c2639226b2c01a6eafcd8a99978cc4e958be4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005",
 "kind": "exception",
 "title": "F-gas exceptional time-limited HFC quota exemption",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-65d6b850107ef57f44327a77",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:"
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-65d6b850107ef57f44327a77",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en"
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-65d6b850107ef57f44327a77",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt."
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "May grant by implementing act exceptional quota exemption of up to four years for specific applications or product/equipment categories on substantiated competent Member State authority request when both alternative availability/suitability and excessive supply cost conditions are met.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Requires an actual implementing act; no automatic exemption.",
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
  "Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-65037f2ee55d83843ee7a4fc (context)

```text
Artikel 16
Vermindering van de in de handel gebrachte hoeveelheid fluorkoolwaterstoffen
1.
Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17.
Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht.
2.
Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:
a)
in de Unie worden ingevoerd met de bedoeling die te vernietigen;
b)
als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;
c)
rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;
d)
rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;
e)
rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders.
3.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om lid 2 te wijzigen en fluorkoolwaterstoffen uit te sluiten van de in lid 1 vastgestelde quotumvereiste overeenkomstig besluiten van de partijen bij het protocol.
4.
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (cited)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (context)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

## lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007

- inputSha256: `8e170843a84b7818ac74419567545879b6d39038b2a5722ec141c0bd2fe8bac4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007",
 "kind": "obligation",
 "title": "HFC quota allocation payment",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b93db57dd2ca19dbe021020f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b93db57dd2ca19dbe021020f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden."
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b93db57dd2ca19dbe021020f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht."
  }
 ],
 "actor": {
  "text": "Producer or importer",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Allocation follows payment of EUR 3 per tonne CO2-equivalent of allocated quota; partial payment within deadline results in corresponding partial allocation.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Check Article 17(6) delegated adjustments for current amount.",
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
  "Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (context)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (cited)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (context)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

## lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004

- inputSha256: `4eda7155c490167ba2dc75fe08db8da85d2d1e9f51c3b975952517fa0f67c951`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004",
 "kind": "obligation",
 "title": "HFC quota applicant prior experience",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-85384a4d0134cd79db2920c0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-85384a4d0134cd79db2920c0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor."
  }
 ],
 "actor": {
  "text": "Producer or importer seeking Article 17(4) allocation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Have three consecutive years of experience before allocation period in chemical trading or servicing refrigeration, air conditioning, fire protection equipment or heat pumps; provide evidence on Commission request.",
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
  "Check product classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (context)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (cited)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (context)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

## lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006

- inputSha256: `cf97bdf079726c5a67725ab19af9cd81f0722f50384595bacc7b86b99e0bae95`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006",
 "kind": "deadline",
 "title": "HFC quota reserve declaration cycle",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b93db57dd2ca19dbe021020f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal."
  }
 ],
 "actor": {
  "text": "Producer or importer",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May submit declaration in F-gas portal for reserve quotas by 1 April 2027 and thereafter at least every three years (initial 1 June 2024 deadline).",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (context)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (cited)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (context)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

## lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008

- inputSha256: `deac7139bc2f6da5127eb26722d8172613cfc693bcd5fccbc20ca42a4fdc8d5e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008",
 "kind": "obligation",
 "title": "F-gas prohibited non-refillable container seizure",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-47831c3dfbd6377bff4ab8d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-47831c3dfbd6377bff4ab8d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020."
  }
 ],
 "actor": {
  "text": "Customs or market surveillance authority",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Customs seizes or confiscates prohibited non-refillable containers for destruction or informs competent authorities to ensure such seizure or confiscation; market surveillance also withdraws or recalls them.",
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
  "Check product classification, gas annex, role, exemptions, applicable implementing and delegated acts and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (context)

```text
4.
De douaneautoriteiten gaan in het bijzonder na of voor goederen die in het vrije verkeer worden gebracht, de in de douaneaangifte vermelde importeur over quota beschikt of over vergunningen om quota te gebruiken zoals vereist uit hoofde van deze verordening, voordat de goederen in het vrije verkeer worden gebracht. De douaneautoriteiten zien erop toe dat in gevallen van invoer de in de douaneaangifte vermelde importeur of, indien die niet beschikbaar is, de aangever, en in gevallen van uitvoer de in de douaneaangifte vermelde exporteur, op grond van artikel 20 in het F-gasportaal is geregistreerd.
5.
Indien relevant delen de douaneautoriteiten informatie over de inklaring van de goederen in het F-gasportaal via de EU-éénloketomgeving voor de douane.
6.
Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling.
7.
Importeurs van gefluoreerde broeikasgassen verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend de in artikel 4, lid 6, bedoelde bewijsstukken aan de douaneautoriteiten.
8.
De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan.
9.
De douaneautoriteiten gaan na of de in deze verordening uiteengezette regels inzake invoer en uitvoer zijn nageleefd, wanneer ze de controles op basis van een risicoanalyse verrichten binnen het douanerisicobeheersysteem en overeenkomstig artikel 46 van Verordening (EU) nr. 952/2013. In die risicoanalyse wordt in het bijzonder rekening gehouden met beschikbare informatie over de waarschijnlijkheid van illegale handel in gefluoreerde broeikasgassen, en de nalevingsgeschiedenis van de betrokken onderneming.
10.
Op basis van een risicoanalyse gaat de douaneautoriteit bij fysieke douanecontroles van de onder deze verordening vallende stoffen, producten en apparatuur voor wat de ingevoerde en uitgevoerde goederen betreft met name na:
a)
of de bij de douane aangeboden goederen overeenkomen met de beschrijving in de vergunning en in de douaneaangifte;
b)
of het aangeboden product of de aangeboden apparatuur niet onder de in artikel 11, leden 1 en 3, bedoelde verboden valt;
c)
of de goederen naar behoren zijn geëtiketteerd overeenkomstig artikel 12 voordat zij in het vrije verkeer worden gebracht.
```

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (cited)

```text
De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten.
11.
De douaneautoriteiten of de markttoezichtautoriteiten nemen alle nodige maatregelen om pogingen tot in- of uitvoer te voorkomen van de onder deze verordening vallende stoffen, producten en apparatuur die het grondgebied reeds niet mochten binnenkomen of verlaten.
12.
De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren. De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020.
In andere, niet in de eerste alinea genoemde gevallen van illegale invoer, verdere levering of uitvoer die in strijd met deze verordening plaatsvinden, met name wanneer de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen in strijd met de in deze verordening opgenomen voorschriften inzake quota en toestemmingen in de handel zijn gebracht, in bulk of als vulling in producten en apparatuur, kunnen de douaneautoriteiten of markttoezichtautoriteiten alternatieve maatregelen nemen. Zij kunnen onder meer besluiten tot veiling, mits het vervolgens in de handel brengen in overeenstemming is met deze verordening.
De uitvoer van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen waarvoor niet-naleving is vastgesteld na de vrijgave ervan voor vrij verkeer, is verboden.
13.
De lidstaten wijzen douanekantoren of andere plaatsen aan of keuren die goed en specificeren de route naar die kantoren en plaatsen, overeenkomstig de artikelen 135 en 267 van Verordening (EU) nr. 952/2013, voor het aanbrengen bij de douaneautoriteiten van de in bijlage I bij deze verordening vermelde gefluoreerde broeikasgassen en de in artikel 19 van deze verordening bedoelde producten en apparatuur bij het binnenkomen of het verlaten van het douanegebied van de Unie. Controles worden uitgevoerd door personeel van de douanekantoren of andere gemachtigde personen overeenkomstig de nationale voorschriften, die kennis hebben van aangelegenheden die verband houden met de voorkoming van onder deze verordening vallende illegale activiteiten en die toegang hebben tot geschikte apparatuur om de relevante fysieke controles uit te voeren op basis van een risicoanalyse.
Alleen de aangewezen of goedgekeurde douanekantoren of andere plaatsen zoals bedoeld in de eerste alinea zijn bevoegd om een procedure voor de doorvoer van de onder deze verordening vallende gassen, producten of apparatuur te starten of te beëindigen.
```

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (context)

```text
Artikel 24
Maatregelen voor het monitoren van de illegale handel
1.
Op basis van de regelmatige monitoring van de handel in gefluoreerde broeikasgassen en de beoordeling van de potentiële risico’s van illegale handel in verband met de verplaatsing van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, is de Commissie bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om:
a)
deze verordening aan te vullen middels precisering van de criteria waarmee de bevoegde autoriteiten van de lidstaten rekening moeten houden wanneer zij overeenkomstig artikel 29 controles uitvoeren om vast te stellen of ondernemingen hun verplichtingen uit hoofde van deze verordening nakomen;
b)
deze verordening aan te vullen middels precisering van de vereisten die moeten worden gecontroleerd bij de controle, overeenkomstig artikel 23, op gefluoreerde broeikasgassen en op producten en apparatuur die dergelijk gassen bevatten of nodig hebben voor hun werking, die onder tijdelijke opslag of onder een douaneprocedure zoals een douane-entrepot of de vrije zone worden geplaatst, of die worden doorgevoerd door het douanegebied van de Unie;
c)
deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst.
2.
Bij de vaststelling van een gedelegeerde handeling uit hoofde van lid 1 houdt de Commissie rekening met de milieuvoordelen en sociaaleconomische effecten van de uit hoofde van de punten a), b) en c) van dat lid vast te stellen methode.
```

## lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009

- inputSha256: `be44c2c38662aeb0871bb090159679a4ac1b7c04b854daaa8e3e2b4fec1e998b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009",
 "kind": "definition",
 "title": "F-gas illegal trade traceability delegated measures",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-497598a68edaaeee9122ed45",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst."
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May adopt delegated acts adding tracking methods for F-gases placed on market for monitoring imports, exports and gases or equipment in temporary storage or customs procedures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "This is a delegated power, not a directly operative new tracing obligation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check product classification, gas annex, role, exemptions, applicable implementing and delegated acts and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (context)

```text
De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten.
11.
De douaneautoriteiten of de markttoezichtautoriteiten nemen alle nodige maatregelen om pogingen tot in- of uitvoer te voorkomen van de onder deze verordening vallende stoffen, producten en apparatuur die het grondgebied reeds niet mochten binnenkomen of verlaten.
12.
De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren. De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020.
In andere, niet in de eerste alinea genoemde gevallen van illegale invoer, verdere levering of uitvoer die in strijd met deze verordening plaatsvinden, met name wanneer de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen in strijd met de in deze verordening opgenomen voorschriften inzake quota en toestemmingen in de handel zijn gebracht, in bulk of als vulling in producten en apparatuur, kunnen de douaneautoriteiten of markttoezichtautoriteiten alternatieve maatregelen nemen. Zij kunnen onder meer besluiten tot veiling, mits het vervolgens in de handel brengen in overeenstemming is met deze verordening.
De uitvoer van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen waarvoor niet-naleving is vastgesteld na de vrijgave ervan voor vrij verkeer, is verboden.
13.
De lidstaten wijzen douanekantoren of andere plaatsen aan of keuren die goed en specificeren de route naar die kantoren en plaatsen, overeenkomstig de artikelen 135 en 267 van Verordening (EU) nr. 952/2013, voor het aanbrengen bij de douaneautoriteiten van de in bijlage I bij deze verordening vermelde gefluoreerde broeikasgassen en de in artikel 19 van deze verordening bedoelde producten en apparatuur bij het binnenkomen of het verlaten van het douanegebied van de Unie. Controles worden uitgevoerd door personeel van de douanekantoren of andere gemachtigde personen overeenkomstig de nationale voorschriften, die kennis hebben van aangelegenheden die verband houden met de voorkoming van onder deze verordening vallende illegale activiteiten en die toegang hebben tot geschikte apparatuur om de relevante fysieke controles uit te voeren op basis van een risicoanalyse.
Alleen de aangewezen of goedgekeurde douanekantoren of andere plaatsen zoals bedoeld in de eerste alinea zijn bevoegd om een procedure voor de doorvoer van de onder deze verordening vallende gassen, producten of apparatuur te starten of te beëindigen.
```

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (cited)

```text
Artikel 24
Maatregelen voor het monitoren van de illegale handel
1.
Op basis van de regelmatige monitoring van de handel in gefluoreerde broeikasgassen en de beoordeling van de potentiële risico’s van illegale handel in verband met de verplaatsing van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, is de Commissie bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om:
a)
deze verordening aan te vullen middels precisering van de criteria waarmee de bevoegde autoriteiten van de lidstaten rekening moeten houden wanneer zij overeenkomstig artikel 29 controles uitvoeren om vast te stellen of ondernemingen hun verplichtingen uit hoofde van deze verordening nakomen;
b)
deze verordening aan te vullen middels precisering van de vereisten die moeten worden gecontroleerd bij de controle, overeenkomstig artikel 23, op gefluoreerde broeikasgassen en op producten en apparatuur die dergelijk gassen bevatten of nodig hebben voor hun werking, die onder tijdelijke opslag of onder een douaneprocedure zoals een douane-entrepot of de vrije zone worden geplaatst, of die worden doorgevoerd door het douanegebied van de Unie;
c)
deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst.
2.
Bij de vaststelling van een gedelegeerde handeling uit hoofde van lid 1 houdt de Commissie rekening met de milieuvoordelen en sociaaleconomische effecten van de uit hoofde van de punten a), b) en c) van dat lid vast te stellen methode.
```

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (context)

```text
Artikel 25
Handel met staten of regionale organisaties voor economische integratie die geen partij zijn bij het protocol
1.
De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen met regels voor het in het vrije verkeer brengen en het uitvoeren van producten en apparatuur die worden ingevoerd uit of uitgevoerd naar een staat of regionale organisatie voor economische integratie in de zin van lid 1, en die werden geproduceerd met gebruikmaking van fluorkoolwaterstoffen maar geen gassen bevatten die met zekerheid als fluorkoolwaterstoffen kunnen worden geïdentificeerd, alsook met regels voor de identificatie van dergelijke producten en apparatuur. Bij de vaststelling van die gedelegeerde handelingen houdt de Commissie rekening met de relevante besluiten van de partijen bij het protocol en, wat de regels voor de identificatie van dergelijke producten en apparatuur betreft, met periodieke technische aanwijzingen aan de partijen bij het protocol.
3.
In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd, met een staat of regionale organisatie voor economische integratie in de zin van lid 1, voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
4.
Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1.
5.
Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
HOOFDSTUK VI
Rapportage en verzameling van emissiegegevens
```

## lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012

- inputSha256: `69ae36495311a40a938580a771ea39ea5bec73b278c08c30caaa3dda5b82203d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012",
 "kind": "obligation",
 "title": "Member State F-gas sanctions",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-84df05334944c8222ffacb65",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voorzien de lidstaten in de regels inzake de sancties die van toepassing zijn bij inbreuken op deze verordening en nemen zij alle maatregelen die noodzakelijk zijn om ervoor te zorgen dat die sancties worden uitgevoerd."
  }
 ],
 "actor": {
  "text": "Member States",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide penalty rules for infringements and take enforcement measures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj",
  "Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-d8ff2740fe06bb99e84d9799 (context)

```text
Artikel 30
Melding van inbreuken en bescherming van personen die inbreuken melden
Richtlijn (EU) 2019/1937 is van toepassing op het melden van inbreuken op deze verordening en op de bescherming van personen die dergelijke inbreuken melden.
HOOFDSTUK VIII
Sancties, overlegforum, comitéprocedure en uitoefening van de bevoegdheidsdelegatie
```

### eu-f-gas-regulation-2024-573 p-84df05334944c8222ffacb65 (cited)

```text
Artikel 31
Sancties
1.
Onverminderd de verplichtingen van de lidstaten uit hoofde van Richtlijn 2008/99/EG van het Europees Parlement en de Raad ( 6 ), voorzien de lidstaten in de regels inzake de sancties die van toepassing zijn bij inbreuken op deze verordening en nemen zij alle maatregelen die noodzakelijk zijn om ervoor te zorgen dat die sancties worden uitgevoerd. Vóór 1 januari 2026 stellen de lidstaten de Commissie in kennis van die regels en maatregelen, en stellen zij haar onverwijld in kennis van alle latere wijzigingen die gevolgen hebben voor die regels en maatregelen.
2.
De sancties zijn doeltreffend, evenredig en afschrikkend, en worden vastgesteld met inachtneming van het volgende, voor zover van toepassing:
a)
de aard en de ernst van de inbreuk;
b)
de menselijke bevolking die of het milieu dat door de inbreuk is getroffen, waarbij rekening wordt gehouden met de noodzaak van een hoog beschermingsniveau voor de gezondheid van de mens en het milieu;
c)
eventuele eerdere inbreuken op deze verordening door de verantwoordelijk gehouden onderneming;
d)
de financiële situatie van de verantwoordelijk gehouden onderneming.
3.
De sancties nemen onder meer de vorm aan van:
a)
administratieve financiële sancties overeenkomstig lid 4; de lidstaten mogen echter ook, of bij wijze van alternatief, strafrechtelijke sancties toepassen, op voorwaarde dat die even doeltreffend, evenredig en afschrikkend als de administratieve financiële sancties zijn;
b)
verbeurdverklaring of inbeslagname, of het uit de handel nemen, dan wel het in bezit nemen van illegaal verkregen goederen door de bevoegde autoriteiten van de lidstaten;
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

## lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008

- inputSha256: `0e5a4d77c7e59fa1eefe3db42a6dd6d092474ad73522ab73dc1835f8799e524f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008",
 "kind": "obligation",
 "title": "Commission assessment of HFC quota phase-down on heat pumps",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b6e5b0e8e5e0f709e197b295",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b6e5b0e8e5e0f709e197b295",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie."
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Assess at least annually the impact of Annex VII quota phase-down on EU heat pump market after stakeholder consultation, including gas prices, deployment growth, alternatives and REPowerEU target; include conclusions in annual climate action activity report.",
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
  "Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (context)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (cited)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

## lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b

- inputSha256: `ab36b88fb1e1c656036ac87cd0dbbf95cb6eb56ab7f8e6be93985b232d08941c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b",
 "kind": "deadline",
 "title": "F-gas Commission mobile equipment alternatives review",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-24f362506a18881b48adb5a4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Commissie publiceert uiterlijk op 1 juli 2027 een rapport waarin wordt beoordeeld of kosteneffectieve, technisch haalbare, energie-efficiënte en betrouwbare alternatieven bestaan die de vervanging van gefluoreerde broeikasgassen in mobiele koeling- en mobiele klimaatregelingsapparatuur mogelijk maken, en dient, indien passend, een wetgevingsvoorstel in bij het Europees Parlement en de Raad met het oog op de wijziging van de lijst in bijlage IV."
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Publish report assessing cost-effective, technically feasible, energy-efficient and reliable alternatives in mobile refrigeration and air-conditioning; submit proposal to amend Annex IV if appropriate.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By 1 July 2027.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "A Commission review or power to amend does not itself change prohibitions. Verify later delegated acts and current annex versions.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-8da1d7181094c6dd2181294e (context)

```text
Artikel 34
Comitéprocedure
1.
De Commissie wordt bijgestaan door een comité voor gefluoreerde broeikasgassen. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
HOOFDSTUK IX
Overgangs- en slotbepalingen
```

### eu-f-gas-regulation-2024-573 p-24f362506a18881b48adb5a4 (cited)

```text
Artikel 35
Evaluatie
1.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om de bijlagen I, II, III en VI te wijzigen wat betreft het aardopwarmingsvermogen (global warming potential — GWP) van de daarin vermelde gassen, wanneer dat noodzakelijk is in het licht van nieuwe beoordelingsverslagen die door de IPCC zijn vastgesteld, of nieuwe verslagen van de wetenschappelijke beoordelingsgroep (Scientific Assessment Panel — SAP) van het protocol.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de lijsten van gassen in de bijlagen I, II en III, indien door de SAP of een andere autoriteit met een gelijkwaardige status is vastgesteld dat die gassen een aanzienlijk effect op het klimaat hebben en wanneer die gassen in aanzienlijke hoeveelheden worden uitgevoerd, ingevoerd, geproduceerd of in de handel gebracht.
3.
De Commissie publiceert uiterlijk op 1 juli 2027 een rapport waarin wordt beoordeeld of kosteneffectieve, technisch haalbare, energie-efficiënte en betrouwbare alternatieven bestaan die de vervanging van gefluoreerde broeikasgassen in mobiele koeling- en mobiele klimaatregelingsapparatuur mogelijk maken, en dient, indien passend, een wetgevingsvoorstel in bij het Europees Parlement en de Raad met het oog op de wijziging van de lijst in bijlage IV.
4.
Uiterlijk op 1 juli 2028 publiceert de Commissie een verslag ter beoordeling van de impact van deze verordening op de gezondheidssector, met name de beschikbaarheid van doseerinhalatoren voor de toediening van farmaceutische ingrediënten, alsook over de gevolgen voor de markt van verkoelingapparatuur die in combinatie met batterijen wordt gebruikt.
5.
Uiterlijk op 1 januari 2030 publiceert de Commissie een verslag over de impact van deze verordening.
Het verslag omvat een beoordeling van:
a)
de vraag of er kosteneffectieve, technisch haalbare, energie-efficiënte, voldoende beschikbare en betrouwbare alternatieven bestaan die de vervanging van gefluoreerde broeikasgassen mogelijk maken in de in bijlage IV vermelde producten en apparatuur die vallen onder verbodsbepalingen die ten tijde van de evaluatie nog niet van toepassing zijn geworden, met name producten en apparatuur die onderworpen zijn aan een volledig verbod op gefluoreerde broeikasgassen, met inbegrip van split-klimaatregelingsapparatuur en warmtepompen;
b)
de internationale ontwikkelingen die relevant zijn voor de scheepvaartsector en de mogelijke uitbreiding van het toepassingsgebied van de beheersingseisen voor gefluoreerde broeikasgassen in koeling- en klimaatregelingsapparatuur van schepen;
c)
de mogelijke uitbreiding van het toepassingsgebied van het in artikel 22, lid 3, bedoelde uitvoerverbod, onder meer rekening houdend met de potentiële grotere wereldwijde beschikbaarheid van producten en apparatuur die gefluoreerde broeikasgassen met een laag GWP of natuurlijke alternatieven bevatten, en met ontwikkelingen in het kader van het protocol;
d)
```

### eu-f-gas-regulation-2024-573 p-2ccf55a58a5e716666c23d7e (context)

```text
de eventuele opname van de fluorkoolwaterstoffen in de in artikel 16, lid 2, vastgestelde quotumvereiste van met name fluorkoolwaterstoffen die rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders;
e)
het risico van buitensporige vermindering van de mededinging op de markt als gevolg van de verbodsbepalingen en daarmee verband houdende uitzonderingen uit hoofde van artikel 13, lid 9, in het bijzonder die inzake elektrische schakelinrichtingen onder hoogspanning van meer dan 145 kV of meer dan 50 kA kortsluitstroom.
De Commissie dient waar passend bij het Europees Parlement en de Raad een wetgevingsvoorstel in, dat wijzigingen van bijlage IV kan bevatten.
6.
Vóór 1 januari 2040 evalueert de Commissie de behoeften aan fluorkoolwaterstoffen in de sectoren waar zij nog steeds worden gebruikt en de uitfasering van de in bijlage VII vastgestelde HFK-quota voor het jaar 2050, met name rekening houdend met technologische ontwikkelingen, de beschikbaarheid van alternatieven voor fluorkoolwaterstoffen voor de desbetreffende toepassingen en de klimaatdoelstellingen van de Unie. Waar passend gaat die evaluatie vergezeld van een wetgevingsvoorstel aan het Europees Parlement en de Raad.
7.
De uit hoofde van artikel 10 bis van Verordening (EG) nr. 401/2009 van het Europees Parlement en de Raad ( 7 ) opgerichte Europese wetenschappelijke adviesraad inzake klimaatverandering mag op eigen initiatief wetenschappelijk advies verstrekken en verslagen uitbrengen over de coherentie tussen deze verordening en de doelstellingen van Verordening (EU) 2021/1119 en de internationale verbintenissen van de Unie in het kader van de Overeenkomst van Parijs.
```

