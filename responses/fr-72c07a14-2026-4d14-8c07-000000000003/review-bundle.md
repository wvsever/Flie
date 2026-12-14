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
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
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

## lk-2865ad83-b079-4dd2-a617-bdb2add1c791

- inputSha256: `f5ae213eb0d40d8ea2599ba4289995dca904068336c0675ac9ff39b7a029fd92`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2865ad83-b079-4dd2-a617-bdb2add1c791",
 "kind": "amendment",
 "title": "Air environmental quality standards in VLAREM II (art. 2.5.1.1 § 1, as amended by art. 2 of the decree of 1 October 2026, with arts. 27 and 38, 5°, from 11 December 2026): the air standards are those of annexes 2.5.1 and 2.5.3, no longer also annex 2.5.8 (arsenic, cadmium, mercury, nickel and PAHs), which is repealed together with section 2.5.7; annex 2.5.1 (including the asbestos values) and annex 2.5.2 (dust deposition) are not replaced",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-b941a2d4822eb027685c83ba",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-567b2133b12a2204ce04e989",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-373cbabf766284d31a30f363",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "In hetzelfde besluit worden de volgende bijlagen opgeheven:"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-373cbabf766284d31a30f363",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-b941a2d4822eb027685c83ba",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "ART 2. (vanaf 2026-12-11)"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-045547985e3d7e305a6b281d",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "Dit besluit treedt in werking op 11 december 2026."
  }
 ],
 "actor": {
  "text": "The Flemish Government, amending VLAREM II title II, chapter 2.5 (air).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Replaces 'bijlage 2.5.1, 2.5.3 en 2.5.8' by 'bijlage 2.5.1 en 2.5.3' in art. 2.5.1.1 § 1, repeals section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) and repeals annex 2.5.8.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "The changes apply from 11 December 2026 (arts. 2 and 42).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Annex 2.5.1 and annex 2.5.2 are not among the annexes the decree replaces or repeals (arts. 28 to 38 concern annexes 2.5.3.1 to 2.5.3.16 and 2.5.8 only), and art. 2.5.1.1 §§ 2 and 4 are not amended; this was checked against the whole archived decree, not against a later consolidation. According to the report to the Government (explanatory text, passage p-43bf98e6639f4f14e68e02c7, not law) the content of annex 2.5.8 is taken into annex 2.5.3.",
  "The archived VLAREM II (`flemish-vlarem-ii-1995`) also refers to 'bijlage 2.5.1, 2.5.3 en 2.5.8' in annex 4.4.1 (reference concentrations for the minimum stack height); that reference is not amended by this decree and was not followed up.",
  "Whether the asbestos values of annex 2.5.1 are used in permits or investigations near demolition or asbestos-removal sites was not researched; they are ambient standards, not site limits (see lk-b6d9ee0b-f63f-439e-898a-57c7c49076de).",
  "Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."
 ]
}
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (cited)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-91ed91276f3e9445e55e6270 (context)

```text
ART 3. (vanaf 2026-12-11)
In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-70db2c298bb113deb83f12f6 (context)

```text
ART 26. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.5.2 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.5.2. Er wordt voor gezorgd dat de Europese Commissie informatie over de luchtkwaliteit ter beschikking wordt gesteld binnen de vereiste termijn conform de uitvoeringshandelingen, vermeld in artikel 23, §5, van richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa, en ongeacht de naleving van de gegevenskwaliteitsdoelstellingen voor gegevensdekking, vermeld in punt B van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
Met het oog op de toetsing aan de grenswaarden, de streefwaarden, de verplichtingen om de gemiddelde blootstelling te verminderen en de kritieke niveaus, wordt de informatie, vermeld in het eerste lid, uiterlijk negen maanden na het einde van elk kalenderjaar ter beschikking van de Europese Commissie gesteld. De informatie bevat de volgende elementen:
1° de wijzigingen die dat jaar zijn aangebracht in de lijst en de afbakening van zones of territoriale eenheden voor gemiddelde blootstelling die met toepassing van artikel 2.5.2.1.4. zijn vastgesteld;
2° de lijst van zones en territoriale eenheden voor gemiddelde blootstelling en de beoordeelde niveaus van verontreinigende stoffen;
3° voor zones waarin de niveaus van een of meer verontreinigende stoffen hoger zijn dan de grenswaarden, streefwaarden of kritieke niveaus en voor territoriale eenheden voor gemiddelde blootstelling waar de niveaus van een of meer verontreinigende stoffen hoger zijn dan het niveau dat wordt bepaald door de verplichtingen om de gemiddelde blootstelling te verminderen:
a) de data waarop en de perioden waarin die niveaus zijn geconstateerd;
b) als dat van toepassing is, een beoordeling over de bijdragen aan de beoordeelde niveaus van natuurlijke bronnen en opgewervelde deeltjes nadat in de winter zand en zout op de wegen gestrooid zijn, zoals bezorgd aan de Europese Commissie met toepassing van artikel 2.5.2.3.5 en 2.5.2.3.6.
Er wordt aan de Europese Commissie conform het eerste lid informatie meegedeeld over de geregistreerde niveaus en de duur van de perioden waarin de alarmdrempel of de informatiedrempel is overschreden.
De informatie, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt aan de Europese Commissie binnen negentig dagen nadat de Europese Commissie daarom verzocht heeft verstrekt.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (cited)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (context)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a1aaf7f3be5e882467b40352 (context)

