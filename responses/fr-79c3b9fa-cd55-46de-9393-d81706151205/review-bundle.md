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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at b1098d5dc9c7f749838b79ecfa1ec619f8f24a40"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.8,
  "detail": "run by the remote factory executor at b1098d5dc9c7f749838b79ecfa1ec619f8f24a40"
 }
]
```

## lk-0c6611d0-dad0-434c-a8b3-587522e35f11

- inputSha256: `a1a08074f311d73d6095626ef40da5eec9c72ef65271352a0196bdadf87a1ea9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0c6611d0-dad0-434c-a8b3-587522e35f11",
 "kind": "financial",
 "title": "VLAREBO: remediation cofinancing percentage range",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-a357403f827100c18cab4487",
   "versionId": "1520629",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De minister stelt het percentage van de cofinanciering vast."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-a357403f827100c18cab4487",
   "versionId": "1520629",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Het percentage van de cofinanciering bedraagt minimaal 20 % en maximaal 80 %."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-a357403f827100c18cab4487",
   "versionId": "1520629",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De minister kan in het percentage van de cofinanciering variëren naargelang de begunstigde al dan niet een onderneming of van saneringsplicht vrijgesteld is."
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Set the remediation cofinancing percentage.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "May vary by enterprise status or exemption from remediation duty.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "20% minimum and 80% maximum.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Unreviewed research from archived Codex version 1520629. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-482caa96ceb70fe7742c87a3 (context)

```text
De uitvoering van bodemsaneringswerken komt in aanmerking voor cofinanciering als aan al de volgende voorwaarden voldaan is :
1° de bodemsaneringswerken worden uitgevoerd op basis van een bodemsaneringsproject of beperkt bodemsaneringsproject waarvoor de OVAM na 31 mei 2008 een conformiteitsattest heeft afgeleverd;
2° de bodemsaneringswerken worden uitgevoerd op kosten van de persoon, vermeld in artikel 54/2, eerste lid;
3° de bodemsaneringswerken hebben betrekking op de volgende aard van bodemverontreiniging :
a) een historische bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat er sprake is van een ernstige bodemverontreiniging;
b) een gemengde bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat conform het Bodemdecreet moet worden overgegaan tot bodemsanering.
De uitvoering van de bodemsaneringswerken, vermeld in het eerste lid, komt niet in aanmerking voor cofinanciering als de werken betrekking hebben op een van de volgende bodemverontreinigingen :
1° een bodemverontreiniging die het gevolg is van de exploitatie van een tankstation of een gasolietank als vermeld in respectievelijk artikel 2, 3°, of artikel 2, 5°, van het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden;
2° een bodemverontreiniging die het gevolg is van een activiteit waarvoor een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, is erkend;
3° een bodemverontreiniging waarvan de bodemsaneringswerken al het voorwerp hebben uitgemaakt van cofinanciering als vermeld in dit besluit of van een andere financiële tegemoetkoming van een overheidsinstantie voor dezelfde kosten als de kosten die op basis van artikel 54/4 in aanmerking komen voor cofinanciering.
```

### flemish-vlarebo-2007 p-a357403f827100c18cab4487 (cited)

```text
De minister stelt het percentage van de cofinanciering vast.
Het percentage van de cofinanciering bedraagt minimaal 20 % en maximaal 80 %.
De minister kan in het percentage van de cofinanciering variëren naargelang de begunstigde al dan niet een onderneming of van saneringsplicht vrijgesteld is.
```

### flemish-vlarebo-2007 p-4f75fd3a479c01da0d51a58c (context)

```text
De OVAM onderzoekt de ontvankelijkheid van de aanvraag. Als de OVAM oordeelt dat de aanvraag ontvankelijk is, neemt de administrateur-generaal van de OVAM na onderzoek en beoordeling van het aanvraagdossier een beslissing over de aanvraag tot cofinanciering.
De cofinancieringsbeslissing bevat in ieder geval de volgende elementen :
1° het percentage van de cofinanciering dat van toepassing is op het moment van de beslissing tot cofinanciering;
2° het bedrag van de cofinanciering.
Het uit te betalen bedrag van de cofinanciering wordt berekend door het toepasselijke percentage van de cofinanciering te vermenigvuldigen met de kosten die in aanmerking komen voor cofinanciering en die opgenomen zijn in de facturen die beantwoorden aan de vereisten, vermeld in artikel 54/6, tweede lid, 4°.
Het gecumuleerde bedrag van de cofinanciering voor de bodemsaneringswerken voor dezelfde bodemverontreiniging, dat toegekend wordt aan een begunstigde, kan niet meer dan 300.000 euro bedragen.
```

