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
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.7,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 }
]
```

## lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12

- inputSha256: `a02b307e13d037ec64f9ffa744a026c6c8cd0042e8a9657eef38254455c87a0d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12",
 "kind": "obligation",
 "title": "Professional liability insurance for construction intellectual services",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-c893744171e5782bdb819d14",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector"
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-c893744171e5782bdb819d14",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek"
  },
  {
   "id": "e3",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-c893744171e5782bdb819d14",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering."
  }
 ],
 "actor": {
  "text": "Architect, surveyor-expert, safety and health coordinator or other construction service provider within article 3.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Be covered by insurance for professional intellectual-service liability, apart from the specified ten-year liability.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Liability can arise from professional intellectual services or those of their agents.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Specified ten-year liability is outside this obligation.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The canonical extraction currently contains U+FFFD replacement characters from the archived HTML encoding; quotes reproduce that extraction exactly. Consult the readable original before review; do not treat replacement characters as legal wording."
 ]
}
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (context)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1� architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
2� landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
3� veiligheids- en gezondheidsco�rdinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidsco�rdinator uit te oefenen in de zin van artikel 3, � 1, 12� of 13�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
4� andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri�le prestaties te verrichten in het kader van onroerende werken uitgevoerd in Belgi�; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van ��n of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5� verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6� en 7�, van de wet van 4 april 2014 betreffende de verzekeringen;
6� de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7� Belgi�: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van Belgi� in de Noordzee;
8� de FSMA: de Autoriteit voor Financi�le Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financi�le sector en de financi�le diensten;
9� de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten be�indigt.
Voor de persoon die als werknemer in de zin van artikel 2, � 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1� 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2� 500 000 euro voor het totaal van de materi�le en immateri�le schade;
3� 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1� van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2� en 3�, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

## lk-ee26f0d0-675e-4045-af0a-640105c83707

- inputSha256: `c13e8e492aa4ba251970713212364756130c0c92fdf4c0447df2633dda4cb423`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ee26f0d0-675e-4045-af0a-640105c83707",
 "kind": "obligation",
 "title": "Professional insurance three-year cessation tail",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-c893744171e5782bdb819d14",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten be�indigt."
  }
 ],
 "actor": {
  "text": "Architect, surveyor-expert, safety and health coordinator or other construction service provider.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take insurance covering claims brought within three years after the specified deregistration or cessation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Claims within three years after the specified deregistration or activity cessation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The canonical extraction currently contains U+FFFD replacement characters from the archived HTML encoding; quotes reproduce that extraction exactly. Consult the readable original before review; do not treat replacement characters as legal wording."
 ]
}
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (context)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1� architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
2� landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
3� veiligheids- en gezondheidsco�rdinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidsco�rdinator uit te oefenen in de zin van artikel 3, � 1, 12� of 13�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
4� andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri�le prestaties te verrichten in het kader van onroerende werken uitgevoerd in Belgi�; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van ��n of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5� verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6� en 7�, van de wet van 4 april 2014 betreffende de verzekeringen;
6� de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7� Belgi�: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van Belgi� in de Noordzee;
8� de FSMA: de Autoriteit voor Financi�le Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financi�le sector en de financi�le diensten;
9� de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten be�indigt.
Voor de persoon die als werknemer in de zin van artikel 2, � 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1� 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2� 500 000 euro voor het totaal van de materi�le en immateri�le schade;
3� 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1� van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2� en 3�, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

## lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48

