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
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.6,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 }
]
```

## lk-8613ef7f-5e55-465e-9675-d79d41c2aacf

- inputSha256: `b7fb80a66fce958fb67602b7c8c9598673372319e3618e0c4846f2ca704cd579`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8613ef7f-5e55-465e-9675-d79d41c2aacf",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 47: reducer packaging and storage information",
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
   "quote": "Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft"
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
  "text": "Cement or cement-mixture suppliers using reducing agents.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide visible, legible and indelible packaging date, storage conditions and effective storage period on the packaging.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Reducing agents are used.",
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
 "timing": [
  {
   "text": "Before placing on the market.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Entry 47 points 2–3. Potential inventory evidence and expiry warning; expiry itself does not prove a measured exceedance.",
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

## lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad

- inputSha256: `ab345db7ef461b0e7fabb12df6ffab756bd55d58500ffbfa413d38592aa70bf2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 65: downstream cellulose insulation loading",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-1caf7eecb6d46ad9688eff62",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-1caf7eecb6d46ad9688eff62",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose."
  }
 ],
 "actor": {
  "text": "Downstream user of cellulose insulating mixtures containing inorganic ammonium salts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ensure the maximum loading communicated by the supplier is not exceeded.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The point 2 manufacturing exception applies to mixtures exclusively destined for production of insulating articles.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 65 points 1–2. Potential installation planning/evidence use; supplier-specific thickness and density, not a universal numeric maximum.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (context)

```text
c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);
d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen.
Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”. Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is. Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven. Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont.
Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig.
19. Bij wijze van afwijking is punt 15 niet van toepassing op:
a) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;
b) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;
c) voorwerpen binnen de werkingssfeer van:
i) Verordening (EG) nr. 1935/2004;
ii) Richtlijn 2011/65/EU;
iii) Richtlijn 94/62/EG;
iv) Richtlijn 2009/48/EG.
20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht. ◄
▼M27
64. 1,4-Dichloorbenzeen
CAS-nr. 106-46-7
```

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (cited)

```text
EG-nr. 203-400-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 1 gewichtsprocent of meer indien de stof of het mengsel in de handel is gebracht is om te worden gebruikt als of wordt gebruikt als luchtverfrisser of reukverdrijver in toiletten, huizen, kantoren of andere overdekte openbare ruimten.
▼M38
65. Anorganische ammoniumzouten
1. Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3).
Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit.
Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden.
2. Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose.
3. In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing.
4. De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:
a) de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;
b) gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;
c) de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;
d) de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;
e) er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;
f) de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose.
▼M40
66. Bisfenol A
CAS-nr. 80-05-7
EG-nr. 201-245-8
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

## lk-8c5759b1-38da-4ea6-81af-7102d452b20e

- inputSha256: `1fa5cadacb0374b6236778e37a6541ada9094adea5b543dccc0dadcf9777c692`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8c5759b1-38da-4ea6-81af-7102d452b20e",
 "kind": "exception",
 "title": "REACH Annex XVII entry 79: PFHxA construction-textile exclusion",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0e4b6e673b317d4aebb66fb7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De leden 1 en 2 zijn niet van toepassing op:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0e4b6e673b317d4aebb66fb7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "textiel dat als bouwtextiel wordt gebruikt."
  }
 ],
 "actor": {
  "text": "Suppliers and users assessing PFHxA entry 79 points 1–2.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Exclude textile used as construction textile from these two specific restrictions.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Textile actually used as construction textile.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 79 point 3(d). Does not exempt other PFAS restrictions, other applications, or general chemical-safety obligations. Verify classification and intended use.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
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

### eu-reach-regulation-1907-2006 p-0e4b6e673b317d4aebb66fb7 (cited)

```text
▼M78
79. Undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen:
a) met een lineaire of vertakte perfluoropentylgroep met de formule C5F11-, die rechtstreeks met een ander koolstofatoom verbonden is, als een van de structurele elementen, of
b) met een lineaire of vertakte perfluorhexylgroep met de formule C6F13-.
De volgende stoffen zijn van deze omschrijving uitgesloten:
a) C6F14;
b) C6F13-C(=O)OH, C6F13-C(=O)O-X′ or C6F13-CF2-X′ (waarbij X′ = eender welke groep, met inbegrip van zouten);
c) alle stoffen met een perfluoralkylgroep met de formule C6F13-, die rechtstreeks met een zuurstofatoom in een van de niet-eindstandige koolstofatomen zijn verbonden.
1. Mogen vanaf 10 oktober 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in:
a) textiel, leder, bont en huiden in kledingstukken en -accessoires voor het grote publiek;
b) schoeisel voor het grote publiek;
c) papier en karton dat wordt gebruikt als met levensmiddelen in contact komend materiaal, binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004;
d) mengsels voor het grote publiek;
e) cosmetische producten zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009.
2. Mogen vanaf 10 oktober 2027 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in textiel, leder, bont en huiden, met uitzondering van kleding en aanverwante accessoires als bedoeld in lid 1, voor het grote publiek.
3. De leden 1 en 2 zijn niet van toepassing op:
a) persoonlijke beschermingsmiddelen die bedoeld zijn om gebruikers te beschermen tegen risico’s die binnen het toepassingsgebied van risicocategorie III, punten a), c) tot en met f), h) en l), van bijlage I bij Verordening (EU) 2016/425 vallen;
b) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
c) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/746 vallen;
d) textiel dat als bouwtextiel wordt gebruikt.
```

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (context)

```text
4. Mogen vanaf 10 april 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, in:
a) brandblusschuim en brandbestrijdingsschuimconcentraten voor opleiding en voor tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
b) brandblusschuim en brandbestrijdingsschuimconcentraten voor openbare brandweerdiensten, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU van het Europees Parlement en de Raad (*31) vallen en zij het schuim en de uitrusting uitsluitend voor dat doel gebruiken.
5. Mogen vanaf 10 oktober 2029 niet in de handel worden gebracht of worden gebruikt in brandblusschuim en brandbestrijdingsschuimconcentraten voor de burgerluchtvaart (met inbegrip van burgerluchthavens) in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA verwante stoffen.
6. De leden 1, 2, 4 en 5 zijn niet van toepassing op stoffen met een perfluoralkylgroep met de formule C6F13- die rechtstreeks met een zwavelatoom is verbonden, die verboden zijn in bijlage I bij Verordening (EU) 2019/1021 van het Europees Parlement en de Raad (*32).
7. In afwijking van lid 1 is dat lid niet van toepassing op voorwerpen en mengsels die vóór 10 oktober 2026 in de handel zijn gebracht.
8. In afwijking van lid 2 is dat lid niet van toepassing op voorwerpen die vóór 10 oktober 2027 in de handel zijn gebracht.
9. Voor de toepassing van deze vermelding zijn aan PFHxA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in PFHxA.
▼M81
80. N,N-Dimethylaceetamide (DMAC)
CAS-nr. 127-19-5
EG-nr. 204-826-4
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels.
81. 1-ethylpyrrolidine-2-on (NEP)
CAS-nr. 2687-91-4
EG-nr. 220-250-6
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 4,0 mg/m3 voor langetermijnblootstelling via inademing en 2,4 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

