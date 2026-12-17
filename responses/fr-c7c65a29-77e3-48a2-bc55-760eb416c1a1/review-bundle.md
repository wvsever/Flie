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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-19502389-9964-4096-aa79-87a759e5f83c

- inputSha256: `6e0b08b3c92562982928d507eeaf347b42f5577f7ea562ff8a2416970ae08dc5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-51a84a939bb93ef0be6dd53e (context), flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (cited), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (cited), flemish-vlarem-ii-1995/p-14f68a05ebbfc4eda9101c12 (context), flemish-vlarem-ii-1995/p-3242571d3cdc4d56eee8bb10 (context), flemish-vlarem-ii-1995/p-e69e5ce90cac69c18c5c68d3 (cited), flemish-vlarem-ii-1995/p-6443a96caf29a84e5a5ab3f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19502389-9964-4096-aa79-87a759e5f83c","kind":"obligation","title":"VLAREM II art. 5.2.4.1.9 §§ 5-6: asbestos-containing building material and other suitable asbestos waste may be landfilled without tests at a landfill for non-hazardous waste if stable and non-reactive and not put in cells for biodegradable waste; the receiving landfill or isolated cell accepts only such waste containing no hazardous substances other than bonded asbestos, covers it daily and before each compaction, sprinkles it when unpacked, allows no fibre-releasing work, keeps a plan of where asbestos lies after closure and restricts later use; under § 6 bonded-asbestos building waste may also go to category 1-type landfill parts with relaxed fitting-out conditions, asbestos cement without tests, and in plastic packaging that allows its content to be checked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;\n2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;\n3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);\n6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"2° ze moeten voldoen aan de relevante aanvaardingscriteria;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e69e5ce90cac69c18c5c68d3","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."}],"actor":{"text":"Operator of a landfill accepting asbestos-containing building material (subsection 5.2.4.1 on the acceptance of waste at landfills).","evidenceIds":["e1","e6"]},"action":{"text":"Accept bonded-asbestos building waste only under the listed conditions and manage the landfill or cell so that fibres do not spread.","evidenceIds":["e1","e4","e5","e9","e10"]},"conditions":[{"text":"The waste is stable, non-reactive hazardous waste with leaching behaviour equivalent to non-hazardous waste acceptance criteria, meets the relevant acceptance criteria and is not placed in cells for biodegradable non-hazardous waste.","evidenceIds":["e2","e11","e3"]},{"text":"The waste contains no hazardous substances other than bonded asbestos; the landfill or a sufficiently isolated cell accepts only asbestos building material and other suitable asbestos waste.","evidenceIds":["e4"]},{"text":"Hazardous waste meeting art. 5.2.4.1.9 may be landfilled at a category 2 landfill (subrubric 2.3.6, b), 6)) only as far as the environmental permit expressly provides, without prejudice to art. 5.2.4.1.2 § 1.","evidenceIds":["e12"]}],"exceptions":[{"text":"Under § 6, bonded-asbestos building waste may be landfilled in landfills or parts meeting category 1 provisions, with permit-relaxed fitting-out conditions; asbestos cement is acceptable without the tests of art. 5.2.4.1.7 § 3.","evidenceIds":["e6","e7"]},{"text":"By way of exception to the ban on landfilling construction plastics at inert-waste landfills, the asbestos waste may be accepted in plastic packaging that allows easy checking of the contents.","evidenceIds":["e8"]}],"timing":[{"text":"The area is covered daily and before each compaction; in the end the landfill or cell is covered completely; after closure a plan showing where asbestos waste lies is kept.","evidenceIds":["e4","e10","e5"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These are landfill acceptance and management rules for the landfill operator; they do not themselves impose packaging or transport duties on the contractor delivering the waste, which come from other rules (asbestos removal rules, VLAREMA, ADR) not read here.","§ 6 combines category 1 landfill provisions (with fitting-out and closure conditions, including financial security, that the permit may relax, while category 3 fitting-out conditions must in any case be met) with category 3 acceptance criteria; the exact scheme should be checked in the authentic text.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d

- inputSha256: `c868a6974ed3bc9f808491122681e0d663347e297a73f85fc73f8f26547222b1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b196ea6621681caaf187ca23 (context), flemish-vlarem-ii-1995/p-370c3425fda3b2439ee83657 (cited), flemish-vlarem-ii-1995/p-c3de5d26e0f3ee3198002b78 (context), flemish-vlarem-ii-1995/p-f7e135b5e4943923446384af (context), flemish-vlarem-ii-1995/p-e7999b777417aa49f2cd29ca (cited), flemish-vlarem-ii-1995/p-c0f382fe074ab1453d8aeb7f (context), flemish-vlarem-ii-1995/p-a1197ef25655f8e47f7c9317 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (cited), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d","kind":"obligation","title":"VLAREM II arts. 5.2.2.1.0, 5.2.2.1.3 § 3 and 5.2.2.1.4 § 2: at a recycling park (rubric 2.2.1.b), collected asbestos-cement waste and other waste with bonded asbestos is stored separately from the other construction and demolition waste, may undergo no operation other than sorting, and every necessary measure is taken to prevent the spread of fibres; a mini recycling park may not collect asbestos-containing material","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-370c3425fda3b2439ee83657","versionStart":"2019-10-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7999b777417aa49f2cd29ca","versionStart":"2019-10-01","quote":"§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be1234e9a5ebb748a76f1e2c","versionStart":"2019-10-01","quote":"§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark."}],"actor":{"text":"Operator of a recycling park classified under rubric 2.2.1.b) (subsection 5.2.2.1).","evidenceIds":["e1"]},"action":{"text":"Store collected bonded-asbestos waste apart from other construction and demolition waste, perform no operation on it other than sorting, and prevent fibre release.","evidenceIds":["e2"]},"conditions":[{"text":"The waste is asbestos-cement waste or other waste in which asbestos is present in bonded form.","evidenceIds":["e2"]}],"exceptions":[{"text":"A mini recycling park may not collect asbestos-containing material at all.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These rules bind the recycling-park operator, not the person delivering waste; municipal acceptance rules (quantities, packaging, who may deliver) are set elsewhere and were not read.","Waste with non-bonded (friable) asbestos is not addressed by these passages.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-b6d9ee0b-f63f-439e-898a-57c7c49076de

