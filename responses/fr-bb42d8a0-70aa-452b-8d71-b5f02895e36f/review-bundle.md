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
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.6,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 }
]
```

## lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b

- inputSha256: `b1f1f0ee91afd9618d51e9e6ea5d5220005f96592f280ad487bf4e24404a09cb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 63: lead in PVC articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6de48dc9d3b098cf20105cfc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6de48dc9d3b098cf20105cfc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Punt 15 is van toepassing met ingang van 29 november 2024."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6de48dc9d3b098cf20105cfc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten."
  }
 ],
 "actor": {
  "text": "Suppliers and users of lead in covered PVC articles.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply point 15 restriction to placing on the market or use of lead in covered PVC articles at or above the specified concentration.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Articles made from vinyl chloride polymers or copolymers.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Historical recovered flexible PVC derogation through 28 May 2025.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "From 29 November 2024.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 0.1% lead by weight of PVC material.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 63 points 15–17. Read points 18–20 for rigid recovered PVC, other exceptions and legacy articles. Distinguish the separate cadmium restriction in entry 23.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context)

```text
h. de punten van pennen en potloden;
i. religieuze artikelen;
j. draagbare zinkkoolstofbatterijen en knoopcelbatterijen;
k. artikelen binnen de werkingssfeer van:
i) Richtlijn 94/62/EG;
ii) Verordening (EG) nr. 1935/2004;
iii) Richtlijn 2009/48/EG van het Europees Parlement en de Raad (*15);
iv) Richtlijn 2011/65/EU van het Europees Parlement en de Raad (*16).
9. De Commissie evalueert uiterlijk op 1 juli 2019 punten 7 en 8 e), f), i) en j) van deze vermelding opnieuw in het licht van nieuwe wetenschappelijke gegevens, met inbegrip van de beschikbaarheid van alternatieven en de migratie van lood van de in artikel 7 bedoelde artikelen en de voorschriften betreffende de duurzaamheid van coating, en past deze vermelding dienovereenkomstig aan, indien nodig.
10. Bij wijze van uitzondering is punt 7 niet van toepassing op artikelen die voor de eerste maal in de handel worden gebracht vóór 1 juni 2016. ◄ ►M63
11. Na 15 februari 2023 is het in watergebieden of op 100 meter of minder van watergebieden verwijderd verboden om:
a) hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent af te vuren;
b) tijdens het schieten in watergebieden of als onderdeel van het gaan schieten in watergebieden dergelijke hagel bij zich te hebben.
Voor de toepassing van de eerste alinea geldt dat:
a) onder “op 100 meter of minder van watergebieden verwijderd” wordt verstaan: op een afstand van maximaal 100 meter van een willekeurig punt aan de buitengrens van een watergebied;
b) onder “schieten in watergebied” wordt verstaan: een schietactiviteit in watergebieden of op 100 meter of minder van watergebieden verwijderd;
c) indien een persoon in watergebieden of op 100 meter of minder van watergebieden verwijderd tijdens het schieten of als onderdeel van het gaan schieten wordt aangetroffen met hagel bij zich, wordt die schietactiviteit gezien als schieten in watergebied, tenzij die persoon kan aantonen dat het om andere soort schietactiviteit gaat.
De in de eerste alinea neergelegde beperking is niet van toepassing in een lidstaat indien die lidstaat de Commissie overeenkomstig lid 12 in kennis stelt van zijn voornemen om van de bij dat lid toegestane optie gebruik te maken.
12. Indien in totaal minstens 20 % van het grondgebied van een lidstaat, exclusief de territoriale wateren, watergebieden zijn, kan die lidstaat, in plaats van de in de eerste alinea van lid 11 neergelegde beperking, vanaf 15 februari 2024 de volgende handelingen verbieden:
a) het in de handel brengen van hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent;
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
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

## lk-47134f61-ecf3-4f82-97c0-7e12309605a3

- inputSha256: `38c2540a914d0735bb7f411ff2479a2a31d8c6d6510c520b60bb04e06af8140c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-47134f61-ecf3-4f82-97c0-7e12309605a3",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 63: recovered PVC traceability evidence",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e7fea338050d01d6074f7c96",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e7fea338050d01d6074f7c96",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont."
  }
 ],
 "actor": {
  "text": "Suppliers of articles containing recovered rigid PVC.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Submit evidence substantiating recovery claims to national enforcement authorities upon request.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Claims for imported articles require an independent third-party certificate demonstrating traceability and recycled content equivalently.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Claims about recovered PVC content.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 63 point 18. Imported article recovery claims require an independent third-party certificate as specified in evidence e2. For EU-produced articles read the separate EN 15343:2007 or equivalent recognized standards wording. Supports procurement documentation; not a universal contractor certification duty.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (context)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited)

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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context)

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