- inputSha256: `a7d6cfbabf08b472a6bb273d2e7c0ac19cf972af65264eabc87e7f15107eb7eb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48",
 "kind": "obligation",
 "title": "Professional liability insurance statutory limits on exclusions",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-b0700d21ca9adac7f4d0f627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 5. Mogen enkel uitgesloten worden van de dekking:"
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-b0700d21ca9adac7f4d0f627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien."
  },
  {
   "id": "e3",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-b0700d21ca9adac7f4d0f627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing."
  }
 ],
 "actor": {
  "text": "Insurer or party evaluating coverage under article 5.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Limit coverage exclusions to legally permitted exclusions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Additional exclusions may be provided by the King after consultation of the Insurance Commission.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Exclusions under the Insurance Act of 4 April 2014 also apply.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1� 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2� 500 000 euro voor het totaal van de materi�le en immateri�le schade;
3� 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1� van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2� en 3�, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-b0700d21ca9adac7f4d0f627 (cited)

```text
Art. 5. Mogen enkel uitgesloten worden van de dekking:
1� de schade ingevolge radioactiviteit;
2� de schade voortvloeiend uit lichamelijke letsels ingevolge de blootstelling aan wettelijk verboden producten;
3� schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:
a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;
b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;
c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;
4� de contractuele, administratieve of economische boeten;
5� de vorderingen betreffende de adviezen die werden verstrekt in verband met:
a) keuze en plaats van een installatie, voor zover die vorderingen betrekking hebben op het financi�le of economische nadeel dat volgt uit die keuze en niet op de intrinsieke kwaliteiten van de installatie, inzonderheid haar stabiliteit of haar werking;
b) conjunctuur of marktsituatie, financi�le verrichtingen;
6� de vorderingen betreffende overschrijdingen van kostenramingen of budgetten, het ontbreken van controles of het maken van fouten in de kostenberekening alsook iedere vordering betreffende betwistingen of inhoudingen van honoraria en kosten;
7� schade ten gevolge van financi�le verrichtingen, misbruik van vertrouwen, oplichting, verduistering of alle dergelijke handelingen, alsook oneerlijke concurrentie of aantasting van intellectuele rechten zoals uitvindingsoctrooien, handelsmerken, tekeningen of modellen en auteursrechten;
8� de vorderingen tot schadeloosstelling wegens milieuaantasting en de schade die hier het gevolg van is;
9� de burgerrechtelijke aansprakelijkheid van de maatschappelijke lasthebbers van de verzekerde onderneming krachtens de geldende wetgeving betreffende de fouten in het beheer die zij zouden begaan in hun hoedanigheid van bestuurder of zaakvoerder;
10� schade veroorzaakt door motorrijtuigen in de gevallen van aansprakelijkheid als beoogd door de wetgeving op de verplichte verzekering van motorrijtuigen;
11� schade voor dewelke de regelgeving in een financi�le tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.
Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien.
De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
```

### construction-liability-insurance-act-2019 p-b7222e5753448f40383e695b (context)

```text
Art. 6. De verzekeringswaarborg geldt voor de vorderingen tot vergoeding die tijdens de looptijd van de verzekeringsovereenkomst schriftelijk worden ingesteld tegen de verzekerden of de verzekeringsonderneming op basis van een in deze overeenkomst gewaarborgde aansprakelijkheid en die betrekking hebben op schade die zich tijdens dezelfde looptijd heeft voorgedaan.
Worden ook in aanmerking genomen, op voorwaarde dat ze schriftelijk worden ingesteld tegen de verzekerde of de verzekeringsonderneming binnen een termijn van zesendertig maanden te rekenen van het einde van de verzekeringsovereenkomst, de vorderingen tot vergoeding die betrekking hebben op:
1� schade die zich tijdens de looptijd van deze overeenkomst heeft voorgedaan indien bij het einde van deze overeenkomst het risico niet door een andere verzekeringsonderneming is gedekt;
2� daden of feiten die aanleiding kunnen geven tot schade, die tijdens de duur van deze overeenkomst zijn voorgevallen en aan de verzekeringsonderneming zijn aangegeven.
```

## lk-8306a325-c983-4b9a-99d7-83de15fec9d4

- inputSha256: `a7f19deb07afe26f130d77edbd01c7fd2943820c2c865b9e47af844646d8abf3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8306a325-c983-4b9a-99d7-83de15fec9d4",
 "kind": "exception",
 "title": "Professional liability policy may exclude specified nonperformance losses",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-b0700d21ca9adac7f4d0f627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3� schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:"
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-b0700d21ca9adac7f4d0f627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;"
  },
  {
   "id": "e3",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-b0700d21ca9adac7f4d0f627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;"
  }
 ],
 "actor": {
  "text": "Insurer evaluating permitted exclusions under article 5.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Coverage may exclude losses arising from total or partial nonperformance of contractual commitments.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Includes delay in execution and costs of redoing or improving poorly executed services.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.",
  "Replacement characters reflect the archive's canonical extraction; consult the readable original before independent review."
 ]
}
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1� 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2� 500 000 euro voor het totaal van de materi�le en immateri�le schade;
3� 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1� van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2� en 3�, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-b0700d21ca9adac7f4d0f627 (cited)