## lk-37d22b13-3196-4f1b-878a-125ce7ec41f3

- inputSha256: `cb1b977868bd1b1c0d4ef91202bdf919dc645a53e15eee066030625c14ba0cb3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-37d22b13-3196-4f1b-878a-125ce7ec41f3",
 "kind": "deadline",
 "title": "VLAREBO: annual programme approval and resubmission",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-19bbe353cad48f89cf244c05",
   "versionId": "1106188",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt."
  }
 ],
 "actor": {
  "text": "OVAM and recognised soil remediation organisation",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "OVAM approves or refuses submitted annual remediation programme; if refused, organisation must submit an adapted programme addressing OVAM observations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "OVAM decision within 60 days of presentation; adapted programme within the period OVAM sets.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-79a70d33c33fd32dcb954ac4 (context)

```text
§ 3. De OVAM kan te allen tijde de boekhouding laten nazien door een bedrijfsrevisor die ze aanstelt. Die opdracht wordt dan uitgevoerd op kosten van de erkende bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-19bbe353cad48f89cf244c05 (cited)

```text
§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (context)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

## lk-3d855568-a057-4ac9-99a1-a71b9fc143fe

- inputSha256: `38a2697b358ef977023a0c3f0da9e8ff38e06d01e7465ed586b6f7c546ae9906`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3d855568-a057-4ac9-99a1-a71b9fc143fe",
 "kind": "deadline",
 "title": "VLAREBO: OVAM information provision deadline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-44f6ff320a4bdfcfda93b296",
   "versionId": "1106188",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "§ 2. De documenten en informatie, vermeld in § 1, moeten op verzoek van de OVAM binnen een door haar bepaalde termijn worden meegedeeld."
  }
 ],
 "actor": {
  "text": "Recognised soil remediation organisation",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Supply documents and information under article 131 §1 upon OVAM request.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within the deadline set by OVAM.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-ab35b416214ad9db68ca4d0c (context)

```text
§ 1. De OVAM kan elk onderzoek uitvoeren dat ze noodzakelijk acht bij de uitoefening van haar bevoegdheden, vermeld in het Bodemdecreet en dit besluit. De OVAM kan daarvoor op elk moment een erkende bodemsaneringsorganisatie vragen om mondeling of schriftelijk alle inlichtingen te verstrekken over de uitvoering van haar taken, vermeld in artikel 96 of 97 van het Bodemdecreet. De OVAM kan alle documenten en gegevens van een erkende bodemsaneringsorganisatie opvragen. De bestuurders en de personeelsleden van een bodemsaneringsorganisatie moeten aan de OVAM alle toelichtingen en elke vorm van informatie verschaffen als ze daarom verzoekt.
De OVAM heeft het recht zich de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage te laten voorleggen. De OVAM kan ook een erkende bodemsaneringsorganisatie verzoeken om in haar bijzijn en met haar uitrusting kopieën te maken in de door de OVAM gewenste vorm van het geheel of een deel van de voormelde gegevens, evenals om de informaticabewerkingen te verrichten die nodig worden geacht om de controle uit te oefenen op de naleving van de verplichtingen, vermeld in het Bodemdecreet en dit besluit.
```

### flemish-vlarebo-2007 p-44f6ff320a4bdfcfda93b296 (cited)

```text
§ 2. De documenten en informatie, vermeld in § 1, moeten op verzoek van de OVAM binnen een door haar bepaalde termijn worden meegedeeld.
```

### flemish-vlarebo-2007 p-79a70d33c33fd32dcb954ac4 (context)

```text
§ 3. De OVAM kan te allen tijde de boekhouding laten nazien door een bedrijfsrevisor die ze aanstelt. Die opdracht wordt dan uitgevoerd op kosten van de erkende bodemsaneringsorganisatie.
```

## lk-442e2fa4-dccb-4440-ac27-6629fd89429c

- inputSha256: `8a508ec3a3a1b2b262ef43054c629a67f507d13cdc71a72965df74c65140a4c4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-442e2fa4-dccb-4440-ac27-6629fd89429c",
 "kind": "deadline",
 "title": "VLAREBO: subsequent subsidy programme proposals",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-e63850c47b43d5e85b149356",
   "versionId": "1106193",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :"
  }
 ],
 "actor": {
  "text": "Recognised soil remediation organisation seeking a subsidy programme",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Submit the following subsidy programme proposals.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By 28 February of the fourth subsidy year of the running programme.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106193. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (context)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (cited)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

### flemish-vlarebo-2007 p-6c664e4d6bd3869ccb6516d1 (context)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
Alle documenten die met de toepassing van dit artikel verstuurd worden, worden verstuurd bij aangetekende brief tegen ontvangstbewijs.
```

## lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c

- inputSha256: `1e697d6705ec98f17873f688b1f3af85146aa7135fdbd0c2ce893f2ca02b92a1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c",
 "kind": "deadline",
 "title": "VLAREBO: subsidy payment timing",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-3f20b21dea9a08b99e90694a",
   "versionId": "1106197",
   "versionStart": "2008-06-01",
   "versionEnd": "2026-12-05",
   "quote": "De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."
  }
 ],
 "actor": {
  "text": "Subsidy-paying authority",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Transfer the subsidy to the remediation organisation account.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By 31 December of the year to which the subsidy relates.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition rejected by Fable, from archived Codex version 1106197. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission.",
  "The quoted version is replaced by a later version; see successor lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md."
 ]
}
```

### flemish-vlarebo-2007 p-6f5f2f80d05cd0e2005b106f (context)

```text
Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;
2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (cited)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