## lk-93cd9fdc-3c88-4194-94a9-49968c8e5098

- inputSha256: `73ccd69b5729e2435e141dc951c1add59c864b9a2d6eaeaa39d122f197e5bb5b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-93cd9fdc-3c88-4194-94a9-49968c8e5098",
 "kind": "exception",
 "title": "REACH Annex XVII entry 63: recovered rigid PVC construction derogation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6de48dc9d3b098cf20105cfc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6de48dc9d3b098cf20105cfc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e7fea338050d01d6074f7c96",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken"
  }
 ],
 "actor": {
  "text": "Suppliers and users assessing point 15 for eligible articles containing recovered rigid PVC.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Apply the limited point 18 derogation only to eligible article categories meeting all applicable conditions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Examples include specified external profiles and sheets or profiles and sheets in hidden or hollow spaces.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Through 28 May 2033.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Lead concentration strictly below 1.5% by weight of recovered rigid PVC.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 63 point 18. Full categories (a)–(f), accessibility, enclosure, outer surface and pipe-layer criteria must be assessed separately; drinking-water pipes and fittings are excluded from relevant categories. No general recycled PVC exemption.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context)

```text
h. de punten van pennen en potloden;
i. religieuze artikelen;
j. draagbare zinkkoolstofbatterijen en knoopcelbatterijen;
k. artikelen binnen de werkingssfeer van:
i) Richtlijn 94/62/EG;
ii) Verordening (EG) nr. 1935/2004;
iii) Richtlijn 2009/48/EG van het Europees Parlement en de Raad (*15);
iv) Richtlijn 2011/65/EU van het Europees Parlement en de Raad (*16).
9. De Commissie evalueert uiterlijk op 1 juli 2019 punten 7 en 8 e), f), i) en j) van deze vermelding opnieuw in het licht van nieuwe wetenschappelijke gegevens, met inbegrip van de beschikbaarheid van alternatieven en de migratie van lood van de in artikel 7 bedoelde artikelen en de voorschriften betreffende de duurzaamheid van coating, en past deze vermelding dienovereenkomstig aan, indien nodig.
10. Bij wijze van uitzondering is punt 7 niet van toepassing op artikelen die voor de eerste maal in de handel worden gebracht vóór 1 juni 2016. ◄ ►M63
11. Na 15 februari 2023 is het in watergebieden of op 100 meter of minder van watergebieden verwijderd verboden om:
a) hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent af te vuren;
b) tijdens het schieten in watergebieden of als onderdeel van het gaan schieten in watergebieden dergelijke hagel bij zich te hebben.
Voor de toepassing van de eerste alinea geldt dat:
a) onder “op 100 meter of minder van watergebieden verwijderd” wordt verstaan: op een afstand van maximaal 100 meter van een willekeurig punt aan de buitengrens van een watergebied;
b) onder “schieten in watergebied” wordt verstaan: een schietactiviteit in watergebieden of op 100 meter of minder van watergebieden verwijderd;
c) indien een persoon in watergebieden of op 100 meter of minder van watergebieden verwijderd tijdens het schieten of als onderdeel van het gaan schieten wordt aangetroffen met hagel bij zich, wordt die schietactiviteit gezien als schieten in watergebied, tenzij die persoon kan aantonen dat het om andere soort schietactiviteit gaat.
De in de eerste alinea neergelegde beperking is niet van toepassing in een lidstaat indien die lidstaat de Commissie overeenkomstig lid 12 in kennis stelt van zijn voornemen om van de bij dat lid toegestane optie gebruik te maken.
12. Indien in totaal minstens 20 % van het grondgebied van een lidstaat, exclusief de territoriale wateren, watergebieden zijn, kan die lidstaat, in plaats van de in de eerste alinea van lid 11 neergelegde beperking, vanaf 15 februari 2024 de volgende handelingen verbieden:
a) het in de handel brengen van hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent;
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context)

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