```text
ART 37. (vanaf 2026-12-11)
Bijlage 2.5.3.10 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 10 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (cited)

```text
ART 38. (vanaf 2026-12-11)
In hetzelfde besluit worden de volgende bijlagen opgeheven:
1° bijlage 2.5.3.11, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 23
december 2011;
2° bijlage 2.5.3.12, bijlage 5.3.13 en bijlage 2.5.3.14, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
3° bijlage 2.5.3.15, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 oktober 2017 en 3 mei 2019;
4° bijlage 2.5.3.16, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 2016, 10 februari 2017 en 28 april 2023.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (context)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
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

## lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548

- inputSha256: `6e34e3ab30a689c25098f86a7aab799ef87f127d74f5fbc5f1559ee683199576`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548",
 "kind": "obligation",
 "title": "Professional insurance compensation fund joint contribution obligation",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-7b5a14f1f0db0017e80fc5e4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10."
  }
 ],
 "actor": {
  "text": "Insurers offering the specified operating and construction professional civil liability insurance.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Jointly contribute amounts required for the compensation fund's mission and operating costs for risks priced under article 10.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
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

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (cited)

```text
Art. 11. � 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
� 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
� 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
� 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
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

## lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d

- inputSha256: `c868a6974ed3bc9f808491122681e0d663347e297a73f85fc73f8f26547222b1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d",
 "kind": "obligation",
 "title": "VLAREM II arts. 5.2.2.1.0, 5.2.2.1.3 § 3 and 5.2.2.1.4 § 2: at a recycling park (rubric 2.2.1.b), collected asbestos-cement waste and other waste with bonded asbestos is stored separately from the other construction and demolition waste, may undergo no operation other than sorting, and every necessary measure is taken to prevent the spread of fibres; a mini recycling park may not collect asbestos-containing material",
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
   "passageId": "p-370c3425fda3b2439ee83657",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e7999b777417aa49f2cd29ca",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-be1234e9a5ebb748a76f1e2c",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark."
  }
 ],
 "actor": {
  "text": "Operator of a recycling park classified under rubric 2.2.1.b) (subsection 5.2.2.1).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Store collected bonded-asbestos waste apart from other construction and demolition waste, perform no operation on it other than sorting, and prevent fibre release.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The waste is asbestos-cement waste or other waste in which asbestos is present in bonded form.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A mini recycling park may not collect asbestos-containing material at all.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.",
  "These rules bind the recycling-park operator, not the person delivering waste; municipal acceptance rules (quantities, packaging, who may deliver) are set elsewhere and were not read.",
  "Waste with non-bonded (friable) asbestos is not addressed by these passages.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarem-ii-1995 p-b196ea6621681caaf187ca23 (context)

```text
§ 9. De afwatering van de omliggende percelen mag niet worden gehinderd.
```

### flemish-vlarem-ii-1995 p-370c3425fda3b2439ee83657 (cited)

```text
ART 5.2.2.1.0. (vanaf 2019-10-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c3de5d26e0f3ee3198002b78 (context)

```text
ART. 5.2.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-f7e135b5e4943923446384af (context)

```text
§ 2. De containers voor afgewerkte motorolie, die tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een maximum inhoudsvermogen van 2 x 1.000 liter mogen hebben, worden geplaatst in een vloeistofdichte en oliebestendige inkuiping met een inhoud die tenminste gelijk is aan de inhoud van de daarin opgestelde oliecontainers.
```

### flemish-vlarem-ii-1995 p-e7999b777417aa49f2cd29ca (cited)

```text
§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-c0f382fe074ab1453d8aeb7f (context)

```text
§ 4. De ingezamelde elektrische en elektronische toestellen worden op een milieuverantwoorde wijze opgeslagen. Koel- en vriestoestellen worden droog en zodanig geplaatst dat het koelcircuit niet kan beschadigd worden. Beeldschermen worden in intacte toestand opgeslagen.
```

### flemish-vlarem-ii-1995 p-a1197ef25655f8e47f7c9317 (context)

```text
§1. In de vergunningsaanvraag voor een minirecyclagepark moet aangetoond worden door de benutte oppervlakte of het type containers en de frequentie van lediging dat het park zich richt op kleine hoeveelheden in functie van de actieradius.
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (cited)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (context)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
```

## lk-b6d9ee0b-f63f-439e-898a-57c7c49076de

- inputSha256: `d70606bf6e2fe4108c535f864749126cf855976895f70fad7d08fabe1dc649ca`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b6d9ee0b-f63f-439e-898a-57c7c49076de",
 "kind": "threshold",
 "title": "VLAREM II annex 2.5.1 (environmental quality standards for air, as extracted with art. 5.32.7bis.2.3): asbestos fibres (length over 5 µm, diameter under 3 µm, measured by transmission electron microscopy) have a guide value of 500 fibres/m3 and a limit value of 1,000 fibres/m3 as annual average concentrations measured on a 24- or 48-hour basis, and a limit value of 5,000 fibres/m3 as maximum average concentration over 24 hours; volumes are reduced to 293 K and 101.3 kPa and equivalent methods following a code of good practice are allowed",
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
   "passageId": "p-4ddf005a2d77a379d1bc69f7",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4ddf005a2d77a379d1bc69f7",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4ddf005a2d77a379d1bc69f7",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4ddf005a2d77a379d1bc69f7",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten."
  }
 ],
 "actor": {
  "text": "Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities assessing it, not directly to a company.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Sets guide and limit values for asbestos fibres in ambient air.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Any other measurement method equivalent under a code of good practice is allowed.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Guide value 500 asbestos fibres/m3 (annual average); limit value 1,000 fibres/m3 (annual average, 24- or 48-hour sampling); 5,000 fibres/m3 maximum average over 24 hours; fibres l > 5 µm, d < 3 µm; volume at 293 K and 101.3 kPa.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.",
  "The mechanical extraction places annex 2.5.1 inside the passage labelled art. 5.32.7bis (clay-pigeon shooting noise); the annex heading reads '(vanaf 2019-10-01)'. The relation between these ambient-air standards and the separate occupational exposure limit for asbestos (Codex on well-being at work, e.g. lk-0d5fa656) is not addressed; the values are not a site or workplace limit and Flie must not present them as proof that demolition or removal work is safe or compliant.",
  "How annex 2.5.1 is used (by the authorities, in permits or in investigations) was not researched.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "From 11 December 2026 the decree of 1 October 2026 amending VLAREM II for EU air-quality rules changes art. 2.5.1.1 § 1 so that the air standards are those of annexes 2.5.1 and 2.5.3 (annex 2.5.8 is repealed); annex 2.5.1 itself, including these asbestos values, is not replaced or amended by that decree (see lk-2865ad83-b079-4dd2-a617-bdb2add1c791)."
 ]
}
```

### flemish-vlarem-ii-1995 p-19ef6e162d7045f536785570 (context)

```text
ART 5.32.7bis.2.2. (vanaf 2019-10-01)
De wapens en munitie
De gebruikte wapens zijn hagelwapens met een gladde loop met maximumkaliber 12. De schouderriem is verwijderd.
De patronen mogen niet langer zijn dan 70 mm, en de vulling ervan bedraagt ten hoogste 28 g. De diameter van de staalkorrels is ten hoogste 3 mm.
De verplichtingen, vermeld in het eerste en tweede lid, zijn niet van toepassing op hagelwapens met historische, folkloristische of decoratieve waarde als vermeld in het koninklijk besluit van 20 september 1991 betreffende de vuurwapens met historische, folkloristische of decoratieve waarde en de vuurwapens die voor het schieten onbruikbaar zijn gemaakt.
```

### flemish-vlarem-ii-1995 p-4ddf005a2d77a379d1bc69f7 (cited)

```text
ART 5.32.7bis.2.3. (vanaf 2019-10-01)
Geluid
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op kleischietstanden in openlucht. De schietactiviteiten zijn evenwel alleen toegelaten gedurende de periode van 10 uur tot 19 uur op zon- en feestdagen en van 10 uur tot 21 uur op de andere dagen.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die maatregelen in een register. Ook de controle en de wijze van controle op de maatregelen worden in het register vermeld. De exploitant houdt het register altijd ter beschikking van de toezichthouder. Naargelang de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie of -absorptie of -afscherming. Het maximale emissieniveau wordt per discipline en per categorie bepaald. Daarbij wordt rekening gehouden met de best beschikbare verantwoorde technieken. Dit maximale emissieniveau wordt ingeschreven in het register.
BIJLAGE 2.5.1. (vanaf 2019-10-01)
De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:
parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode
cadmium | µg/Cdm3 | - | 0,04 als jaarlijkse gemiddelde concentratie te meten op dagbasis | atoomabsoptiespectrofotometrie NBN EN 14902 X - stralen fluorescentie (B.S. dd. 09.10.1981)
chloor | µg/m3 | - | 300 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden | methyloranje (spectrofotometrische methode) VDI 2458
chloorwaterstof | µg/Clm3 | - | 300 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden | ionchromatografie (terugberekening uit totaal chloridengehalte)
monovinylchloride VDI 3494 (gaschromatografie gecombineerd met adsorptie op actief kool) | µg/m3 | - | 10 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden
fluorwaterstof spec - ion elektrode NBN T94-501 | µg/m3 | - | 3 als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden
Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur
In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten. In kolom 5 van de tabel worden een reeks van dergelijke methoden opgesomd.
De vermelde richt- en grenswaarden dienen in voorkomend geval omgerekend voor toepassing van de aangewende meet- en analysemethode.
BIJLAGE 2.5.3.3. (vanaf 2019-10-01 tot 2026-12-10)
A. Algemene bepalingen
De luchtkwaliteit wordt in alle zones en agglomeraties beoordeeld overeenkomstig de volgende criteria :
1. Met uitzondering van de locaties, vermeld in punt 2, wordt de luchtkwaliteit overal beoordeeld overeenkomstig de criteria, vermeld in deel B en C voor de plaats van de bemonsteringspunten voor vaste metingen. Voor zover de beginselen van deel B en C relevant zijn om de specifieke locaties in kaart te brengen waar de concentratie van de desbetreffende verontreinigende stoffen wordt vastgesteld, zijn ze ook van toepassing wanneer de luchtkwaliteit wordt beoordeeld door middel van indicatieve metingen of modellering.
2. Op de volgende locaties vindt geen beoordeling plaats van de naleving van de grenswaarden met het oog op de bescherming van de menselijke gezondheid :
```

### flemish-vlarem-ii-1995 p-dae815db509f94546f92b967 (context)

```text
a) locaties die zich bevinden in gebieden waartoe leden van het publiek geen toegang hebben en waar geen vaste bewoning is;
b) overeenkomstig de definitie luchtverontreiniging, op bedrijfsterreinen of terreinen van industriële inrichtingen waar alle relevante bepalingen inzake gezondheid en veiligheid op het werk gelden;
c) op de rijbaan van wegen, en op de middenberm van wegen, tenzij voetgangers normaliter toegang tot de middenberm hebben.
B. Situering van de bemonsteringspunten op macroschaal
1. Bescherming van de menselijke gezondheid
a) De bemonsteringspunten met het oog op de bescherming van de menselijke gezondheid bevinden zich op een plaats die het mogelijk maakt dat gegevens worden verkregen over :
- de gebieden binnen zones en agglomeraties waar de hoogste concentraties voorkomen waaraan de bevolking rechtstreeks of onrechtstreeks kan worden blootgesteld gedurende een periode die in vergelijking met de middelingstijd van de grenswaarde(n) niet verwaarloosbaar is;
- de concentraties in andere gebieden binnen de zones en agglomeraties die representatief zijn voor de blootstelling van de bevolking als geheel.
b) De bemonsteringspunten bevinden zich in het algemeen op een plaats waar de meting van zeer kleine micromilieus in de directe omgeving wordt voorkomen. Dat betekent dat een bemonsteringspunt zich op een plaats bevindt die, voor zover mogelijk, representatief is voor de luchtkwaliteit van een straatsegment met een lengte van minimaal 100 m in het geval van verkeersgerichte bemonsteringspunten en, met een oppervlakte van minimaal 250 m x 250 m op industrieterreinen.
c) Stedelijke achtergrondlocaties bevinden zich op een plaats waar het verontreinigingsniveau wordt beïnvloed door de geïntegreerde bijdrage van alle bronnen die bovenwinds ten opzichte van het meetstation liggen. Het verontreinigingsniveau mag niet door één enkele bron worden overheerst, tenzij een dergelijke situatie typisch is voor een groter stedelijk gebied. De bemonsteringspunten moeten over het algemeen representatief zijn voor een aantal vierkante kilometers.
d) Als het bemonsteringspunt tot doel heeft plattelandsachtergrondniveaus te beoordelen, mag het niet worden beïnvloed door agglomeraties of industrieterreinen in de nabijheid ervan, dat wil zeggen locaties binnen een straal van vijf kilometer.
e) Als de bijdragen van industriële bronnen moeten worden beoordeeld, wordt ten minste één bemonsteringspunt benedenwinds ten opzichte van de bron in het dichtstbijgelegen woongebied opgericht. Als de achtergrondconcentratie niet bekend is, wordt een aanvullend bemonsteringspunt gesitueerd in de hoofdwindrichting.
f) De bemonsteringspunten zijn zo mogelijk representatief voor soortgelijke locaties buiten de onmiddellijke omgeving ervan.
2. Bescherming van de vegetatie en de natuurlijke ecosystemen
Bemonsteringspunten met het oog op de bescherming van de vegetatie en de natuurlijke ecosystemen bevinden zich op meer dan 20 km van agglomeraties en op meer dan 5 km van andere bebouwde gebieden, industriële installaties, autosnelwegen, of hoofdwegen waarop meer dan 50.000 motorvoertuigen per dag worden geteld, Een bemonsteringspunt moet dus op een zodanige plaats worden ingericht dat het representatief is voor de luchtkwaliteit in een omringend gebied van minimaal 1000 km2. In het licht van de geografische omstandigheden of van de mogelijkheid om bijzonder kwetsbare gebieden te beschermen, kan bepaald worden dat een bemonsteringspunt op kortere afstand mag liggen of representatief mag zijn voor de luchtkwaliteit in een minder groot gebied.
C. Situering van de bemonsteringspunten op microschaal
Voor zover ze uitvoerbaar zijn, zijn de volgende overwegingen van toepassing:
- de luchtstroom rond de inlaat van de bemonsteringsbuis is onbelemmerd (in het algemeen binnen een hoek van ten minste 270° of 180° voor monsternemingspunten aan de rooilijn), zonder enige verstoring van de luchtstroom in de omgeving van de inlaat (normaal wordt enkele meters afstand gehouden van gebouwen, balkons, bomen en andere obstakels en monsternemingspunten die representatief zijn voor de luchtkwaliteit aan de rooilijn bevinden zich minstens op een afstand van 0,5 meter van het dichtstbijzijnde gebouw);
- de hoogte van de inlaat boven de grond ligt in het algemeen tussen 1,5 meter (ademhalingshoogte) en 4 meter. Een grotere hoogte kan ook nuttig zijn als het station representatief moet zijn voor een groot gebied en elke afwijking wordt volledig gedocumenteerd;
- de inlaat bevindt zich niet in de directe nabijheid van bronnen om te voorkomen dat de uitstoot daarvan rechtstreeks en zonder menging met de buitenlucht in de inlaatbuis terechtkomt;
```

## lk-ed3839c4-8dd3-45a6-b4f3-534907370e31

- inputSha256: `e34b920f52373c529c4fdbbfd90ad9ebe6f6a0cbfd0d497c991e0741e7dca548`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ed3839c4-8dd3-45a6-b4f3-534907370e31",
 "kind": "financial",
 "title": "Professional insurance architect settlement offer ceiling",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-13ad20cbb7c05652c4593104",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht."
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-13ad20cbb7c05652c4593104",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen."
  }
 ],
 "actor": {
  "text": "Officials appointed by the minister responsible for Economy.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May propose a settlement to the architect under Economic Law Code article XV.61.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Settlement amount cannot exceed maximum criminal fine for the established infringement plus statutory surcharges.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-37159422a96ab75abb419214 (context)

```text
Art. 18. Wanneer zij een inbreuk vaststellen op deze wet of haar uitvoeringsbesluiten, kunnen de in artikel 17, � 1, bedoelde ambtenaren aan de overtreder een waarschuwing richten waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.
```

### construction-liability-insurance-act-2019 p-13ad20cbb7c05652c4593104 (cited)

```text
Art. 19.De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht.
[1 Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
De betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.]1
----------
(1)<W 2024-02-09/19, art. 190, 002; Inwerkingtreding : 31-03-2024>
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

## lk-fb36561a-db60-4f6e-a37c-6223d45f0275

- inputSha256: `d10757beb1191a07b240c08fcba61191d1f08f91fca7cc6085b494a83c2efa8d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fb36561a-db60-4f6e-a37c-6223d45f0275",
 "kind": "deadline",
 "title": "Walloon global annual guarantee of cable and pipe managers: annual proof to the road or waterway manager, replenishment within 30 days after a draw, EUR 10,000 / 50,000 / 100,000 a year by number of municipalities served, tacit annual renewal (technical regulation of 20 March 2015, arts. 14 §§ 2-4 and 15 § 2)",
 "jurisdiction": "BE-WAL",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-2b813fd5b9b3d9befe825903",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations"
  },
  {
   "id": "e2",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-2b813fd5b9b3d9befe825903",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement."
  },
  {
   "id": "e3",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-gazette",
   "sourceSha256": "e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4",
   "passageId": "p-79af082e491e321ae334be26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "la justification de la constitution du cautionnement."
  },
  {
   "id": "e4",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-gazette",
   "sourceSha256": "e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4",
   "passageId": "p-8b1f74bf98c2b0089274eb18",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung."
  },
  {
   "id": "e5",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-gazette",
   "sourceSha256": "e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4",
   "passageId": "p-b91bdcdd744c87fab167c66b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van de borgtocht aan de beheerder richten."
  },
  {
   "id": "e6",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-0e6386bf43d20f66067e2ac8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m²."
  },
  {
   "id": "e7",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-2b813fd5b9b3d9befe825903",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement."
  },
  {
   "id": "e8",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-gazette",
   "sourceSha256": "e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4",
   "passageId": "p-79af082e491e321ae334be26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dans un délai de trente jours à dater du prélèvement."
  },
  {
   "id": "e9",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-gazette",
   "sourceSha256": "e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4",
   "passageId": "p-8b1f74bf98c2b0089274eb18",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu"
  },
  {
   "id": "e10",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-gazette",
   "sourceSha256": "e0182f57ca03f03194af310a764c31bf785e4085cfd023cf46bcf4a447629ed4",
   "passageId": "p-b91bdcdd744c87fab167c66b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "binnen een termijn van dertig dagen"
  },
  {
   "id": "e11",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-2bc894f3cfd2e49679c40cce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Le cautionnement global est reconduit tacitement d'année en année."
  },
  {
   "id": "e12",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-ec7fee2b29c314e6d8eb0a88",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "un montant de € 10.000/an de une à 5 communes;"
  },
  {
   "id": "e13",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-ec7fee2b29c314e6d8eb0a88",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "un montant de € 50.000/an de 6 à 25 communes;"
  },
  {
   "id": "e14",
   "sourceId": "walloon-site-coordination-rules-decree-2015-07-16-fr",
   "sourceSha256": "4f0d16b4b36eb8018519b7b777897567c96fdffc76658435d3e1b1358b73b070",
   "passageId": "p-ec7fee2b29c314e6d8eb0a88",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "un montant de € 100.000/an de 26 à 262 communes."
  }
 ],
 "actor": {
  "text": "The cable or pipe manager(s) holding a global guarantee covering all sites they execute in a year.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Send the road or waterway manager, every year, proof that the global guarantee has been constituted, and restore or adapt it to its initial value after any draw.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "If the global guarantee is below EUR 4 per m² for a given site, the manager may require a specific guarantee of EUR 4 per m².",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within thirty days of a draw on the guarantee.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  },
  {
   "text": "The global guarantee is tacitly renewed from year to year.",
   "evidenceIds": [
    "e11"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Annual amount by municipalities served: EUR 10,000 for 1 to 5, EUR 50,000 for 6 to 25, EUR 100,000 for 26 to 262.",
   "evidenceIds": [
    "e12",
    "e13",
    "e14"
   ]
  }
 ],
 "limitations": [
  "Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is not archived and was not read. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.",
  "Addressed to cable and pipe managers (utilities); a construction company is concerned only if it holds such a role or works under one, which this text does not settle.",
  "Research proposition rejected by Fable; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."
 ]
}
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-cd571fe52d5c5f6d690638b7 (context)

