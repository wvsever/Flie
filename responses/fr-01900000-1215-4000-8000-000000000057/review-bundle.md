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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at c031cb02ac34921980926c688a98245b195f5da9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.1,
  "detail": "run by the remote factory executor at c031cb02ac34921980926c688a98245b195f5da9"
 }
]
```

## lk-09caff0e-076e-4cc5-aebe-028ca7c49b07

- inputSha256: `d7a6f5952f202370b6bc81f42983c0b518c66006a87e6d869653224dc76c8567`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-09caff0e-076e-4cc5-aebe-028ca7c49b07",
 "kind": "obligation",
 "title": "Permanent bathing water reporting point",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-09caff0e076eecc56ebe028c",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit."
  }
 ],
 "actor": {
  "text": "Flemish Environment Agency (VMM)",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Establish a permanent public reporting point for proposals, comments and complaints about bathing water quality.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Without prejudice to the procedure in article 2.3.7.2.2.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-6e25512e09a647ef3cbf6ef2 (context)

```text
ART. 2.3.7.6.1. (vanaf 2008-05-15)
Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is.
```

### flemish-vlarem-ii-1995 p-09caff0e076eecc56ebe028c (cited)

```text
ART. 2.3.7.8.1. (vanaf 2008-05-15)
Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit.
```

### flemish-vlarem-ii-1995 p-789cb4cd0ac94ee33d23d38e (context)

```text
ART. 2.3.7.9.1. (vanaf 2008-05-15)
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b08

- inputSha256: `e9eaedbf396874af0452ed184515641ab6fe9c489ae8b67a3a55778a00c581aa`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-26697241-2698-43d3-ade2-bc06a7c49b08",
 "kind": "threshold",
 "title": "Archived asbestos emission sampling leak test",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-26697241269883d3ade2bc06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet."
  }
 ],
 "actor": {
  "text": "Party conducting the referenced asbestos emission sampling procedure",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Perform airtightness tests along the entire sampling line to avoid measurement errors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Technical sampling procedure, not a general demolition-site measurement rule.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Leak loss must not exceed 1% of the normal sampling flow.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.",
  "Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."
 ]
}
```

### flemish-vlarem-ii-1995 p-304fc4986021f55039ae74ac (context)

```text
7.4. Indien het bemonsteringsfilter zich niet in de onmiddellijke omgeving van de bemonsteringskop bevindt, moeten de stoffen die in de bemonsteringssonde zijn neergeslagen worden verzameld.
7.5. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden worden bepaald overeenkomstig de gekozen nationale norm.
8. Aard van het bemonsteringsfilter
8.1. Er moet een filter worden gekozen dat past bij de gebruikte analysetechniek. Voor de gravimetrische methode genieten glasvezelfilters de voorkeur.
8.2. Het filtreren dient te geschieden met een doeltreffendheid van ten minste 99%, bepaald met behulp van de DOP-test waarbij gebruik wordt gemaakt van een aërosol [met deeltjes van 0,3 ?m doorsnede. (verv. BVR 19 januari 1999, art. 285, I: 1 mei 1999)]
9. Weging
9.1. Er moet een geschikte precisiebalans worden gebruikt.
9.2. Ten einde de voor de weging vereiste nauwkeurigheid te bereiken moeten de fi1ters voor en na de monsterneming zorgvuldig worden behandeld.
10. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
II. Telbare-vezelmethode
Wanneer vezeltellingsmethoden worden gebruikt om na te gaan of de grenswaarde van artikel 4 van de richtlijn in acht wordt genomen, mag, met inachtneming van de bepalingen van artikel 6, lid 3, van de richtlijn een omrekeningsfactor van 2 vezels/ml gelijk aan 0,1 mg/m3 asbeststof worden gehanteerd.
Als vezel wordt beschouwd een voorwerp met een lengte groter dan 5 ?m, een breedte van minder dan 3 ?m en een lengte/breedteverhouding van meer dan 3: 1, dat kan worden geteld door middel van optische fasecontrastmicroscopie met gebruikmaking van de in bijlage I bij Richtlijn 83/477/EEG beschreven Europese referentiemethode.
Een vezeltellingsmethode moet beantwoorden aan de volgende specificaties:
1. De methode moet geschikt zijn voor het meten van de concentratie van telbare vezels in de geëmitteerde gassen.
De controlerende autoriteiten nemen een besluit over de frequentie van deze metingen, naar gelang van de kenmerken en de produktie van de installatie, doch de metingen dienen tenminste om de 6 maanden plaats te vinden. Indien geen periodieke metingen worden verricht, is de in artikel 4 genoemde grenswaarde van toepassing op de totale stofemissie. De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
3. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
```

### flemish-vlarem-ii-1995 p-26697241269883d3ade2bc06 (cited)

```text
4. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt de nodige openingen en platforms te worden aangebracht.
5. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder ongebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
6. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld.
6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet.
6.2. De bemonstering vindt binnen de emissieleiding onder isokinetische omstandigheden plaats.
6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces.
6.4. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden, worden bepaald overeenkomstig de gekozen nationale norm.
7 Aard van het bemonsteringsfilter
7.1. Er moet een filter worden gekozen dat past bij de gebruikte meettechniek. Voor de telbare vezelmethode dienen membraanfilters (gemengde esters van cellulose of cellulosenitraat) met een nominale poriegrootte van 5?m, met gedrukte rechthoeken en een diameter van 25 mm te worden gebruikt.
7.2. Het bemonsteringsfilter moet een filterefficiëntie van ten minste 99% van de telbare asbestvezels hebben.
8. Vezeltelling
De vezeltellingsmethode dient in overeenstemming te zijn met de Europese referentiemethode die in bijlage I van Richtlijn 83/477/EEG beschreven is.
9. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van de temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
(1) Zie bijlage III van Richtlijn (PB. L. 378 van 31 december 1982, blz. 1).
(2) De definities van deze termen staan in artikel 2 van Richtlijn 79/869/EEG (PB. L. 271 van 29 oktober 1979, blz. 44), gewijzigd bij Richtlijn 81/885/EEG (PB. L. 319 van 7 november 1981, blz. 16).
BIJLAGE 4.5.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b09

