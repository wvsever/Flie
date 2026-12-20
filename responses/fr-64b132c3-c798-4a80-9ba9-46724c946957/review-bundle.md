# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 57b524b3cf0ed3aeeb6ea6e5fd72153401d91b28"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 57b524b3cf0ed3aeeb6ea6e5fd72153401d91b28"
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

## lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c

- inputSha256: `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (cited), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","kind":"threshold","title":"Codex on well-being at work arts. VII.1-20 to VII.1-22: isolation units with patients or animals infected with group 3 or 4 agents use containment measures from annex VII.1-2 column A; laboratories and animal rooms work with a group 2, 3 or 4 agent only in zones of at least containment level 2, 3 or 4 respectively (the highest group for several agents), with at least level 2 where it is uncertain whether pathogens are present; industrial processes using group 2 to 4 agents apply the same principles with annex VII.1-3","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ebf4230e5610c2c0e0eaf06","quote":"moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"}],"actor":{"text":"Employers running isolation units, laboratories, animal rooms or industrial processes with biological agents.","evidenceIds":["e1","e2"]},"action":{"text":"Match the containment level to the agent group.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"At least level 2 where pathogens may be present but are not deliberately handled.","evidenceIds":["e4"]}],"quantities":[{"text":"Group 2, 3 or 4 agent: containment level at least 2, 3 or 4.","evidenceIds":["e2"]}],"limitations":["Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-0ecf1865ee92b2d5d6d85987, p-44781ddc99bef33ea9477538, p-5ebf4230e5610c2c0e0eaf06.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Not a typical construction situation; recorded for completeness (for example construction work inside a hospital isolation unit or laboratory may need to respect the operator's containment). Annexes VII.1-2 and VII.1-3 were not read.","Art. VII.1-26 (assigned, no proposition) concerns sharp medical instruments in health care and is not relevant to construction.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4957b17a-810f-436a-8b11-9a31ba667785

- inputSha256: `93fbf5c7f9cc5d64ec3a46ee893d4cd405a15ed405e3961f8045db2a526a5480`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (cited), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (context), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (context), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-4957b17a-810f-436a-8b11-9a31ba667785","kind":"obligation","title":"PC 124 basic safety training centres must apply a quality assurance system (art. 4 CAO 12 May 2022, supplemented 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"Artikel 3. Artikei 4 van de cao van 12 mei 2022"},{"id":"e2","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"wordt door volgende bepaling vervolledigd:"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"\"Conform artikel 50quater van het koninklijk"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"besluit van 25 januari 2001, moeten de door vorige"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"lid geviseerde opleidingscentra een"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"kwaliteitsborgingssysteem toepassen.\""},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"}],"actor":{"text":"Training centres referred to in the preceding paragraph of art. 4 of the PC 124 basic safety training CAO of 12 May 2022.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Must apply a quality assurance system, in accordance with art. 50quater of the royal decree of 25 January 2001 on temporary or mobile construction sites.","evidenceIds":["e2","e3","e4","e6"]},"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-50257cbc9555c43d957381b9). The preceding paragraph of art. 4 of the 2022 CAO was not quoted here: it concerns the training centres recognised by the Constructiv management committee (art. 23 of the Constructiv statutes) that give the basic VCA or equivalent training required on sites where a safety coordinator is mandatory. Overlap: proposition lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c states art. 4 as a whole and already records this 2023 supplement as a condition.","The underlying duty comes from art. 50quater of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023, which was not read. For Flie this only matters when validating whether a worker's basic safety certificate comes from an acceptable centre.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024); the amended CAO of 12 May 2022 by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17). Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141

- inputSha256: `dd81122c16893af29963b68aab63398fe8aceedf63ced32715e2ad21e8d5b40e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141","kind":"amendment","title":"Environmental recognitions (VLAREL, decree of the Flemish Government of 19 November 2010, art. 6, 5°, b), as amended by art. 40 of the decree of 1 October 2026, from 11 December 2026): the reference to the act of 28 December 1964 on combating air pollution is replaced by a reference to title V, chapter 6 and title IX of the decree of 5 April 1995 on general provisions of environmental policy (DABM); the decree changes no recognition category, condition or holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"ART 40. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending VLAREL (the Flemish regulation on environmental recognitions).","evidenceIds":["e2"]},"action":{"text":"Replaces, in VLAREL art. 6, 5°, b), the reference to the act of 28 December 1964 on combating air pollution by a reference to title V, chapter 6 and title IX of the DABM.","evidenceIds":["e2","e3"]},"timing":[{"text":"The amended wording applies from 11 December 2026 (arts. 40 and 42).","evidenceIds":["e1","e4"]}],"limitations":["VLAREL is not archived in the repository, so the content of art. 6, 5°, b) (which recognitions it lists, for example those of heating or air-measurement technicians) was not read; this proposition records only the change of the cited legal basis. The report to the Government (explanatory text, passage p-6cdb32b08286d448e887534f, not law) describes title V, chapter 6 of the DABM as the general rules on recognitions and title IX as new.","Title IX of the DABM, referred to in the legal-basis section of the decree as inserted by a decree of 13 May 2026, was not archived or read.","No change to the conditions, validity or holders of any existing recognition follows from this text; whether an existing recognition must be renewed or re-issued was not examined and should not be assumed.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update, 9 December 2026: VLAREL (`flemish-vlarel-2010`) and the DABM (`flemish-dabm-decree-1995`, including title IX) are now archived; the limitations above that say they were not archived or read are out of date. See the research reports flemish-vlarel-2010-part-a.md, flemish-vlarel-2010-part-b.md and flemish-dabm-decree-1995.md, and lk-e9081024-305b-422d-8f49-63dfcd29dfc4 on how quality standards bind."]}
```

## lk-889141c4-031c-4b4e-a276-286d1299c1e1

- inputSha256: `8ce9410f26cf30b131fd16f2c83510b1e6261346146f7252890750c50c571597`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-8e32747f3e3f6c9302f61dd5 (cited), social-penal-code-2010/p-9e4b5916c26f7e22be69899c (cited), social-penal-code-2010/p-c992b7342dede5672a63780c (context), social-penal-code-2010/p-7e59cdb8e9dc781b0ef1c2bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-889141c4-031c-4b4e-a276-286d1299c1e1","kind":"obligation","title":"Social Penal Code, articles 19 and 20: legitimation card and proportionate use of inspection powers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-8e32747f3e3f6c9302f61dd5","quote":"Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-8e32747f3e3f6c9302f61dd5","quote":"zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Carry their legitimation card and must always show it, and ensure that the means they use are appropriate and necessary for supervising compliance.","evidenceIds":["e1","e2","e5","e6"]},"exceptions":[{"text":"When testing compliance with anti-discrimination legislation under article 42/1, the card need not be shown and the inspectors need not disclose their capacity.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-8e32747f3e3f6c9302f61dd5, p-9e4b5916c26f7e22be69899c).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: background for any inspection-support material; no product behaviour follows directly.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d

- inputSha256: `c868a6974ed3bc9f808491122681e0d663347e297a73f85fc73f8f26547222b1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b196ea6621681caaf187ca23 (context), flemish-vlarem-ii-1995/p-370c3425fda3b2439ee83657 (cited), flemish-vlarem-ii-1995/p-c3de5d26e0f3ee3198002b78 (context), flemish-vlarem-ii-1995/p-f7e135b5e4943923446384af (context), flemish-vlarem-ii-1995/p-e7999b777417aa49f2cd29ca (cited), flemish-vlarem-ii-1995/p-c0f382fe074ab1453d8aeb7f (context), flemish-vlarem-ii-1995/p-a1197ef25655f8e47f7c9317 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (cited), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d","kind":"obligation","title":"VLAREM II arts. 5.2.2.1.0, 5.2.2.1.3 § 3 and 5.2.2.1.4 § 2: at a recycling park (rubric 2.2.1.b), collected asbestos-cement waste and other waste with bonded asbestos is stored separately from the other construction and demolition waste, may undergo no operation other than sorting, and every necessary measure is taken to prevent the spread of fibres; a mini recycling park may not collect asbestos-containing material","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-370c3425fda3b2439ee83657","versionStart":"2019-10-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7999b777417aa49f2cd29ca","versionStart":"2019-10-01","quote":"§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be1234e9a5ebb748a76f1e2c","versionStart":"2019-10-01","quote":"§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark."}],"actor":{"text":"Operator of a recycling park classified under rubric 2.2.1.b) (subsection 5.2.2.1).","evidenceIds":["e1"]},"action":{"text":"Store collected bonded-asbestos waste apart from other construction and demolition waste, perform no operation on it other than sorting, and prevent fibre release.","evidenceIds":["e2"]},"conditions":[{"text":"The waste is asbestos-cement waste or other waste in which asbestos is present in bonded form.","evidenceIds":["e2"]}],"exceptions":[{"text":"A mini recycling park may not collect asbestos-containing material at all.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These rules bind the recycling-park operator, not the person delivering waste; municipal acceptance rules (quantities, packaging, who may deliver) are set elsewhere and were not read.","Waste with non-bonded (friable) asbestos is not addressed by these passages.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13

