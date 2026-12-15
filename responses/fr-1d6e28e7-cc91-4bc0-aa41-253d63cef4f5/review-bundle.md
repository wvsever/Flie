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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at e552acefc0180fd016f28578832e5acfb60abab7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at e552acefc0180fd016f28578832e5acfb60abab7"
 }
]
```

## lk-0c129510-b685-4d54-bd99-046fb6dbce6a

- inputSha256: `17caee2f1d45d3ce5f7bebf771ae1d8bf0988b28a8f5fa2d42213f63398c5e98`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0c129510-b685-4d54-bd99-046fb6dbce6a",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 59: dichloromethane paint stripper professional-use restriction",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-877766a5e384e0be0e108368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Verfafbijtmiddelen die dichloormethaan bevatten in een concentratie van 0,1 gewichtsprocent of meer mogen niet:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-877766a5e384e0be0e108368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door beroepsmatige gebruikers worden gebruikt na 6 juni 2012."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6fe7ddde8f96b244b6412dec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan."
  }
 ],
 "actor": {
  "text": "Professional users of covered paint strippers.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not use covered dichloromethane paint strippers unless an applicable national derogation permits it.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Member State may authorize specified activities for specifically trained professional users.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "After 6 June 2012.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 0.1% by weight dichloromethane.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 59 points 1–2. Professional user is defined as paint stripping in a professional activity outside an industrial installation. Belgian authorization is not established by this research; verify before any permission is represented.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

### eu-reach-regulation-1907-2006 p-877766a5e384e0be0e108368 (cited)

```text
EG-nr. 203-806-2
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van contactlijmen op basis van neopreen in een verpakking van meer dan 350 g die bestemd zijn voor levering aan het grote publiek.
2. Contactlijmen op basis van neopreen die cyclohexaan bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op contactlijmen op basis van neopreen die cyclohexaan bevatten in een concentratie van 0,1 gewichtsprocent of meer en na 27 december 2010 in de handel worden gebracht voor levering aan het grote publiek, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„— Dit product mag niet worden gebruikt bij slechte ventilatie.
— Dit product mag niet worden gebruikt voor het leggen van vloerbedekking”.
58. Ammoniumnitraat (AN)
CAS-nr. 6484-52-2
EG-nr. 229-347-8
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als stof of in mengsels die meer dan 28 gewichtsprocent stikstof in verhouding tot het ammoniumnitraat bevatten, voor gebruik als vaste, enkelvoudige of samengestelde meststof, tenzij de meststof voldoet aan de technische bepalingen voor meststoffen op basis van ammoniumnitraat en met een hoog stikstofgehalte zoals vastgesteld in bijlage III bij Verordening (EG) nr. 2003/2003 van het Europees Parlement en de Raad inzake meststoffen (*10). ►M54 ◄
▼M6
59. Dichloormethaan
CAS-nr. 75-09-2
EG-nr.: 200-838-9
1. Verfafbijtmiddelen die dichloormethaan bevatten in een concentratie van 0,1 gewichtsprocent of meer mogen niet:
a) voor het eerst op de markt worden gebracht voor levering aan het grote publiek of aan beroepsmatige gebruikers na 6 december 2010;
b) op de markt worden gebracht voor levering aan het grote publiek of aan beroepsmatige gebruikers na 6 december 2011;
c) door beroepsmatige gebruikers worden gebruikt na 6 juni 2012.
Voor de toepassing van deze vermelding wordt verstaan onder:
i) „beroepsmatige gebruiker”: iedere natuurlijke of rechtspersoon, met inbegrip van werknemers en zelfstandigen, die in het kader van zijn beroepsactiviteit buiten een industriële installatie verf afbijt;
```

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (context)

```text
ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf.
2. In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan.
De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.
Een van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken.
De Commissie stelt een lijst op van de lidstaten die van de afwijking van dit punt gebruik hebben gemaakt, en maakt deze via internet bekend.
3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:
a) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;
b) gebruik van deugdelijke ventilatie;
c) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen.
Werkgevers en zelfstandigen gebruiken bij voorkeur in plaats van dichloormethaan een chemische stof of procedé die/dat bij de desbetreffende gebruiksomstandigheden geen of een lager risico voor de veiligheid en gezondheid van de werknemer oplevert.
De beroepsmatige gebruiker past alle relevante veiligheidsmaatregelen toe, met inbegrip van het gebruik van persoonlijke beschermingsmiddelen.
4. Onverminderd andere communautaire wetgeving inzake de bescherming van werknemers mogen dichloormethaanhoudende verfafbijtmiddelen in een concentratie van 0,1 gewichtsprocent of meer slechts in industriële installaties worden gebruikt als ten minste aan de volgende voorwaarden wordt voldaan:
a) doeltreffende ventilatie in alle werkruimten, met name bij de natte behandeling en het drogen van de behandelde voorwerpen: plaatselijke afvoerventilatie bij afbijtbaden, aangevuld met geforceerde ventilatie in die ruimten teneinde de blootstelling tot een minimum te beperken en voor zover technisch mogelijk de desbetreffende grenswaarden voor beroepsmatige blootstelling na te leven;
b) getroffen maatregelen om verdamping uit afbijtbaden tot een minimum te beperken, waaronder: deksels waarmee de afbijtbaden afgedekt zijn, behalve tijdens het inbrengen en uithalen van de voorwerpen; passende voorzorgen voor het inbrengen en uithalen; en spoelbaden met water of pekel om overmaat oplosmiddel na het uithalen te verwijderen;
c) getroffen maatregelen om veilig met dichloormethaan om te gaan, waaronder: pompen en leidingen om het verfafbijtmiddel in de baden te brengen en te verwijderen; en passende voorzorgen om op een veilige manier de baden schoon te maken en het bezinksel te verwijderen;
d) persoonlijke beschermingsmiddelen die voldoen aan Richtlijn 89/686/EEG, waaronder: deugdelijke beschermingshandschoenen, veiligheidsbrillen en beschermende kleding; en deugdelijke ademhalingsbeschermingsapparatuur indien de grenswaarden voor beroepsmatige blootstelling niet op andere wijze kunnen worden nageleefd;
e) goede informatie, instructie en training voor het gebruik van deze apparatuur voor de gebruikers.
5. Onverminderd andere communautaire bepalingen betreffende de indeling, de etikettering en de verpakking van stoffen en mengsels moet op de verpakking van verfafbijtmiddelen die dichloormethaan in een concentratie van 0,1 gewichtsprocent of meer bevatten, uiterlijk 6 december 2011 zichtbaar, duidelijk leesbaar en onuitwisbaar de volgende vermelding worden aangebracht:
„Uitsluitend bestemd voor industrieel gebruik en voor beroepsmatige gebruikers die erkend zijn in bepaalde lidstaten van de Europese Unie — Vergewis u ervan of gebruik toegestaan is.”
▼M12
```

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (context)

```text
60. Acrylamide
CAS-nr. 79-06-1
Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk.
▼M16
61. Dimethylfumaraat (DMF)
CAS-nr. 624-49-7
EG-nr. 210-849-0
Mag niet in voorwerpen of delen ervan worden gebruikt in concentraties van meer dan 0,1 mg/kg.
Voorwerpen of delen ervan die DMF bevatten in concentraties van meer dan 0,1 mg/kg, mogen niet in de handel worden gebracht.
▼M20
62.
a) Fenylkwikacetaat
EG-nr. 200-532-5
CAS-nr. 62-38-4
b) Fenylkwikpropionaat
EG-nr. 203-094-3
CAS-nr. 103-27-5
c) Fenylkwik-2-ethylhexanoaat
EG-nr. 236-326-7
CAS-nr. 13302-00-6
```

## lk-272f6b8c-fb0e-49db-98bb-3d47950cb091

- inputSha256: `93f8e6d5806ba7ec6fac80560086ad206034b8c977471bd6ddf13586619f5e4e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-272f6b8c-fb0e-49db-98bb-3d47950cb091",
 "kind": "threshold",
 "title": "REACH Annex XVII entry 47: soluble chromium VI in cement",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f2bc2a893a5cdad158f2fcfe",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f2bc2a893a5cdad158f2fcfe",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat."
  }
 ],
 "actor": {
  "text": "Suppliers and users of cement and cement-containing mixtures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not market or use covered cement above the soluble chromium VI limit.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Measure in hydrated cement or mixture relative to total dry cement weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Controlled, closed, fully automated processes with machine-only handling and no possibility of skin contact.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "More than 2 mg/kg (0.0002%) is prohibited.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 47 points 1 and 3. Point 4 specifies the CEN testing method. This is a material restriction, not a worker exposure limit.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-0f63a696e13edbd75bad9733 (context)

```text
2. huishoudelijke reiniging;
3. textiel- en leerbewerking, behalve:
— bewerking zonder lozing in afvalwater;
— bewerking in systemen waarbij de organische fractie in een speciale behandeling volledig uit het proceswater wordt verwijderd vóór het afvalwater biologisch wordt behandeld (ontvetting van schapenvachten);
4. emulgatoren in speendippers voor landbouwgebruik;
5. metaalbewerking, behalve:
in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
6. vervaardiging van pulp en papier;
7. cosmetische producten;
8. andere persoonlijke verzorgingsproducten, behalve:
spermiciden;
9. co-formulanten in gewasbeschermingsmiddelen en biociden. In het geval van vóór 17 juli 2003 verleende nationale toelatingen voor gewasbeschermingsmiddelen of biociden die nonylfenolethoxylaten als co-formulant bevatten, geldt deze beperking echter pas vanaf het verstrijken van de toelating.
▼M34
46 bis. Nonylfenolethoxylaten (NPE)
(C2H4O)nC15H24O
1. Mogen niet meer in de handel worden gebracht na 3 februari 2021 in textielartikelen waarvan redelijkerwijs kan worden verwacht dat zij tijdens hun normale levenscyclus in water zullen worden gewassen, in concentraties gelijk aan of groter dan 0,01 gewichtsprocent van dat textielartikel of van elk onderdeel van het textielartikel.
2. Punt 1 is niet van toepassing op het in de handel brengen van tweedehandstextielartikelen of op het in de handel brengen van nieuwe textielartikelen die uitsluitend van gerecycled textiel en zonder het gebruik van NPE zijn vervaardigd.
3. Voor de toepassing van de punten 1 en 2, wordt onder „textielartikel” verstaan elk af te werken, half afgewerkt en afgewerkt product dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, of enig ander product dat een onderdeel bevat dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, waaronder producten zoals kleding, accessoires, interieurtextiel, vezels, garens, weefsels en breiwerk.
▼M5
47. Chroom(VI)verbindingen
```

### eu-reach-regulation-1907-2006 p-f2bc2a893a5cdad158f2fcfe (cited)

```text
1. Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt.
2. Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels.
3. De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat. ►M21
4. De door het Europees Comité voor Normalisatie goedgekeurde norm voor het testen van het wateroplosbaar chroom (VI)-gehalte van cement en cementhoudende mengsels wordt gebruikt als de testmethode om aan te tonen dat aan het bepaalde in punt 1 wordt voldaan. ◄ ►M25
5. Lederwaren die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van het leer.
6. Voorwerpen met leren onderdelen die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van dat leren onderdeel.
7. De punten 5 en 6 zijn niet van toepassing op het in de handel brengen van tweedehandsvoorwerpen die voor 1 mei 2015 in eindgebruik waren in de Unie. ◄
48. Tolueen
CAS-nr. 108-88-3
EG-nr. 203-625-9
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer, indien de stof of het mengsel wordt gebruikt in kleefstoffen of spuitverf die bestemd zijn voor levering aan het grote publiek.
49. Trichloorbenzeen
CAS-nr. 120-82-1
EG-nr. 204-428-0
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor alle toepassingen behalve:
— als tussenproduct in syntheses, of
— als procesoplosmiddel in gesloten chemische toepassingen voor chloreerreacties, of
— bij de vervaardiging van 1,3,5-triamino-2,4,6-trinitrobenzeen (TATB).
50. Polycyclische aromatische koolwaterstoffen (pak’s):
a) benzo[a]pyreen (BaP)
```

### eu-reach-regulation-1907-2006 p-ddff64ab5f22c70599bf65e7 (context)

```text
CAS-nr. 50-32-8
b) benzo[e]pyreen (BeP)
CAS-nr. 192-97-2
c) benzo[a]antraceen (BaA)
CAS-nr. 56-55-3
d) chryseen (CHR)
CAS-nr. 218-01-9
e) benzo[b]fluorantheen (BbFA)
CAS-nr. 205-99-2
f) benzo[j]fluorantheen (BjFA)
CAS-nr. 205-82-3
g) benzo[k]fluorantheen (BkFA)
CAS-nr. 207-08-9
h) dibenzo[a,h]antraceen (DBahA)
CAS-nr. 53-70-3
1. Procesoliën voor rubberverwerking mogen vanaf 1 januari 2010 niet in de handel gebracht en voor de productie van banden of delen van banden gebruikt worden indien zij:
— meer dan 1 mg/kg (0,0001 gewichtsprocent) BaP of
— meer dan 10 mg/kg (0,001 gewichtsprocent) van alle hier vermelde pak’s tezamen bevatten.
De norm EN 16143:2013 (Aardolieproducten — bepaling van het gehalte van benzo(a)pyreen (BaP) en geselecteerde polycyclische aromatische koolwaterstoffen (PAK's) in procesoliën — procedure met dubbele LC-reiniging en GC/MS-analyse) wordt gebruikt als testmethode om naleving van de in de eerste alinea vermelde limieten aan te tonen.
Tot 23 september 2016 wordt aan de in de eerste alinea vermelde maximumgehalten geacht te zijn voldaan als het PCA-extract minder dan 3 gewichtsprocent bedraagt, gemeten volgens norm IP 346:1998 van het Institute of Petroleum (Bepaling van polycyclische aromaten (PCA) in ongebruikte smeeroliën en asfalteenvrije petroleumfracties — dimethylsulfoxide-extractie met brekingsindexmeting), mits de naleving van de limieten voor BaP en de in de lijst vermelde PAK's alsmede de correlatie tussen de meetwaarden en het PCA-extract om de zes maanden of, als dit eerder is, na elke belangrijke operationele verandering, door de fabrikant of importeur worden gemeten.
```

## lk-2abf39a1-6a24-4882-acee-d232f47e28b6

- inputSha256: `164fefaa2ec279ef7eaa78acd40009982627e4303eca958101ba5ce4c1714aeb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2abf39a1-6a24-4882-acee-d232f47e28b6",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 60: acrylamide for grouting",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c64b487f6aa3e2dfa6dba707",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Acrylamide"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c64b487f6aa3e2dfa6dba707",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk."
  }
 ],
 "actor": {
  "text": "Suppliers and users of acrylamide substances or mixtures intended for grouting.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not place on the market or use for grouting above or at the stated concentration.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "After 5 November 2012.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 0.1% by weight.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Entry 60. Do not equate every acrylic product with acrylamide; verify substance identity, intended use and reliable product composition.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (context)

```text
ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf.
2. In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan.
De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.
Een van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken.
De Commissie stelt een lijst op van de lidstaten die van de afwijking van dit punt gebruik hebben gemaakt, en maakt deze via internet bekend.
3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:
a) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;
b) gebruik van deugdelijke ventilatie;
c) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen.
Werkgevers en zelfstandigen gebruiken bij voorkeur in plaats van dichloormethaan een chemische stof of procedé die/dat bij de desbetreffende gebruiksomstandigheden geen of een lager risico voor de veiligheid en gezondheid van de werknemer oplevert.
De beroepsmatige gebruiker past alle relevante veiligheidsmaatregelen toe, met inbegrip van het gebruik van persoonlijke beschermingsmiddelen.
4. Onverminderd andere communautaire wetgeving inzake de bescherming van werknemers mogen dichloormethaanhoudende verfafbijtmiddelen in een concentratie van 0,1 gewichtsprocent of meer slechts in industriële installaties worden gebruikt als ten minste aan de volgende voorwaarden wordt voldaan:
a) doeltreffende ventilatie in alle werkruimten, met name bij de natte behandeling en het drogen van de behandelde voorwerpen: plaatselijke afvoerventilatie bij afbijtbaden, aangevuld met geforceerde ventilatie in die ruimten teneinde de blootstelling tot een minimum te beperken en voor zover technisch mogelijk de desbetreffende grenswaarden voor beroepsmatige blootstelling na te leven;
b) getroffen maatregelen om verdamping uit afbijtbaden tot een minimum te beperken, waaronder: deksels waarmee de afbijtbaden afgedekt zijn, behalve tijdens het inbrengen en uithalen van de voorwerpen; passende voorzorgen voor het inbrengen en uithalen; en spoelbaden met water of pekel om overmaat oplosmiddel na het uithalen te verwijderen;
c) getroffen maatregelen om veilig met dichloormethaan om te gaan, waaronder: pompen en leidingen om het verfafbijtmiddel in de baden te brengen en te verwijderen; en passende voorzorgen om op een veilige manier de baden schoon te maken en het bezinksel te verwijderen;
d) persoonlijke beschermingsmiddelen die voldoen aan Richtlijn 89/686/EEG, waaronder: deugdelijke beschermingshandschoenen, veiligheidsbrillen en beschermende kleding; en deugdelijke ademhalingsbeschermingsapparatuur indien de grenswaarden voor beroepsmatige blootstelling niet op andere wijze kunnen worden nageleefd;
e) goede informatie, instructie en training voor het gebruik van deze apparatuur voor de gebruikers.
5. Onverminderd andere communautaire bepalingen betreffende de indeling, de etikettering en de verpakking van stoffen en mengsels moet op de verpakking van verfafbijtmiddelen die dichloormethaan in een concentratie van 0,1 gewichtsprocent of meer bevatten, uiterlijk 6 december 2011 zichtbaar, duidelijk leesbaar en onuitwisbaar de volgende vermelding worden aangebracht:
„Uitsluitend bestemd voor industrieel gebruik en voor beroepsmatige gebruikers die erkend zijn in bepaalde lidstaten van de Europese Unie — Vergewis u ervan of gebruik toegestaan is.”
▼M12
```

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (cited)

```text
60. Acrylamide
CAS-nr. 79-06-1
Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk.
▼M16
61. Dimethylfumaraat (DMF)
CAS-nr. 624-49-7
EG-nr. 210-849-0
Mag niet in voorwerpen of delen ervan worden gebruikt in concentraties van meer dan 0,1 mg/kg.
Voorwerpen of delen ervan die DMF bevatten in concentraties van meer dan 0,1 mg/kg, mogen niet in de handel worden gebracht.
▼M20
62.
a) Fenylkwikacetaat
EG-nr. 200-532-5
CAS-nr. 62-38-4
b) Fenylkwikpropionaat
EG-nr. 203-094-3
CAS-nr. 103-27-5
c) Fenylkwik-2-ethylhexanoaat
EG-nr. 236-326-7
CAS-nr. 13302-00-6
```

### eu-reach-regulation-1907-2006 p-46c46a51c2c5640cdde3e617 (context)

```text
d) Fenylkwikoctanoaat
EG-nr. -
CAS-nr. 13864-38-5
e) Fenylkwikneodecanoaat
EG-nr. 247-783-7
CAS-nr. 26545-49-3
1. Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent.
2. Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent.
▼M18
63. Lood
CAS-nr. 7439-92-1
EG-nr. 231-100-4
en de verbindingen daarvan
1. Mogen niet in de handel gebracht of gebruikt worden in enig afzonderlijk deel van juwelen als de loodconcentratie (uitgedrukt als metaal) in dat deel gelijk aan of groter dan 0,05 gewichtsprocent is.
2. Voor de toepassing van punt 1:
i) wordt onder „juwelen” verstaan juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
a) armbanden, kettingen en ringen,
b) piercingsieraden,
c) polshorloges en polssieraden,
d) broches en manchetknopen;
```

## lk-32c087e1-4fa2-43e8-912d-ad5c696170e1

- inputSha256: `3976f221e89159ba3d2bb527cc133da09cbf025aa0d8fda3bcf67b83962350fb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-32c087e1-4fa2-43e8-912d-ad5c696170e1",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 51: listed phthalates in articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f1ae219f6e8f5d7819f9ff20",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f1ae219f6e8f5d7819f9ff20",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;"
  }
 ],
 "actor": {
  "text": "Supplier of articles containing entry 51 phthalates.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not place covered articles on the market where the individual or combined concentration reaches the limit, unless an applicable derogation is established.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Specified exclusively industrial, agricultural or outdoor uses with no mucous membrane or prolonged skin contact by plasticised material.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "After 7 July 2020.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 0.1% by weight of the plasticised material.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 51 points 3 and 4(a). Verify DEHP, DBP, BBP and DIBP scope, definition of plasticised material, other derogations and legacy dates; professional construction use alone is not an exemption.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-fd04057003a78fa3aff8ee95 (context)

```text
k) Chryseen, CAS-nr. 218-01-9, EG-nr. 205-923-4
l) Dibenzo[a,h]antraceen, CAS-nr. 53-70-3, EG-nr. 200-181-8
m) Fluorantheen, CAS-nr. 206-44-0, EG-nr. 205-912-4
n) Fluoreen, CAS-nr. 86-73-7, EG-nr. 201-695-5
o) Indeno[1,2,3cd]pyreen, CAS-nr. 193-39-5, EG-nr. 205-893-2
p) Naftaleen, CAS-nr. 91-20-3, EG-nr. 202-049-5
q) Fenantreen, CAS-nr. 85-01-8, EG-nr. 201-581-5
r) Pyreen, CAS-nr. 129-00-0, EG-nr. 204-927-3
Mogen niet in de handel worden gebracht, op zichzelf of als bestanddelen van andere stoffen, in kleiduiven voor schieten vanaf 22 april 2026 indien zij meer dan 50 mg/kg (0,005 % drooggewicht van de kleiduif) van de som van alle in de lijst opgenomen pak’s bevatten.
▼M52
51.
Bis(2-ethylhexyl)ftalaat (DEHP)
CAS-nr. 117-81-7
EG-nr. 204-211-0
Dibutylftalaat (DBP)
CAS-nr. 84-74-2
EG-nr. 201-557-4
Benzylbutylftalaat (bbp)
CAS-nr. 85-68-7
EG-nr. 201-622-7
```

### eu-reach-regulation-1907-2006 p-f1ae219f6e8f5d7819f9ff20 (cited)

```text
Diisobutylftalaat (DIBP)
CAS-nr. 84-69-5
EG-nr. 201-553-2
1. Mogen niet worden gebruikt als stof of in mengsels, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed en kinderverzorgingsartikelen.
2. Mogen niet in de handel worden gebracht in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in een combinatie van de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
Daarnaast mag DIBP ook niet in de handel worden gebracht na 7 juli 2020 in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in combinatie met de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
3. Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp.
4. Punt 3 is niet van toepassing op:
a) voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;
b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;
c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;
d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;
e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;
f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);
g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;
h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;
i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;
j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2.
5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:
a)„weekgemaakt materiaal”:
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (context)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

## lk-5eceb366-1c86-4584-b193-6185e497f7e6

- inputSha256: `2e1c8e261d5a0a0a32d9bc0eaf524325f8644728a8a7e73de95f1c7504d2699f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5eceb366-1c86-4584-b193-6185e497f7e6",
 "kind": "deadline",
 "title": "REACH Annex XVII entry 78: synthetic sports surfaces granular infill transition",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e33c728e8a70ef1a66119cc8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren."
  }
 ],
 "actor": {
  "text": "Suppliers assessing the point 1 restriction for covered granules used on synthetic sports fields and surfaces.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the point 1 marketing restriction for this specified use from the transition date.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Granules for use on synthetic sports fields and surfaces; point 1 scope must be established.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "From 17 October 2031.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Entry 78 point 6(j). Read the general scope and exceptions, including polymer definition. This is a placing-on-market restriction, not a requirement to remove installed fields by that date.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-123c1935d833eee4dae1289c (context)

```text
c) “gas”: een stof die of een mengsel dat bij 50 °C een (absolute) dampspanning van meer dan 300 kPa heeft, of volledig gasvormig is bij 20 °C en een standaarddruk van 101,3 kPa;
d) “vloeistof”: een stof die of een mengsel dat aan een van de volgende voorwaarden voldoet:
i) de stof of het mengsel heeft bij 50 °C een dampspanning van ten hoogste 300 kPa, is niet volledig gasvormig bij 20 °C en een standaarddruk van 101,3 kPa en heeft een smeltpunt of beginsmeltpunt van 20 °C of minder bij een standaarddruk van 101,3 kPa;
ii) de stof of het mengsel voldoet aan de criteria van norm D4359-90 (standaardtestmethode om te bepalen of een materiaal een vloeistof of een vaste stof is) van de ASTM (American Society for Testing and Materials);
iii) de stof of het mengsel voldoet aan de vloeibaarheidstest (penetrometertest) zoals beschreven in deel 2, hoofdstuk 2.3.4, van bijlage A bij de op 30 september 1957 te Genève gesloten Europese Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR);
e) “make-upproduct”: elke stof die of elk mengsel dat bestemd is om in contact te worden gebracht met specifieke uiterlijke delen van het menselijke lichaam, namelijk de opperhuid, de wenkbrauwen en de wimpers, met als enige of voornaamste doel om het voorkomen daarvan te wijzigen.
3. Indien de concentratie van de synthetische polymeermicrodeeltjes waarop deze vermelding betrekking heeft, niet met behulp van de beschikbare analysemethoden of de begeleidende documentatie kan worden vastgesteld om na te gaan of aan de in punt 1 bedoelde concentratiegrens wordt voldaan, worden alleen deeltjes van ten minste de volgende grootte in aanmerking genomen:
a) 0,1 μm voor elke afmeting, voor deeltjes waarvan alle afmetingen gelijk zijn aan of kleiner zijn dan 5 mm;
b) 0,3 μm in de lengte, voor deeltjes met een lengte gelijk aan of kleiner dan 15 mm en een lengte-diameterverhouding van meer dan 3.
4. Punt 1 is niet van toepassing op het in de handel brengen van:
a) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties; ◄ ►M85
b) “geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6; (*25) ◄
c) EU-bemestingsproducten die binnen het toepassingsgebied van Verordening (EU) 2019/1009 van het Europees Parlement en de Raad (*25) vallen;
d) levensmiddelenadditieven die binnen het toepassingsgebied van Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad (*26) vallen;
e) hulpmiddelen voor in-vitrodiagnostiek, met inbegrip van hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) vallen;
f) levensmiddelen in de zin van artikel 2 van Verordening (EG) nr. 178/2002 die niet onder punt d) van dit punt vallen, en diervoeders zoals gedefinieerd in artikel 3, punt 4, van die verordening; ►M85
g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder; ◄
5. ►C14 Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄
a) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;
b) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;
```

### eu-reach-regulation-1907-2006 p-e33c728e8a70ef1a66119cc8 (cited)

```text
c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen.
6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:
a) met ingang van 17 oktober 2029 voor synthetische polymeermicrodeeltjes voor gebruik bij de inkapseling van geurstoffen;
b) met ingang van 17 oktober 2027 voor “producten die worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), a), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder punt a) hierboven vallen of synthetische polymeermicrodeeltjes bevatten voor gebruik als schuurmiddel, d.w.z. om mee te exfoliëren, te polijsten of schoon te maken (“microkorrels”);
c) met ingang van 17 oktober 2035 voor lipproducten zoals gedefinieerd in punt 1), e), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, nagelproducten zoals gedefinieerd in punt 1), g), van de inleiding bij de bijlagen II tot en met VI bij die verordening, en make-upproducten die binnen het toepassingsgebied van die verordening vallen, tenzij die producten onder de punten a) of b) hierboven vallen of microkorrels bevatten;
d) met ingang van 17 oktober 2029 voor “producten die niet worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), b), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder de punten a) of c) hierboven vallen;
e) met ingang van 17 oktober 2028 voor detergentia, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EG) nr. 648/2004, boenwas, poetsmiddelen en luchtverzorgingsproducten, tenzij die producten onder punt a) hierboven vallen of microkorrels bevatten;
f) met ingang van 17 oktober 2029 voor “hulpmiddelen” binnen het toepassingsgebied van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28), tenzij die hulpmiddelen microkorrels bevatten;
g) met ingang van 17 oktober 2028 voor “bemestingsproducten”, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen;
h) met ingang van 17 oktober 2031 voor gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (*29) en zaden die met dergelijke middelen zijn behandeld, en voor biociden zoals gedefinieerd in artikel 3, lid 1, punt a), van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23);
i) met ingang van 17 oktober 2028 voor producten voor landbouw- en tuinbouwtoepassingen die niet onder de punten g) of h) vallen;
j) met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren.
7. Met ingang van 17 oktober 2025 verstrekken leveranciers van synthetische polymeermicrodeeltjes als bedoeld in punt 4, a), de volgende informatie:
a) aanwijzingen voor het gebruik en de verwijdering waarin aan industriële downstreamgebruikers wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen;
b) de volgende verklaring: “De geleverde synthetische polymeermicrodeeltjes zijn onderworpen aan de voorwaarden zoals vastgesteld in vermelding 78 van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad.”;
c) de informatie over de hoeveelheid of, in voorkomend geval, de concentratie van synthetische polymeermicrodeeltjes in de stof of het mengsel;
d) algemene informatie over de identiteit van de polymeren in de stof of het mengsel die fabrikanten, industriële downstreamgebruikers en andere leveranciers in staat stelt te voldoen aan hun verplichtingen uit hoofde van de punten 11 en 12.
8. Met ingang van 17 oktober 2026 voor leveranciers van de in punt 4, e), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, en met ingang van 17 oktober 2025 voor leveranciers van de in punt 4, d), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten, verstrekken de genoemde leveranciers aanwijzingen voor het gebruik en de verwijdering waarin aan professionele gebruikers en het grote publiek wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen.
9. Van 17 oktober 2031 tot 16 oktober 2035 verstrekken leveranciers van de in punt 6, c), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, de volgende verklaring: “Dit product bevat microplastics.”. Op producten die vóór 17 oktober 2031 in de handel zijn gebracht, hoeft die verklaring echter niet te worden weergegeven tot 17 december 2031.
10. De tekst of de pictogrammen worden aangebracht op het etiket, de verpakking of de bijsluiter van de producten die synthetische polymeermicrodeeltjes bevatten of, wat de informatie in lid 7 betreft, op het veiligheidsinformatieblad. Naast de tekst of pictogrammen kunnen leveranciers een digitaal instrument aanbieden dat toegang geeft tot een elektronische versie van die informatie.
```

### eu-reach-regulation-1907-2006 p-27ef2485901c509918e177bb (context)

```text
Indien overeenkomstig de punten 7, 8 en 9 aanwijzingen voor het gebruik en de verwijdering worden verstrekt in de vorm van een tekst, moeten deze worden opgesteld in de officiële talen van de lidstaten waar de stof of het mengsel in de handel wordt gebracht, tenzij de betrokken lidstaten anders bepalen.
11. Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;
b) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, algemene informatie over de identiteit van de gebruikte polymeren;
c) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, a), vastgestelde afwijking.
12. Met ingang van 2027 dienen leveranciers van de in punt 4, b), d) en e), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten en die voor het eerst in de handel worden gebracht voor professionele gebruikers en het grote publiek, uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar in de handel zijn gebracht;
b) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, algemene informatie over de identiteit van de polymeren die in het voorafgaande kalenderjaar in de handel zijn gebracht;
c) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, b), d) of e), of punt 5, a), b) of c), vastgestelde afwijking of afwijkingen.
13. Het Agentschap stelt de krachtens de punten 11 en 12 ingediende informatie ter beschikking van de lidstaten.
14. Fabrikanten en industriële downstreamgebruikers van producten die synthetische polymeermicrodeeltjes bevatten, verstrekken aan de bevoegde autoriteiten op hun verzoek specifieke informatie over de identiteit van de polymeren die onder deze vermelding vallen en over de functie van die polymeren in de producten. De specifieke informatie over de identiteit van de polymeren moet toereikend zijn om polymeren ondubbelzinnig te identificeren en omvat ten minste de in de punten 2.1 tot en met 2.2.3 en de punten 2.3.5, 2.3.6 en 2.3.7 van bijlage VI bedoelde informatie bevatten, indien van toepassing.
Indien de informatie niet beschikbaar is voor industriële downstreamgebruikers, vragen zij deze binnen zeven dagen na ontvangst van het verzoek van de bevoegde autoriteiten op bij hun leverancier en stellen zij de autoriteiten onverwijld in kennis van het feit dat zij de informatie hebben opgevraagd.
Na ontvangst van het in de tweede alinea bedoelde verzoek verstrekken de leveranciers de gevraagde informatie binnen 30 dagen aan de industriële downstreamgebruiker of rechtstreeks aan de bevoegde autoriteit die erom had verzocht.
Wanneer de leverancier de informatie aan de industriële downstreamgebruiker verstrekt, zendt de industriële downstreamgebruiker die informatie onverwijld door naar de bevoegde autoriteiten.
Wanneer de leverancier de informatie rechtstreeks aan de autoriteiten verstrekt, stelt hij de betrokken industriële downstreamgebruiker daarvan onverwijld in kennis.
15. Fabrikanten, importeurs en industriële downstreamgebruikers van producten die polymeren bevatten waarvan wordt beweerd dat zij wegens de afbreekbaarheid of oplosbaarheid ervan zijn uitgesloten van de indeling als synthetische polymeermicrodeeltjes, verstrekken de bevoegde autoriteiten op hun verzoek onverwijld informatie waaruit blijkt dat die polymeren afbreekbaar zijn overeenkomstig aanhangsel 15 of oplosbaar zijn overeenkomstig aanhangsel 16, naargelang het geval.
16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.
De eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen.
```

## lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41

- inputSha256: `718fda5f8775fdef4ecaed9ac3f19009131ea500375bfb105e8e79bd492bc2a1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41",
 "kind": "threshold",
 "title": "REACH Annex XVII Appendix 7: minimum asbestos label dimensions",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-11d6848d4380a24be99c45ca",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0af1664dffb62965cb24ed4f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:"
  }
 ],
 "actor": {
  "text": "Suppliers of asbestos-containing articles within the applicable labelling scope.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Use the prescribed label model on the article or packaging.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Minimum height 5 cm and width 2.5 cm.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Appendix 7 point 1, read with entry 6 point 3. Dimensions alone do not satisfy colour, warning text, placement and national derogations; no permission to market or reuse asbestos.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-0af1664dffb62965cb24ed4f (context)

```text
(Het residu dat wordt verkregen bij de destillatie van bij hoge temperatuur verkregen koolteer. Een zwarte vaste stof met een verwekingstraject van bij benadering 30 °C tot 180 °C. Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie of meer gecondenseerde ringen.)
648-055-00-5
266-028-2
65996-93-2
▼M49
Cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol
650-032-00-X
—
94361-06-5
▼M61
dibutylbis(pentaan-2,4-dionato-O,O’)tin
650-056-00-0
245-152-0
22673-19-4
▼C1
Aanhangsel 7
Bijzondere bepalingen betreffende de etikettering van voorwerpen die asbest bevatten
1.
Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:
a)
```

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (cited)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (context)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-25c2ae73cf1bf74c7f0de471 (context)

```text
(R)-1-(ethylcarbamoyl)ethyl-carbanilaat; (2R)-1-(ethylamino)-1-oxopropaan-2-yl fenylcarbamaat
616-223-00-7
240-286-6
16118-49-3
▼M73
N-(2-nitrofenyl)fosforzuurtriamide
616-238-00-9
477-690-9
874819-71-3
Reactiemassa van 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9RS)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide en 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9SR)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide [> 78 % syn-isomeer < 15 % anti-isomeer relatief gehalte]; isopyrazam
616-240-00-X
—
881685-58-1
▼M69
Bis(α,α-dimethylbenzyl)peroxide
617-006-00-X
201-279-3
80-43-3
▼M26
Pek, koolteer, hoge temperatuur;
```

## lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89

- inputSha256: `7665be2ae37d13b17ba62f5cea525e94ff08c09f0a0a22dd3f157c22d160a08a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89",
 "kind": "exception",
 "title": "REACH Annex XVII entry 68: historical PFCA firefighting foam transition",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-764b50121dafc3ed5ad913f1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-764b50121dafc3ed5ad913f1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:"
  }
 ],
 "actor": {
  "text": "Users of specified existing installed firefighting foam.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Record the historical conditional entry 68 derogation; do not treat it as an ongoing permission.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Existing installed mobile or fixed foam systems for the specified liquid fuel fires.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Through 4 July 2025.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Entry 68 point 5(iv). Archived derogation expired; conditions on training/testing, containment and stock handling must be read in full. Distinguish entry 68 from general PFAS foam entry 82 and POPs regulation.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (context)

```text
Mag na 2 januari 2020 niet in de handel worden gebracht in thermisch papier in concentraties gelijk aan of groter dan 0,02 gewichtsprocent.
▼M61 —————
▼M66
68. Lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14-PFCA’s),
met inbegrip van zouten daarvan en alle combinaties van deze producten.
Aan C9-C14-PFCA verwante stoffen die een rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 8, 9, 10, 11, 12 of 13, met inbegrip van de zouten en alle combinaties daarvan.
Aan C9-C14-PFCA verwante stoffen die geen rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 9, 10, 11, 12, 13 of 14, als een van de structurele elementen, met inbegrip van de zouten en alle combinaties daarvan.
De volgende stoffen zijn van deze omschrijving uitgesloten:
— CnF2n+1-X, waarbij X = F, Cl, of Br
— waarbij n = 9, 10, 11, 12, 13 of 14, met inbegrip van combinaties daarvan;
— CnF2n+1-C(= O)OX' waarbij n> 13 en X' = elke groep, met inbegrip van zouten.
______________________________
1. Mogen vanaf 25 februari 2023 niet worden vervaardigd of in de handel worden gebracht als stoffen als zodanig.
2. Mogen vanaf 25 februari 2023 niet worden gebruikt of in de handel worden gebracht in:
a) een andere stof, als bestanddeel;
b) een mengsel;
c) een voorwerp,
tenzij de concentratie in de stof, het mengsel of het voorwerp lager is dan 25 ppb voor de som van C9-C14-PFCA’s en zouten daarvan of 260 ppb voor de som van aanverwante stoffen.
3. In afwijking van punt 2 bedraagt de maximumconcentratie 10 ppm voor de som van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen, wanneer zij aanwezig zijn in een stof die als een vervoerd geïsoleerd tussenproduct wordt gebruikt, mits aan de voorwaarden van artikel 18, lid 4, punten a) tot en met f), van deze verordening is voldaan voor de vervaardiging van fluorchemicaliën met een perfluorkoolstofketen van ten hoogste zes atomen. De Commissie evalueert deze maximumconcentratie uiterlijk op 25 augustus 2023.
4. Punt 2 is van toepassing vanaf 4 juli 2023 op:
```

### eu-reach-regulation-1907-2006 p-764b50121dafc3ed5ad913f1 (cited)

```text
i) olie- en waterafstotend textiel voor de bescherming van werknemers tegen gevaarlijke vloeistoffen die risico’s voor hun gezondheid en veiligheid inhouden;
ii) vervaardiging van polytetrafluorethyleen (PTFE) en polyvinylideenfluoride (PVDF) voor de vervaardiging van:
— hoogwaardige, corrosiebestendige en gasfiltermembranen, waterfiltermembranen en membranen voor medisch textiel,
— warmtewisselaar op basis van industriële afvalstoffen,
— industriële afdichtingsmiddelen die het weglekken van vluchtige organische stoffen en PM2.5-deeltjes kunnen voorkomen.
5. In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:
i) fotolithografische of etsprocessen bij de vervaardiging van halfgeleiders;
ii) fotografische coatings voor films;
iii) invasieve en implanteerbare medische hulpmiddelen;
iv) blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor opleidingsdoeleinden gebruikt;
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor testdoeleinden gebruikt, tenzij alle vrijgekomen stoffen worden opgevangen;
— vanaf 1 januari 2023 wordt het gebruik van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, alleen toegestaan in sites waar alle vrijgekomen stoffen kunnen worden opgevangen;
— voorraden van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante verbindingen bevat of kan bevatten, worden beheerd overeenkomstig artikel 5 van Verordening (EU) 2019/1021.
6. Punt 2, c), is niet van toepassing op voorwerpen die vóór 25 februari 2023 in de handel worden gebracht.
7. Punt 2 is niet van toepassing op het coaten van bussen voor dosisinhalatoren onder druk tot 25 augustus 2028.
8. Punt 2, c), is van toepassing vanaf 31 december 2023 op:
a) halfgeleiders als zodanig;
b) halfgeleiders in halfafgewerkte en afgewerkte elektronische apparatuur.
9. Punt 2, c), is met ingang van 31 december 2030 van toepassing op halfgeleiders die worden gebruikt in reserveonderdelen of vervangingsonderdelen voor afgewerkte elektronische apparatuur die vóór 31 december 2023 in de handel is gebracht.
```

### eu-reach-regulation-1907-2006 p-fd0e6f24dc1ff558896b13ed (context)

```text
10. ►C12 Tot 25 augustus 2024 bedraagt de in punt 2 bedoelde maximumconcentratie 2 000 ppb voor de som van C9-C14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. Vanaf 26 augustus 2024 bedraagt de maximumconcentratie 100 ppb voor de som van C9C-14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten, wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. Deze afwijking geldt niet voor de in punt 2, c), bedoelde voorwerpen. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
11. ►C13 De in punt 2 bedoelde maximumconcentratie bedraagt 1 000 ppb voor de som van C9-C14-PFCA’s, indien deze aanwezig zijn in PTFE-micropoeders die worden geproduceerd door ioniserende doorstraling of door thermische afbraak, alsmede in mengsels en voorwerpen voor industrieel en professioneel gebruik die PTFE-micropoeders bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van PTFE-micropoeders wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
12. Voor de toepassing van deze vermelding zijn aan C9-C14-PFCA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in C9-C14-PFCA’s.
▼C7
69. Methanol
CAS-nr. 67-56-1
EG-nr. 200-659-6
Mag na 9 mei 2019 niet in een concentratie van 0,6 gewichtsprocent of meer in ruitensproeiervloeistoffen of ruitontdooiers voor het grote publiek in de handel worden gebracht.
▼M77
70.
Octamethylcyclotetrasiloxaan (D4)
CAS-nr. 556-67-2
EG-nr. 209-136-7
Decamethylcyclopentasiloxaan (D5)
CAS-nr. 541-02-6
EG-nr. 208-764-9
Dodecamethylcyclohexasiloxaan (D6)
CAS-nr. 540-97-6
EG-nr. 208-762-8
1. Mag niet in de handel worden gebracht:
```

## lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b

- inputSha256: `9ffd662b85946017090b3f93e393c196fa1fd53d0f3e0ff25112c3c3c0947bec`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b",
 "kind": "exception",
 "title": "REACH Annex XVII appendix preamble: note N refining history",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-8cca7611dc25f0337878d39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is."
  }
 ],
 "actor": {
  "text": "Classifier of a substance to which note N applies.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Assess the note N carcinogenic classification qualification only if refining history is fully known and noncarcinogenic starting substance is demonstrated.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Annex XVII appendix preamble note N. Verify applicability to a particular table entry and complete CLP text. Not proof that any specific substance qualifies.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (context)

```text
Noot A
Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008 moet op het etiket als naam van de stof een van de benamingen uit deel 3 van bijlage VI bij die verordening worden gebruikt.
In dat deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier die de stof in de handel brengt, op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4 van bijlage VI bij Verordening (EG) nr. 1272/2008.
▼M14
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
▼M5
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren in de handel worden gebracht.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm in de handel gebracht. In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
Noot J
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent buta-1,3-dieen (EG-nr. 203-450-8) bevat.
Noot L:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346.
Noot M:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,005 gewichtsprocent benzo[a]pyreen (EG-nr. 200-028-5) bevat.
```

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (cited)

```text
Noot N:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is.
Noot P:
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot R:
Indeling als kankerverwekkend is niet noodzakelijk voor vezels waarvan de naar de lengte gewogen meetkundig gemiddelde diameter, minus tweemaal de standaardfout, groter is dan 6 μm.
▼C1
Aanhangsel 1
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1A
▼C1
Stoffen
Catalogus-nummer
EG-nummer
CAS-nummer
Nota’s
Chroom (VI) trioxide
024-001-00-0
215-607-8
1333-82-0
```

### eu-reach-regulation-1907-2006 p-060a4a4a72f8f00eeb732569 (context)

```text
►M5 — ◄
Zinkchromaat met inbegrip van zinkkaliumchromaat
024-007-00-3
▼M14
Nikkelmonoxide; [1]
028-003-00-2
215-215-7 [1]
1313-99-1 [1]
Nikkeloxide; [2]
234-323-5 [2]
11099-02-8 [2]
Bunseniet; [3]
- [3]
34492-97-2 [3]
Nikkeldioxide
028-004-00-8
234-823-3
12035-36-8
Dinikkeltrioxide
028-005-00-3
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb01

- inputSha256: `17f90506ec82d9fe74d5ba31f0f07dd39bf0d2d8d6dcc10568e297bfc6159488`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f52c9128-6e8d-4c45-8847-1da915c0bb01",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 83: future restriction for 2,4-dinitrotoluene in articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-9230ea8aaa0ab57b0dd1e4da",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-9230ea8aaa0ab57b0dd1e4da",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is."
  }
 ],
 "actor": {
  "text": "Supplier or user of articles covered by entry 83.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the future restriction on supply or use of covered articles for professional users or the general public.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Professional user under this entry means an employee or self-employed professional working outside industrial sites.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "After 10 May 2027.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 0.1% by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 83 points 1–2. Future transition in archived wording; points 3–7 contain exceptions, exclusions and different dates for certain motor-vehicle applications. Verify all before assessing a product.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (context)

```text
i) opleiding en tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
ii) openbare brandweerdiensten en particuliere brandweerdiensten die de functie van openbare brandweer uitoefenen, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU vallen en zij het schuim en de apparatuur uitsluitend voor dat doel gebruiken;
b) tot en met 31 december 2030 in draagbare blustoestellen;
c) tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen.
De Commissie evalueert de in punt c) bedoelde afwijkingen vóór het einde van de geldigheidsduur van die afwijking.
7. Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:
a) zorgt ervoor dat blusschuim uitsluitend wordt gebruikt voor branden waarbij ontvlambare vloeistoffen zijn betrokken (branden van klasse B);
b) beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;
c) zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;
d) stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:
i) bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;
ii) informatie over de inzameling en de passende behandeling overeenkomstig punt c);
iii) bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;
iv) plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;
v) een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim.
Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten.
8. Met ingang van 23 oktober 2026 wordt blusschuim dat in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel wordt gebracht, met uitzondering van draagbare blustoestellen, overeenkomstig lid 10 geëtiketteerd. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar het blusschuim in de handel wordt gebracht.
9. Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld.
10. Voor de toepassing van de leden 8 en 9 wordt op het etiket onder meer het volgende vermeld: “WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS.”. Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht.
11. Voor de toepassing van deze vermelding wordt verstaan onder:
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (context)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb02