## lk-53d95109-e1f9-47c7-9287-96e750bf046d

- inputSha256: `6a614ee61ba3c6e19619699f53aaa259bd82932312b7413c0d7e7d0ebfbf3dcc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-53d95109-e1f9-47c7-9287-96e750bf046d",
 "kind": "obligation",
 "title": "VLAREBO: OVAM information requests",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-ab35b416214ad9db68ca4d0c",
   "versionId": "1106188",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "§ 1. De OVAM kan elk onderzoek uitvoeren dat ze noodzakelijk acht bij de uitoefening van haar bevoegdheden, vermeld in het Bodemdecreet en dit besluit. De OVAM kan daarvoor op elk moment een erkende bodemsaneringsorganisatie vragen om mondeling of schriftelijk alle inlichtingen te verstrekken over de uitvoering van haar taken, vermeld in artikel 96 of 97 van het Bodemdecreet. De OVAM kan alle documenten en gegevens van een erkende bodemsaneringsorganisatie opvragen. De bestuurders en de personeelsleden van een bodemsaneringsorganisatie moeten aan de OVAM alle toelichtingen en elke vorm van informatie verschaffen als ze daarom verzoekt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-ab35b416214ad9db68ca4d0c",
   "versionId": "1106188",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "De OVAM heeft het recht zich de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage te laten voorleggen. De OVAM kan ook een erkende bodemsaneringsorganisatie verzoeken om in haar bijzijn en met haar uitrusting kopieën te maken in de door de OVAM gewenste vorm van het geheel of een deel van de voormelde gegevens, evenals om de informaticabewerkingen te verrichten die nodig worden geacht om de controle uit te oefenen op de naleving van de verplichtingen, vermeld in het Bodemdecreet en dit besluit."
  }
 ],
 "actor": {
  "text": "Directors and staff of recognised soil remediation organisation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide requested explanations and information to OVAM; OVAM may request oral or written task information, documents and data.",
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
  "Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-d90202769edaa939dbd1c1a3 (context)

```text
Een erkende bodemsaneringsorganisatie moet de reglementering inzake overheidsopdrachten naleven voor alle aannemingen van werken, leveringen en diensten die ze in het kader van haar opdracht gunt met betrekking tot het onderzoek en de sanering van bodemverontreiniging die veroorzaakt is door de activiteit waarvoor de bodemsaneringsorganisatie is opgericht.
```

### flemish-vlarebo-2007 p-ab35b416214ad9db68ca4d0c (cited)

```text
§ 1. De OVAM kan elk onderzoek uitvoeren dat ze noodzakelijk acht bij de uitoefening van haar bevoegdheden, vermeld in het Bodemdecreet en dit besluit. De OVAM kan daarvoor op elk moment een erkende bodemsaneringsorganisatie vragen om mondeling of schriftelijk alle inlichtingen te verstrekken over de uitvoering van haar taken, vermeld in artikel 96 of 97 van het Bodemdecreet. De OVAM kan alle documenten en gegevens van een erkende bodemsaneringsorganisatie opvragen. De bestuurders en de personeelsleden van een bodemsaneringsorganisatie moeten aan de OVAM alle toelichtingen en elke vorm van informatie verschaffen als ze daarom verzoekt.
De OVAM heeft het recht zich de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage te laten voorleggen. De OVAM kan ook een erkende bodemsaneringsorganisatie verzoeken om in haar bijzijn en met haar uitrusting kopieën te maken in de door de OVAM gewenste vorm van het geheel of een deel van de voormelde gegevens, evenals om de informaticabewerkingen te verrichten die nodig worden geacht om de controle uit te oefenen op de naleving van de verplichtingen, vermeld in het Bodemdecreet en dit besluit.
```

### flemish-vlarebo-2007 p-44f6ff320a4bdfcfda93b296 (context)

```text
§ 2. De documenten en informatie, vermeld in § 1, moeten op verzoek van de OVAM binnen een door haar bepaalde termijn worden meegedeeld.
```

## lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926

- inputSha256: `72a362b67c6fc85116b415ff57f03dfa97937c607790583a7a1e76e56dccad1a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-67e8b248-af6d-44b7-a66d-d4cd3a1a3926",
 "kind": "reference",
 "title": "VLAREBO: project environmental impact report advisory consultation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-ff3a727b860c52aa3e5e2868",
   "versionId": "1533809",
   "versionStart": "2025-12-01",
   "versionEnd": "",
   "quote": "Als de persoon die tot bodemsanering overgaat overeenkomstig artikel 47ter, § 2, van het Bodemdecreet, de OVAM verzoekt een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg van de verplichting inzake project-MER moet bevatten, raadpleegt de OVAM in dat verband de persoon die tot bodemsanering overgaat het VECM en de adviesverlenende instanties, vermeld in artikel 83, 1° en 2°, en artikel 84, voor ze haar advies uitbrengt."
  }
 ],
 "actor": {
  "text": "OVAM and person requesting advice under article 47ter §2 of Bodemdecreet",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 78/1 concerns consultation before OVAM advises on information that the remediation project must contain due to project environmental impact assessment obligation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1533809. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission.",
  "Archived syntax of consultation clause is irregular. Verify actor list and authentic wording before turning this into a deadline or workflow."
 ]
}
```

### flemish-vlarebo-2007 p-e729a6f21542d3d075ada050 (context)

```text
c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;
d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;
e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;
f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;
h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;
i) de eventuele nazorg en de termijn waarvoor die van kracht is;
6° de volgende gegevens over eventuele meldings- of vergunningsplichtige inrichtingen, activiteiten of handelingen in het kader van de bodemsaneringswerken :
a) als de uitvoering van de bodemsaneringswerken activiteiten omvat die krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 meldings- of vergunningsplichtig zijn : de relevante gegevens over die meldings- of vergunningsplichtige inrichtingen, activiteiten of handelingen;
b) als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.3., §1, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld : een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;
c) als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 47bis, § 2, van het Bodemdecreet of artikel 4.3.3., §1, 1°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-MER moet worden opgesteld : de gegevens, vermeld in artikel 4.4.5, van het voormelde decreet van 5 april 1995;
d) als de uitvoering van de bodemsaneringswerken het exploiteren of het veranderen van een inrichting impliceert waarvoor een omgevingsveiligheidsrapport vereist is krachtens de geldende wetgeving : de relevante gegevens daarover;
7° in voorkomend geval, het gemotiveerde verzoek, vermeld in artikel 52 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-ff3a727b860c52aa3e5e2868 (cited)