- inputSha256: `5b6f55fc52029411fb27efd81812c2de4af10e52df800519df846b2028ca3ed3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-26697241-2698-43d3-ade2-bc06a7c49b09",
 "kind": "threshold",
 "title": "Archived asbestos emission sampling filter loading",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-26697241269883d3ade2bc06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces."
  }
 ],
 "actor": {
  "text": "Party conducting the referenced asbestos emission sampling procedure",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Choose a sampling duration representative of the monitored process and sufficient to achieve the prescribed filter loading.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Duration depends on process type and sampling nozzle size.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "100–600 countable asbestos fibres per square millimetre.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.",
  "Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."
 ]
}
```

### flemish-vlarem-ii-1995 p-304fc4986021f55039ae74ac (context)

```text
7.4. Indien het bemonsteringsfilter zich niet in de onmiddellijke omgeving van de bemonsteringskop bevindt, moeten de stoffen die in de bemonsteringssonde zijn neergeslagen worden verzameld.
7.5. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden worden bepaald overeenkomstig de gekozen nationale norm.
8. Aard van het bemonsteringsfilter
8.1. Er moet een filter worden gekozen dat past bij de gebruikte analysetechniek. Voor de gravimetrische methode genieten glasvezelfilters de voorkeur.
8.2. Het filtreren dient te geschieden met een doeltreffendheid van ten minste 99%, bepaald met behulp van de DOP-test waarbij gebruik wordt gemaakt van een aërosol [met deeltjes van 0,3 ?m doorsnede. (verv. BVR 19 januari 1999, art. 285, I: 1 mei 1999)]
9. Weging
9.1. Er moet een geschikte precisiebalans worden gebruikt.
9.2. Ten einde de voor de weging vereiste nauwkeurigheid te bereiken moeten de fi1ters voor en na de monsterneming zorgvuldig worden behandeld.
10. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
II. Telbare-vezelmethode
Wanneer vezeltellingsmethoden worden gebruikt om na te gaan of de grenswaarde van artikel 4 van de richtlijn in acht wordt genomen, mag, met inachtneming van de bepalingen van artikel 6, lid 3, van de richtlijn een omrekeningsfactor van 2 vezels/ml gelijk aan 0,1 mg/m3 asbeststof worden gehanteerd.
Als vezel wordt beschouwd een voorwerp met een lengte groter dan 5 ?m, een breedte van minder dan 3 ?m en een lengte/breedteverhouding van meer dan 3: 1, dat kan worden geteld door middel van optische fasecontrastmicroscopie met gebruikmaking van de in bijlage I bij Richtlijn 83/477/EEG beschreven Europese referentiemethode.
Een vezeltellingsmethode moet beantwoorden aan de volgende specificaties:
1. De methode moet geschikt zijn voor het meten van de concentratie van telbare vezels in de geëmitteerde gassen.
De controlerende autoriteiten nemen een besluit over de frequentie van deze metingen, naar gelang van de kenmerken en de produktie van de installatie, doch de metingen dienen tenminste om de 6 maanden plaats te vinden. Indien geen periodieke metingen worden verricht, is de in artikel 4 genoemde grenswaarde van toepassing op de totale stofemissie. De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
3. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
```

