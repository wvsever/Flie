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
  "seconds": 52.0,
  "detail": "run by the remote factory executor at 7a6241cdaf13a2ad01d65254ddb75924d60009f4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 7a6241cdaf13a2ad01d65254ddb75924d60009f4"
 }
]
```

## lk-5686ab17-d190-4e42-a335-0be939870caf

- inputSha256: `2e7c6d9e8b3099622959c63095a7f44809b57de228e8e395a3765157767a56b6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5686ab17-d190-4e42-a335-0be939870caf",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 82: PFAS foam general restriction and portable equipment transitions",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4427e67485e037aa0792851",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4427e67485e037aa0792851",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4427e67485e037aa0792851",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-b196152b124e0262551535e7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tot en met 31 december 2030 in draagbare blustoestellen;"
  }
 ],
 "actor": {
  "text": "Suppliers and users of covered PFAS firefighting foam.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Observe the general marketing/use restriction and distinct transitional periods.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Marketing derogation for portable extinguishers through 23 October 2026; alcohol-resistant portable foam through 23 April 2027.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Use derogation in portable extinguishers through 31 December 2030.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "General date 23 October 2030.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Sum of all PFAS at least 1 mg/L.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 82 points 1–6. See Regulation (EU) 2025/1988, https://eur-lex.europa.eu/eli/reg/2025/1988/oj and corrigenda. Other PFAS exclusions, residual contamination derogation, early deadlines and sector derogations need separate treatment. The archived wording lacks a space in 'van1'; quotation retains it. Do not interpret as a universal deadline or permission.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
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

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (cited)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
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

## lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d

- inputSha256: `0b903f400f7f4d48de37b716973a865e5f58448b3ad3ec6b11e785680e172ba6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 82: PFAS foam waste and unused stock labelling",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-b196152b124e0262551535e7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt."
  }
 ],
 "actor": {
  "text": "Users of PFAS-containing firefighting foam.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Label unused foam stock and PFAS-containing waste including wastewater from use, in accordance with point 10.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Covered stock or waste from foam use.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "From 23 October 2026.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Sum of all PFAS at least 1 mg/L.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 82 point 9. Resolve point 10 wording and language requirement, current corrigenda and separate waste treatment rules; no claim that labelling alone permits use or disposal. See https://eur-lex.europa.eu/eli/reg/2025/1988/oj.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (context)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited)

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

## lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c

- inputSha256: `661440f209b053cc2d50956ea0b96f7acb0e1a6931417de4d63ba6601d7db7af`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 71: NMP worker-exposure risk management",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e8f7c5027fe3de318d2941c2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e8f7c5027fe3de318d2941c2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels."
  }
 ],
 "actor": {
  "text": "NMP manufacturers and downstream users.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Implement suitable risk management measures and operational conditions ensuring worker exposure below the point 1 DNELs.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "NMP as such or in mixtures at concentrations at least 0.3%.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Specific cable-coating use transition from 9 May 2024.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "After 9 May 2020.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Entry 71 points 2–3. Verify current DNEL values and product SDS and national worker exposure requirements; no universal solvent ban.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (context)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (cited)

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

## lk-02184638-04e6-420b-9169-c16ce20bef39

- inputSha256: `c77b2a15556ae2fdfddda8055118ac21bdd441522a7853441b7f60408465c44d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-02184638-04e6-420b-9169-c16ce20bef39",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 65: cellulose insulation supplier loading information",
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
   "quote": "Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit."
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
  "text": "Supplier of a cellulose insulation mixture containing inorganic ammonium salts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Tell the recipient or consumer the maximum permitted loading expressed as thickness and density.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Point 1 does not apply to mixtures exclusively intended for manufacture of cellulose insulating articles or their use in such manufacture.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 65 points 1–2. Relevant to product documentation and supplier evidence; verify the applicable product and test report.",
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

## lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc

- inputSha256: `dbf47b221386b9e3fc55f2c4131b2da877826c045584ebc4c66cbc356abadad7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 74: diisocyanate training records and renewal",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5c7a6b0b5a2585121cf54f8d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5c7a6b0b5a2585121cf54f8d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De opleiding wordt ten minste om de vijf jaar vernieuwd."
  }
 ],
 "actor": {
  "text": "Employer or self-employed person subject to entry 74 training requirements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Document successful completion of the training in points 4 and 5.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Renew training at least every five years.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Entry 74 point 8. Link to point 1 training trigger and appropriate training tier. Supports evidence and reminder workflows without automatic job blocking.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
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

### eu-reach-regulation-1907-2006 p-5c7a6b0b5a2585121cf54f8d (cited)

```text
— specifieke nationale codesystemen (indien van toepassing);
— veiligheid door gedrag;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
b) opleiding op een middelhoog niveau, met inbegrip van onlineopleiding, over:
— aanvullende gedragsgerelateerde aspecten;
— onderhoud;
— veranderingsmanagement;
— evaluatie van bestaande veiligheidsvoorschriften;
— het verband tussen de gekozen toepassing en de risico’s;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
c) opleiding op een hoger niveau, met inbegrip van onlineopleiding, over:
— alle benodigde aanvullende certificering voor de behandelde specifieke toepassingen;
— spuiten buiten een spuitcabine;
— open hantering van hete of warme formuleringen (> 45 °C);
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid.
6. De opleiding moet voldoen aan de eisen van de lidstaat waar de industriële of beroepsmatige gebruiker(s) actief is/zijn. De lidstaten mogen hun eigen nationale voorschriften betreffende het gebruik van de stoffen of mengsels toepassen of blijven toepassen mits aan de in de punten 4 en 5 vastgestelde minimumvoorschriften wordt voldaan.
7. De in punt 2, onder b), genoemde leverancier zorgt ervoor dat de ontvangers opleidingsmateriaal en cursussen overeenkomstig de punten 4 en 5 krijgen in een officiële taal van de lidstaat waar de stof(fen) of het/de mengsel(s) worden geleverd. De opleiding is afgestemd op de specifieke kenmerken van de geleverde producten, waaronder de samenstelling, de verpakking en het ontwerp daarvan.
8. Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd. De opleiding wordt ten minste om de vijf jaar vernieuwd.
9. De lidstaten nemen in hun verslagen uit hoofde van artikel 117, lid 1, de volgende informatie op:
a) alle eventueel door hen gestelde opleidingseisen en andere risicobeheersmaatregelen in verband met het industrieel en beroepsmatig gebruik van diisocyanaten waarin de nationale wetgeving voorziet;
```

### eu-reach-regulation-1907-2006 p-47766ef72cf4b5a7667e94d4 (context)

```text
b) het jaarlijkse aantal gemelde en erkende, aan diisocyanaten gerelateerde gevallen van beroepsastma en van beroepsaandoeningen van de luchtwegen en de huid;
c) de nationale grenzen voor beroepsmatige blootstelling voor diisocyanaten, in voorkomend geval;
d) informatie over handhavingsactiviteiten met betrekking tot deze beperking.
10. Deze beperking geldt onverminderd andere wetgeving van de Unie inzake de bescherming van de veiligheid en de gezondheid van werknemers op de werkplek.
▼M60
75.
Stoffen die:
a) in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn ingedeeld:
— als kankerverwekkende stof, categorie 1A, 1B of 2, of mutageen voor geslachtscellen, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als voor de voortplanting giftig, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als huidallergeen van categorie 1, 1A of 1B;
— als bijtend voor de huid categorie 1, 1A, 1B of 1C, of irriterend voor de huid, categorie 2;
— wegens ernstig oogletsel, categorie 1 of irriterend voor de ogen, categorie 2, en/of
b) in bijlage II bij Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*22) zijn opgenomen, en/of
c) met een voorwaarde in ten minste een van de kolommen g, h en i van de tabel in bijlage IV bij Verordening (EG) nr. 1223/2009 zijn opgenomen, en/of
d) in aanhangsel 13 bij deze bijlage zijn genoemd.
De aanvullende voorschriften in de punten 7 en 8 van kolom 2 van deze vermelding zijn van toepassing op alle voor tatoeagedoeleinden te gebruiken mengsels, ongeacht of zij een stof bevatten die onder a) tot en met d) van deze vermelding valt.
1. Mogen niet in de handel worden gebracht in mengsels voor tatoeagedoeleinden, en mengsels die dergelijke stoffen bevatten, mogen niet voor tatoeagedoeleinden worden gebruikt na 4 januari 2022 indien de stof(fen) in kwestie aanwezig is(zijn) of indien de volgende omstandigheden zich voordoen:
a) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als kankerverwekkende stof van categorie 1A, 1B of 2, of als voor geslachtscellen mutagene stof van categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,00005 gewichtspercent;
b) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als giftig voor de voortplanting, categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,001 gewichtspercent;
```