```text
§1 er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l'autorisation d'exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d'urgence, il sera constitué dès que possible. Le montant s'élève à € 8/m² par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire:
1° soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d'un organisme public remplissant une fonction similaire;
2° soit d'un avis de débit remis par l'établissement de crédit ou l'entreprise d'assurances;
3° soit de la reconnaissance de dépôt délivrée par le caissier de l'État ou par un organisme public remplissant une fonction similaire;
4° soit de l'original de l'acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un organisme public remplissant une fonction similaire;
5° soit de l'original de l'acte d'engagement établi par l'établissement de crédit ou l'entreprise d'assurances accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation par l'indication sommaire des travaux couverts, ainsi que le nom, prénom et l'adresse complète du/des gestionnaires de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de câbles ou de canalisations, avec la mention « bailleur de fonds » ou « mandataire » suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2b813fd5b9b3d9befe825903 (cited)

```text
§2. En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l'objet d'un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-ec7fee2b29c314e6d8eb0a88 (context)

```text
§3. Le montant du cautionnement pour l'ensemble des chantiers exécutés annuellement est fixé en fonction du nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné:
– un montant de € 10.000/an de une à 5 communes;
– un montant de € 50.000/an de 6 à 25 communes;
– un montant de € 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-00cdacee434c2922e4c704be (context)

```text
§ 1er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l’autorisation
d’exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d’urgence, il sera constitué dès que
possible. Le montant s’élève à S 8/m2 par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire :
1o soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d’un organisme public remplissant une
fonction similaire;
2o soit d’un avis de débit remis par l’établissement de crédit ou l’entreprise d’assurances;
3o soit de la reconnaissance de dépôt délivrée par le caissier de l’Etat ou par un organisme public remplissant une
fonction similaire;
4o soit de l’original de l’acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un
organisme public remplissant une fonction similaire;
MONITEUR BELGE — 02.09.2015 — BELGISCH STAATSBLAD 55951
5o soit de l’original de l’acte d’engagement établi par l’établissement de crédit ou l’entreprise d’assurances
accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation
par l’indication sommaire des travaux couverts, ainsi que le nom, prénom et l’adresse complète du/des gestionnaires
de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de
câbles ou de canalisations, avec la mention ″bailleur de fonds″ ou ″mandataire″ suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-79af082e491e321ae334be26 (cited)

