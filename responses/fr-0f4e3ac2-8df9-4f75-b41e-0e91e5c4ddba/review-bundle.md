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
  "detail": "run by the remote factory executor at 8aff18631bdd5ac9056da9f84bd47e9a165ba9f2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8aff18631bdd5ac9056da9f84bd47e9a165ba9f2"
 }
]
```

## lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd

- inputSha256: `ba5f4b0735c3f24d14f40c585766a1db3c8787cabce34f7e9fba33cd8ae41f01`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 31: creosote-treated wood in buildings",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-cd16825060481468011b4882",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het in punt 2, onder b) en c), bedoelde behandelde hout mag echter niet worden gebruikt:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-cd16825060481468011b4882",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "binnen gebouwen, ongeacht de bestemming ervan;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-cd16825060481468011b4882",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de vervaardiging van tuinmeubilair, zoals picknicktafels;"
  }
 ],
 "actor": {
  "text": "Users of wood covered by entry 31 point 2(b) or (c).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not use the covered treated wood inside buildings or for garden furniture manufacture.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 31 point 3. Other banned applications include playgrounds and certain skin-contact outdoor applications. Point 2 second-hand and professional-use provisions do not override point 3. Verify substance identity and applicable biocidal authorization.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context)

```text
CAS-nr. 84650-04-4
EG-nr. 283-484-8
d) Creosootolie, acenafteenfractie; benzol-wasolie
CAS-nr. 90640-84-9
EG-nr. 283-484-8EG-nr. 292-605-3
e) Destillaten (koolteer), bovenste; zware antraceenolie
CAS-nr. 65996-91-0
EG-nr. 266-026-1
f) Antraceenolie
CAS-nr. 90640-80-5
EG-nr. 292-602-7
g) Teerzuren, kool, ruw; ruwe fenolen
CAS-nr. 65996-85-2
EG-nr. 266-019-3
h) Creosoot, hout
CAS-nr. 8021-39-4
EG-nr. 232-419-1
i) Lagetemperatuurkoolteerolie, alkalische; extractieresiduen (kool), lagetemperatuurkoolteer-alkalische
CAS-nr. 122384-78-5
EG-nr. 310-191-5
```

### eu-reach-regulation-1907-2006 p-cd16825060481468011b4882 (cited)

```text
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt voor het behandelen van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
2. In afwijking van punt 1:
a) mogen de genoemde stoffen en mengsels worden gebruikt voor de behandeling van hout in industriële installaties of door professionele gebruikers op wie de wetgeving van de Gemeenschap inzake de bescherming van werknemers van toepassing is, maar alleen voor herbehandeling in situ, indien zij
i) benzo[a]pyreen in een concentratie van minder dan 50 mg/kg (0,005 gewichtsprocent), en
ii) met water extraheerbare fenolen in een concentratie van minder dan 3 gewichtsprocent bevatten.
Deze stoffen en mengsels die voor de behandeling van hout in industriële installaties of door professionele gebruikers worden gebruikt,
— mogen uitsluitend in verpakkingen van 20 l of meer in de handel worden gebracht;
— mogen niet aan consumenten worden verkocht.
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties of voor behandeling door professionele gebruikers”;
b) mag hout dat overeenkomstig punt a) in industriële installaties of door professionele gebruikers is behandeld en dat voor het eerst in de handel wordt gebracht of in situ wordt herbehandeld, uitsluitend door professionele gebruikers en in industriële toepassingen worden gebruikt, bijvoorbeeld voor spoorwegen, bij de transmissie van elektriciteit en telecommunicatie, voor omheiningen, voor agrarische doeleinden (bv. palen ter ondersteuning van bomen) en in haveninstallaties en waterwegen;
c) is het verbod op het in de handel brengen van punt 1 niet van toepassing op hout dat vóór 31 december 2002 met de onder a) tot en met i) genoemde stoffen is behandeld, indien dit hout als tweedehands product voor hergebruik in de handel wordt gebracht.
3. Het in punt 2, onder b) en c), bedoelde behandelde hout mag echter niet worden gebruikt:
— binnen gebouwen, ongeacht de bestemming ervan;
— in speelgoed;
— op speelplaatsen;
— in parken, tuinen en andere voorzieningen voor recreatie en vrijetijdsbesteding buitenshuis, indien het gevaar bestaat dat dit hout regelmatig met de huid in aanraking komt;
— voor de vervaardiging van tuinmeubilair, zoals picknicktafels;
— voor de vervaardiging, het gebruik en de hernieuwde behandeling van:
—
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