```text
Als de persoon die tot bodemsanering overgaat overeenkomstig artikel 47ter, § 2, van het Bodemdecreet, de OVAM verzoekt een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg van de verplichting inzake project-MER moet bevatten, raadpleegt de OVAM in dat verband de persoon die tot bodemsanering overgaat het VECM en de adviesverlenende instanties, vermeld in artikel 83, 1° en 2°, en artikel 84, voor ze haar advies uitbrengt.
```

### flemish-vlarebo-2007 p-9df2e3d32325086257a04cd3 (context)

```text
Als het bodemsaneringsproject werken omvat waarvoor een project-MER vereist is, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan het VECM.
Als het bodemsaneringsproject werken omvat waarvoor een omgevingsveiligheidsrapport vereist is, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de afdeling, bevoegd voor veiligheidsrapportage.
```

## lk-87b6d2f8-922e-425d-a848-492856161abf

- inputSha256: `f91c8d8149627df12696e822d65b173baeda32a0bf51e6cd9a4f079995b181cb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-87b6d2f8-922e-425d-a848-492856161abf",
 "kind": "obligation",
 "title": "VLAREL art. 53/3, § 1, 1°-5° and 11°-13°, and § 2 (usage requirements of a recognised soil remediation expert, wording from 23 January 2025): the expert ensures that all samples taken under the Soil Decree are analysed under the CMA and WAC by a soil-remediation laboratory, carries out or supervises the fieldwork under the CMA and WAC, tells OVAM's soil management division immediately on simple request where Soil Decree fieldwork is planned in a given period, performs its tasks under the standard procedures or codes of good practice, keeps a complaints register open to the supervising authority, makes sure field staff are trained for sampling and field measurements and have suitable equipment for sampling soil and groundwater, and meets the Soil Decree audit duties; a type 2 expert also has a mathematical groundwater model accepted by OVAM",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b6f058103c3f2bbe9f2f64e5",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b6f058103c3f2bbe9f2f64e5",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b6f058103c3f2bbe9f2f64e5",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b6f058103c3f2bbe9f2f64e5",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b6f058103c3f2bbe9f2f64e5",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b14491bafda3391d2d3bff9a",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b14491bafda3391d2d3bff9a",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b14491bafda3391d2d3bff9a",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-8df62ed7174100cace2313f2",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-91db95012c8ec3f0330593ff",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "ART. 53/3. (vanaf 2025-01-23)"
  }
 ],
 "actor": {
  "text": "A recognised soil remediation expert (VLAREL art. 6, 6°).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ensures Soil Decree samples are analysed under the CMA and WAC by a soil-remediation laboratory, carries out or supervises fieldwork under the CMA and WAC, works under the standard procedures or codes of good practice, keeps a complaints register, equips and trains its field staff, and meets the Soil Decree audit duties.",
  "evidenceIds": [
   "e1",
   "e2",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "conditions": [
  {
   "text": "A type 2 expert must also have a mathematical groundwater model accepted by OVAM's soil management division.",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "On simple request of OVAM's soil management division, the expert immediately reports where Soil Decree fieldwork is planned in the period named in the request.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Wording in force from 23 January 2025.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.",
  "Points 6° (risk-analysis model for type 2), 8° (quality manual and quality officer tasks), 9° (continuing training of at least 7.5 hours per signing person, with minimum totals) and 10° (signing persons, see lk-1d08c8ca-793d-4a58-ade5-2218425828df) were read; 6°, 8° and 9° are not restated because they concern the expert's internal organisation.",
  "Fieldwork announcements are the expert's duty; a construction company hosting fieldwork on its site has no duty under this article. Laboratory packages for soil are in lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df.",
  "Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.",
  "Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-91db95012c8ec3f0330593ff (context)

```text
ART. 53/3. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b6f058103c3f2bbe9f2f64e5 (cited)