- inputSha256: `b58ec5af73e2778fbb36d8f9f9424d83a230ceb322eb0f2ec2a4ef266c0058df`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f52c9128-6e8d-4c45-8847-1da915c0bb02",
 "kind": "exception",
 "title": "REACH Annex XVII entry 83: articles already placed on the Union market",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-eed0b9c2e83f3cc98f37b5e9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht."
  }
 ],
 "actor": {
  "text": "Actor assessing an article under entry 83.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the stated derogation from point 1 for articles already placed on the Union market.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Article placed on the Union market before 11 May 2027.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 83 point 7. Requires evidence of prior placing on the market; not a general exemption from other chemical or safety obligations.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (context)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (cited)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

### eu-reach-regulation-1907-2006 p-ac7168becfea829ecca298e4 (context)

```text
(*8)
PB L 104 van 8.4.2004, blz. 1.
(*9)
PB L 399 van 30.12.1989, blz. 18.
(*10)
PB L 304 van 21.11.2003, blz. 1.
(*11)
PB L 121 van 15.5.1993, blz. 20.
(*12)
PB L 270 van 21.10.2003, blz. 1.
(*13)
PB L 365 van 31.12.1994, blz. 10.
►M18 (*14)
PB L 326 van 29.12.1969, blz. 36.
◄
►M31 (*15)
Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1).
(*16)
Richtlijn 2011/65/EU van het Europees Parlement en de Raad van 8 juni 2011 betreffende beperking van het gebruik van bepaalde gevaarlijke stoffen in elektrische en elektronische apparatuur (PB L 174 van 1.7.2011, blz. 88).
◄
```