```text
§ 2. En cas de cautionnement global c’est-à-dire établi pour l’ensemble des chantiers exécutés annuellement par un
ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement,
la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l’objet d’un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur
initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b5e7ddc50b35dbafd2cd0254 (context)

```text
§ 3. Le montant du cautionnement pour l’ensemble des chantiers exécutés annuellement est fixé en fonction du
nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné :
- un montant de S 10.000/an de une à 5 communes;
- un montant de S 50.000/an de 6 à 25 communes;
- un montant de S 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-2f6139dd790f359fa7d47cfd (context)

```text
§ 1 - Im Falle einer für eine einzelne Baustelle gebildeten Sicherheitsleistung, muss diese spätestens fünf Tage vor
Beginn der Arbeiten und im Dringlichkeitsfall so schnell wie möglich vom Inhaber der Genehmigung zur
Durchführung von Baustellen gebildet werden. Der Betrag beläuft sich auf S 8/m2 Baustellenfläche.
Dem Verwalter werden je nach Fall folgende Unterlagen zum Nachweis vorgelegt:
1o entweder die Bescheinigung der Einzahlung bei der Hinterlegungs- und Konsignationskasse oder einer
öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt;
2o oder den vom Kreditinstitut oder Versicherungsunternehmen ausgestellten Kontoauszug;
3o oder die vom Staatskassierer oder von einer öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt,
ausgestellte Hinterlegungsbescheinigung;
4o oder das von der Hinterlegungs- und Konsignationskasse oder einer öffentlichen Einrichtung, die eine ähnliche
Funktion erfüllt, betroffene Original der Urkunde der Solidarbürgschaft;
5o oder das Original der von dem eine Garantie gewährenden Kreditinstitut oder Versicherungsunternehmen
ausgestellten Verpflichtungserklärung.
Diese von dem Hinterleger unterzeichneten Unterlagen vermerken, zu wessen Gunsten die Sicherheitsleistung
angelegt wird, deren Zweckbestimmung unter kurz gefasster Angabe der gedeckten Arbeiten, sowie Name, Vorname
und vollständige Anschrift des Verwalters bzw. der Verwalter von Kabeln und Leitungen und gegebenenfalls der
Drittperson, die die Hinterlegung für Rechnung des Verwalters bzw. der Verwalter von Kabeln und Leitungen
durchgeführt hat, mit dem Vermerk je nach Fall ″Geldgeber″ oder ″Mandatträger″.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-8b1f74bf98c2b0089274eb18 (cited)

```text
§ 2 - Im Falle einer globalen, das heißt für die gesamten jährlich von einem oder mehreren Verwaltern von Kabeln
oder Leitungen durchgeführten Baustellen errichteten Sicherheitsleistung, übermittelt Letzterer bzw. übermitteln
Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung.
Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu
gebildet oder an den ursprünglichen Wert angepasst werden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-efcec649cbc9f88be2a4b7d7 (context)