```text
§ 1. De erkende bodemsaneringsdeskundige, vermeld in artikel 6, 6° :
1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);
2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;
3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;
4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;
5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;
6° beschikt zelf over een model voor risicoanalyse van bodemverontreiniging dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer, als het om een bodemsaneringsdeskundige van type 2 gaat;
7° ...
8° beschikt over een kwaliteitshandboek, en past de inhoud ervan toe bij de uitvoering van taken in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan. Het kwaliteitshandboek wordt opgesteld conform een code van goede praktijk. Het kwaliteitshandboek bevat ook de omschrijving van de taken van de kwaliteitsverantwoordelijke, vermeld in artikel 25/1, 5°, en artikel 25/2, 12°.
De kwaliteitsverantwoordelijke heeft minstens de volgende taken bij de bodemsaneringsdeskundige:
a) optreden als algemeen aanspreekpunt over de kwaliteit van de uitvoering van de taken van de bodemsaneringsdeskundige in het kader van het Bodemdecreet en de uitvoeringsbesluiten;
b) uitvoeren van interne kwaliteitscontroles;
c) opvolgen van relevante wetgeving;
d) opvolgen van audits;
e) opvolgen en inventariseren van klachten;
9° schoolt zich of de personen die bij hem in dienst zijn, permanent bij wat betreft het milieucompartiment bodem, inclusief milieutechnologie en milieuwetgeving in verband met bodem, door cursussen, seminaries, studiedagen en dergelijke te volgen. De duur van de bijscholing van de bodemsaneringsdeskundige per kalenderjaar is als volgt :
a) in geval van een bodemsaneringsdeskundige van type 1 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2. Als er meer dan twee personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 15 uur bedraagt;
b) in geval van een bodemsaneringsdeskundige van type 2 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2, met een minimum van 20 uur als de totale duur van de bijscholing. Als er meer dan acht personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 60 uur bedraagt.
10° beschikt over :
a) als het gaat om een bodemsaneringsdeskundige van type 1 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
```