- inputSha256: `05655fd86c1cd27c7e23d58dbb326bfd97f521c89739437dff4936d07f1243b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13","kind":"amendment","title":"Maintenance and inspection of central heating appliances (decree of the Flemish Government of 8 December 2006, art. 2, 5°, as amended by art. 39 of the decree of 1 October 2026, from 11 December 2026): the reference to the 2008 environmental enforcement decree and the body supervising the 1964 air-pollution act is replaced by a reference to art. 2, 10° of the Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit); the decree changes no maintenance, inspection or technician duty of the 2006 decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"ART 39. (vanaf 2026-12-11)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending the decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water.","evidenceIds":["e1"]},"action":{"text":"Replaces, in art. 2, 5° of that decree, the reference to the decree of 12 December 2008 implementing title XVI of the DABM (the body supervising the act of 28 December 1964 on air pollution) by a reference to art. 2, 10° of the decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e1","e2"]},"timing":[{"text":"The amended wording applies from 11 December 2026, the entry into force of the amending decree (art. 42).","evidenceIds":["e3","e4"]}],"limitations":["The 2006 decree on central heating appliances itself (in particular art. 2, 5°, which is not reproduced) is not archived in the repository: which body or official art. 2, 5° defines, and what art. 2, 10° of the Omgevingshandhavingsbesluit designates, were not verified. The report to the Government (explanatory text, passage p-127c1a9d509b4cecefd595ec, not law) says only that the reference to the Milieuhandhavingsbesluit is replaced because the Omgevingshandhavingsbesluit replaces it from 1 April 2026.","Nothing in the decree of 1 October 2026 changes who may maintain or inspect central heating appliances, the intervals, certificates or technician recognitions; those duties stay in the 2006 decree and VLAREL as they read before, and were not researched here.","Whether the reference was already dead between 1 April 2026 and 11 December 2026 (the period during which, according to the explanatory note, the Omgevingshandhavingsbesluit had replaced the Milieuhandhavingsbesluit) was not examined.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update after research on 9 December 2026: the 2006 decree is now archived as source flemish-central-heating-maintenance-decree-2006-12-08 (Codex consolidated text, SHA-256 33a9bae6…7b8ab3). Codex shows art. 2 in a version from 1 July 2024 to 10 December 2026 (passage p-106972f6665d7c325021f19f), where 5° defines 'de toezichthouder' by reference to the 2008 decree, and a future version from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3) where 5° reads 'de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving'; the other definitions of art. 2 are the same in both versions. This confirms that 5° defines the supervisor to whom certificates and reports are shown; the maintenance, inspection and reporting duties of the decree are proposed in lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-4c47150d-5b2b-4beb-81f8-9bb92382c167 and lk-8241c809-f724-46f0-8a9a-80570440fb41. Art. 2, 10° of the Omgevingshandhavingsbesluit itself was not read.","Update, 9 December 2026: the Omgevingshandhavingsbesluit of 23 May 2025 is now archived (`flemish-environmental-enforcement-government-decree-2025-05-23`); see the report flemish-environmental-enforcement-government-decree-2025-05-23.md for its supervisors and annexes. Art. 2, 10° of that decree was not separately researched."]}
```

## lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71

- inputSha256: `55ca85811a655dba54ceea1f43dfa9daae780869edce16a75cb5f463e23d9048`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-c971b4213ad9a2f2b36bcfda (context), social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (cited), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (cited), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (cited), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","kind":"prohibition","title":"Social Penal Code, article 24: when social inspectors may enter inhabited rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van brand of overstroming;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Tegen deze beslissing is geen beroep mogelijk."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van oproep vanuit die plaats;"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May enter inhabited rooms only in the five listed cases: to establish an infringement in the act, at the written prior request or with the written prior consent of the person who actually occupies the room, in case of a call from that place, in case of fire or flood, or with a search authorisation issued by the investigating judge.","evidenceIds":["e1","e2","e3","e4","e13","e5","e6"]},"conditions":[{"text":"During a visit of inhabited rooms the inspectors have the powers of sections 1 to 3 of the chapter, except the search for information carriers of article 28 and the powers of articles 30, 31, 32, 33 and 34, second paragraph; under § 5 (added by the Act of 15 May 2024, in force 1 July 2024) they may call on the police to carry out a search authorisation.","evidenceIds":["e10","e11","e12","e14"]}],"timing":[{"text":"The investigating judge decides within at most 48 hours of receiving the request, without appeal; a visit between 21:00 and 05:00 requires a specially reasoned request.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-3aa6f72235f2b6fa595c84bb, p-505b2baa3a161f6dea333327, p-6ee93de0fd9f67172d9ab109). Context passages outside the package: p-fea356e9abe17aa11a6d6035.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The exceptions in § 4 are only partly quoted. Flie relevance: background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b6d9ee0b-f63f-439e-898a-57c7c49076de

