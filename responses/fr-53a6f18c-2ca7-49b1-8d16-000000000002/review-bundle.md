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
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 8201944c3f02412f482c9042d58f23462b14b42b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.6,
  "detail": "run by the remote factory executor at 8201944c3f02412f482c9042d58f23462b14b42b"
 }
]
```

## lk-19502389-9964-4096-aa79-87a759e5f83c

- inputSha256: `6e0b08b3c92562982928d507eeaf347b42f5577f7ea562ff8a2416970ae08dc5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-19502389-9964-4096-aa79-87a759e5f83c",
 "kind": "obligation",
 "title": "VLAREM II art. 5.2.4.1.9 §§ 5-6: asbestos-containing building material and other suitable asbestos waste may be landfilled without tests at a landfill for non-hazardous waste if stable and non-reactive and not put in cells for biodegradable waste; the receiving landfill or isolated cell accepts only such waste containing no hazardous substances other than bonded asbestos, covers it daily and before each compaction, sprinkles it when unpacked, allows no fibre-releasing work, keeps a plan of where asbestos lies after closure and restricts later use; under § 6 bonded-asbestos building waste may also go to category 1-type landfill parts with relaxed fitting-out conditions, asbestos cement without tests, and in plastic packaging that allows its content to be checked",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;\n2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;\n3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);\n6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-d19519476fa43ea7b7859d92",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-d19519476fa43ea7b7859d92",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-d19519476fa43ea7b7859d92",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;"
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e3e2f212336cc5af7e07b22e",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "2° ze moeten voldoen aan de relevante aanvaardingscriteria;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e69e5ce90cac69c18c5c68d3",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."
  }
 ],
 "actor": {
  "text": "Operator of a landfill accepting asbestos-containing building material (subsection 5.2.4.1 on the acceptance of waste at landfills).",
  "evidenceIds": [
   "e1",
   "e6"
  ]
 },
 "action": {
  "text": "Accept bonded-asbestos building waste only under the listed conditions and manage the landfill or cell so that fibres do not spread.",
  "evidenceIds": [
   "e1",
   "e4",
   "e5",
   "e9",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "The waste is stable, non-reactive hazardous waste with leaching behaviour equivalent to non-hazardous waste acceptance criteria, meets the relevant acceptance criteria and is not placed in cells for biodegradable non-hazardous waste.",
   "evidenceIds": [
    "e2",
    "e11",
    "e3"
   ]
  },
  {
   "text": "The waste contains no hazardous substances other than bonded asbestos; the landfill or a sufficiently isolated cell accepts only asbestos building material and other suitable asbestos waste.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Hazardous waste meeting art. 5.2.4.1.9 may be landfilled at a category 2 landfill (subrubric 2.3.6, b), 6)) only as far as the environmental permit expressly provides, without prejudice to art. 5.2.4.1.2 § 1.",
   "evidenceIds": [
    "e12"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Under § 6, bonded-asbestos building waste may be landfilled in landfills or parts meeting category 1 provisions, with permit-relaxed fitting-out conditions; asbestos cement is acceptable without the tests of art. 5.2.4.1.7 § 3.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  },
  {
   "text": "By way of exception to the ban on landfilling construction plastics at inert-waste landfills, the asbestos waste may be accepted in plastic packaging that allows easy checking of the contents.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "timing": [
  {
   "text": "The area is covered daily and before each compaction; in the end the landfill or cell is covered completely; after closure a plan showing where asbestos waste lies is kept.",
   "evidenceIds": [
    "e4",
    "e10",
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.",
  "These are landfill acceptance and management rules for the landfill operator; they do not themselves impose packaging or transport duties on the contractor delivering the waste, which come from other rules (asbestos removal rules, VLAREMA, ADR) not read here.",
  "§ 6 combines category 1 landfill provisions (with fitting-out and closure conditions, including financial security, that the permit may relax, while category 3 fitting-out conditions must in any case be met) with category 3 acceptance criteria; the exact scheme should be checked in the authentic text.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarem-ii-1995 p-51a84a939bb93ef0be6dd53e (context)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (cited)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (context)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (context)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (context)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

## lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c

- inputSha256: `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c",
 "kind": "threshold",
 "title": "Codex on well-being at work arts. VII.1-20 to VII.1-22: isolation units with patients or animals infected with group 3 or 4 agents use containment measures from annex VII.1-2 column A; laboratories and animal rooms work with a group 2, 3 or 4 agent only in zones of at least containment level 2, 3 or 4 respectively (the highest group for several agents), with at least level 2 where it is uncertain whether pathogens are present; industrial processes using group 2 to 4 agents apply the same principles with annex VII.1-3",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-5ebf4230e5610c2c0e0eaf06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-44781ddc99bef33ea9477538",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"
  }
 ],
 "actor": {
  "text": "Employers running isolation units, laboratories, animal rooms or industrial processes with biological agents.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Match the containment level to the agent group.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "At least level 2 where pathogens may be present but are not deliberately handled.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Group 2, 3 or 4 agent: containment level at least 2, 3 or 4.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-0ecf1865ee92b2d5d6d85987, p-44781ddc99bef33ea9477538, p-5ebf4230e5610c2c0e0eaf06.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Not a typical construction situation; recorded for completeness (for example construction work inside a hospital isolation unit or laboratory may need to respect the operator's containment). Annexes VII.1-2 and VII.1-3 were not read.",
  "Art. VII.1-26 (assigned, no proposition) concerns sharp medical instruments in health care and is not relevant to construction.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (context)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (context)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

## lk-69ff8703-6f35-467e-831f-accd937bb11b

- inputSha256: `49ea35bff308a3d69cf71ac668dbdd0ebe144f8e53b90f0a6f96a4ac1b8399cf`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-69ff8703-6f35-467e-831f-accd937bb11b",
 "kind": "deadline",
 "title": "Surveyor insurance cancellation notice",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-51cb3af4b6e610df2a75dd09",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt."
  }
 ],
 "actor": {
  "text": "Insurance undertaking or surveyor-expert.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify the Federal Council by registered mail before cancellation takes effect and communicate the cancellation date.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At latest fifteen days before cancellation takes effect.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (cited)

```text
Art. 13. � 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie ge�ist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `b7db074843dc6f25f4899ee60a1b262ec185982b0c71bd6f965bc24982d06f9b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0",
 "kind": "deadline",
 "title": "Professional insurance administrative fine procedure decision after prosecution referral",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-64b3d5dff0545d8db522019b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."
  }
 ],
 "actor": {
  "text": "Competent officials under Economic Law Code article XV.60/4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Decide whether to start the administrative fine procedure.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "This is one of the triggers under article 19/2; consult the preceding alternatives.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "If the public prosecutor has made no decision within three months of receiving the infringement report.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition rejected by Fable; no executable rule. Empty claims do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (context)

```text
Art. 19/1. [1 � 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1� de toepassing van de transactieprocedure bedoeld in artikel 19;
2� een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3� een strafrechtelijke vervolging.
� 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 191, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-64b3d5dff0545d8db522019b (cited)

```text
Art. 19/2. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-c2e14b3ace1749ca47ec82f9 (context)

```text
Art. 19/3. [1 Indien het openbaar ministerie afziet van een strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van het Wetboek van strafvordering voor te stellen, bezorgt het een afschrift van de procedurestukken van het aanvullend opsporingsonderzoek aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 193, 002; Inwerkingtreding : 31-03-2024>
```

## lk-84de28ce-e750-4067-979b-662591f31b3c

- inputSha256: `b911992e4bbc44f371d3148789d26f6264b1bbfc273b7ed8e1422feb4baef16b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-84de28ce-e750-4067-979b-662591f31b3c",
 "kind": "obligation",
 "title": "Surveyor service contract council contact information",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-51cb3af4b6e610df2a75dd09",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht."
  }
 ],
 "actor": {
  "text": "Parties preparing a surveyor-expert services agreement.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include contact details for the Federal Council of surveyors-experts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (cited)

```text
Art. 13. � 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie ge�ist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

## lk-889141c4-031c-4b4e-a276-286d1299c1e1

- inputSha256: `8ce9410f26cf30b131fd16f2c83510b1e6261346146f7252890750c50c571597`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-889141c4-031c-4b4e-a276-286d1299c1e1",
 "kind": "obligation",
 "title": "Social Penal Code, articles 19 and 20: legitimation card and proportionate use of inspection powers",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt."
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen."
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-8e32747f3e3f6c9302f61dd5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-8e32747f3e3f6c9302f61dd5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de"
  }
 ],
 "actor": {
  "text": "Social inspectors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Carry their legitimation card and must always show it, and ensure that the means they use are appropriate and necessary for supervising compliance.",
  "evidenceIds": [
   "e1",
   "e2",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "When testing compliance with anti-discrimination legislation under article 42/1, the card need not be shown and the inspectors need not disclose their capacity.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-8e32747f3e3f6c9302f61dd5, p-9e4b5916c26f7e22be69899c).",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "Flie relevance: background for any inspection-support material; no product behaviour follows directly.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (context)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (cited)

```text
Art. 20.Legitimatiebewijs
De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt.
De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen.
De Koning bepaalt het model van dit legitimatiebewijs.
[1 Wanneer de sociaal inspecteurs optreden met het oog op het opsporen en vaststellen van inbreuken op de
antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het
legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1
----------
(1)<W 2018-01-15/02, art. 33, 026; Inwerkingtreding : 01-04-2018>
```

### social-penal-code-2010 p-c992b7342dede5672a63780c (context)

```text
Art. 21.De beoordelingsbevoegdheid van de sociaal inspecteurs
Onverminderd het vorderingsrecht van het openbaar ministerie en van de onderzoeksrechter, bedoeld in de
artikelen 28ter, § 3, en 56, § 2, van het Wetboek van strafvordering, bezitten de sociaal inspecteurs een
beoordelingsbevoegdheid om :
1° inlichtingen en adviezen te verschaffen, met name met betrekking tot de meest doeltreffende middelen voor
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek II van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten, waarop ze toezicht houden;
2° waarschuwingen te geven;
3° de overtreder een termijn te verlenen om zich in regel te stellen;
4° de maatregelen te nemen, bedoeld in de artikelen 23 tot 49;
[1 4°/1 aan de opdrachtgever, de aannemers of de onderaannemers zoals bedoeld in artikel 35/1 van de wet
van 12 april 1965 betreffende de bescherming van het loon der werknemers, een schriftelijke kennisgeving over
te zenden zoals bepaald in artikel 49/1.]1
[2 4°/2 aan de aannemers en opdrachtgevers bedoeld in artikel 35/9 tot 35/11 van de wet van 12 april 1965
betreffende de bescherming van het loon der werknemers, de in artikel 49/2 van dit Wetboek bedoelde
schriftelijke kennisgeving te verrichten.]2
[3 4°/3 aan de hoofdelijk aansprakelijke personen bedoeld in de artikelen 35/6/1 tot 35/6/3 van de wet van 12
april 1965 betreffende de bescherming van het loon der werknemers, de in artikel 49/3 van dit Wetboek
bedoelde schriftelijke kennisgeving te verrichten.]3
```

### social-penal-code-2010 p-7e59cdb8e9dc781b0ef1c2bf (context)

```text
Art. 18. Finaliteitsbeginsel
De sociaal inspecteurs oefenen de in dit hoofdstuk bedoelde bevoegdheden uit met het oog op het toezicht op
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede met het oog op het
toezicht op de naleving van de bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

## lk-98f04a28-a263-43c6-9a57-8a463f6159c2

- inputSha256: `fb4ddaaa3749f970640f037d3b6306a1f6170070ac280624084bb79a0bbbb744`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-98f04a28-a263-43c6-9a57-8a463f6159c2",
 "kind": "deadline",
 "title": "Public procurement, yearly reporting of low-value contracts per supplier (Public Procurement Act of 17 June 2016, art. 165 § 2, from 1 January 2025): by 15 February each year every contracting authority or entity reports to the federal contact point the total value of low-value contracts concluded in the previous year, split per beneficiary enterprise (identified for Belgian enterprises by their enterprise number in the Crossroads Bank for Enterprises) and by works, supplies or services, using the federal electronic form; contracts awarded below EUR 3,000 are excluded and compliance indicators are published per authority",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163"
  },
  {
   "id": "e2",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten."
  },
  {
   "id": "e3",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen."
  },
  {
   "id": "e4",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro."
  },
  {
   "id": "e5",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder."
  },
  {
   "id": "e6",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>"
  },
  {
   "id": "e7",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zij maken hiervoor gebruik van het elektronisch formulier"
  }
 ],
 "actor": {
  "text": "Every contracting authority or entity (aanbesteder) that concluded low-value contracts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Reports the total value of low-value contracts of the previous year, split per beneficiary enterprise and by works, supplies or services, using the federal electronic form.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Compliance indicators are published per authority on an electronic platform.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Contracts with an award amount below EUR 3,000 are not covered.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "By 15 February of each year, for contracts concluded in the previous year; paragraph in force from 1 January 2025.",
   "evidenceIds": [
    "e1",
    "e6"
   ]
  }
 ],
 "quantities": [
  {
   "text": "EUR 3,000 award amount floor.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-81c1ec0e2346e387bee68c82ddccba4a (public-procurement-act-2016). Assigned passages p-4d33ff4369b92fe151669e06.",
  "Source: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (Wet inzake overheidsopdrachten), text updated to 16 February 2026. On 9 December 2026 Justel served this text byte-identical to the archived copy (still 'updated to 16 February 2026', last consolidated amending act 2026-02-10/01). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette.",
  "Encoding: the Justel copy is ISO-8859-1 and the index reads it as UTF-8, so '§', '°' and accented letters appear as '�' in the extracted text. Quotes are exact substrings of the extracted text; where wording with such characters matters, it is given here from the original read as ISO-8859-1.",
  "Art. 165 is in title 4 and covers title 2 and title 3 buyers. The duty is the buyer's; contractors only appear in the data under their enterprise number. Combinations of operators that cannot be split are reported separately (second paragraph, not quoted).",
  "For Flie: no duty for the company; the public buyer's reports may later be compared with the company's own records of small public jobs, which is the office's affair.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### public-procurement-act-2016 p-9bee65ebdc82a292a5ee8ae0 (context)

```text
4� in voorkomend geval, de redenen voor het gebruik van niet-elektronische communicatiemiddelen bij het indienen van offertes;
5� in voorkomend geval, de in artikel 52, � 1, bedoelde passende maatregelen.
Indien de aankondiging van gegunde opdracht, opgesteld overeenkomstig artikel 143 of artikel 160, � 3, de in deze paragraaf vereiste informatie bevat, mogen de aanbestedende entiteiten naar die aankondiging verwijzen.
� 3. De in de paragrafen 1 en 2 bedoelde informatie of de belangrijkste elementen daarvan worden desgevraagd aan het in artikel 163, � 2, bedoelde aanspreekpunt, aan de gemeenschaps- of gewestregeringen of aan de betrokken toezichthoudende instanties bezorgd.
� 4. De aanbesteders documenteren het verloop van alle plaatsingsprocedures, ongeacht of deze al dan niet elektronisch worden verricht. Daartoe zien zij erop toe dat zij voldoende documentatie bijhouden om de besluiten in alle stadia van de plaatsingsprocedures te kunnen motiveren, zoals documentatie over de communicatie met ondernemers en interne beraadslagingen, het opstellen van de opdrachtdocumenten, de eventuele dialoog of onderhandeling, en de selectie en gunning van de opdracht. Deze documentatie wordt ten minste gedurende tien jaar bewaard vanaf de datum van sluiting van de opdracht en in ieder geval tot het einde van de waarborgtermijn, onverminderd het bepaalde in wetten, decreten en ordonnanties inzake archieven.
De onderhavige paragraaf is van toepassing op elke opdracht of raamovereenkomst die onder het toepassingsgebied van titel 2 of 3 valt, ook op de opdrachten waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking. De onderhavige paragraaf is echter niet van toepassing op de in de hoofdstuk 7 van titel 2 of in hoofdstuk 7 van titel 3 bedoelde overheidsopdrachten van beperkte waarde.
Statistische verplichtingen
```

### public-procurement-act-2016 p-4d33ff4369b92fe151669e06 (cited)

```text
Art. 165. � 1. De aanbesteders bezorgen het in artikel 163, � 2, bedoelde aanspreekpunt desgevraagd alle statistische inlichtingen en gegevens die nodig zijn voor het opmaken van statistieken betreffende de overheidsopdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking.
� 2. [1 Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163, � 2, bedoelde aanspreekpunt de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten. De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen. Zij maken hiervoor gebruik van het elektronisch formulier dat met dit oogmerk is ontwikkeld en wordt ter beschikking gesteld door de federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten. De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro.
Indien er meerdere begunstigde ondernemingen zijn ingevolge de tussenkomst van een combinatie van ondernemers en de aanbesteder de totale waarde van de opdracht niet kan opsplitsen per begunstigde onderneming voor de betreffende opdracht, maakt hij hier melding van. Meer bepaald vermeldt de aanbesteder het aantal opdrachten waarvoor het niet mogelijk was de waarde op te splitsen en de totale waarde van deze opdrachten, opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten.
De federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder. De methode om deze indicatoren te ontwikkelen wordt door de Koning bepaald na advies van het Comit� opgericht door artikel 163/1.]1
----------
(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>
Administratieve samenwerking
```

### public-procurement-act-2016 p-27304a211036f3b04282f2a8 (context)

```text
Art. 166. De bevoegde overheden verstrekken, ieder wat hem betreft, de inlichtingen die opgevraagd worden in het kader van het informatiesysteem interne markt, hierna "IMI", ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie, teneinde de informatie uit te wisselen zoals bedoeld in de artikelen 53 tot 55, 67 tot 70, 73, 75, 77 en 84, voor de klassieke sectoren, en in de artikelen 133, 5�, 152 en 153, eerste lid, 3�, gelezen in samenhang met de artikelen 55, 77 en 84, voor de speciale sectoren.
Op vraag van een gemeenschaps- of gewestregering, of van het in artikel 163, � 2, bedoelde aanspreekpunt, verstrekken de aanbesteders de in het eerste lid bedoelde inlichtingen.
TITEL 5. - Slot-, wijzigings-, opheffings- en diverse bepalingen
HOOFDSTUK 1. - Diverse bepalingen
Berekening termijnen
```

## lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0

- inputSha256: `8478ec386220f7ac5ed6ef54b609b625b37e70d1d919de47d2e44f8230efb932`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0",
 "kind": "obligation",
 "title": "Unemployed worker must complete, sign and submit the control card to the payment institution at month end",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-b98241ff51f7bb12884055a5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever."
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-b98241ff51f7bb12884055a5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling."
  }
 ],
 "actor": {
  "text": "The unemployed worker holding a control card (controlekaart).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must state their identity and the month on the control card, complete it according to RVA/ONEM instructions, sign it and hand it to the payment institution.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Identity and month need not be entered if already filled in by the payment institution or the employer.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "Identity and month at the latest on the first effective day of unemployment of the month.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "The card is handed to the payment institution at the earliest at the end of the month.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "The passage does not say whether this card is the C3.2A of temporarily unemployed blue-collar workers or the card of fully unemployed persons; chapter IX implements article 71 of the royal decree, which was not verified, nor electronic control cards.",
  "Worker-side obligation. Flie may at most remind or export internal data; it must not complete or sign control cards for workers.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."
 ]
}
```

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomit� vastgesteld.
```

### unemployment-ministerial-decree-1991 p-b98241ff51f7bb12884055a5 (cited)

```text
Art. 41. <MB 2006-03-05/37, art. 5, � 3, 074; Inwerkingtreding : 15-12-2005> De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever.
De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling.
```

### unemployment-ministerial-decree-1991 p-ad94885eadd790de933548ef (context)

```text
Art. 42. (Opgeheven) <MB 2006-03-05/37, art. 5, � 4, 074; Inwerkingtreding : 15-12-2005>
```

## lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6

- inputSha256: `9a478a4024d23a1e9a70cff0d9f1ad101dae0d5984cb331b0c8d192d184750d6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6",
 "kind": "financial",
 "title": "Programme Act (I) 2006 arts. 113 and 118-120 (Asbestos Fund): monthly flat-rate allowance for asbestos diseases with exposure in Belgium, EUR 10,000 capital for mesothelioma, survivors' capital and funeral costs; appeal within three months (from 1 April 2007)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-39379c05d5e325b280478863",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest."
  },
  {
   "id": "e2",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-6fdc9ccd29811a01a3e27779",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds"
  },
  {
   "id": "e3",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-6fdc9ccd29811a01a3e27779",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mesothelioom;"
  },
  {
   "id": "e4",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-6fdc9ccd29811a01a3e27779",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "asbestose;"
  },
  {
   "id": "e5",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-6fdc9ccd29811a01a3e27779",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "larynxkanker veroorzaakt door asbest;"
  },
  {
   "id": "e6",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-6fdc9ccd29811a01a3e27779",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "longkanker veroorzaakt door asbest;"
  },
  {
   "id": "e7",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-6fdc9ccd29811a01a3e27779",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "eierstokkanker veroorzaakt door asbest."
  },
  {
   "id": "e8",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-e5b33c7758c2bc53eba3362a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De aanvragers moeten het bewijs leveren van de blootstelling in Belgi"
  },
  {
   "id": "e9",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-e5b33c7758c2bc53eba3362a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht."
  },
  {
   "id": "e10",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-03792bb698542c5cca248282",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd."
  },
  {
   "id": "e11",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-03792bb698542c5cca248282",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend."
  },
  {
   "id": "e12",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-03792bb698542c5cca248282",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort."
  },
  {
   "id": "e13",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-03792bb698542c5cca248282",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro"
  },
  {
   "id": "e14",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-03792bb698542c5cca248282",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen"
  },
  {
   "id": "e15",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-dd8e00660d3be5c3fae0beae",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend."
  },
  {
   "id": "e16",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-ffd948d6158d0332701825ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit hoofdstuk treedt in werking op 1 april 2007"
  },
  {
   "id": "e17",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-03792bb698542c5cca248282",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "omgekeerd evenredig met de geleden schade verminderd."
  }
 ],
 "actor": {
  "text": "Fedris, through the Asbestos Fund (Asbestfonds) set up within it, deciding on claims by persons suffering from an asbestos-related disease and their dependants.",
  "evidenceIds": [
   "e1",
   "e2",
   "e9"
  ]
 },
 "action": {
  "text": "Grants compensation for damage from asbestos exposure: a monthly flat-rate allowance (rente) from the first day of the month in which the recognised disease was objectified, a one-off capital of EUR 10,000 in the month after a positive decision for mesothelioma, a capital for dependent survivors and a refund of funeral costs.",
  "evidenceIds": [
   "e1",
   "e10",
   "e12",
   "e13"
  ]
 },
 "conditions": [
  {
   "text": "The person suffers from mesothelioma, asbestosis, another disease designated by royal decree, or (since 1 June 2019 / 19 August 2022) asbestos-caused laryngeal, lung or ovarian cancer.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5",
    "e6",
    "e7"
   ]
  },
  {
   "text": "The applicant proves exposure to the asbestos risk in Belgium; the claim is filed in writing or electronically.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "For the diseases other than mesothelioma the monthly allowance is reduced in inverse proportion to the damage suffered, under criteria set by royal decree.",
   "evidenceIds": [
    "e17"
   ]
  }
 ],
 "timing": [
  {
   "text": "The allowance cannot start earlier than the first day of the fourth month before the month in which the application was filed.",
   "evidenceIds": [
    "e11"
   ]
  },
  {
   "text": "Survivors of a victim who filed no application have six months from the death to apply (deaths after 31 March 2007).",
   "evidenceIds": [
    "e14"
   ]
  },
  {
   "text": "An appeal to the labour court must be filed within three months of notification of the decision, on pain of forfeiture.",
   "evidenceIds": [
    "e15"
   ]
  },
  {
   "text": "The chapter entered into force on 1 April 2007.",
   "evidenceIds": [
    "e16"
   ]
  }
 ],
 "quantities": [
  {
   "text": "EUR 10,000 capital for mesothelioma; funeral costs refunded up to EUR 1,000.00; allowance amounts are set by royal decree (not in this passage).",
   "evidenceIds": [
    "e12",
    "e13"
   ]
  }
 ],
 "limitations": [
  "Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 113 (creation and purpose of the Asbestos Fund), art. 118 (diseases), art. 119 (application and proof of exposure), art. 120 (allowance, capital, survivors, funeral costs, indexation), art. 124 (appeal) and art. 133 (entry into force), all in Title IV, chapter VI.",
  "Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Amendments shown in the consolidated text include the Acts of 11 May 2007, 25 May 2017, 5 May 2019 (in force 1 June 2019), 28 February 2022 and 14 June 2022 (ovarian cancer, in force 19 August 2022) and the royal decree of 23 November 2017 (Fedris).",
  "The monthly allowance amounts and the survivors' capital are fixed by royal decree, which is not archived; the benefits are indexed (art. 120 § 4). Not verified.",
  "The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.",
  "For Flie: this is a benefit paid by Fedris to victims, not an employer payment; relevant for construction companies only as context for asbestos exposure records and worker information. Employer contributions financing the Fund (art. 116) belong to another package.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### programme-act-2006-12-27 p-3f73265bba38a975990ac238 (context)

```text
Art. 112. Artikel 55, tweede lid, van de programmawet van 20 juli 2006 wordt aangevuld als volgt :
" In 2007 zal een transfer zoals bedoeld in de vorige zin ten gunste van de werknemers van de private en publieke sector uitgevoerd worden en 6.717. 000 euro bedragen. "
HOOFDSTUK VI. - Schadeloosstellingfonds voor asbestslachtoffers.
Afdeling 1. - Opdracht en werking van het Asbestfonds.
```

### programme-act-2006-12-27 p-39379c05d5e325b280478863 (cited)

```text
Art. 113.[2 Bij Fedris]2, bedoeld bij de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een " Schadeloosstellingfonds voor asbestslachtoffers " opgericht, hierna " het Asbestfonds " genoemd.
Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest.
[1 Het Asbestfonds kan eveneens, op voorstel van het Beheerscomit� voor de beroepsziekten, [3 preventieprojecten en/of projecten ter begeleiding van de slachtoffers, alsook projecten van academisch onderzoek]3 financieren die verband houden met de asbestproblematiek binnen de grenzen bedoeld in artikel 116, eerste lid, 1�.
Een forfaitair bedrag van [3 ...]3 650 000 euro, voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 1�, 2� en 3�, kan jaarlijks besteed worden aan deze projecten, op voorstel van het Beheerscomit� voor de beroepsziekten[3 ...]3.
[3 Op voorstel van het Beheerscomit� voor de beroepsziekten kan aan deze projecten jaarlijks meer worden besteed dan het in het vierde lid bedoelde bedrag, bij een besluit vastgesteld na overleg in de Ministerraad.]3
Het bedrag voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 3�, is gelijk aan 5 % van het forfaitair bedrag bedoeld in het vierde lid en mag jaarlijks 50 000 euro niet overschrijden. Dit bedrag wordt tot en met 2025 gefinancierd met de financieringsoverschotten die voortkomen uit de reserve van het Asbestfonds dat tot stand werd gebracht door het globaal financieel beheer van het sociaal statuut van de zelfstandigen, bedoeld in artikel 2, eerste lid, van het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Op 1 januari 2019 wordt het forfaitair bedrag van 650 000 euro bedoeld in het vierde lid, gekoppeld aan het spilindexcijfer van kracht tijdens de maand december 2018.
Vanaf 2020 wordt het jaarlijks op 1 januari ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.]1
----------
(1)<W 2017-05-25/04, art. 2, 031; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 225, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 2, 035; Inwerkingtreding : 01-06-2019>
```

### programme-act-2006-12-27 p-62418202d38e9469b65bb537 (context)

```text
Art. 114.� 1. [1 Het Asbestfonds is organiek opgenomen in [2 Fedris]2.
De administratiekosten nodig voor de opdrachten van het Asbestfonds komen ten laste van [3 ditzelfde Fonds]3.]1
� 2. [1 ...]1
----------
(1)<W 2015-07-20/13, art. 40, 024; Inwerkingtreding : 01-01-2015>
(2)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(3)<KB 2024-02-08/08, art. 1, 048; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### programme-act-2006-12-27 p-6fdc9ccd29811a01a3e27779 (cited)

```text
Art. 118.Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds, onder de voorwaarden bepaald bij of krachtens deze wet de personen - alsook de rechthebbenden van deze personen - die getroffen zijn door :
1� mesothelioom;
2� asbestose;
3� andere ziekten bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad en waarvan is bewezen dat ze op een beslissende manier het gevolg zijn van een blootstelling aan asbest.
[1 4� larynxkanker veroorzaakt door asbest;]1
[1 5� longkanker veroorzaakt door asbest;]1
[2 6� eierstokkanker veroorzaakt door asbest.]2
[1 Aangaande de in 4� en 5�, bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten.]1
----------
(1)<W 2019-05-05/07, art. 3, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 2, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-e5b33c7758c2bc53eba3362a (context)

```text
Art. 119.� 1. [1 Fedris]1 doet uitspraak bij toepassing van de bepalingen van deze wet over iedere aanvraag om vergoeding [2 alsmede over iedere aanvraag om herziening van reeds toegekende vergoedingen]2 ingediend door de personen bedoeld in artikel 118. Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht.
[2 De Koning stelt de nadere regels vast volgens dewelke de aanvragen om vergoeding of herziening worden ingediend en onderzocht, alsmede de nadere regels volgens dewelke Fedris de herziening ambtshalve kan uitvoeren.]2
� 2. De aanvragers moeten het bewijs leveren van de blootstelling in Belgi� aan het asbestrisico. Behoudens indien de aanvrager door een mesothelioom getroffen is, moet het bewijs geleverd worden ten aanzien van de criteria van blootstelling aan het asbestrisico of de diagnostische criteria zoals bepaald door [1 Fedris]1.
De Koning kan voor de toepassing van dit hoofdstuk, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van het Beheerscomit�, de in het vorige lid bedoelde criteria bepalen. De blootstellingcriteria kunnen verschillen volgens het type van blootstelling aan het risico.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 30, 041; Inwerkingtreding : 19-03-2022>
Afdeling 4. - De tegemoetkoming van het Asbestfonds.
```

### programme-act-2006-12-27 p-03792bb698542c5cca248282 (context)

```text
Art. 120.� 1. Het Asbestfonds komt tegemoet ten voordele van iedere persoon getroffen door een ziekte die verband houdt met asbest en wiens aanvraag uitmondt op een positieve beslissing.
[2 De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd. De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend.]2
[2 Onder de voorwaarden en volgens de criteria die de Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, wordt de maandelijkse forfaitaire rente voor de in artikel 118, 2�, 3�, [3 4�, 5� en 6�]3, bedoelde ziekten omgekeerd evenredig met de geleden schade verminderd.]2
Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de bedragen, de voorwaarden en de nadere regels voor de toekenning en de betaling van deze rente.
[1 Het Asbestfonds betaalt het aandeel van de met de in het artikel 118 bedoelde ziekte verband houdende kosten voor geneeskundige verzorging terug dat, volgens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen geco�rdineerd op 14 juli 1994 en na de krachtens deze laatste wet toegekende tegemoetkoming, ten laste is van de persoon die getroffen wordt door deze ziekte voor zover de persoon niet geniet van de terugbetaling van de gezondheidszorgen voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.
Indien de toestand van de persoon die door de in artikel 118 bedoelde ziekte getroffen wordt, de geregelde hulp van een andere persoon volstrekt noodzakelijk maakt, kan hij vanaf de dag van de aanvraag aanspraak maken op een bijkomende vergoeding, vastgesteld in functie van de noodzakelijkheid van deze hulp, op basis van het gewaarborgd gemiddeld maandelijks minimumloon, zoals voor een voltijds werknemer is vastgesteld bij collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad en van toepassing is op de datum waarop de bijkomende vergoeding wordt toegekend, voor zover die persoon geen vergoeding geniet voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]1
[2 In geval van een in artikel 118, 1�, bedoelde ziekte wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort.]2
� 2. (Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, komt het Asbestfonds tegemoet ten voordele van de rechthebbenden van het slachtoffer die op het tijdstip van zijn overlijden te zijnen laste zijn. Onder rechthebbende ten laste van het slachtoffer moet worden verstaan :
1� de echtgenoot die op het tijdstip van het overlijden noch uit de echt, noch van tafel en bed gescheiden is, dan wel de partner die op het tijdstip van het overlijden van het slachtoffer wettelijk met hem samenwoonde en, overeenkomstig artikel 1478 van het Burgerlijk Wetboek, met hem een overeenkomst had gesloten die beide partijen tot wederzijdse bijstand verplicht en die, zelfs na een eventuele breuk, financi�le gevolgen kan hebben, alsook op voorwaarde dat :
a) het huwelijk werd gesloten of de wettelijke samenwoning is aangevangen op een tijdstip dat het slachtoffer nog geen aanspraak maakte op de bij deze wet georganiseerde schadeloosstelling, of
b) het huwelijk werd gesloten of de wettelijke samenwoning aanving na het tijdstip waarop het slachtoffer aanspraak is beginnen te maken op de bij deze wet georganiseerde schadeloosstelling, voor zover dat huwelijk is gesloten of die wettelijke samenwoning is aangevangen ten minste 365 dagen v��r het overlijden van het slachtoffer, of
c) uit het huwelijk of de wettelijke samenwoning een kind geboren is, of
d) de echtgenoten of de wettelijk samenwonenden op het tijdstip van het overlijden een kind ten laste hadden, voor wie een van beiden kinderbijslag ontving;
2� de langstlevende echtgenoot die uit de echt of van tafel en bed is gescheiden en die wettelijk of conventioneel onderhoudsgeld genoot ten laste van het slachtoffer, alsook, in het kader van een ontbonden wettelijke samenwoning, de langstlevende partner die conventioneel onderhoudsgeld genoot ten laste van het slachtoffer;
3� de kinderen, zolang ze recht hebben op kinderbijslag en in elk geval tot de leeftijd van 18 jaar.
De tegemoetkoming is een kapitaal. Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de nadere regels voor de betaling en het bedrag van dat kapitaal, dat kan vari�ren naar gelang van de ziekte waaraan het slachtoffer leed, alsook naar gelang van de categorie waaronder de begunstigde rechthebbende ressorteert.
Indien het slachtoffer geen aanvraag heeft ingediend met toepassing van deze wet, beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen, voor zover het overlijden na 31 maart 2007 heeft plaatsgevonden.) <W 2007-05-11/53, art. 18, 003; Inwerkingtreding : 01-04-2007>
[2 � 3. Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro, aan de persoon die deze heeft gedragen, op voorwaarde dat geen enkele vergoeding als dusdanig werd toegekend krachtens de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, noch krachtens de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]2
[2 � 4. oud � 3]2 [2 De in de � � 1, 2 en 3 bedoelde tegemoetkomingen]2 van het Asbestfonds worden ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
----------
```

### programme-act-2006-12-27 p-483b8286f2733f901325bea1 (context)

```text
(1)<W 2014-02-26/08, art. 2, 019; Inwerkingtreding : 01-04-2014>
(2)<W 2019-05-05/07, art. 4, 035; Inwerkingtreding : 01-06-2019>
(3)<W 2022-06-14/14, art. 3, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-dbbbe3624ac733f12718dfd1 (context)