### flemish-vlarel-2010 p-b14491bafda3391d2d3bff9a (context)

```text
b) als het gaat om een bodemsaneringsdeskundige van type 2 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid;
11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;
12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;
13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit.
```

### flemish-vlarel-2010 p-8df62ed7174100cace2313f2 (context)

```text
§ 2. De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer.
```

### flemish-vlarel-2010 p-117649a370696673d14a956e (context)

```text
ART. 53/5. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b3fa8c505d49f9c73182ea88 (context)

```text
§ 2. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest en de bevoegde afdeling geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister kan de methoden als vermeld in punt 3° en 4° bepalen.
```

## lk-a0a759a6-0755-47bd-8239-9e98f5d5527b

- inputSha256: `954f761534fbc076d27b62508adb0a9e6c1eaaeccf368a255e3650338489b721`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a0a759a6-0755-47bd-8239-9e98f5d5527b",
 "kind": "obligation",
 "title": "VLAREL art. 50, § 2, art. 53 and art. 25, last subparagraph (content of a recognised laboratory's report and outsourcing, wording from 5 September 2016 and 10 July 2021): for every sampling, measurement, test and analysis the laboratory writes a report with at least the name and capacity of the person who took the samples, the full sample identification, the sampling date, the result, the method, the measurement and analysis conditions and any deviation from the method with its reason; a recognised laboratory does its assignments itself except in listed cases — temporary and unforeseen circumstances (to a laboratory recognised for the package), at most 10% of the parameters of a package of ten or more parameters for waste-material and soil-remediation laboratories, sampling by a non-recognised third party for water, soil-protection, manure and waste-material laboratories, and data processing with prior approval — and outsourcing is stated on the reports",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c",
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-82bf3045af04f4191d993bec",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-82bf3045af04f4191d993bec",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-82bf3045af04f4191d993bec",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2027af0c9b7a886dbcdf122",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2027af0c9b7a886dbcdf122",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2027af0c9b7a886dbcdf122",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2027af0c9b7a886dbcdf122",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2027af0c9b7a886dbcdf122",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2027af0c9b7a886dbcdf122",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-a2159a9688e74fe7b131d156",
   "versionId": "",
   "versionStart": "2021-07-10",
   "versionEnd": "",
   "quote": "Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat."
  }
 ],
 "actor": {
  "text": "A laboratory recognised under VLAREL art. 6, 5°.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Writes a report for every sampling, measurement, test and analysis with at least the sampler's name and capacity, full sample identification, sampling date, results, method, measurement and analysis conditions and any deviations with reasons, and carries out its recognised assignments itself.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Any outsourcing is stated on the reports of the outsourcing laboratory; for outsourced sampling (3°) and data processing (4°) the recognised laboratory stays responsible for the whole assignment.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Outsourcing allowed in temporary and unforeseen circumstances to a laboratory recognised for the package; sampling by a non-recognised third party for laboratories under art. 6, 5°, a), c), d) and e); data processing by a non-recognised third party with prior approval of the competent division.",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  },
  {
   "text": "A waste-material or soil-remediation laboratory (art. 6, 5°, e) and f)) may outsource at most 10% of the parameters of a package with ten or more parameters to laboratories recognised for those parameters.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "At most 10% of the parameters, only for packages of ten or more parameters.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "limitations": [
  "Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.",
  "The exception for sampling by a non-recognised third party (art. 53, 3°) does not list the air laboratory (b)) or the soil-remediation laboratory (f)); for soil under the Soil Decree, field work is the soil remediation expert's duty (lk-87b6d2f8-922e-425d-a848-492856161abf). Whether a construction company's own staff may take a sample that a recognised water laboratory then analyses for a VLAREM II duty (for example dewatering water) depends on VLAREM II, the WAC and the permit and was not resolved here.",
  "Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-1af57f3051fc717d3181d90c (context)

```text
§ 1. Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn. Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-82bf3045af04f4191d993bec (cited)