## lk-48e61984-8539-44f2-91e3-7ae86901cda1

- inputSha256: `e46b308d821935feb2eb2e0602bc938708fd20a6a7410369f8f8ce2511851c70`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-48e61984-8539-44f2-91e3-7ae86901cda1",
 "kind": "threshold",
 "title": "REACH Annex XVII entry 23: cadmium in listed plastics",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a39340826c54d108933b61c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a39340826c54d108933b61c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht."
  }
 ],
 "actor": {
  "text": "Suppliers of mixtures and articles made from the plastics listed in point 1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not place covered mixtures or articles on the market at or above the specified cadmium concentration.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Applies to listed plastics; concentration expressed as metallic Cd relative to plastic.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Point 1 second paragraph does not apply to articles placed on the market before 10 December 2011.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "At least 0.01% by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 23 point 1. Read points 3–4 including safety-colouring and specific recovered PVC derogations; not a blanket restriction on all polymers.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (cited)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-e0c5f9bc216588c34d9805d1 (context)

```text
2. Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer.
Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen.
Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp. ◄
3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd.
4. De tweede alinea van punt 1 is echter niet van toepassing op:
— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),
— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:
—
a) profielen en stijve platen voor bouwtoepassingen,
b) deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,
c) dekken en terrassen,
d) kabelgoten,
e) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet.
Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding: „Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:
Overeenkomstig artikel 69 van deze richtlijn zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien, met name om de grenswaarde voor cadmium te verlagen en de uitzondering voor de onder a) tot en met e) genoemde toepassingen opnieuw te beoordelen. ◄
5. Voor de toepassing van deze vermelding wordt onder „cadmeren” verstaan het aanbrengen van lagen of bekledingen van metallisch cadmium op een metaaloppervlak.
Mogen niet worden gebruikt voor het cadmeren van metalen voorwerpen of onderdelen van voorwerpen die in de hierna genoemde sectoren/toepassingen worden gebruikt:
a) apparatuur en machines voor
— de voedingsindustrie [8210] [8417 20] [8419 81] [8421 11] [8421 22] [8422] [8435] [8437] [8438] [8476 11]
— de landbouw [8419 31] [8424 81] [8432] [8433] [8434] [8436]
```

## lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d

- inputSha256: `cd0d3cbacff504f95f37a2c376f1ef16a57664c2b9e7af744b207ea66f206d39`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d",
 "kind": "threshold",
 "title": "REACH Annex XVII entry 23: cadmium in specified paints and painted articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp."
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd."
  }
 ],
 "actor": {
  "text": "Suppliers and users of covered paints; suppliers of painted articles.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Apply distinct cadmium limits to covered paints and marketing of painted articles.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Articles coloured with cadmium mixtures for safety reasons are excluded by point 3.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Paint codes 3208/3209: at least 0.01% Cd by weight prohibited.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Paint with zinc content greater than 10%: at least 0.1% Cd prohibited.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Paint on marketed painted articles: at least 0.1% Cd prohibited.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Entry 23 points 2–3. Verify current tariff classifications, measurement basis and scope of safety exception.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (context)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-e0c5f9bc216588c34d9805d1 (cited)

```text
2. Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer.
Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen.
Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp. ◄
3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd.
4. De tweede alinea van punt 1 is echter niet van toepassing op:
— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),
— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:
—
a) profielen en stijve platen voor bouwtoepassingen,
b) deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,
c) dekken en terrassen,
d) kabelgoten,
e) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet.
Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding: „Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:
Overeenkomstig artikel 69 van deze richtlijn zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien, met name om de grenswaarde voor cadmium te verlagen en de uitzondering voor de onder a) tot en met e) genoemde toepassingen opnieuw te beoordelen. ◄
5. Voor de toepassing van deze vermelding wordt onder „cadmeren” verstaan het aanbrengen van lagen of bekledingen van metallisch cadmium op een metaaloppervlak.
Mogen niet worden gebruikt voor het cadmeren van metalen voorwerpen of onderdelen van voorwerpen die in de hierna genoemde sectoren/toepassingen worden gebruikt:
a) apparatuur en machines voor
— de voedingsindustrie [8210] [8417 20] [8419 81] [8421 11] [8421 22] [8422] [8435] [8437] [8438] [8476 11]
— de landbouw [8419 31] [8424 81] [8432] [8433] [8434] [8436]
```

### eu-reach-regulation-1907-2006 p-17708bf335fdf3487c05527b (context)

```text
— koelen en invriezen [8418]
— drukkerijen en boekbinderijen [8440] [8442] [8443]
b) apparatuur en machines voor de fabricage van
— huishoudapparaten [7321] [8421 12] [8450] [8509] [8516]
— meubilair [8465] [8466] [9401] [9402] [9403] [9404]
— toiletartikelen en sanitaire artikelen [7324]
— centrale verwarming en klimaatregeling [7322] [8403] [8404] [8415]
Ongeacht gebruik of eindbestemming is het in alle gevallen verboden gecadmeerde voorwerpen of componenten van die voorwerpen die in de onder a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de onder b) genoemde sectoren worden vervaardigd, in de handel te brengen.
6. Punt 5 is ook van toepassing op gecadmeerde voorwerpen en componenten van die voorwerpen die in de hierna onder de punten a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de hierna onder b) genoemde sectoren worden vervaardigd:
a) apparatuur en machines voor de fabricage van
— papier en karton [8419 32] [8439] [8441] textiel en kleding [8444] [8445] [8447] [8448] [8449] [8451] [8452];
b) apparatuur en machines voor de fabricage van
— verladingsmaterieel [8425] [8426] [8427] [8428] [8429] [8430] [8431]
— weg- en landbouwvoertuigen [hoofdstuk 87]
— treinen [hoofdstuk 86]
— schepen [hoofdstuk 89].
7. De beperkingen in de punten 5 en 6 zijn echter niet van toepassing op:
— voorwerpen en componenten van voorwerpen die worden gebruikt in lucht- en ruimtevaart, mijnbouw, „offshore” en de nucleaire sector waarbij van de toepassingen een hoog veiligheidsniveau wordt geëist, en tevens op veiligheidsvoorzieningen in weg- en landbouwvoertuigen, treinen en schepen;
— elektrische contacten, ongeacht de sector waarin zij worden toegepast, indien dat nodig is voor de betrouwbaarheid van de toestellen waarin zij worden geïnstalleerd.
►M13
```

## lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35

- inputSha256: `9efcd2aaa22d505526a0a1f5896e7449714b96e57b8ddde966cc6951fed499e3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 19: arsenic wood preservation and CCA treatment exception",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7ef7e4bc8a2a7ad4d2eb612c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet worden gebruikt voor de verduurzaming van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7ef7e4bc8a2a7ad4d2eb612c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;"
  }
 ],
 "actor": {
  "text": "Suppliers and users of covered arsenic compounds and treated wood.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not use the covered compounds for wood preservation or market wood treated with them.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Specific type C inorganic CCA treatments in authorized industrial vacuum/pressure installations are subject to point 4 conditions including complete fixation before marketing.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 19 points 3–4(a). Read points 4(b)–(d), legacy exceptions and the current biocidal products authorization regime. No inference that a product is currently authorized.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-249dd8ba05132840531114dc (context)

```text
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud waren;
b) barometers (met uitzondering van onder a) bedoelde barometers) tot en met 3 oktober 2009. ►M19 ◄ ►M19
5. De volgende kwikhoudende meettoestellen voor industrieel en professioneel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) barometers;
b) hygrometers;
c) manometers;
d) sfygmomanometers;
e) rekstrookjes voor gebruik bij plethysmografen;
f) tensiometers;
g) thermometers en andere niet-elektrische thermometrische toepassingen.
Deze beperking is eveneens van toepassing op onder a) tot en met g) genoemde meettoestellen die leeg in de handel worden gebracht, indien het de bedoeling is dat zij met kwik worden gevuld.
6. De beperking in punt 5 is niet van toepassing op:
a) sfygmomanometers bedoeld voor:
i) epidemiologische studies die al lopen op 10 oktober 2012,
ii) gebruik als referentiestandaard voor klinische valideringsstudies van kwikvrije sfygmomanometers;
b) thermometers die uitsluitend bedoeld zijn om proeven uit te voeren volgens normen die het gebruik van kwikthermometers vereisen tot 10 oktober 2017;
c) kwikhoudende tripelpuntcellen voor kalibratie van platinaweerstandsthermometers.
7. De volgende kwikgebruikende meettoestellen voor professioneel en industrieel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) kwikhoudende pyknometers;
b) kwikhoudende meetinrichtingen voor het bepalen van het verwekingspunt.
```

### eu-reach-regulation-1907-2006 p-7ef7e4bc8a2a7ad4d2eb612c (cited)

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

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (context)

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

## lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6

- inputSha256: `87f5df0845136b5eea9548224d090640f0f831785f38b7591736acfc336ec50c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 23: cadmium in brazing fillers",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7b8d314d041f986dbffa4555",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag niet worden gebruikt in hardsoldeer in concentraties van 0,01 gewichtsprocent of meer."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7b8d314d041f986dbffa4555",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden hardsoldeer met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer in de handel te brengen."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7b8d314d041f986dbffa4555",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de toepassing van dit punt wordt onder hardsolderen een verbindingstechniek verstaan waarbij legeringen worden gebruikt en die bij temperaturen van meer dan 450 °C wordt uitgevoerd."
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7b8d314d041f986dbffa4555",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Punt 8 is echter niet van toepassing op hardsoldeer dat voor defensie- en lucht- en ruimtevaarttoepassingen wordt gebruikt, of op hardsoldeer dat om veiligheidsredenen wordt gebruikt."
  }
 ],
 "actor": {
  "text": "Suppliers and users of brazing fillers.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not use or market covered brazing filler at or above the cadmium limit.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Brazing for this provision uses alloys at temperatures above 450 °C.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Defence, aerospace and safety-reason uses are excepted by point 9.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "At least 0.01% by weight Cd prohibited.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 23 points 8–9. Verify the joining technique, material SDS and legitimate scope of any exception.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-17708bf335fdf3487c05527b (context)

```text
— koelen en invriezen [8418]
— drukkerijen en boekbinderijen [8440] [8442] [8443]
b) apparatuur en machines voor de fabricage van
— huishoudapparaten [7321] [8421 12] [8450] [8509] [8516]
— meubilair [8465] [8466] [9401] [9402] [9403] [9404]
— toiletartikelen en sanitaire artikelen [7324]
— centrale verwarming en klimaatregeling [7322] [8403] [8404] [8415]
Ongeacht gebruik of eindbestemming is het in alle gevallen verboden gecadmeerde voorwerpen of componenten van die voorwerpen die in de onder a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de onder b) genoemde sectoren worden vervaardigd, in de handel te brengen.
6. Punt 5 is ook van toepassing op gecadmeerde voorwerpen en componenten van die voorwerpen die in de hierna onder de punten a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de hierna onder b) genoemde sectoren worden vervaardigd:
a) apparatuur en machines voor de fabricage van
— papier en karton [8419 32] [8439] [8441] textiel en kleding [8444] [8445] [8447] [8448] [8449] [8451] [8452];
b) apparatuur en machines voor de fabricage van
— verladingsmaterieel [8425] [8426] [8427] [8428] [8429] [8430] [8431]
— weg- en landbouwvoertuigen [hoofdstuk 87]
— treinen [hoofdstuk 86]
— schepen [hoofdstuk 89].
7. De beperkingen in de punten 5 en 6 zijn echter niet van toepassing op:
— voorwerpen en componenten van voorwerpen die worden gebruikt in lucht- en ruimtevaart, mijnbouw, „offshore” en de nucleaire sector waarbij van de toepassingen een hoog veiligheidsniveau wordt geëist, en tevens op veiligheidsvoorzieningen in weg- en landbouwvoertuigen, treinen en schepen;
— elektrische contacten, ongeacht de sector waarin zij worden toegepast, indien dat nodig is voor de betrouwbaarheid van de toestellen waarin zij worden geïnstalleerd.
►M13
```

### eu-reach-regulation-1907-2006 p-7b8d314d041f986dbffa4555 (cited)

```text
8. Mag niet worden gebruikt in hardsoldeer in concentraties van 0,01 gewichtsprocent of meer.
Het is verboden hardsoldeer met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer in de handel te brengen.
Voor de toepassing van dit punt wordt onder hardsolderen een verbindingstechniek verstaan waarbij legeringen worden gebruikt en die bij temperaturen van meer dan 450 °C wordt uitgevoerd.
9. Punt 8 is echter niet van toepassing op hardsoldeer dat voor defensie- en lucht- en ruimtevaarttoepassingen wordt gebruikt, of op hardsoldeer dat om veiligheidsredenen wordt gebruikt.
10. Mag niet worden gebruikt of in de handel worden gebracht in een concentratie van 0,01 gewichtsprocent of meer van het metaal in:
i) metalen kralen en andere metalen onderdelen voor de vervaardiging van juwelen,
ii) metalen delen van juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
— armbanden, kettingen en ringen,
— piercingsieraden,
— polshorloges en polssieraden,
— broches en manchetknopen.
►C5
11. Punt 10 is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht, of op juwelen die op 10 december 2011 meer dan 50 jaar oud zijn. ◄ ◄
24. Monomethyltetrachloordifenylmethaan
Handelsnaam: Ugilec 141
CAS-nr. 76253-60-6
1. Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
2. Punt 1 is echter niet van toepassing op:
a) installaties en apparaten die op 18 juni 1994 reeds in bedrijf waren, tot de afdanking van deze installaties en apparaten;
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context)

```text
b) het onderhoud van installaties en apparaten die op 18 juni 1994 reeds in een lidstaat in bedrijf waren.
Voor de toepassing van punt a) mogen de lidstaten ter wille van de bescherming van de gezondheid en het milieu het gebruik op hun grondgebied van deze installaties of apparaten vóór hun afdanking verbieden.
25. Monomethyldichloordifenylmethaan
Handelsnaam: Ugilec 121
Ugilec 21
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
26. Monomethyldibroomdifenylmethaan, broombenzylbroomtolueen, mengsel van isomeren
Handelsnaam: DBBT
CAS-nr. 99688-47-8
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
27. Nikkel
CAS-nr. 7440-02-0
EG-nr. 231-111-4 en nikkelverbindingen
1. Mogen niet worden gebruikt:
a) in staafjes die in gaatjes in de oren en in andere delen van het menselijke lichaam worden geplaatst, tenzij de hoeveelheid nikkel die uit dergelijke staafjes vrijkomt, niet groter is dan 0,2 μg/cm2/week (migratielimiet);
b) in voorwerpen bestemd om in direct en langdurig contact met de huid te komen, zoals:
— oorbellen,
— halskettingen, armbanden en kettingen, enkelringen en vingerringen,
```

## lk-a31fb8f7-d62e-474d-b332-058875cce97e

- inputSha256: `474beef1196abeb661b8ad9a6178fa1dcb777975456593f6f95788ac923f63a2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a31fb8f7-d62e-474d-b332-058875cce97e",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 16: lead carbonate in paint",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0f0f6b65c52d6a87c784c69e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Loodcarbonaten:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0f0f6b65c52d6a87c784c69e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0f0f6b65c52d6a87c784c69e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik."
  }
 ],
 "actor": {
  "text": "Suppliers and users of the listed lead carbonates.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not place on the market or use as a substance or in mixtures intended as paint.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Member States may authorize specified artwork and historic-building restoration or maintenance use under the ILO Convention No. 13 condition.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 16. Verify Belgian derogation and the precise chemical identity; no assumption that heritage work automatically qualifies. Entry 17 lead sulphates has separate wording.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-56721f2f6e8cffef9b854e03 (context)

```text
b) ethylbroomacetaat
CAS-nr. 105-36-2
EG-nr. 203-290-9
c) propylbroomacetaat
CAS-nr. 35223-80-4
d) butylbroomacetaat
CAS-nr. 18991-98-5
EG-nr. 242-729-9
1. Mogen niet worden gebruikt in fop- en schertsartikelen of in mengsels of voorwerpen die bestemd zijn om als zodanig te worden gebruikt, bijvoorbeeld als bestanddeel van niespoeder en stinkbommen.
2. Fop- en schertsartikelen en mengsels of voorwerpen die bestemd zijn om als zodanig te worden gebruikt, en die niet met punt 1 in overeenstemming zijn, mogen niet in de handel gebracht worden.
3. De punten 1 en 2 zijn echter niet van toepassing op stinkbommen die niet meer dan 1,5 ml vloeistof bevatten.
12. 2-Naftylamine
CAS-nr. 91-59-8
EG-nr. 202-080-4 en zouten daarvan
13. Benzidine
CAS-nr. 92-87-5
EG-nr. 202-199-1 en zouten daarvan
14. 4-Nitrobifenyl
CAS-nr. 92-93-3
Einecs EG-nr. 202-204-7
```

### eu-reach-regulation-1907-2006 p-0f0f6b65c52d6a87c784c69e (cited)

```text
15. 4-Aminobifenyl, xenylamine
CAS-nr. 92-67-1
EG-nr. 202-177-1 en zouten daarvan
Voor de vermeldingen 12 tot en met 15 geldt:
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent.
16. Loodcarbonaten:
a) neutraal watervrij loodcarbonaat (PbCO3)
CAS-nr. 598-63-0
EG-nr. 209-943-4
b) triloodbis(carbonaat)dihydroxide 2Pb CO3-Pb(OH)2
CAS-nr. 1319-46-6
EG-nr. 215-290-6
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
17. Loodsulfaten:
a) PbSO4
CAS-nr. 7446-14-2
EG-nr. 231-198-9
b) Pbx SO4
CAS-nr. 15739-80-7
```

### eu-reach-regulation-1907-2006 p-144381ed03410f5cc6d27142 (context)

```text
EG-nr. 239-831-0
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
18. Kwikverbindingen
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt:
a) ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
b) voor de verduurzaming van hout;
c) voor de impregnatie van zware industriële textielproducten en garens bestemd voor de fabricage daarvan;
d) bij de behandeling van industrieel water, ongeacht het gebruik daarvan.
18bis. Kwik
CAS-nr. 7439-97-6
EG-nr. 231-106-7
1. Mag niet in de handel worden gebracht:
a) in koortsthermometers;
b) in andere meettoestellen bedoeld voor verkoop aan het grote publiek (zoals manometers, barometers, sfygmomanometers, andere thermometers dan koortsthermometers).
2. De beperkingen in punt 1 zijn niet van toepassing op meettoestellen die vóór 3 april 2009 in de Gemeenschap in gebruik waren. De lidstaten mogen echter het in de handel brengen van dergelijke meettoestellen beperken of verbieden.
3. De beperking in punt 1, onder b), is niet van toepassing op:
```

## lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2

- inputSha256: `47203cdf08bfd0e2b5f9784213e579d579774bbdb75b709f6d9900c2a3ca6f11`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2",
 "kind": "exception",
 "title": "REACH Annex XVII entry 23: recovered PVC construction applications",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "profielen en stijve platen voor bouwtoepassingen,"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e0c5f9bc216588c34d9805d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding:"
  }
 ],
 "actor": {
  "text": "Suppliers of mixtures and articles containing recovered PVC.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Assess the specific point 4 derogation and supplier marking requirement for covered rigid PVC applications.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Examples include construction profiles, rigid plates, doors and windows; resolve all listed applications and conditions.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Mark before first placing on the market.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "No more than 0.1% Cd by weight of the plastic for the specified derogation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 23 point 4. Other listed applications and special pipe-layer conditions require verification. The supplied archived wording provides a marking text or pictogram alternative. No general exemption for all recycled PVC or other contaminants.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (context)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-e0c5f9bc216588c34d9805d1 (cited)

```text
2. Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer.
Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen.
Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp. ◄
3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd.
4. De tweede alinea van punt 1 is echter niet van toepassing op:
— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),
— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:
—
a) profielen en stijve platen voor bouwtoepassingen,
b) deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,
c) dekken en terrassen,
d) kabelgoten,
e) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet.
Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding: „Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:
Overeenkomstig artikel 69 van deze richtlijn zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien, met name om de grenswaarde voor cadmium te verlagen en de uitzondering voor de onder a) tot en met e) genoemde toepassingen opnieuw te beoordelen. ◄
5. Voor de toepassing van deze vermelding wordt onder „cadmeren” verstaan het aanbrengen van lagen of bekledingen van metallisch cadmium op een metaaloppervlak.
Mogen niet worden gebruikt voor het cadmeren van metalen voorwerpen of onderdelen van voorwerpen die in de hierna genoemde sectoren/toepassingen worden gebruikt:
a) apparatuur en machines voor
— de voedingsindustrie [8210] [8417 20] [8419 81] [8421 11] [8421 22] [8422] [8435] [8437] [8438] [8476 11]
— de landbouw [8419 31] [8424 81] [8432] [8433] [8434] [8436]
```

### eu-reach-regulation-1907-2006 p-17708bf335fdf3487c05527b (context)

```text
— koelen en invriezen [8418]
— drukkerijen en boekbinderijen [8440] [8442] [8443]
b) apparatuur en machines voor de fabricage van
— huishoudapparaten [7321] [8421 12] [8450] [8509] [8516]
— meubilair [8465] [8466] [9401] [9402] [9403] [9404]
— toiletartikelen en sanitaire artikelen [7324]
— centrale verwarming en klimaatregeling [7322] [8403] [8404] [8415]
Ongeacht gebruik of eindbestemming is het in alle gevallen verboden gecadmeerde voorwerpen of componenten van die voorwerpen die in de onder a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de onder b) genoemde sectoren worden vervaardigd, in de handel te brengen.
6. Punt 5 is ook van toepassing op gecadmeerde voorwerpen en componenten van die voorwerpen die in de hierna onder de punten a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de hierna onder b) genoemde sectoren worden vervaardigd:
a) apparatuur en machines voor de fabricage van
— papier en karton [8419 32] [8439] [8441] textiel en kleding [8444] [8445] [8447] [8448] [8449] [8451] [8452];
b) apparatuur en machines voor de fabricage van
— verladingsmaterieel [8425] [8426] [8427] [8428] [8429] [8430] [8431]
— weg- en landbouwvoertuigen [hoofdstuk 87]
— treinen [hoofdstuk 86]
— schepen [hoofdstuk 89].
7. De beperkingen in de punten 5 en 6 zijn echter niet van toepassing op:
— voorwerpen en componenten van voorwerpen die worden gebruikt in lucht- en ruimtevaart, mijnbouw, „offshore” en de nucleaire sector waarbij van de toepassingen een hoog veiligheidsniveau wordt geëist, en tevens op veiligheidsvoorzieningen in weg- en landbouwvoertuigen, treinen en schepen;
— elektrische contacten, ongeacht de sector waarin zij worden toegepast, indien dat nodig is voor de betrouwbaarheid van de toestellen waarin zij worden geïnstalleerd.
►M13
```

## lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0

- inputSha256: `1d285c6657b842827f320c624590bc44b7de92fbdcbda32c528a48bcc5efcf05`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 18: mercury compounds in wood preservation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-144381ed03410f5cc6d27142",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-144381ed03410f5cc6d27142",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de verduurzaming van hout;"
  }
 ],
 "actor": {
  "text": "Supplier or user of entry 18 mercury compounds.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not place on the market or use covered compounds as substances or in mixtures intended for wood preservation.",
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
  "Entry 18 point (b); distinguish other specified applications and the separate elemental-mercury entry 18bis.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-0f0f6b65c52d6a87c784c69e (context)

```text
15. 4-Aminobifenyl, xenylamine
CAS-nr. 92-67-1
EG-nr. 202-177-1 en zouten daarvan
Voor de vermeldingen 12 tot en met 15 geldt:
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent.
16. Loodcarbonaten:
a) neutraal watervrij loodcarbonaat (PbCO3)
CAS-nr. 598-63-0
EG-nr. 209-943-4
b) triloodbis(carbonaat)dihydroxide 2Pb CO3-Pb(OH)2
CAS-nr. 1319-46-6
EG-nr. 215-290-6
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
17. Loodsulfaten:
a) PbSO4
CAS-nr. 7446-14-2
EG-nr. 231-198-9
b) Pbx SO4
CAS-nr. 15739-80-7
```

### eu-reach-regulation-1907-2006 p-144381ed03410f5cc6d27142 (cited)

```text
EG-nr. 239-831-0
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
18. Kwikverbindingen
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt:
a) ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
b) voor de verduurzaming van hout;
c) voor de impregnatie van zware industriële textielproducten en garens bestemd voor de fabricage daarvan;
d) bij de behandeling van industrieel water, ongeacht het gebruik daarvan.
18bis. Kwik
CAS-nr. 7439-97-6
EG-nr. 231-106-7
1. Mag niet in de handel worden gebracht:
a) in koortsthermometers;
b) in andere meettoestellen bedoeld voor verkoop aan het grote publiek (zoals manometers, barometers, sfygmomanometers, andere thermometers dan koortsthermometers).
2. De beperkingen in punt 1 zijn niet van toepassing op meettoestellen die vóór 3 april 2009 in de Gemeenschap in gebruik waren. De lidstaten mogen echter het in de handel brengen van dergelijke meettoestellen beperken of verbieden.
3. De beperking in punt 1, onder b), is niet van toepassing op:
```

### eu-reach-regulation-1907-2006 p-249dd8ba05132840531114dc (context)

```text
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud waren;
b) barometers (met uitzondering van onder a) bedoelde barometers) tot en met 3 oktober 2009. ►M19 ◄ ►M19
5. De volgende kwikhoudende meettoestellen voor industrieel en professioneel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) barometers;
b) hygrometers;
c) manometers;
d) sfygmomanometers;
e) rekstrookjes voor gebruik bij plethysmografen;
f) tensiometers;
g) thermometers en andere niet-elektrische thermometrische toepassingen.
Deze beperking is eveneens van toepassing op onder a) tot en met g) genoemde meettoestellen die leeg in de handel worden gebracht, indien het de bedoeling is dat zij met kwik worden gevuld.
6. De beperking in punt 5 is niet van toepassing op:
a) sfygmomanometers bedoeld voor:
i) epidemiologische studies die al lopen op 10 oktober 2012,
ii) gebruik als referentiestandaard voor klinische valideringsstudies van kwikvrije sfygmomanometers;
b) thermometers die uitsluitend bedoeld zijn om proeven uit te voeren volgens normen die het gebruik van kwikthermometers vereisen tot 10 oktober 2017;
c) kwikhoudende tripelpuntcellen voor kalibratie van platinaweerstandsthermometers.
7. De volgende kwikgebruikende meettoestellen voor professioneel en industrieel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) kwikhoudende pyknometers;
b) kwikhoudende meetinrichtingen voor het bepalen van het verwekingspunt.
```

## lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d

- inputSha256: `2488e8252e049a4b524d01628e5b3ce8f6ecb1d46b3560877fc06ce2f85f9c96`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 20: trisubstituted organotin in articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-62c9fc3cd4f824bc6a22ad43",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin."
  }
 ],
 "actor": {
  "text": "User of trisubstituted organotin compounds in articles.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not use the covered organotin compounds in articles when the specified tin-equivalent limit is exceeded.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "After 1 July 2010.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Greater than the equivalent of 0.1% tin by weight in the article or part.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 20 point 4(a). Separate marketing restriction and legacy exception in point 4(b); not a limit on all organotin compounds.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (context)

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

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (cited)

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

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

## lk-fa24e709-8a7b-4c75-81b1-67f301e39be4

- inputSha256: `d78683cf7b33b433cf9064f4af87a487858797a4394ec551528e91dcb532c0fd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fa24e709-8a7b-4c75-81b1-67f301e39be4",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 46: nonylphenol and NPE cleaning uses",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-89839e4a77ceaea6c07e64e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-89839e4a77ceaea6c07e64e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "industriële en institutionele reiniging, behalve:"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-89839e4a77ceaea6c07e64e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;"
  }
 ],
 "actor": {
  "text": "Supplier or user of nonylphenol or nonylphenol ethoxylates for industrial or institutional cleaning.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Restrict placing on the market and use for the specified cleaning application.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Specified cleaning systems with detergent recycling or incineration.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "At least 0.1% by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 46 point 1. Read the other closed-system exception and other listed uses; no general exemption for professional site cleaners.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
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

### eu-reach-regulation-1907-2006 p-89839e4a77ceaea6c07e64e6 (cited)

```text
▼M9 —————
▼M5
45. Difenylether, octabroomderivaat
C12H2Br8O
1. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van meer dan 0,1 gewichtsprocent.
2. Voorwerpen mogen niet in de handel worden gebracht indien zij, ofwel brandvertragende onderdelen daarvan, een concentratie van meer dan 0,1 gewichtsprocent van deze stof bevatten.
3. Punt 2 is echter niet van toepassing op:
— voorwerpen die vóór 15 augustus 2004 in de Gemeenschap in gebruik waren;
— elektrische en elektronische apparatuur die onder Richtlijn 2002/95/EG valt.
46.
a) Nonylfenol
C6H4(OH)C9H19
b) Nonylfenolethoxylaten
(C2H4O)nC15H24O
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:
1. industriële en institutionele reiniging, behalve:
— chemische reiniging in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
— reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;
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