## lk-39007810-0ec8-49e0-8d74-79bdc1754754

- inputSha256: `f8183f9f18c95dacdcab0bfcef0d48d03f9d7b64483899c91a99ec26162166a7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-39007810-0ec8-49e0-8d74-79bdc1754754",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 63: recovered rigid PVC lead marking",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e7fea338050d01d6074f7c96",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e7fea338050d01d6074f7c96",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht."
  }
 ],
 "actor": {
  "text": "Suppliers of covered PVC articles containing recovered rigid PVC.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the prescribed visible, legible and indelible lead marking.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Lead content at least 0.1% by weight of PVC material.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Apply marking to packaging where the article's nature prevents marking on the article.",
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
  "Entry 63 point 18. Read exact prescribed Dutch label in the archived text and applicable language requirements. Marking does not itself establish permission under point 18.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (context)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited)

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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context)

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

## lk-a6570a3b-f524-4bdb-986e-df85724117b2

- inputSha256: `13c40de42b2a08ccde7070bf651983685277027f4fa2aecb1df682a6ec77063b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a6570a3b-f524-4bdb-986e-df85724117b2",
 "kind": "exception",
 "title": "REACH Annex XVII entry 77: construction-envelope formaldehyde derogation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;"
  }
 ],
 "actor": {
  "text": "Supplier assessing entry 77 point 1 applicability.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Distinguish the specific exterior-envelope exception and the separate qualified industrial or professional-use exception.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Exterior-envelope use must be exclusively outside building envelope and vapour barrier with no release into indoor air.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Industrial or professional-only articles do not qualify for that exception if foreseeable use exposes the general public.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 77 point 1(c)–(d) exceptions. No blanket exemption for construction materials or contractors. Verify intended installation and actual release conditions, and other applicable rules.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-a0f963365c88c55c17502809 (context)

```text
b) een uniek referentienummer voor identificatie van de partij;
c) de lijst van ingrediënten overeenkomstig de nomenclatuur die is vastgesteld in de woordenlijst van gemeenschappelijke benamingen van ingrediënten overeenkomstig artikel 33 van Verordening (EG) nr. 1223/2009, of, bij ontbreken van een gemeenschappelijke benaming, de IUPAC-benaming. Bij ontbreken van een gemeenschappelijke benaming van ingrediënten of IUPAC-benaming, het CAS- en EG-nummer. De ingrediënten worden vermeld in afnemende volgorde van gewicht of volume van de ingrediënten op het moment van de samenstelling. Onder “ingrediënt” wordt verstaan elke stof die tijdens het samenstellen van het mengsel voor tatoeagedoeleinden wordt toegevoegd en daarin aanwezig is. Onzuiverheden worden niet als ingrediënten beschouwd. Indien de naam van een stof die als ingrediënt in de zin van deze vermelding wordt gebruikt, reeds overeenkomstig Verordening (EG) nr. 1272/2008 op het etiket moet worden vermeld, hoeft die ingrediënt niet overeenkomstig deze verordening te worden vermeld; ►C11
d) de aanvullende vermelding “pH-regelaar” voor stoffen die vallen onder lid 1, onder d), i); ◄
e) de vermelding “Bevat nikkel. Kan allergische reacties veroorzaken.” als het mengsel nikkel bevat onder de in aanhangsel 13 vermelde concentratiegrens;
f) de vermelding “Bevat zeswaardig chroom (VI). Kan allergische reacties veroorzaken.” als het mengsel chroom (VI) bevat onder de in aanhangsel 13 vermelde concentratiegrens;
g) veiligheidsvoorschriften voor het gebruik, voor zover deze niet reeds overeenkomstig Verordening (EG) nr. 1272/2008 op het etiket moeten worden vermeld.
De informatie moet duidelijk zichtbaar, gemakkelijk leesbaar en onuitwisbaar zijn aangebracht.
De informatie wordt vermeld in de officiële taal of talen van de lidstaat of -staten waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat of -staten anders is bepaald.
Indien er op de verpakking niet genoeg ruimte is voor de in de eerste alinea bedoelde informatie, wordt die informatie, behalve voor wat punt a) betreft, opgenomen in de gebruiksaanwijzing.
De persoon die het mengsel toedient, verstrekt de gegevens die overeenkomstig dit punt op de verpakking of in de gebruiksaanwijzing zijn vermeld aan de persoon die de procedure ondergaat voordat het mengsel voor tatoeagedoeleinden wordt gebruikt.
8. Mengsels zonder de tekst “Mengsel voor gebruik in tatoeages of permanente make-up” mogen niet voor tatoeagedoeleinden worden gebruikt.
9. Deze vermelding is niet van toepassing op stoffen die gassen zijn bij een temperatuur van 20 °C en druk van 101,3 kPa, of die een dampspanning genereren van meer dan 300 kPa bij een temperatuur van 50 °C, met uitzondering van formaldehyde (CAS-nr. 50-00-0, EG-nr. 200-001-8).
10. Deze vermelding is niet van toepassing op het in de handel brengen of het gebruiken van mengsels voor tatoeagedoeleinden die uitsluitend als medisch hulpmiddel of toebehoren van een medisch hulpmiddel in de zin van Verordening (EU) 2017/745 in de handel wordt gebracht of gebruikt. Wanneer een mengsel niet uitsluitend als medisch hulpmiddel of toebehoren van een medisch hulpmiddel in de handel is gebracht of kan worden gebruikt, zijn de voorschriften van Verordening (EU) 2017/745 en de voorschriften van deze verordening cumulatief van toepassing.
▼M67
76.
N,N-dimethylformamide
CAS-nr. 68-12-2
EG-nr. 200-679-5
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 12 december 2023 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 6 mg/m3 voor blootstelling via inademing en 1,1 mg/kg/dag voor blootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 12 december 2023 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (cited)

```text
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 12 december 2024 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij de rechtstreekse aanbrenging of de overbrenging van polyurethaancoating op textiel en papier of bij de productie van polyurethaanmembranen, en met ingang van 12 december 2025 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij het droog- en natspinnen van synthetische vezels.
▼M74
77. Formaldehyde
CAS-nr. 50-00-0
EG-nr. 200-001-8
en formaldehydeafgevende stoffen
1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:
a) 0,062 mg/m3 voor meubels en voorwerpen op houtbasis;
b) 0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis.
De eerste alinea is niet van toepassing op:
a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;
b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;
c) voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;
d) voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;
e) voorwerpen waarvoor de beperking van vermelding 72 geldt;
f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;
g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;
i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;
j) tweedehandsartikelen.
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (context)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