```text
§ 2. Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :
1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;
2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het analyseverslag dat wordt opgesteld door het erkende laboratorium, waaraan de desbetreffende parameters zijn uitbesteed, de gebruikte methoden en de gedetailleerde verwijzing naar het monster. Dat analyseverslag wordt gevoegd bij het analyseverslag van de parameters die niet zijn uitbesteed.
```

### flemish-vlarel-2010 p-62e70ce8eec9ecdae4d5dcd8 (context)

```text
ART. 51. (vanaf 2016-09-05)
Het erkende laboratorium moet beschikken over :
1° procedures die garanderen dat directie en personeel gevrijwaard zijn van ongepaste interne en externe commerciële, financiële en andere verplichtingen en invloeden die de kwaliteit van hun werk nadelig kunnen beïnvloeden;
2° beleid en procedures die betrokkenheid uitsluiten bij activiteiten die het vertrouwen in zijn bekwaamheid, onpartijdigheid, oordeelkundigheid of operationele integriteit zouden kunnen schaden.
Indien de objectiviteit en onafhankelijkheid door het erkende laboratorium niet kunnen gegarandeerd worden, mag de erkenning niet gebruikt worden.
```

### flemish-vlarel-2010 p-c2027af0c9b7a886dbcdf122 (cited)

```text
ART. 53. (vanaf 2016-09-05)
Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :
1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;
2° als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), gebruikmaakt van de mogelijkheid, vermeld in artikel 25, vierde lid;
3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;
4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling.
Voor de gevallen, vermeld in punt 1° en 2°, moet het erkende laboratorium dat de opdracht uitbesteedt, kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt. Het erkende laboratorium dat de opdracht uitbesteedt, is verantwoordelijk voor de correcte overdracht van de monsters naar of vanuit het andere erkende laboratorium en voor de rapportage, inclusief de correcte vermelding in het verslag van de resultaten en gegevens, verstrekt door het andere erkende laboratorium. Het erkende laboratorium dat de opdracht uitvoert, is voor het overige deel van de opdracht verantwoordelijk. De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft.
Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht. Het erkende laboratorium moet kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt.
```

### flemish-vlarel-2010 p-98d55ec38f3f2e31a3b01215 (context)