- inputSha256: `d70606bf6e2fe4108c535f864749126cf855976895f70fad7d08fabe1dc649ca`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-19ef6e162d7045f536785570 (context), flemish-vlarem-ii-1995/p-4ddf005a2d77a379d1bc69f7 (cited), flemish-vlarem-ii-1995/p-dae815db509f94546f92b967 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b6d9ee0b-f63f-439e-898a-57c7c49076de","kind":"threshold","title":"VLAREM II annex 2.5.1 (environmental quality standards for air, as extracted with art. 5.32.7bis.2.3): asbestos fibres (length over 5 µm, diameter under 3 µm, measured by transmission electron microscopy) have a guide value of 500 fibres/m3 and a limit value of 1,000 fibres/m3 as annual average concentrations measured on a 24- or 48-hour basis, and a limit value of 5,000 fibres/m3 as maximum average concentration over 24 hours; volumes are reduced to 293 K and 101.3 kPa and equivalent methods following a code of good practice are allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities assessing it, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets guide and limit values for asbestos fibres in ambient air.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Any other measurement method equivalent under a code of good practice is allowed.","evidenceIds":["e4"]}],"quantities":[{"text":"Guide value 500 asbestos fibres/m3 (annual average); limit value 1,000 fibres/m3 (annual average, 24- or 48-hour sampling); 5,000 fibres/m3 maximum average over 24 hours; fibres l > 5 µm, d < 3 µm; volume at 293 K and 101.3 kPa.","evidenceIds":["e1","e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The mechanical extraction places annex 2.5.1 inside the passage labelled art. 5.32.7bis (clay-pigeon shooting noise); the annex heading reads '(vanaf 2019-10-01)'. The relation between these ambient-air standards and the separate occupational exposure limit for asbestos (Codex on well-being at work, e.g. lk-0d5fa656) is not addressed; the values are not a site or workplace limit and Flie must not present them as proof that demolition or removal work is safe or compliant.","How annex 2.5.1 is used (by the authorities, in permits or in investigations) was not researched.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions.","From 11 December 2026 the decree of 1 October 2026 amending VLAREM II for EU air-quality rules changes art. 2.5.1.1 § 1 so that the air standards are those of annexes 2.5.1 and 2.5.3 (annex 2.5.8 is repealed); annex 2.5.1 itself, including these asbestos values, is not replaced or amended by that decree (see lk-2865ad83-b079-4dd2-a617-bdb2add1c791)."]}
```

## lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5

- inputSha256: `78ca37e6694ea2e27e1a773cc329ed56f65bf2f1cc813930a28ba112091b95d8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a77c8e3271f616da56914c55 (context), social-penal-code-2010/p-87bd590fedb882b5dcb8ad75 (cited), social-penal-code-2010/p-14e19e4fa305f7ce6439158d (cited), social-penal-code-2010/p-15673ff26b9dec068acb87b7 (cited), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","kind":"reference","title":"Social Penal Code, article 39: inspectors' images in inhabited rooms and their evidential value","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-87bd590fedb882b5dcb8ad75","quote":"§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May make findings by means of images; in inhabited rooms only with an authorisation of the investigating judge, regardless of the technical means or carrier.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Findings made with such images count as evidence until proven otherwise if the listed conditions are met, including recording the day, date, time and exact place, and attaching the images to the official report.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"The judge's authorisation is not required in the case described in the article, linked to an infringement during work after which a workplace accident occurred or could occur (wording only partly quoted).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-14e19e4fa305f7ce6439158d, p-1d011a9824134d693136fb56). Context passages outside the package: p-15673ff26b9dec068acb87b7, p-87bd590fedb882b5dcb8ad75.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The mechanical label of passage p-1d011a98 says article 24 § 3; the text belongs to article 39 § 3. Flie relevance: background; Flie's own work-order photos are not inspector images.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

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

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### pc124-cao-2023-09-14-basic-safety p-7442816d555ebd4f062826e5 (context by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
174204/CO/124) om haar in overeenstemming te 174204/CO/124) afin de la mettre en conformité
brengen met de artikelen 50bis t.e.m. 50septies aux articles 50bis à 50septies de l'arrêté royal du
van het koninklijk besluit van 25 januari 2001 25 janvier 2001 concernant les chantiers
betreffende de tijdelijke of mobiele bouwplaatsen, temporaires ou mobiles, tels qu'ajoutés par
zoals toegevoegd door het koninklijk besluit van 7 l'arrêté royal du 7 avril 2023 fixant une formation
april 2023 tot vaststelling van een de base en sécurité concernant les chantiers
basisveiligheidsopleiding met betrekking tot temporaires ou mobiles et visant l'amélioration
tijdelijke of mobiele bouwplaatsen en tot de la communication sur les chantiers
verbetering van de communicatie op tijdelijke of temporaires ou mobiles (Moniteur du 14 avril
mobiele bouwplaatsen (Staatsblad van 14 april 2023).
2023).
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (cited by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (context by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (context by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
Artikel 6. Artikel 14 van de voormelde cao van 12 Article 6. L'article 14 de la CCT du 12 mai 2022
mei 2002 wordt vervangen door de volgende précitée est remplacé par la disposition suivante:
bepaling:
"Het Beheerscomité bedoeld in artikel 23 van de "Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv wordt belast met een statuts de Constructiv est chargé d'une évaluation
evaluatie om de 2 jaar van de toepassing van deze tous les 2 ans de l'application de cette convention
overeenkomst en van de opleidingen die door deze et des formations organisées par cette
overeenkomst worden georganiseerd." convention."
Artikel7. Deze overeenkomst wordt gesloten voor Article 7. Cette convention est conclue pour une
onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15
2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités
opzeggingsmodaliteiten als de cao die zij wijzigt. de dénonciation que la cet qu'elle modifie.
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 2
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (cited by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (cited by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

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

### social-penal-code-2010 p-c992b7342dede5672a63780c (context by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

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

### social-penal-code-2010 p-7e59cdb8e9dc781b0ef1c2bf (context by lk-889141c4-031c-4b4e-a276-286d1299c1e1)

```text
Art. 18. Finaliteitsbeginsel
De sociaal inspecteurs oefenen de in dit hoofdstuk bedoelde bevoegdheden uit met het oog op het toezicht op
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede met het oog op het
toezicht op de naleving van de bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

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

### social-penal-code-2010 p-c971b4213ad9a2f2b36bcfda (context by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
Art. 24.Toegang tot de bewoonde ruimten
```

### social-penal-code-2010 p-6ee93de0fd9f67172d9ab109 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :
- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;
- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het
verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;
- in geval van oproep vanuit die plaats;
- in geval van brand of overstroming;
- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de
onderzoeksrechter.
```

### social-penal-code-2010 p-fea356e9abe17aa11a6d6035 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 2. Voor het bekomen van een machtiging tot visitatie richten de sociaal inspecteurs een met redenen omkleed
verzoek aan de onderzoeksrechter. Dit verzoek bevat minstens de volgende gegevens :
- de identificatie van de bewoonde ruimten die het voorwerp zijn van de visitatie;
- de wetgeving die het voorwerp is van het toezicht en waarvoor de sociaal inspecteurs van oordeel zijn een
machtiging tot visitatie nodig te hebben;
- wanneer dit het geval is, de eventuele inbreuken die het voorwerp zijn van het toezicht;
- alle bescheiden en inlichtingen waaruit blijkt dat het gebruik van dit middel nodig is.
Een machtiging tot visitatie kan door de sociaal inspecteurs worden bekomen voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt
gemotiveerd.
```

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek.
De beslissing van de onderzoeksrechter is met redenen omkleed.
De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd.
Tegen deze beslissing is geen beroep mogelijk.
Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan
worden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot
het bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het
dossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd.
```

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden
bedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van
informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,
tweede lid.
[1 § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot
visitatie uit te voeren.]1
----------
(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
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

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (cited by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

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

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context by lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5)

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