## lk-54064f41-fc07-42bf-846c-e504093c493b

- inputSha256: `e2ffdff66fe2bf05e6235c6d5678c7be5cc6d4d3c97a04dfd7003a1355e20c28`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-54064f41-fc07-42bf-846c-e504093c493b",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 77: formaldehyde emission limits for articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "0,062 mg/m3 voor meubels en voorwerpen op houtbasis;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis."
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De eerste alinea is niet van toepassing op:"
  },
  {
   "id": "e5",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;"
  },
  {
   "id": "e6",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c835b1fff3ba2f0aa2765241",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;"
  }
 ],
 "actor": {
  "text": "Supplier placing covered articles on the market.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the emission concentration limits under Appendix 14 test conditions, subject to point 1 exceptions.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Point 1 lists exceptions, among them articles in construction works used only outside the building envelope and vapour barrier that release no formaldehyde into indoor air.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  },
  {
   "text": "Articles intended only for industrial or professional use are excepted unless the formaldehyde they release leads to exposure of the general public under foreseeable conditions.",
   "evidenceIds": [
    "e4",
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "After 6 August 2026.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Above 0.062 mg/m3 for furniture and wood-based articles.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Above 0.080 mg/m3 for other articles.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Entry 77 point 1. Not a general occupational exposure limit or a site indoor-air standard. Only two of the point 1 exceptions are listed here; read the full list. Verify article scope and test evidence.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-a0f963365c88c55c17502809 (context)

```text
b) een uniek referentienummer voor identificatie van de partij;
c) de lijst van ingrediënten overeenkomstig de nomenclatuur die is vastgesteld in de woordenlijst van gemeenschappelijke benamingen van ingrediënten overeenkomstig artikel 33 van Verordening (EG) nr. 1223/2009, of, bij ontbreken van een gemeenschappelijke benaming, de IUPAC-benaming. Bij ontbreken van een gemeenschappelijke benaming van ingrediënten of IUPAC-benaming, het CAS- en EG-nummer. De ingrediënten worden vermeld in afnemende volgorde van gewicht of volume van de ingrediënten op het moment van de samenstelling. Onder “ingrediënt” wordt verstaan elke stof die tijdens het samenstellen van het mengsel voor tatoeagedoeleinden wordt toegevoegd en daarin aanwezig is. Onzuiverheden worden niet als ingrediënten beschouwd. Indien de naam van een stof die als ingrediënt in de zin van deze vermelding wordt gebruikt, reeds overeenkomstig Verordening (EG) nr. 1272/2008 op het etiket moet worden vermeld, hoeft die ingrediënt niet overeenkomstig deze verordening te worden vermeld; ►C11
d) de aanvullende vermelding “pH-regelaar” voor stoffen die vallen onder lid 1, onder d), i); ◄
e) de vermelding “Bevat nikkel. Kan allergische reacties veroorzaken.” als het mengsel nikkel bevat onder de in aanhangsel 13 vermelde concentratiegrens;
f) de vermelding “Bevat zeswaardig chroom (VI). Kan allergische reacties veroorzaken.” als het mengsel chroom (VI) bevat onder de in aanhangsel 13 vermelde concentratiegrens;
g) veiligheidsvoorschriften voor het gebruik, voor zover deze niet reeds overeenkomstig Verordening (EG) nr. 1272/2008 op het etiket moeten worden vermeld.
De informatie moet duidelijk zichtbaar, gemakkelijk leesbaar en onuitwisbaar zijn aangebracht.
De informatie wordt vermeld in de officiële taal of talen van de lidstaat of -staten waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat of -staten anders is bepaald.
Indien er op de verpakking niet genoeg ruimte is voor de in de eerste alinea bedoelde informatie, wordt die informatie, behalve voor wat punt a) betreft, opgenomen in de gebruiksaanwijzing.
De persoon die het mengsel toedient, verstrekt de gegevens die overeenkomstig dit punt op de verpakking of in de gebruiksaanwijzing zijn vermeld aan de persoon die de procedure ondergaat voordat het mengsel voor tatoeagedoeleinden wordt gebruikt.
8. Mengsels zonder de tekst “Mengsel voor gebruik in tatoeages of permanente make-up” mogen niet voor tatoeagedoeleinden worden gebruikt.
9. Deze vermelding is niet van toepassing op stoffen die gassen zijn bij een temperatuur van 20 °C en druk van 101,3 kPa, of die een dampspanning genereren van meer dan 300 kPa bij een temperatuur van 50 °C, met uitzondering van formaldehyde (CAS-nr. 50-00-0, EG-nr. 200-001-8).
10. Deze vermelding is niet van toepassing op het in de handel brengen of het gebruiken van mengsels voor tatoeagedoeleinden die uitsluitend als medisch hulpmiddel of toebehoren van een medisch hulpmiddel in de zin van Verordening (EU) 2017/745 in de handel wordt gebracht of gebruikt. Wanneer een mengsel niet uitsluitend als medisch hulpmiddel of toebehoren van een medisch hulpmiddel in de handel is gebracht of kan worden gebruikt, zijn de voorschriften van Verordening (EU) 2017/745 en de voorschriften van deze verordening cumulatief van toepassing.
▼M67
76.
N,N-dimethylformamide
CAS-nr. 68-12-2
EG-nr. 200-679-5
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 12 december 2023 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 6 mg/m3 voor blootstelling via inademing en 1,1 mg/kg/dag voor blootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 12 december 2023 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (cited)

```text
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 12 december 2024 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij de rechtstreekse aanbrenging of de overbrenging van polyurethaancoating op textiel en papier of bij de productie van polyurethaanmembranen, en met ingang van 12 december 2025 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij het droog- en natspinnen van synthetische vezels.
▼M74
77. Formaldehyde
CAS-nr. 50-00-0
EG-nr. 200-001-8
en formaldehydeafgevende stoffen
1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:
a) 0,062 mg/m3 voor meubels en voorwerpen op houtbasis;
b) 0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis.
De eerste alinea is niet van toepassing op:
a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;
b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;
c) voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;
d) voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;
e) voorwerpen waarvoor de beperking van vermelding 72 geldt;
f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;
g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;
i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;
j) tweedehandsartikelen.
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (context)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