```text
Art. 123. Ingeval van overlijden van een gerechtigde op een in dit hoofdstuk voorziene uitkering, worden de vervallen en niet uitgekeerde termijnen uitbetaald overeenkomstig artikel 64bis van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
Afdeling 5. - Geschillen en verjaring.
```

### programme-act-2006-12-27 p-dd8e00660d3be5c3fae0beae (cited)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27 p-2447abbd8214799f21cc9463 (context)

```text
Art. 125.� 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor ��n van de ziekten bedoeld in [3 artikel 118]3, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2� en 3�, valt.
� 2. In afwijking van � 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
� 3. Voor het bedrag van de tussenkomsten van het Asbestfonds, treedt [1 Fedris]1 in de rechten van het slachtoffer of zijn rechthebbenden ten opzichte van de bedoelde aansprakelijke derde voor de schade.
� 4. Het slachtoffer en zijn rechthebbenden dienen [2 Fedris]2 alle voor de uitoefening van dit recht nodige informatie te verstrekken. De Koning kan de nadere regels van deze verplichting bepalen. Het slachtoffer moet het Fonds vooraf elke overeenkomst tussen hem en de schuldenaar van de schadeloosstelling voor akkoord voorleggen.
[3 � 5. In de gevallen waarin voor het slachtoffer, op grond van de � � 1er en 2, een burgerlijke-aansprakelijkheidsvordering openstaat, verjaart de vordering tot vergoeding van de schade door letsel of overlijden door het verstrijken van vijf jaren te rekenen van de dag volgend op die waarop het slachtoffer zowel met de schade als met de daarvoor aansprakelijke persoon bekend is geworden.]3
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 227, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>
Afdeling 6. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

## lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5

- inputSha256: `78ca37e6694ea2e27e1a773cc329ed56f65bf2f1cc813930a28ba112091b95d8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5",
 "kind": "reference",
 "title": "Social Penal Code, article 39: inspectors' images in inhabited rooms and their evidential value",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-87bd590fedb882b5dcb8ad75",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1"
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken"
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-15673ff26b9dec068acb87b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-15673ff26b9dec068acb87b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."
  },
  {
   "id": "e7",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"
  },
  {
   "id": "e8",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan"
  },
  {
   "id": "e9",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is"
  },
  {
   "id": "e10",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;"
  }
 ],
 "actor": {
  "text": "Social inspectors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May make findings by means of images; in inhabited rooms only with an authorisation of the investigating judge, regardless of the technical means or carrier.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Findings made with such images count as evidence until proven otherwise if the listed conditions are met, including recording the day, date, time and exact place, and attaching the images to the official report.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The judge's authorisation is not required in the case described in the article, linked to an infringement during work after which a workplace accident occurred or could occur (wording only partly quoted).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-14e19e4fa305f7ce6439158d, p-1d011a9824134d693136fb56). Context passages outside the package: p-15673ff26b9dec068acb87b7, p-87bd590fedb882b5dcb8ad75.",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "The mechanical label of passage p-1d011a98 says article 24 § 3; the text belongs to article 39 § 3. Flie relevance: background; Flie's own work-order photos are not inspector images.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (context)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (context)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (context)

```text
§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan
Pagina 24 van 130 Copyright Belgisch S taatsblad 10-09-2026
door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan
de hierna vermelde voorwaarden :
1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk
door middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens
moet bevatten :
- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;
- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is
gemaakt;
- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;
- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;
- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;
[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;
[1 - wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,
die eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op
de beelden is te zien]1;
2° [1 ...]1
----------
(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context)

```text
Art. 40. De bevoegdheid maatregelen te bevelen
De sociaal inspecteurs mogen :
1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht
uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;
2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er
aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,
binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen
betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige
of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken.
```