```text
Art. 5. Mogen enkel uitgesloten worden van de dekking:
1� de schade ingevolge radioactiviteit;
2� de schade voortvloeiend uit lichamelijke letsels ingevolge de blootstelling aan wettelijk verboden producten;
3� schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:
a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;
b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;
c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;
4� de contractuele, administratieve of economische boeten;
5� de vorderingen betreffende de adviezen die werden verstrekt in verband met:
a) keuze en plaats van een installatie, voor zover die vorderingen betrekking hebben op het financi�le of economische nadeel dat volgt uit die keuze en niet op de intrinsieke kwaliteiten van de installatie, inzonderheid haar stabiliteit of haar werking;
b) conjunctuur of marktsituatie, financi�le verrichtingen;
6� de vorderingen betreffende overschrijdingen van kostenramingen of budgetten, het ontbreken van controles of het maken van fouten in de kostenberekening alsook iedere vordering betreffende betwistingen of inhoudingen van honoraria en kosten;
7� schade ten gevolge van financi�le verrichtingen, misbruik van vertrouwen, oplichting, verduistering of alle dergelijke handelingen, alsook oneerlijke concurrentie of aantasting van intellectuele rechten zoals uitvindingsoctrooien, handelsmerken, tekeningen of modellen en auteursrechten;
8� de vorderingen tot schadeloosstelling wegens milieuaantasting en de schade die hier het gevolg van is;
9� de burgerrechtelijke aansprakelijkheid van de maatschappelijke lasthebbers van de verzekerde onderneming krachtens de geldende wetgeving betreffende de fouten in het beheer die zij zouden begaan in hun hoedanigheid van bestuurder of zaakvoerder;
10� schade veroorzaakt door motorrijtuigen in de gevallen van aansprakelijkheid als beoogd door de wetgeving op de verplichte verzekering van motorrijtuigen;
11� schade voor dewelke de regelgeving in een financi�le tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.
Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien.
De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
```

### construction-liability-insurance-act-2019 p-b7222e5753448f40383e695b (context)

```text
Art. 6. De verzekeringswaarborg geldt voor de vorderingen tot vergoeding die tijdens de looptijd van de verzekeringsovereenkomst schriftelijk worden ingesteld tegen de verzekerden of de verzekeringsonderneming op basis van een in deze overeenkomst gewaarborgde aansprakelijkheid en die betrekking hebben op schade die zich tijdens dezelfde looptijd heeft voorgedaan.
Worden ook in aanmerking genomen, op voorwaarde dat ze schriftelijk worden ingesteld tegen de verzekerde of de verzekeringsonderneming binnen een termijn van zesendertig maanden te rekenen van het einde van de verzekeringsovereenkomst, de vorderingen tot vergoeding die betrekking hebben op:
1� schade die zich tijdens de looptijd van deze overeenkomst heeft voorgedaan indien bij het einde van deze overeenkomst het risico niet door een andere verzekeringsonderneming is gedekt;
2� daden of feiten die aanleiding kunnen geven tot schade, die tijdens de duur van deze overeenkomst zijn voorgevallen en aan de verzekeringsonderneming zijn aangegeven.
```

## lk-953caae6-39e6-4933-a536-a3f703db20ad

- inputSha256: `bd329b0df79e8e418161380f02d1a93a200b8caa01e2bb966f0da745986ccac5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-953caae6-39e6-4933-a536-a3f703db20ad",
 "kind": "exception",
 "title": "Public official professional insurance exception",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-a04e18598b0c42384496a347",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco�rdinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."
  }
 ],
 "actor": {
  "text": "Construction professional acting as a public official for government or dependent body.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Need not take insurance when their liability is covered by that government or body.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Public-official activity and liability covered by government or its dependent body.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The canonical extraction currently contains U+FFFD replacement characters from the archived HTML encoding; quotes reproduce that extraction exactly. Consult the readable original before review; do not treat replacement characters as legal wording."
 ]
}
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (context)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidsco�rdinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (cited)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco�rdinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (context)

```text
Art. 10. � 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
� 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorie�n die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
� 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

## lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08

- inputSha256: `a6af1be993bea729ee8124406ec8b68ae6da4e58d0e95886185022984d989a3b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08",
 "kind": "obligation",
 "title": "Employer insurance for employee construction professionals",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-c893744171e5782bdb819d14",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de persoon die als werknemer in de zin van artikel 2, � 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten."
  }
 ],
 "actor": {
  "text": "Employer of a worker performing one of the specified professional functions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Subscribe civil-liability insurance subject to article 9 and the global-policy option.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Article 9 cases; global policy under article 8 paragraph 2 remains possible.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The canonical extraction currently contains U+FFFD replacement characters from the archived HTML encoding; quotes reproduce that extraction exactly. Consult the readable original before review; do not treat replacement characters as legal wording."
 ]
}
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (context)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1� architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
2� landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
3� veiligheids- en gezondheidsco�rdinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidsco�rdinator uit te oefenen in de zin van artikel 3, � 1, 12� of 13�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi�;
4� andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri�le prestaties te verrichten in het kader van onroerende werken uitgevoerd in Belgi�; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van ��n of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5� verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6� en 7�, van de wet van 4 april 2014 betreffende de verzekeringen;
6� de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7� Belgi�: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van Belgi� in de Noordzee;
8� de FSMA: de Autoriteit voor Financi�le Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financi�le sector en de financi�le diensten;
9� de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten be�indigt.
Voor de persoon die als werknemer in de zin van artikel 2, � 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1� 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2� 500 000 euro voor het totaal van de materi�le en immateri�le schade;
3� 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1� van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2� en 3�, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

