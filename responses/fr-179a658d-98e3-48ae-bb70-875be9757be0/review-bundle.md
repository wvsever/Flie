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
  "seconds": 19.3,
  "detail": "run by the remote factory executor at 0c5592085995272b0d6a09617e57d096a9cf1884"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 0c5592085995272b0d6a09617e57d096a9cf1884"
 }
]
```

## lk-a8083196-fa39-4ddb-96a2-7539c692c2e4

- inputSha256: `21c75e1c959cab85fb4cd59645efd5e0bf541c582d4402590b5ad06ff1547747`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-a8083196-fa39-4ddb-96a2-7539c692c2e4",
 "kind": "prohibition",
 "title": "Protected cultural landscape construction threshold",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-7fa5f48d-be81-400a-8c53-247abdcbb326"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-9c82bf749c3857115034677b",
   "versionId": "1455975",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-heritage-government-decree-2014",
   "sourceSha256": "07ee12ebd5053fe18279a290b6c5eb5ca079d82fd2cced6f77eff147be55abf1",
   "passageId": "p-9c82bf749c3857115034677b",
   "versionId": "1455975",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;"
  }
 ],
 "actor": {
  "text": "Person carrying out works in a protected cultural landscape",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Obtain permission before placing structures with both minimum footprint 6 m² and minimum height 4 m, except non-permanent movable structures within 30 m of a permitted or deemed-permitted building.",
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
  "Draft reading of archived Article 6.2.6. (Codex version 1455975; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (context)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (cited)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-35bf5c0cb421b99248dfff61 (context)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.5, eerste lid, als volgt bekend:
1° het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° als het gaat om een beslissing van het agentschap wordt een afschrift van die uitdrukkelijke beslissing of een kennisgeving van de stilzwijgende beslissing gelijktijdig en schriftelijk aan de gemeente bezorgd, en wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1;
3° als het gaat om een beslissing van het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

## lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc

- inputSha256: `eaf7884f69414750cd9d2c5a39ce3489465b079c6fcdef39d9baa194acb9a214`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc",
 "kind": "obligation",
 "title": "OVAM access order for soil investigation or remediation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-838e7792a7b6dce379f67010",
   "versionId": "1083151",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "§ 1. De OVAM is bevoegd om de eigenaars en de gebruikers van gronden waar een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, moeten worden uitgevoerd, het bevel te geven om de door de OVAM aangewezen personen op deze gronden toe te laten zodat ze ter plaatse de nodige verrichtingen kunnen doen. Bij de uitvoering van hun opdracht kunnen de personeelsleden van de OVAM de bijstand van de lokale en federale politie vorderen."
  }
 ],
 "actor": {
  "text": "Owners and users of land subject to specified investigations, remediation or measures",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "OVAM may order access for its designated persons to carry out necessary operations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 171. (Codex version 1083151; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-e032c4aef3e1b9ef8840276a (context)

```text
Met behoud van de toepassing van de bestaande regelingen krachtens andere wetten, decreten en uitvoeringsbesluiten tot aanmoediging van de toepassing van maatregelen die mede de bescherming van de bodem beogen, kan de Vlaamse Regering voorzien in een specifieke steunregeling tot aanmoediging van de toepassing door bodemgebruikers van maatregelen ter bescherming van de bodem waardoor alleszins een hogere kwaliteit voor natuur en milieu wordt bereikt dan de basiskwaliteit. Met basiskwaliteit voor natuur en milieu wordt die kwaliteit bedoeld die wordt bereikt door het naleven van de gebruikelijke goede landbouwmethoden, door het naleven van de eisen gesteld in artikelen 3, 4 en 5 van verordening 1782/2003 en door het naleven van voorschriften vastgesteld in regelgeving betreffende natuur en milieu.
De Vlaamse Regering bepaalt de inhoud, de hoogte, de voorwaarden en de procedure van deze steun.
```

### flemish-soil-decree-2006 p-838e7792a7b6dce379f67010 (cited)

```text
§ 1. De OVAM is bevoegd om de eigenaars en de gebruikers van gronden waar een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, moeten worden uitgevoerd, het bevel te geven om de door de OVAM aangewezen personen op deze gronden toe te laten zodat ze ter plaatse de nodige verrichtingen kunnen doen. Bij de uitvoering van hun opdracht kunnen de personeelsleden van de OVAM de bijstand van de lokale en federale politie vorderen.
```

### flemish-soil-decree-2006 p-ef0051f0d7b850823cc265a5 (context)

```text
§ 2. De OVAM kan het bevel geven om de door haar aangewezen personen toe te laten om een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, uit te voeren of om over te gaan tot het nemen van monsters of tot het wegnemen of behandelen van verontreinigende stoffen, van een deel van de bodem of van gebouwen.
```

## lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb

- inputSha256: `9295fd533e4fe299ce5b7c0f42a7f9bd05820cf1f2071cc14f9668dfa2a95902`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb",
 "kind": "reference",
 "title": "OVAM remediation conformity certificate conditions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-3e1411dcfa159f0f3fa3787e",
   "versionId": "1319824",
   "versionStart": "2017-07-07",
   "versionEnd": "",
   "quote": "In het conformiteitsattest bepaalt de OVAM de voorwaarden waaronder de bodemsaneringswerken moeten worden uitgevoerd. Deze voorwaarden beogen de bescherming van mens en milieu en de verwezenlijking van een goede plaatselijke aanleg. De OVAM kan bij het bepalen van de voorwaarden in het conformiteitsattest voor het bodemsaneringsproject in individuele gevallen en op gemotiveerd verzoek afwijken van de voorwaarden, opgelegd door of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, op voorwaarde dat het bodemsaneringsproject:"
  }
 ],
 "actor": {
  "text": "OVAM",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Sets remediation work conditions in conformity certificate to protect humans and environment and achieve good local planning.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 52. (Codex version 1319824; publisher start 2017-07-07T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-b01a9a10a624bb0e26a21a06 (context)

```text
Om redenen van bodembescherming kunnen het Vlaamse Gewest, de provincies en de gemeenten onroerende goederen verwerven door onteigening voor het algemeen nut.
```

### flemish-soil-decree-2006 p-3e1411dcfa159f0f3fa3787e (cited)

```text
In het conformiteitsattest bepaalt de OVAM de voorwaarden waaronder de bodemsaneringswerken moeten worden uitgevoerd. Deze voorwaarden beogen de bescherming van mens en milieu en de verwezenlijking van een goede plaatselijke aanleg. De OVAM kan bij het bepalen van de voorwaarden in het conformiteitsattest voor het bodemsaneringsproject in individuele gevallen en op gemotiveerd verzoek afwijken van de voorwaarden, opgelegd door of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, op voorwaarde dat het bodemsaneringsproject:
1° in overeenstemming is met de goede plaatselijke aanleg;
2° voorziet in een gelijkwaardige bescherming van mens en milieu.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```

## lk-69294932-5eaf-4ad2-b546-d8161edcc3d7

- inputSha256: `8983c38f25d31e125baf09394981f28485d2764107ad51f5469d55352bd904c9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-69294932-5eaf-4ad2-b546-d8161edcc3d7",
 "kind": "obligation",
 "title": "Risk installation closure notification documents",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-00f837685556155237967b0f",
   "versionId": "1319827",
   "versionStart": "2017-07-17",
   "versionEnd": "2999-12-31",
   "quote": "§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting."
  }
 ],
 "actor": {
  "text": "Operator closing risk installation",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify OVAM within paragraph 1 period; submit exploratory or combined investigation report no later than notification and use completed dated signed form on pain of inadmissibility.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived Article 122. (Codex version 1319827; publisher start 2017-07-17T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-e033ae280449003aa490cc21 (context)

```text
§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (cited)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (context)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

## lk-72091937-3ef4-45f1-9fcf-0bc16e583df8

- inputSha256: `a90b5ef5b92e3d8b8ba5468346325b93a4a35b53e743bc21eb64aed89e72f869`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-72091937-3ef4-45f1-9fcf-0bc16e583df8",
 "kind": "exception",
 "title": "Co-ownership private unit transfer soil investigation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7c94da8cc001eb7a90ac2eec",
   "versionId": "1451110",
   "versionStart": "2022-07-18",
   "versionEnd": "",
   "quote": "In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7c94da8cc001eb7a90ac2eec",
   "versionId": "1451110",
   "versionStart": "2022-07-18",
   "versionEnd": "",
   "quote": "1° in dat privatieve deel is of was een risico-inrichting gevestigd;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7c94da8cc001eb7a90ac2eec",
   "versionId": "1451110",
   "versionStart": "2022-07-18",
   "versionEnd": "",
   "quote": "2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel."
  },
  {
   "id": "e4",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7c94da8cc001eb7a90ac2eec",
   "versionId": "1451110",
   "versionStart": "2022-07-18",
   "versionEnd": "",
   "quote": "Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde."
  }
 ],
 "actor": {
  "text": "Transferor or authorized representative of a covered private unit",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Exploratory investigation is required only where a risk installation is or was in the private unit or exclusively intended for it in common areas; transferor or representative initiates and pays.",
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
  "Draft reading of archived Article 30. (Codex version 1451110; publisher start 2022-07-18T00:00:00, end unspecified). The publisher dates are not a verified effective period.",
  "Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."
 ]
}
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (context)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (cited)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