### flemish-vlarem-ii-1995 p-26697241269883d3ade2bc06 (cited)

```text
4. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt de nodige openingen en platforms te worden aangebracht.
5. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder ongebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
6. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld.
6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet.
6.2. De bemonstering vindt binnen de emissieleiding onder isokinetische omstandigheden plaats.
6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces.
6.4. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden, worden bepaald overeenkomstig de gekozen nationale norm.
7 Aard van het bemonsteringsfilter
7.1. Er moet een filter worden gekozen dat past bij de gebruikte meettechniek. Voor de telbare vezelmethode dienen membraanfilters (gemengde esters van cellulose of cellulosenitraat) met een nominale poriegrootte van 5?m, met gedrukte rechthoeken en een diameter van 25 mm te worden gebruikt.
7.2. Het bemonsteringsfilter moet een filterefficiëntie van ten minste 99% van de telbare asbestvezels hebben.
8. Vezeltelling
De vezeltellingsmethode dient in overeenstemming te zijn met de Europese referentiemethode die in bijlage I van Richtlijn 83/477/EEG beschreven is.
9. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van de temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
(1) Zie bijlage III van Richtlijn (PB. L. 378 van 31 december 1982, blz. 1).
(2) De definities van deze termen staan in artikel 2 van Richtlijn 79/869/EEG (PB. L. 271 van 29 oktober 1979, blz. 44), gewijzigd bij Richtlijn 81/885/EEG (PB. L. 319 van 7 november 1981, blz. 16).
BIJLAGE 4.5.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

## lk-5ba14699-20d4-469f-a63d-efc4c9e62d01

- inputSha256: `5f08e4001c361b7745dd3b62fe87c6e0efe4b2575bcacea08acf0c1bb2c84454`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-5ba14699-20d4-469f-a63d-efc4c9e62d01",
 "kind": "obligation",
 "title": "Archived mandatory ambient pollutant measurement zones",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5ba1469920d4069f263defc4",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "§ 2. Meting overeenkomstig de criteria vermeld in § 7, is verplicht in de volgende zones :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5ba1469920d4069f263defc4",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "1° zones en agglomeraties waar de niveaus tussen de bovenste en de onderste beoordelingsdrempel liggen, en"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5ba1469920d4069f263defc4",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "2° andere zones en agglomeraties waar de niveaus de bovenste beoordelingsdrempel overschrijden."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5ba1469920d4069f263defc4",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "De metingen kunnen worden aangevuld met modellen die een adequaat niveau van informatie over de luchtkwaliteit bieden."
  }
 ],
 "actor": {
  "text": "Party responsible for ambient air assessment",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Measure in zones and agglomerations between assessment thresholds or above the upper threshold under §7; adequate information models may supplement measurements.",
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
  "Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Archive labels applicable version as ending 2026-12-10; successor must be checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-77d979216466d4be5f7825f1 (context)

```text
§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied.
```

### flemish-vlarem-ii-1995 p-5ba1469920d4069f263defc4 (cited)

```text
§ 2. Meting overeenkomstig de criteria vermeld in § 7, is verplicht in de volgende zones :
1° zones en agglomeraties waar de niveaus tussen de bovenste en de onderste beoordelingsdrempel liggen, en
2° andere zones en agglomeraties waar de niveaus de bovenste beoordelingsdrempel overschrijden.
De metingen kunnen worden aangevuld met modellen die een adequaat niveau van informatie over de luchtkwaliteit bieden.
```

### flemish-vlarem-ii-1995 p-f88ae51e03585023c3812fad (context)

```text
§ 3. Er kan een combinatie van metingen, inclusief indicatieve metingen overeenkomstig bijlage 2.5.8.4, deel I, en modellen worden gebruikt om de luchtkwaliteit te beoordelen in zones en agglomeraties waar de niveaus gedurende een representatieve periode tussen de bovenste en onderste beoordelingsdrempel liggen. Dit wordt vastgesteld volgens de bepalingen, vermeld in bijlage 2.5.8.2, deel II.
```

## lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04

- inputSha256: `e729400d59e665f7d99402259dd277b0619e81d8d739cdfd40cbdb165484c8c2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04",
 "kind": "obligation",
 "title": "Archived fixed-point pollutant measurements",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-68a90e5bd7b0f406d3a89a29",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "§ 5. Als verontreinigende stoffen moeten worden gemeten, worden de metingen op vaste meetpunten verricht, hetzij continu, hetzij door middel van aselecte bemonstering. Het aantal metingen is groot genoeg om de niveaus te kunnen vaststellen."
  }
 ],
 "actor": {
  "text": "Party responsible for ambient air monitoring",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "When pollutants must be measured, use fixed points with continuous measurement or random sampling and sufficient measurements to establish levels.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Archived article 2.5.7.2 version is labelled ending 2026-12-10; successor must be checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-680388bc5760e080ee60e1e8 (context)

```text
§ 4. In zones en agglomeraties waar de niveaus onder de onderste beoordelingsdrempel liggen, vast te stellen volgens de bepalingen vermeld in bijlage 2.5.8.2, deel II, mag voor het beoordelen van de niveaus uitsluitend gebruik worden gemaakt van modellen of technieken op basis van objectieve ramingen.
```

### flemish-vlarem-ii-1995 p-68a90e5bd7b0f406d3a89a29 (cited)

```text
§ 5. Als verontreinigende stoffen moeten worden gemeten, worden de metingen op vaste meetpunten verricht, hetzij continu, hetzij door middel van aselecte bemonstering. Het aantal metingen is groot genoeg om de niveaus te kunnen vaststellen.
```

### flemish-vlarem-ii-1995 p-f8f47978db8b1af2bb3208cb (context)

```text
§ 6. Voor arseen, cadmium, nikkel en benzo(a)pyreen in de lucht gelden de bovenste en onderste beoordelingsdrempels vermeld in bijlage 2.5.8.2, deel I. De indeling van elke zone of agglomeratie voor de toepassing van dit artikel wordt ten minste om de vijf jaar volgens de procedure vermeld in bijlage 2.5.8.2, deel II geëvalueerd. De indeling wordt eerder geëvalueerd als significante wijzigingen optreden in activiteiten die relevant zijn voor de concentraties van arseen, cadmium, nikkel en benzo(a)pyreen in de lucht.
```

## lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07

- inputSha256: `e2959bd058f4e8b92a5e350480a49b82f6fbe8f4f1651aa3749f381951a45137`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07",
 "kind": "obligation",
 "title": "Archived background air pollutant sampling",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9642efeb90cb5f3c0ad844b8",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "§ 9. Ongeacht de concentratieniveaus moet voor achtergrondwaarden een monsternemingspunt worden geïnstalleerd voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8 en van de totale depositie van arseen, cadmium, kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstoffen vermeld in § 8. Er wordt ten minste één meetstation geplaatst. Er mogen met onderlinge instemming en overeenkomstig richtsnoeren van de Europese Commissie, een of meer gemeenschappelijke meetstations geplaatst worden die naburige zones in aangrenzende landen bestrijken om de nodige ruimtelijke resolutie (1 station per 100.000 km2) te verkrijgen. De meting van tweewaardig kwik in deeltjes en als gas wordt aanbevolen. Waar dat nuttig is, moet de monitoring worden gecoördineerd met de monitoringstrategie en het meetprogramma van het Programma voor samenwerking inzake de bewaking en de evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (European Monitoring and Evaluation of Pollutants, EMEP). De monsternemingspunten voor die verontreinigende stoffen moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing."
  }
 ],
 "actor": {
  "text": "Party responsible for ambient background monitoring",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Install background sampling for the listed airborne pollutants and total deposition regardless of concentrations; select points to establish geographic variation and long-term trends.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At least one station; shared stations may be used under mutual agreement and Commission guidance to achieve one station per 100,000 km².",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Archived article 2.5.7.2 version is labelled ending 2026-12-10; successor must be checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-b1e126b27e67b820ceeb786f (context)

```text
§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-9642efeb90cb5f3c0ad844b8 (cited)

```text
§ 9. Ongeacht de concentratieniveaus moet voor achtergrondwaarden een monsternemingspunt worden geïnstalleerd voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8 en van de totale depositie van arseen, cadmium, kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstoffen vermeld in § 8. Er wordt ten minste één meetstation geplaatst. Er mogen met onderlinge instemming en overeenkomstig richtsnoeren van de Europese Commissie, een of meer gemeenschappelijke meetstations geplaatst worden die naburige zones in aangrenzende landen bestrijken om de nodige ruimtelijke resolutie (1 station per 100.000 km2) te verkrijgen. De meting van tweewaardig kwik in deeltjes en als gas wordt aanbevolen. Waar dat nuttig is, moet de monitoring worden gecoördineerd met de monitoringstrategie en het meetprogramma van het Programma voor samenwerking inzake de bewaking en de evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (European Monitoring and Evaluation of Pollutants, EMEP). De monsternemingspunten voor die verontreinigende stoffen moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-5643bdb8cbc6e065d9db0004 (context)

```text
§ 10. Waar regionale patronen van de invloed op ecosystemen worden beoordeeld, kan het gebruik van bio-indicatoren worden overwogen.
```

## lk-b1e126b2-7e67-4820-beeb-786fb8d51c06

- inputSha256: `58323d483221674eccb83730fa44de1d37956083fa9797d14bdc63fd36f998cb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b1e126b2-7e67-4820-beeb-786fb8d51c06",
 "kind": "obligation",
 "title": "Archived monitoring of additional polycyclic aromatic hydrocarbons",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b1e126b27e67b820ceeb786f",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing."
  }
 ],
 "actor": {
  "text": "Party responsible for ambient air monitoring",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Monitor the additional listed PAHs at a limited number of points colocated with benzo(a)pyrene sampling and selected to establish geographical variation and long-term trends.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Archived article 2.5.7.2 version is labelled ending 2026-12-10; successor must be checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-e65287e7ce3b922544909e40 (context)

```text
§ 7. De criteria voor de bepaling van de plaats van de monsternemingspunten waar de concentraties arseen, cadmium, nikkel en benzo(a)pyreen in de lucht worden gemeten om te beoordelen of de streefwaarden worden nageleefd, zijn vermeld in bijlage 2.5.8.3, deel I en II. Het minimumaantal monsternemingspunten voor vaste metingen van de concentraties van elke verontreinigende stof is vastgesteld in bijlage 2.5.8.3, deel IV. De monsternemingspunten worden geïnstalleerd in elke zone of agglomeratie waar metingen moeten worden uitgevoerd als vaste metingen de enige bron van gegevens zijn over de concentraties binnen die zone of agglomeratie.
```

### flemish-vlarem-ii-1995 p-b1e126b27e67b820ceeb786f (cited)

```text
§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-9642efeb90cb5f3c0ad844b8 (context)

```text
§ 9. Ongeacht de concentratieniveaus moet voor achtergrondwaarden een monsternemingspunt worden geïnstalleerd voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8 en van de totale depositie van arseen, cadmium, kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstoffen vermeld in § 8. Er wordt ten minste één meetstation geplaatst. Er mogen met onderlinge instemming en overeenkomstig richtsnoeren van de Europese Commissie, een of meer gemeenschappelijke meetstations geplaatst worden die naburige zones in aangrenzende landen bestrijken om de nodige ruimtelijke resolutie (1 station per 100.000 km2) te verkrijgen. De meting van tweewaardig kwik in deeltjes en als gas wordt aanbevolen. Waar dat nuttig is, moet de monitoring worden gecoördineerd met de monitoringstrategie en het meetprogramma van het Programma voor samenwerking inzake de bewaking en de evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (European Monitoring and Evaluation of Pollutants, EMEP). De monsternemingspunten voor die verontreinigende stoffen moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

## lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00

- inputSha256: `2e0d8092fbe13faaebd39e0deddbedbdce7e6ed3e8056b51f728b73a2a2b2af4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00",
 "kind": "obligation",
 "title": "Contained-use biosafety coordinator appointment and oversight",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b31c1f705e8d840ec5d0accc",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b31c1f705e8d840ec5d0accc",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven."
  }
 ],
 "actor": {
  "text": "User undertaking contained use in the scope of article 5.51.2.2",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Appoint a suitably qualified coordinator with relevant experience and sufficient time and resources; coordinator supervises risk assessment and coordinates notifications or applications.",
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
  "Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (context)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995 p-b31c1f705e8d840ec5d0accc (cited)

```text
ART. 5.51.2.2. (vanaf 2006-08-01)
De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren.
De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven.
Daarnaast heeft de bioveiligheidscoördinator nog als taak:
1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;
2° voor het afvalbeheer te zorgen;
3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;
4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;
5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;
6° bedrijfsinspecties te organiseren en eraan deel te nemen;
7° te waken over het onderhoud en de controle van de apparatuur;
8° in het algemeen de bioveiligheid van de inrichting te verzekeren;
9° aan de gebruikers de nodige ondersteuning te bie­den;
10° supervisie te houden over het samenstellen van de
bioveiligheidsdossiers.
```

### flemish-vlarem-ii-1995 p-6b841231ef82b75dd3b26f5c (context)

```text
ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)
```

## lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06

- inputSha256: `7218e0e91640c80215e0fe405d9f4b384646d1e38b83daaa329fa023bbbd3754`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06",
 "kind": "deadline",
 "title": "Annual bathing water designation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-bc0c5469cbe9103666b05df8",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald."
  }
 ],
 "actor": {
  "text": "Flemish ministers responsible for environment and water policy and health policy",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Jointly designate bathing waters and determine the start and duration of the bathing season.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "No later than 31 March each calendar year.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-34606cdbb1116e1d5e493f07 (context)

```text
ART. 2.3.3.1. (vanaf 2008-05-15)
De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3.
De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3.
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (cited)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

## lk-e65287e7-ce3b-4225-b490-9e40b8d51c05

- inputSha256: `c606a1c5674270b1b9d935793543979e9a9dbe2e7ecd7e22d6ecefd04fd97a34`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e65287e7-ce3b-4225-b490-9e40b8d51c05",
 "kind": "obligation",
 "title": "Archived ambient monitoring point selection and minimum count",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e65287e7ce3b922544909e40",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "§ 7. De criteria voor de bepaling van de plaats van de monsternemingspunten waar de concentraties arseen, cadmium, nikkel en benzo(a)pyreen in de lucht worden gemeten om te beoordelen of de streefwaarden worden nageleefd, zijn vermeld in bijlage 2.5.8.3, deel I en II. Het minimumaantal monsternemingspunten voor vaste metingen van de concentraties van elke verontreinigende stof is vastgesteld in bijlage 2.5.8.3, deel IV. De monsternemingspunten worden geïnstalleerd in elke zone of agglomeratie waar metingen moeten worden uitgevoerd als vaste metingen de enige bron van gegevens zijn over de concentraties binnen die zone of agglomeratie."
  }
 ],
 "actor": {
  "text": "Party responsible for ambient monitoring",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply annex 2.5.8.3 parts I and II for site selection and part IV for minimum counts; install points in measurement-required zones where fixed measurements are the sole concentration data source.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Archived article 2.5.7.2 version is labelled ending 2026-12-10; successor must be checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-f8f47978db8b1af2bb3208cb (context)

```text
§ 6. Voor arseen, cadmium, nikkel en benzo(a)pyreen in de lucht gelden de bovenste en onderste beoordelingsdrempels vermeld in bijlage 2.5.8.2, deel I. De indeling van elke zone of agglomeratie voor de toepassing van dit artikel wordt ten minste om de vijf jaar volgens de procedure vermeld in bijlage 2.5.8.2, deel II geëvalueerd. De indeling wordt eerder geëvalueerd als significante wijzigingen optreden in activiteiten die relevant zijn voor de concentraties van arseen, cadmium, nikkel en benzo(a)pyreen in de lucht.
```

### flemish-vlarem-ii-1995 p-e65287e7ce3b922544909e40 (cited)

```text
§ 7. De criteria voor de bepaling van de plaats van de monsternemingspunten waar de concentraties arseen, cadmium, nikkel en benzo(a)pyreen in de lucht worden gemeten om te beoordelen of de streefwaarden worden nageleefd, zijn vermeld in bijlage 2.5.8.3, deel I en II. Het minimumaantal monsternemingspunten voor vaste metingen van de concentraties van elke verontreinigende stof is vastgesteld in bijlage 2.5.8.3, deel IV. De monsternemingspunten worden geïnstalleerd in elke zone of agglomeratie waar metingen moeten worden uitgevoerd als vaste metingen de enige bron van gegevens zijn over de concentraties binnen die zone of agglomeratie.
```

### flemish-vlarem-ii-1995 p-b1e126b27e67b820ceeb786f (context)

```text
§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