```text
§ 3 - Der Betrag der Sicherheitsleistung für die gesamten jährlich durchgeführten Baustellen wird im Verhältnis zur
Anzahl der von dem betroffenen Verwalter von Kabeln oder Leitungen versorgten Gemeinden festgelegt:
- ein Betrag von S 10.000/Jahr für eine bis 5 Gemeinden;
- ein Betrag von S 50.000/Jahr für 6 bis 25 Gemeinden;
- ein Betrag von S 100.000/Jahr für 26 bis 262 Gemeinden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-77820d8495111190ac66684c (context)

```text
§ 1. In geval van borgtocht gesteld per werf moet de borgtocht worden gesteld door de begunstigde van de
machtiging tot uitvoering van een werf, uiterlijk vijf dagen vóór het begin van de werken en in geval van nood zal hij
zo vlug mogelijk worden gesteld. Het bedrag bedraagt S 8/m2 per oppervlakte van de werf.
Het bewijs wordt geleverd door overlegging aan de beheerder van, naargelang het geval :
1o hetzij een ontvangstbewijs van de Deposito- en Consignatiekas of van een openbare instelling die een
gelijkaardige functie vervult;
2o hetzij een debetbericht van de kredietinstelling of van de verzekeringsonderneming;
3o hetzij het deposito-attest van de Rijkskassier of van een openbare instelling die een gelijkaardige functie vervult;
4o hetzij de originele akte van solidaire borg, geviseerd door de Deposito- en Consignatiekas of een openbare
instelling die een gelijkaardige functie vervult;
5o hetzij het origineel van de verbintenisakte opgemaakt door de kredietinstelling of de verzekeringsonderneming
die een waarborg heeft toegestaan.
Deze documenten, ondertekend door de deponent, vermelden waarvoor de borgtocht werd gesteld en de
bestemming, bestaande uit de beknopte gegevens betreffende de gedekte werken, alsmede de naam, de voornaam en
het volledige adres van de beheerder(s) van de kabels en leidingen en eventueel deze van de derde die voor rekening
van de beheerder(s) van de kabels of leidingen het deposito heeft verricht, met de vermelding ″geldschieter″
of ″gemachtigde″, naargelang het geval.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b91bdcdd744c87fab167c66b (cited)