```text
ART 53/8. (vanaf 2016-09-05)
Het erkende bedrijf voor brandbeveiligingsapparatuur, vermeld in artikel 6, 7°, c) :
1° zorgt ervoor dat de erkenningsplichtige werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :
a) bij de initiële installatie of een aanpassing van de brandbeveiligingsapparatuur waardoor de nominale inhoud aan blusmiddel of het type blusmiddel wijzigt :
1) de nominale inhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type blusmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de initiële installatie of de aanpassing uitgevoerd heeft;
5) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type blusmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (context)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (cited)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-b836f64f4ab9dda3c95104f4 (context)

```text
ART. 48. (vanaf 2021-07-10)
Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
In de volgende gevallen is het laboratorium vrijgesteld van de gebruikseis, vermeld in het eerste lid, op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend is voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend is voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend is voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend is voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
```

## lk-fc4c7a16-e632-465a-811e-55c66c68f8df

- inputSha256: `0ccd53417cb77567a8e80f0d4d0f2efd5ae5f64fb3701655f1d0d1c1aeb18248`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fc4c7a16-e632-465a-811e-55c66c68f8df",
 "kind": "obligation",
 "title": "VLAREL art. 45 (methods of recognised laboratories, wording from 23 January 2025): a recognised laboratory applies the compendium of its discipline — WAC for water laboratories, LUC for air laboratories, and CMA together with WAC for waste-material and soil-remediation laboratories — approved by ministerial decree; where a compendium has no method it applies, in this binding order, methods in Flemish legislation, NBN standards, CEN standards, ISO standards, or methods found suitable by the reference laboratory and the competent division",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c",
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-e9cb2c9e6e7c2f622b1e1738",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, de volgende methoden toe :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-e9cb2c9e6e7c2f622b1e1738",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "1° een erkend laboratorium als vermeld in artikel 6, 5°, a) : het compendium voor de monsterneming, meting en analyse van water, afgekort WAC;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-e9cb2c9e6e7c2f622b1e1738",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "2° een erkend laboratorium als vermeld in artikel 6, 5°, b) : het compendium voor de monsterneming, meting en analyse van lucht, afgekort LUC;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-e9cb2c9e6e7c2f622b1e1738",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "5° een erkend laboratorium als vermeld in artikel 6, 5°, e) en f) : het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, afgekort CMA, en het WAC."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-e9cb2c9e6e7c2f622b1e1738",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Het compendium wordt op voorstel van de bevoegde afdeling goedgekeurd bij ministerieel besluit en de inhoudstafel wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b3fa8c505d49f9c73182ea88",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b3fa8c505d49f9c73182ea88",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De volgorde, vermeld in het eerste lid, is bepalend."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-0955143360f760990bc1eb6a",
   "versionId": "",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "ART. 45. (vanaf 2025-01-23)"
  }
 ],
 "actor": {
  "text": "A laboratory recognised under VLAREL art. 6, 5°, a), b), e) or f).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Applies the compendium of its discipline: WAC (water), LUC (air), CMA and WAC (waste and other materials, soil remediation).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Compendia are approved by ministerial decree on the competent division's proposal and their table of contents is published by extract in the Belgian Official Gazette.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "Where a compendium contains no method, the laboratory applies other methods in a binding order of priority (Flemish legislation, NBN, CEN, ISO, then methods found suitable by the reference laboratory and the competent division).",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Wording in force from 23 January 2025.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.",
  "The compendia (WAC, LUC, CMA) are not archived in this repository; which compendium method or standard applies to a given measurement (for example EN 17628 for IR-camera leak checks in lk-c50f66c2-0170-47fc-af45-e9555aa98701) follows from VLAREM II or the compendium itself.",
  "Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.",
  "Research proposition rejected by Fable against the saved texts, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-0955143360f760990bc1eb6a (context)

```text
ART. 45. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-e9cb2c9e6e7c2f622b1e1738 (cited)

```text
§ 1. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, de volgende methoden toe :
1° een erkend laboratorium als vermeld in artikel 6, 5°, a) : het compendium voor de monsterneming, meting en analyse van water, afgekort WAC;
2° een erkend laboratorium als vermeld in artikel 6, 5°, b) : het compendium voor de monsterneming, meting en analyse van lucht, afgekort LUC;
3° een erkend laboratorium als vermeld in artikel 6, 5°, c) : het compendium voor de monsterneming, meting en analyse in het kader van bodembescherming, afgekort BOC;
4° een erkend laboratorium als vermeld in artikel 6, 5°, d) : het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet, afgekort BAM;
5° een erkend laboratorium als vermeld in artikel 6, 5°, e) en f) : het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, afgekort CMA, en het WAC.
Het compendium wordt op voorstel van de bevoegde afdeling goedgekeurd bij ministerieel besluit en de inhoudstafel wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarel-2010 p-b3fa8c505d49f9c73182ea88 (context)

```text
§ 2. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest en de bevoegde afdeling geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister kan de methoden als vermeld in punt 3° en 4° bepalen.
```

### flemish-vlarel-2010 p-91db95012c8ec3f0330593ff (context)

```text
ART. 53/3. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-47c859b0032be308bbe03f05 (context)

```text
9° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 2, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
10° beschikken over minstens één natuurlijk persoon die met gunstig gevolg een opleiding heeft genoten waarin minstens de volgende onderwerpen aan bod zijn gekomen : de Vlaamse reglementeringen inzake de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, het grondwaterbeheer en de stedenbouw en ruimtelijke ordening;
11° beschikken over minstens één natuurlijk persoon of minstens één natuurlijk persoon contractueel ter beschikking hebben met de nodige ervaring om een mathematisch grondwatermodel te hanteren en de resultaten ervan correct te interpreteren;
12° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, § 1, 8°, uitvoert.
```