- inputSha256: `d70606bf6e2fe4108c535f864749126cf855976895f70fad7d08fabe1dc649ca`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-19ef6e162d7045f536785570 (context), flemish-vlarem-ii-1995/p-4ddf005a2d77a379d1bc69f7 (cited), flemish-vlarem-ii-1995/p-dae815db509f94546f92b967 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b6d9ee0b-f63f-439e-898a-57c7c49076de","kind":"threshold","title":"VLAREM II annex 2.5.1 (environmental quality standards for air, as extracted with art. 5.32.7bis.2.3): asbestos fibres (length over 5 µm, diameter under 3 µm, measured by transmission electron microscopy) have a guide value of 500 fibres/m3 and a limit value of 1,000 fibres/m3 as annual average concentrations measured on a 24- or 48-hour basis, and a limit value of 5,000 fibres/m3 as maximum average concentration over 24 hours; volumes are reduced to 293 K and 101.3 kPa and equivalent methods following a code of good practice are allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities assessing it, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets guide and limit values for asbestos fibres in ambient air.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Any other measurement method equivalent under a code of good practice is allowed.","evidenceIds":["e4"]}],"quantities":[{"text":"Guide value 500 asbestos fibres/m3 (annual average); limit value 1,000 fibres/m3 (annual average, 24- or 48-hour sampling); 5,000 fibres/m3 maximum average over 24 hours; fibres l > 5 µm, d < 3 µm; volume at 293 K and 101.3 kPa.","evidenceIds":["e1","e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The mechanical extraction places annex 2.5.1 inside the passage labelled art. 5.32.7bis (clay-pigeon shooting noise); the annex heading reads '(vanaf 2019-10-01)'. The relation between these ambient-air standards and the separate occupational exposure limit for asbestos (Codex on well-being at work, e.g. lk-0d5fa656) is not addressed; the values are not a site or workplace limit and Flie must not present them as proof that demolition or removal work is safe or compliant.","How annex 2.5.1 is used (by the authorities, in permits or in investigations) was not researched.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions.","From 11 December 2026 the decree of 1 October 2026 amending VLAREM II for EU air-quality rules changes art. 2.5.1.1 § 1 so that the air standards are those of annexes 2.5.1 and 2.5.3 (annex 2.5.8 is repealed); annex 2.5.1 itself, including these asbestos values, is not replaced or amended by that decree (see lk-2865ad83-b079-4dd2-a617-bdb2add1c791)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-51a84a939bb93ef0be6dd53e (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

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

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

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

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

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

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

### flemish-vlarem-ii-1995 p-b196ea6621681caaf187ca23 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 9. De afwatering van de omliggende percelen mag niet worden gehinderd.
```

### flemish-vlarem-ii-1995 p-370c3425fda3b2439ee83657 (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
ART 5.2.2.1.0. (vanaf 2019-10-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c3de5d26e0f3ee3198002b78 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
ART. 5.2.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-f7e135b5e4943923446384af (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 2. De containers voor afgewerkte motorolie, die tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een maximum inhoudsvermogen van 2 x 1.000 liter mogen hebben, worden geplaatst in een vloeistofdichte en oliebestendige inkuiping met een inhoud die tenminste gelijk is aan de inhoud van de daarin opgestelde oliecontainers.
```

### flemish-vlarem-ii-1995 p-e7999b777417aa49f2cd29ca (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-c0f382fe074ab1453d8aeb7f (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 4. De ingezamelde elektrische en elektronische toestellen worden op een milieuverantwoorde wijze opgeslagen. Koel- en vriestoestellen worden droog en zodanig geplaatst dat het koelcircuit niet kan beschadigd worden. Beeldschermen worden in intacte toestand opgeslagen.
```

### flemish-vlarem-ii-1995 p-a1197ef25655f8e47f7c9317 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§1. In de vergunningsaanvraag voor een minirecyclagepark moet aangetoond worden door de benutte oppervlakte of het type containers en de frequentie van lediging dat het park zich richt op kleine hoeveelheden in functie van de actieradius.
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-19ef6e162d7045f536785570 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 5.32.7bis.2.2. (vanaf 2019-10-01)
De wapens en munitie
De gebruikte wapens zijn hagelwapens met een gladde loop met maximumkaliber 12. De schouderriem is verwijderd.
De patronen mogen niet langer zijn dan 70 mm, en de vulling ervan bedraagt ten hoogste 28 g. De diameter van de staalkorrels is ten hoogste 3 mm.
De verplichtingen, vermeld in het eerste en tweede lid, zijn niet van toepassing op hagelwapens met historische, folkloristische of decoratieve waarde als vermeld in het koninklijk besluit van 20 september 1991 betreffende de vuurwapens met historische, folkloristische of decoratieve waarde en de vuurwapens die voor het schieten onbruikbaar zijn gemaakt.
```

### flemish-vlarem-ii-1995 p-4ddf005a2d77a379d1bc69f7 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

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

### flemish-vlarem-ii-1995 p-dae815db509f94546f92b967 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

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