```text
§ 2. Bij een globale borgtocht, d.w.z. opgesteld voor het geheel van de werven die jaarlijks door één of meerdere
beheerders van de kabels of leidingen wordt uitgevoerd, zullen laatstgenoemden, jaarlijks, het bewijs van de stelling
van de borgtocht aan de beheerder richten.
Wanneer de borgtocht het voorwerp uitmaakt van een afhouding, moet hij binnen een termijn van dertig dagen
te rekenen van de afhouding, opnieuw op de oorspronkelijke waarde worden gebracht of aangepast.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-1cf2ce81a45f4a49fec5c687 (context)

```text
§ 3. Het bedrag van de borgtocht voor het geheel van de werven die jaarlijks worden uitgevoerd, wordt vastgelegd
in functie van het aantal gemeenten bediend door de betrokken beheerder van kabels of leidingen :
- een bedrag van S 10.000/jaar van één tot 5 gemeenten;
- een bedrag van S 50.000/jaar van 6 tot 25 gemeenten;
- een bedrag van S 100.000/jaar van 26 tot 262 gemeenten.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-0e6386bf43d20f66067e2ac8 (cited)

```text
§4. Si le cautionnement global est inférieur à € 4/m² pour le chantier considéré, le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m².
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-eb978c2e47064ac253163d52 (context)

```text
Art. 15. Libération du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-f37b8afe4cb32f7085145de3 (context)

```text
§1 er. En cas de cautionnement chantier par chantier, à la fin du chantier, le bénéficiaire de l'autorisation d'exécution de chantier introduit la demande de libération auprès du gestionnaire.
Il joint à cette demande l'attestation délivrée par le Comité technique, visée à l'article 35, §2 du décret.
Le gestionnaire délivre main levée au garant ou dépositaire des fonds à l'établissement de crédit ou à l'entreprise d'assurances dans les quinze jours qui suivent le jour de la réception de la demande.
Au-delà de ce délai, le bénéficiaire de l'autorisation d'exécution de chantier a droit au paiement des frais exposés pour le maintien de la garantie accordée par l'établissement de crédit ou par l'entreprise d'assurances.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (cited)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (context)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

