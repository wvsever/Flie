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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 }
]
```

## lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168

- inputSha256: `39d3d72f7345c6423491d899e9543f09998335f6775e7e5418d0676b83a3d061`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 19: covered arsenic-treated wood in housing",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4cac420ae39a5a34e8d4111",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het in punt a) bedoelde behandelde hout mag niet worden gebruikt:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4cac420ae39a5a34e8d4111",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de woningbouw, ongeacht het doel;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4cac420ae39a5a34e8d4111",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur."
  }
 ],
 "actor": {
  "text": "Users of the treated wood described in point 4(a).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not use the covered treated wood for housing construction, regardless of purpose.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Point 5 permits specified previously used or lawfully marketed wood to remain in place until end of life.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 19 points 4(d) and 5. Verify the precise treatment and other point 4 limitations; remaining in situ is not unrestricted reuse or new installation.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-7ef7e4bc8a2a7ad4d2eb612c (context)

```text
8. De beperkingen in de punten 5 en 7 zijn niet van toepassing op:
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud zijn;
b) meettoestellen die om culturele en historische redenen op openbare tentoonstellingen worden geëxposeerd. ◄
19. Arseenverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water, ongeacht het gebruik daarvan.
3. Mogen niet worden gebruikt voor de verduurzaming van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
4. In afwijking van punt 3 geldt het volgende:
a) stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;
b) hout dat overeenkomstig punt a) met CCA-oplossingen is behandeld, mag voor professionele en industriële toepassingen in de handel worden gebracht, indien de structurele integriteit van het hout vereist is voor de veiligheid van mensen of vee en het onwaarschijnlijk is dat mensen er gedurende de levensduur van dit hout mee in aanraking komen:
— voor de utiliteitsbouw;
— voor bruggen;
— als constructiehout in zoetwatergebieden en in brak water, bv. voor aanlegsteigers en bruggen;
— voor geluidsbarrières;
— voor lawineweringen;
— voor veiligheidshekken en vangrails langs snelwegen;
— als afrasteringspalen van rond naaldhout zonder bast, voor de veeteelt;
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (cited)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (context)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

## lk-dae56257-38df-4e84-a29b-b8e484ffa029