## lk-d2809d90-b58f-4ba2-93de-0c2875f7a850

- inputSha256: `622c92d945f6b2b1a353ea4351b57ff7600f979494ab58940aa83c5eee4cc040`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d2809d90-b58f-4ba2-93de-0c2875f7a850",
 "kind": "threshold",
 "title": "REACH Annex XVII entry 65: cellulose insulation ammonia emission",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-1caf7eecb6d46ad9688eff62",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-1caf7eecb6d46ad9688eff62",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-1caf7eecb6d46ad9688eff62",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;"
  }
 ],
 "actor": {
  "text": "Suppliers and users of inorganic ammonium salts in cellulose insulating mixtures or articles.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not market or use within the stated scope unless the ammonia emission criterion is met.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Use the point 4 test conditions.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "After 14 July 2018 (subject to point 3 national transition).",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Less than 3 ppm by volume.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Test lasts at least 14 days.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The limit must not be reached or exceeded at any measurement.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Entry 65 points 1–4. Point 2 manufacturing exception, point 3 national transition and full modified CEN/TS 16516 method must be assessed; this is a product emission test, not a workplace exposure limit.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (context)

```text
c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);
d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen.
Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”. Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is. Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven. Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont.
Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig.
19. Bij wijze van afwijking is punt 15 niet van toepassing op:
a) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;
b) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;
c) voorwerpen binnen de werkingssfeer van:
i) Verordening (EG) nr. 1935/2004;
ii) Richtlijn 2011/65/EU;
iii) Richtlijn 94/62/EG;
iv) Richtlijn 2009/48/EG.
20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht. ◄
▼M27
64. 1,4-Dichloorbenzeen
CAS-nr. 106-46-7
```

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (cited)

```text
EG-nr. 203-400-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 1 gewichtsprocent of meer indien de stof of het mengsel in de handel is gebracht is om te worden gebruikt als of wordt gebruikt als luchtverfrisser of reukverdrijver in toiletten, huizen, kantoren of andere overdekte openbare ruimten.
▼M38
65. Anorganische ammoniumzouten
1. Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3).
Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit.
Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden.
2. Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose.
3. In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing.
4. De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:
a) de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;
b) gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;
c) de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;
d) de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;
e) er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;
f) de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose.
▼M40
66. Bisfenol A
CAS-nr. 80-05-7
EG-nr. 201-245-8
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