- inputSha256: `edf0981614ba39fb9facaef9c94155c9ea15d542f020018294ec24d1c437220c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dae56257-38df-4e84-a29b-b8e484ffa029",
 "kind": "prohibition",
 "title": "REACH Annex XVII entries 32–38: restricted public and dispersive uses",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-824673088abcc42e390eb13c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-824673088abcc42e390eb13c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet in de handel worden gebracht of worden gebruikt:"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-824673088abcc42e390eb13c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-824673088abcc42e390eb13c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel."
  }
 ],
 "actor": {
  "text": "Suppliers and users of substances in entries 32–38.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not market or use the substances in the stated public or dispersive applications.",
  "evidenceIds": [
   "e2",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Intended for the general public and/or uses where the substances can be released, including surface and textile cleaning.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Constituent concentration at least 0.1% by weight.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Identify each listed substance by CAS/EC identity; review the associated derogations and industrial labelling provision. This is not a general ban on all solvents.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-6ec2dc71fcd97e1bf8642e87 (context)

```text
— kweekbakken;
— verpakkingen die in aanraking kunnen komen met voor menselijke en/of dierlijke voeding bestemde onbewerkte producten, tussenproducten of eindproducten;
— ander materiaal dat de hierboven genoemde voorwerpen kan verontreinigen.
32. Chloroform
CAS-nr. 67-66-3
EG-nr. 200-663-8
34. 1,1,2-Trichloorethaan
CAS-nr. 79-00-5
EG-nr. 201-166-9
35. 1,1,2,2-Tetrachloorethaan
CAS-nr. 79-34-5
EG-nr. 201-197-8
36. 1,1,1,2-Tetrachloorethaan
CAS-nr. 630-20-6
37. Pentachloorethaan
CAS-nr. 76-01-7
EG-nr. 200-925-1
38. 1,1-Dichlooretheen
CAS-nr. 75-35-4
EG-nr. 200-864-0
```

### eu-reach-regulation-1907-2006 p-824673088abcc42e390eb13c (cited)

```text
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,
indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel.
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van deze stoffen en van mengsels die deze stoffen in concentraties van 0,1 gewichtsprocent of meer bevatten, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties”.
Dit geldt echter niet voor:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG.
►M3
40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen. ◄
1. Mogen niet als stof of in mengsels worden gebruikt in aerosolen die in de handel worden gebracht voor levering aan het grote publiek voor amusements- of decoratiedoeleinden, zoals:
— metaalglitter (hoofdzakelijk bedoeld als decoratieartikel);
— kunstsneeuw en -rijp (decoratieartikel);
— „scheetkussens” (fopartikel);
— „silly string” (schertsartikel);
— nepdrollen (fopartikel);
— feesttoeters (amusementsartikel);
— vlokken en schuim (decoratieartikel);
```

### eu-reach-regulation-1907-2006 p-849977615451b4d27b3eb68d (context)

```text
— imitatiespinnenwebben (fopartikel);
— stinkbommen (schertsartikel).
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van de bovenbedoelde aerosolen zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor professionele gebruikers”.
3. De punten 1 en 2 gelden echter niet voor aerosolen als bedoeld in artikel 8, lid 1 bis, van Richtlijn 75/324/EEG van de Raad (*2).
4. De in de punten 1 en 2 bedoelde aerosolen mogen niet in de handel worden gebracht, tenzij zij voldoen aan de in die punten genoemde voorschriften.
41. Hexachloorethaan
CAS-nr. 67-72-1
EG-nr. 200-666-4
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt bij de fabricage of bewerking van non-ferrometalen.
▼M21 —————
▼M5
43. Azokleurstoffen
1. Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:
— kleding, beddengoed, handdoeken, haarstukjes, pruiken, hoeden, luiers en andere toiletartikelen, slaapzakken;
— schoeisel, handschoenen, horlogebandjes, handtassen, portemonnees en portefeuilles, aktetassen, stoelbekleding en nektasjes;
— speelgoed van textiel of leder en speelgoed met kledingstukken van textiel of leder;
— garen en weefsels bestemd voor de eindgebruiker.
2. Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen.
3. Azokleurstoffen, vermeld in aanhangsel 9, „Lijst van azokleurstoffen”, mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent, indien de stof of het mengsel bestemd is voor het verven van voorwerpen van textiel en leder.
```

## lk-e3d1db20-1294-4f85-87fb-b8797cb21f32

- inputSha256: `5689defb913cc0f1d07be8a3c753318b034e20a2e1c88e82ca22ae10bdb3b15f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e3d1db20-1294-4f85-87fb-b8797cb21f32",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 74: diisocyanate training before professional use",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-ca5978705e2a22911784e130",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-ca5978705e2a22911784e130",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-ca5978705e2a22911784e130",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."
  }
 ],
 "actor": {
  "text": "Employer or self-employed person responsible for industrial or professional users.",
  "evidenceIds": [
   "e3"
  ]
 },
 "action": {
  "text": "Ensure successful safe-use training before use where the concentration exception does not apply.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Industrial or professional use of covered diisocyanates as substances or constituents of substances or mixtures.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Concentration of diisocyanates individually and in combination below 0.1% by weight.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "After 24 August 2023.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Training completed before use.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Entry 74 point 1. Read user definition, training tiers, documentation, renewal and national rules in points 3–8. Determine product content from reliable evidence, not product category alone.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (cited)

```text
5. Punt 1, onder b), is niet van toepassing op wegwerptextielwaren. Onder „wegwerptextielwaren” worden textielwaren verstaan die zijn ontworpen om slechts eenmaal of voor een beperkte tijdsduur te worden gebruikt en niet zijn bestemd voor later gebruik voor dezelfde of een vergelijkbare toepassing.
6. De punten 1 en 2 zijn van toepassing onverminderd de toepassing van eventuele strengere beperkingen die in deze bijlage of in andere toepasselijke wetgeving van de Unie zijn opgenomen.
7. De Commissie herziet de vrijstelling van punt 3, onder d), en, indien zij dat passend acht, wijzigt dat punt dienovereenkomstig.
(*) Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51).
(**) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
▼M53
73. (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol
Mono-, di- of tri-O-(alkyl)-derivaten daarvan (TDFA's)
1. Mogen niet in de handel worden gebracht voor levering aan het grote publiek na 2 januari 2021, afzonderlijk of in combinatie, in een concentratie gelijk aan of groter dan 2 ppb op basis van het gewicht van de organische oplosmiddelen bevattende mengsels, in sprayproducten.
2. Voor de toepassing van deze vermelding wordt onder „sprayproducten” verstaan: aerosolen, pompsprays en verstuivers die in de handel worden gebracht voor spraytoepassingen voor het waterdicht maken of impregneren.
3. Onverminderd de toepassing van andere EU-bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels moet op de verpakking van sprayproducten die (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of TDFA's bevatten in combinatie met organische oplosmiddelen als bedoeld in punt 1 en die in de handel worden gebracht voor professioneel gebruik duidelijk leesbaar en onuitwisbaar zijn vermeld: „Uitsluitend bestemd voor professionele gebruikers” en „Dodelijk bij inademing” met een afbeelding van het pictogram GHS06.
4. Punt 2.3 van het veiligheidsinformatieblad bevat de volgende informatie: „mengsels van (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of elk van de mono-, di- of tri-O-(alkyl)-derivaten daarvan in een concentratie gelijk aan of groter dan 2 ppb en organische oplosmiddelen in sprayproducten zijn alleen bedoeld voor professionele gebruikers en worden gemarkeerd met het opschrift „Dodelijk bij inademing”.”
5. Onder de in de punten 1, 3 en 4 bedoelde organische oplosmiddelen vallen ook organische oplosmiddelen gebruikt als aerosoldrijfgas.
▼M59
74. Diisocyanaten, O=C=N-R-N=C=O, waarbij R een alifatische of aromatische koolwaterstofeenheid van onbepaalde lengte is
1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid.
2. Mogen na 24 februari 2022 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik in de handel worden gebracht, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
```

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (context)

```text
b) de leverancier ervoor zorgt dat de ontvanger van de stof(fen) of mengsel(s) wordt voorzien van informatie over de voorschriften als bedoeld in punt 1, onder b), en dat op de verpakking, duidelijk te onderscheiden van de overige informatie op het etiket, de volgende tekst wordt aangebracht: “per 24 augustus 2023 moet voor industrieel of beroepsmatig gebruik een passende opleiding zijn voltooid”.
3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken.
4. De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau. De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan. De opleiding omvat ten minste:
a) de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;
b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);
— spuiten in een geventileerde spuitcabine;
— aanbrengen met roller;
— aanbrengen met kwast;
— aanbrengen door onderdompeling en gieten;
— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;
— schoonmaken en afval;
— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;
c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);
— toepassingen in gieterijen;
— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;
— open hantering van warme of hete formuleringen (> 45 °C);
— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),
— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen.
```

## lk-f7738340-e560-4d7a-9232-113c839d0115

- inputSha256: `398eaffd88f939f6c991fe7382f15bb94140a56933a7789891aec1566618fa35`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f7738340-e560-4d7a-9232-113c839d0115",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 74: expert-delivered training and application-specific tiers",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5cdce40254c4a95eda91574f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5cdce40254c4a95eda91574f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5cdce40254c4a95eda91574f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5cdce40254c4a95eda91574f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:"
  }
 ],
 "actor": {
  "text": "Training provider and employer or self-employed person arranging the required training.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide training delivered by a competent occupational safety and health expert, with the appropriate components for the use type.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "General components apply to all industrial/professional uses; additional components apply to the specified use groups.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 74 point 4. Review full use lists and point 5 content; an online certificate by itself does not establish suitability for a particular spraying, handling or installation activity.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (context)

```text
5. Punt 1, onder b), is niet van toepassing op wegwerptextielwaren. Onder „wegwerptextielwaren” worden textielwaren verstaan die zijn ontworpen om slechts eenmaal of voor een beperkte tijdsduur te worden gebruikt en niet zijn bestemd voor later gebruik voor dezelfde of een vergelijkbare toepassing.
6. De punten 1 en 2 zijn van toepassing onverminderd de toepassing van eventuele strengere beperkingen die in deze bijlage of in andere toepasselijke wetgeving van de Unie zijn opgenomen.
7. De Commissie herziet de vrijstelling van punt 3, onder d), en, indien zij dat passend acht, wijzigt dat punt dienovereenkomstig.
(*) Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51).
(**) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
▼M53
73. (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol
Mono-, di- of tri-O-(alkyl)-derivaten daarvan (TDFA's)
1. Mogen niet in de handel worden gebracht voor levering aan het grote publiek na 2 januari 2021, afzonderlijk of in combinatie, in een concentratie gelijk aan of groter dan 2 ppb op basis van het gewicht van de organische oplosmiddelen bevattende mengsels, in sprayproducten.
2. Voor de toepassing van deze vermelding wordt onder „sprayproducten” verstaan: aerosolen, pompsprays en verstuivers die in de handel worden gebracht voor spraytoepassingen voor het waterdicht maken of impregneren.
3. Onverminderd de toepassing van andere EU-bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels moet op de verpakking van sprayproducten die (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of TDFA's bevatten in combinatie met organische oplosmiddelen als bedoeld in punt 1 en die in de handel worden gebracht voor professioneel gebruik duidelijk leesbaar en onuitwisbaar zijn vermeld: „Uitsluitend bestemd voor professionele gebruikers” en „Dodelijk bij inademing” met een afbeelding van het pictogram GHS06.
4. Punt 2.3 van het veiligheidsinformatieblad bevat de volgende informatie: „mengsels van (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of elk van de mono-, di- of tri-O-(alkyl)-derivaten daarvan in een concentratie gelijk aan of groter dan 2 ppb en organische oplosmiddelen in sprayproducten zijn alleen bedoeld voor professionele gebruikers en worden gemarkeerd met het opschrift „Dodelijk bij inademing”.”
5. Onder de in de punten 1, 3 en 4 bedoelde organische oplosmiddelen vallen ook organische oplosmiddelen gebruikt als aerosoldrijfgas.
▼M59
74. Diisocyanaten, O=C=N-R-N=C=O, waarbij R een alifatische of aromatische koolwaterstofeenheid van onbepaalde lengte is
1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid.
2. Mogen na 24 februari 2022 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik in de handel worden gebracht, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
```

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (cited)

```text
b) de leverancier ervoor zorgt dat de ontvanger van de stof(fen) of mengsel(s) wordt voorzien van informatie over de voorschriften als bedoeld in punt 1, onder b), en dat op de verpakking, duidelijk te onderscheiden van de overige informatie op het etiket, de volgende tekst wordt aangebracht: “per 24 augustus 2023 moet voor industrieel of beroepsmatig gebruik een passende opleiding zijn voltooid”.
3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken.
4. De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau. De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan. De opleiding omvat ten minste:
a) de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;
b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);
— spuiten in een geventileerde spuitcabine;
— aanbrengen met roller;
— aanbrengen met kwast;
— aanbrengen door onderdompeling en gieten;
— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;
— schoonmaken en afval;
— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;
c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);
— toepassingen in gieterijen;
— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;
— open hantering van warme of hete formuleringen (> 45 °C);
— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),
— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen.
```

### eu-reach-regulation-1907-2006 p-b24307b2de743611584f52ee (context)

```text
5. Onderdelen van de opleiding:
a) een basisopleiding, met inbegrip van online-opleiding, over:
— de chemische samenstelling van diisocyanaten;
— de toxicologische risico’s (waaronder acute toxiciteit);
— blootstelling aan diisocyanaten;
— grenswaarden voor beroepsmatige blootstelling;
— hoe sensibilisatie zich kan ontwikkelen;
— geur als indicatie van gevaar;
— het verband tussen vluchtigheid en risico’s;
— de viscositeit, de temperatuur en het moleculair gewicht van diisocyanaten;
— persoonlijke hygiëne;
— de benodigde persoonlijke beschermingsmiddelen, met instructies over het correcte gebruik en de beperkingen daarvan;
— de risico’s bij contact met de huid en blootstelling via inademing;
— het verband tussen de gekozen toepassing en de risico’s;
— huid- en ademhalingsbescherming;
— ventilatie;
— schoonmaken, lekkages, onderhoud;
— verwijdering van lege verpakkingen;
— bescherming van omstanders;
— het onderscheiden van de kritieke stadia in de omgang met het materiaal;
```

