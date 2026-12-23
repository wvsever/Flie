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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-bb005969-7580-4afa-8e86-eb018b8e76b0

- inputSha256: `8b66e012bb632dd8d23270404ac2d93bc97d7bc993115aa71274811be17093a8`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-b4a257fe37633dc841901ebe (context), brussels-waste-ordinance-2012/p-b74e0d4be5c2d23db02d8782 (cited), brussels-waste-ordinance-2012/p-6798378f73b4230128d3f313 (context), brussels-waste-ordinance-2012/p-0254ebff1b769b650af71aff (context), brussels-waste-ordinance-2012/p-4a46553e3fd1127360c1c39d (cited), brussels-waste-ordinance-2012/p-bceab1c04299e90438e73ea3 (context), brussels-waste-ordinance-2012/p-12e113129d88c2774dcda83e (cited), brussels-soil-ordinance-2009/p-b6901288798bbce45a715626 (context), brussels-soil-ordinance-2009/p-40ed65ecf2579212f251d628 (cited), brussels-soil-ordinance-2009/p-d8a88ee85f87c463259b6ade (context), brussels-brudalex-2016/p-e4ebcf4fde990015ae578473 (context), brussels-brudalex-2016/p-ab2132c9a6196180a0d2af90 (cited), brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (cited), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb005969-7580-4afa-8e86-eb018b8e76b0","kind":"definition","title":"Brussels waste ordinance art. 3, 1°, 4/2°, 7° and 8° and art. 5, 3°: construction and demolition waste is waste produced by construction and demolition activities; whoever's activities produce waste is a waste producer and the producer or the person in possession is the holder; soil in situ, including unexcavated contaminated soil, and buildings permanently connected to the ground fall outside the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" afvalstof \" : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;"},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" bouw- en sloopafval \" : afvalstoffen die geproduceerd worden door bouw- en sloopwerkzaamheden ;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" afvalstoffenproducent \" : eenieder wiens activiteiten afvalstoffen voortbrengen (eerste producent) of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" afvalstoffenhouder \" : de afvalstoffen-producent dan wel de persoon die de afvalstoffen in zijn bezit heeft;"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"Stedelijk afval omvat niet afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-4a46553e3fd1127360c1c39d","quote":"Art. 5.Deze ordonnantie is niet van toepassing op :"},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-4a46553e3fd1127360c1c39d","quote":"bodem (in situ) met inbegrip van niet-uitgegraven verontreinigde grond en duurzaam met de bodem verbonden gebouwen;"},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-12e113129d88c2774dcda83e","quote":"(2)<ORD 2021-05-06/01, art. 2, 008; Inwerkingtreding : 22-05-2021>"},{"id":"e9","sourceId":"brussels-soil-ordinance-2009","passageId":"p-40ed65ecf2579212f251d628","quote":"Om bodemaantasting te voorkomen, legt de Regering de voorwaarden vast voor het gebruik, het transport, de opslag, de behandeling en de traceerbaarheid van uitgegraven en aangevulde grond."},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"\"grond\": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling"},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder \"afvalstoffenhouder\", in de aangegeven volgorde:\n1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;\n2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-7bac1a1bcb0ae9756961a79f","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone whose activities produce waste (first producer), or who carries out pre-processing, mixing or other operations changing its nature or composition, is a waste producer; the holder is the producer or the person who has the waste in its possession. A contractor whose site work produces waste appears to fall under the first-producer wording, but this was not verified against case law or guidance.","evidenceIds":["e3","e4"]},"action":{"text":"Defines waste as any substance or object the holder discards, intends to discard or must discard, and construction and demolition waste as waste produced by construction and demolition activities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Excavated soil: the soil ordinance leaves the conditions for the use, transport, storage, treatment and traceability of excavated and backfilled soil to the Government (art. 72). Brudalex chapter 9 of title IV (inserted with effect from 1 August 2025) covers soil released by excavation and, for that chapter and without prejudice to art. 3, 8° of this ordinance, names as waste holder, in that order, the principal of the earthworks at the excavation site (such as the building owner), then the contractor responsible for the earthworks, then others.","evidenceIds":["e9","e10","e11","e12"]}],"exceptions":[{"text":"The ordinance does not apply to soil in situ, including unexcavated contaminated soil, or to buildings permanently connected to the ground; excavated soil is therefore not excluded by this point.","evidenceIds":["e6","e7"]},{"text":"Construction and demolition waste is excluded from the definition of municipal waste (stedelijk afval).","evidenceIds":["e5"]}],"timing":[{"text":"The definition of construction and demolition waste (4/2°), marked [2 ...]2, was inserted by the ordinance of 6 May 2021, in force 22 May 2021 per the footnote of art. 3.","evidenceIds":["e8"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The definition of construction and demolition waste was inserted by a later amendment (marked [2 ...]2 in the consolidated text); its footnote (in the next passage of art. 3) gives 22 May 2021. Read for the follow-up of 10 December 2026: soil ordinance art. 72 (brussels-soil-ordinance-2009, Justel consolidation updated to 12 May 2021) and Brudalex art. 4.9.1 (brussels-brudalex-2016). The rest of Brudalex chapter 9 (technical report, transport authorisation through a registered soil management organisation, arts. 4.9.10 to 4.9.14) and other duties in the soil ordinance (for example art. 13, § 6: an exploratory soil investigation when soil pollution is found while preparing or carrying out excavation works, at the expense of whoever carries them out or has them carried out) were read but not turned into claims here. How the Brudalex order of waste holders relates to the producer and holder definitions above was not settled.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587

- inputSha256: `d8bafb2f4fd9a796f32b61363d70d1842d969bfc08e8204444becd33980713ff`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","kind":"obligation","title":"Brudalex art. 3.7.1 (separate collection of non-household waste, version of 23 June 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams, including PMD packaging, paper and cardboard, glass, bio-waste, hazardous waste, extended-producer-responsibility waste, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping and rubble; waste of chapter 17 of the waste list (construction and demolition waste) is sorted by the holder or carried to a permitted sorting installation; holders of waste from building and demolition sites that need no declaration or environmental permit are exempt from § 1 except for sorting hazardous waste (art. 3.7.1 § 3 does not mention § 2, so the chapter 17 rule is not stated to be lifted)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region, including the holder of waste produced on a building or demolition site.","evidenceIds":["e1","e4"]},"action":{"text":"Sorts the listed streams (PMD packaging up to 8 litres, dry clean paper and cardboard, packaging glass, bio-waste, hazardous waste, EPR waste and used cooking oil, textiles, metals, wood, hard plastics, EPS, plastic film, plastic strapping, animal by-products, infectious care waste, rubble), and either sorts chapter 17 construction and demolition waste or carries it, or has it carried, to a permitted sorting installation.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The holder of waste from building and demolition sites that are not subject to a declaration or environmental permit under the permits ordinance is exempt from § 1, except for sorting hazardous waste.","evidenceIds":["e4"]}],"timing":[{"text":"§ 1 in the wording of the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites, amended by Brudalex art. 5.1; separate proposition); whether § 2 (chapter 17 waste) also falls under the § 3 exemption is not stated in the text: § 3 only excludes § 1.","Art. 19 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) and is not quoted here: its § 2 obliges every producer or holder of waste to sort it in accordance with the regulations in force. The waste list (Commission Decision 2000/532/EC, per Brudalex art. 1.9) was not read. § 4 of art. 3.7.1 (waste arising on board vehicles, trains, aircraft and ships) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-cbf53107-b4ef-4191-9720-3f804cecbe3a

- inputSha256: `089b7da792df2caad4ef4a039035654c49e457f625b48ba724763de407f57ebe`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-d613bd655a356f87a7effdec (context), brussels-brudalex-2016/p-894a6a635a0a14272fb854e2 (cited), brussels-brudalex-2016/p-672298096b2c5ae3b0be74e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cbf53107-b4ef-4191-9720-3f804cecbe3a","kind":"obligation","title":"Brudalex art. 4.9.14 (soil management report, in force from 1 August 2025): on the basis of the use declaration or receipt declaration, the registered soil management organisation issues a soil management report to the waste producer and the end user, or the contractor or subcontractor it engaged, confirming the intended use in or on the soil and its compliance with the approved technical report and transport authorisation; no report is issued for soils used in a soil treatment authorised by Bruxelles Environnement, where the final declaration confirms compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.\nHet grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.\nIn dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Registered soil management organisation; recipients: the waste producer and the end user or the contractor or subcontractor it engaged.","evidenceIds":["e1"]},"action":{"text":"Issues a soil management report confirming the intended use and its compliance with the approved technical report and transport authorisation.","evidenceIds":["e1"]},"exceptions":[{"text":"No soil management report for soils used in a soil treatment authorised by Bruxelles Environnement; the final declaration confirms compliance instead.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Under art. 3.6.3 (future law from 13 August 2027) soils not used in accordance with the management report lose end-of-waste status (separate proposition). A contractor would typically keep this report in the site file; that is a product inference, not in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb

- inputSha256: `fa41fb0bd898f0476e2d2b2a109d8a4796508f0b6af5bd20433c0c6c2c24ea49`
- dependencyDigests: `{"lk-349a1333-7f41-4ac3-aee0-3d21d7aab860": "06c0c40276905ecff29028e91e6526bb234cce3d418083db0ee7fb410f09a1c0", "lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "6b31a990cf78117c70020c98f3dbc953a134229b2e9b4abce9e7fb251ecacce1"}`
- passages: brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (cited), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb","kind":"obligation","title":"Brudalex art. 4.8.2 § 1 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): within the scope of chapter 8 on recycled aggregates (art. 4.8.1 §§ 1, 5 and 6, including aggregates for use in or on the soil under chapter 9), operating a fixed crusher in the Brussels-Capital Region is subject to an environmental permit for rubric 48 of the classified-installations list of 4 March 1999","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-4af54cb81c573440ef962d58","quote":"Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"Operator of a fixed crusher in the Brussels-Capital Region producing recycled aggregates.","evidenceIds":["e1","e3"]},"action":{"text":"Holds an environmental permit for rubric 48 before operating the fixed crusher.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e2","e3","e5","e6","e7"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","Rubric 48 classes (mechanical treatment of non-hazardous waste by total motive power, class 2 from 2 to 20 kW, 1B above) are recorded from the 2016 table in lk-349a1333-7f41-4ac3-aee0-3d21d7aab860; the current consolidated classification list is not archived. The application requirements of art. 4.8.3 are separate records (lk-5f6e1832-311f-4b6f-96d9-50b8e827d823 application form and applicant conditions; lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5 prior affiliation). Mobile crushers on building and demolition sites register under § 2 instead (lk-70015619-4f26-4909-8d8f-ab850f25c646).","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.2 § 1.","LR5 improvement 2026-12-16: the blind Opus final reviews run-lr5-opus-w20-g4-fa (f1, MAJOR) and -g4-fb (f1, MINOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.2 § 1 (environmental permit for a fixed crusher)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e2","e6"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."},{"type":"DEPENDS_ON","target":"lk-349a1333-7f41-4ac3-aee0-3d21d7aab860","evidenceIds":["e1"],"note":"The permit is required for rubric 48 of the classification list of 4 March 1999 (target record: rubric 48 row as inserted by Brudalex art. 5.1)."}]}
```

## lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4

- inputSha256: `fdaa5dc65f27a4ae0b56965a5251431592bf3d3122ba38a960481a9c6170405f`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (cited), brussels-brudalex-2016/p-ad2798bb587ef753e5ab4f9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","kind":"exception","title":"Brudalex arts. 4.9.6 and 4.9.7 (in force from 1 August 2025): by derogation from art. 4.9.4, soil may be reused on the parcel where it was excavated if contaminants are below 80% of the intervention values and it causes no increase of pollution and contains no contaminants that must be remediated; existing fill with only orphan PAH or heavy-metal contamination may be reused on the same parcel within the footprint and depth of fill of the same nature and equal or higher concentrations (no hazardous waste, at most 1% non-stony foreign matter, no risk or use restriction), or within a work zone below 80% of the intervention values without changing any parcel's inventory status; soils processed into another material may be used under art. 4.8.7","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"Art. 4.9.6. [1 § 1. In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die op hetzelfde perceel van waar ze ontgraven zijn in of op de bodem gebruikt worden, indien de concentraties aan verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de bodemordonnantie en dit onder de volgende cumulatieve voorwaarden:\n1. de gronden brengen geen toename van verontreiniging teweeg in de zin van artikel 3 25° van de ordonnantie bodem. In dit opzicht betreffen de overschrijdingen van de saneringsnormen in deze gronden uitsluitend (groepen van) verontreinigingen die i) de saneringsnormen van de ter plekke zijnde bodem, in de onmiddellijke omtrek van de uitgraving overschrijden en ii) die geen (groepen van) te saneren verontreinigingen zijn;\n2. de verontreinigingen betreffen geen stoffen die, overeenkomstig de ordonnantie bodem, door sanering moeten behandeld worden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"§ 2. In afwijking van de voorwaarden van artikel 4.9.4 en 4.9.5 § 1 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een zelfde perceel van waar ze ontgraven is in of op de bodem hergebruikt worden, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;\n2. ze bevat geen gevaarlijke afvalstoffen en ze is zelf geen gevaarlijke afvalstof;\n3. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;\n4. ze wordt gebruikt in een zone van het perceel waar een reeds bestaande ophoging van dezelfde aard aanwezig is en waarvan de maximale en gemiddelde concentraties aan polycyclische aromatische koolwaterstoffen en zware metalen gelijk of hoger zijn;\n5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"§ 3. In afwijking met de voorwaarden van artikel 4.9.4 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een werkzone, in of op de bodem gebruikt worden, indien de concentraties aan deze verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de ordonnantie bodem en dit onder de volgende cumulatieve voorwaarden:\n1. ze veroorzaakt geen inschrijving van een perceel of wijziging van de categorie van een perceel in de inventaris van de bodemtoestand;\n2. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;\n3. ze veroorzaakt geen toename van verontreiniging in de zin van artikel 3 25° van de ordonnantie bodem;\n4. ze wordt gebruikt in een zone waar een reeds bestaande ophoging van dezelfde aard aanwezig is;\n5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-d9808de8cebaeba70cb310f4","quote":"Art. 4.9.7. [1 In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die verwerkt worden in een ander materiaal gebruikt worden volgens de voorwaarden van artikel 4.8.7.]1"}],"actor":{"text":"Earthworks contractor or client reusing excavated soil or existing fill on the same parcel or within a work zone of one project in the Brussels-Capital Region.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May reuse soil or existing fill in or on the soil by derogation from art. 4.9.4 (and, for existing fill on the same parcel, from art. 4.9.5 § 1) if the cumulative conditions of the relevant paragraph are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Same parcel (§ 1): contaminant concentrations below 80% of the intervention values; no increase of pollution (exceedances of remediation standards only for contaminants that already exceed them in the surrounding soil and are not to be remediated); no substances that must be remediated.","evidenceIds":["e1"]},{"text":"Existing fill on the same parcel (§ 2, by derogation from art. 4.9.4 and from art. 4.9.5 § 1): only orphan PAH or heavy-metal contamination; non-stony foreign matter at most 1% by mass and volume; no hazardous waste and not itself hazardous waste; no risk or use restriction; used where existing fill of the same nature with equal or higher maximum and average concentrations lies; within its horizontal limits and depth.","evidenceIds":["e2"]},{"text":"Existing fill in a work zone (§ 3): below 80% of the intervention values; no new inventory entry or category change for any parcel; no risk or use restriction; no increase of pollution; within existing fill of the same nature and its limits and depth.","evidenceIds":["e3"]}],"exceptions":[{"text":"Soils processed into another material may be used under the quality conditions of art. 4.8.7 (art. 4.9.7).","evidenceIds":["e5"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"80% of the intervention values (§§ 1 and 3); 1% non-stony foreign matter (§ 2).","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Art. 4.8.7, to which art. 4.9.7 refers, is future law from 13 August 2027 (separate proposition); how art. 4.9.7 applies before that date was not resolved. The intervention values and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, not read here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d910e98c-efb7-4ce3-bc5a-3b709689d032

- inputSha256: `4a60fca75ed941b7f86a84ff4644c03ad01ca5ca2cbeb4a3fe5f33e61f9efc63`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e4ebcf4fde990015ae578473 (context), brussels-brudalex-2016/p-ab2132c9a6196180a0d2af90 (cited), brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (cited), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d910e98c-efb7-4ce3-bc5a-3b709689d032","kind":"definition","title":"Brudalex art. 4.9.1 (soils and recycled aggregates in or on the soil, in force from 1 August 2025): 'soil' (grond) is excavated or treated solid soil material with at most 25% by mass stony foreign matter and at most 1% by mass and volume other foreign matter; 'use in or on the soil' is filling, levelling, stabilising or raising ground in contact with the soil, outside a construction; 'existing fill' is a man-made layer placed before 20 January 2005; for chapter 9 the 'waste holder' is, in this order, the client of the earthworks at the excavation site (developer, owner of real rights), the contractor responsible for the earthworks, the collector, dealer or broker, or the permitted collection or treatment facility; the chapter covers soils and recycled aggregates used in or on the soil","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"1° \"grond\": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.\nDitzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"2° \"gebruik in of op de bodem\": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"4° \"reeds bestaande ophoging\": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder \"afvalstoffenhouder\", in de aangegeven volgorde:\n1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;\n2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;\n3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;\n4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"§ 3. Dit hoofdstuk is van toepassing op het gebruik van:\n1. gronden;\n2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-7bac1a1bcb0ae9756961a79f","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Clients, earthworks contractors, waste collectors and treatment facilities dealing with excavated soil or recycled aggregates used in or on the soil in the Brussels-Capital Region.","evidenceIds":["e4"]},"action":{"text":"Apply the chapter 9 definitions, including the ranked designation of the 'waste holder' (client first, then the contractor responsible for the earthworks).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The ranking applies 'in the given order' at the excavation site; it is without prejudice to the general definition in art. 3, 8° of the waste ordinance.","evidenceIds":["e4"]}],"timing":[{"text":"'Existing fill' covers layers placed by man before 20 January 2005.","evidenceIds":["e3"]},{"text":"Art. 4.9.1 was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025.","evidenceIds":["e6"]}],"quantities":[{"text":"Soil: stony foreign matter at most 25% by mass, other foreign matter at most 1% by mass and volume.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Point 3° (list of foreign matter) and 5° ('work zone') are summarised only in part; the ranking of the waste holder decides who bears duties such as the technical report (art. 4.9.11 § 2) but the passage does not say how the ranking works when the client is absent.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e2044324-950c-428f-8769-02d3923bc2be

- inputSha256: `6a549c6f910a11064b3e1a76b9363366dad5f08e26649f5762305f68454c182e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b5301b70fd07695cfff023f8 (cited), brussels-brudalex-2016/p-a5b24b84b838b0f9c136b737 (cited), brussels-brudalex-2016/p-152c6e95ceb199406b9a64af (context), brussels-brudalex-2016/p-fa10355aaf03d15f5a1fce5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2044324-950c-428f-8769-02d3923bc2be","kind":"obligation","title":"Brudalex art. 4.9.11 (technical report, in force from 1 August 2025): before soil or recycled aggregates are used in or on the soil, the initial waste holder has a technical report drawn up and sends it to a registered soil management organisation, which approves or rejects it or asks for additions within 30 days (then 15 days after receiving them) and states the conditions of use; no report is needed for soil from a parcel not in the soil-status inventory or only in category 1 with less than 250 m³ excavated on that parcel, soil from a soil treatment used under its conformity declaration or limited-duration treatment, soil reused on the spot on the public road where the works are not on a category 0 parcel, or soil from outside Brussels below 250 m³ with no sign of pollution","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:\n1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;\n2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;\n3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;\n4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:\n- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;\n- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.\n§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.\n§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:\n- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;\n- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-b5301b70fd07695cfff023f8","quote":"§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel."}],"actor":{"text":"The initial waste holder of the excavated soil or aggregates (under art. 4.9.1 § 2 first the client of the earthworks, then the contractor responsible for them).","evidenceIds":["e2"]},"action":{"text":"Has a technical report drawn up by a soil-pollution expert and sends it to a registered soil management organisation before the soil or aggregates are used in or on the soil.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The organisation approves or not within 30 days, or imposes additions within a reasonable period and then decides within 15 days; the approval states the conditions of use and is notified to the initial waste holder and the holder of real rights of the excavation parcel.","evidenceIds":["e4"]}],"exceptions":[{"text":"No technical report: (1) soil from a parcel not in the soil-status inventory or only in category 1, with less than 250 m³ excavated on that parcel; (2) soil from a soil treatment used under the conformity declaration of the remediation or risk-management proposal or a limited-duration treatment; (3) soil reused on the spot on the public road, the works not being on a category 0 parcel; (4) soil from outside the Brussels-Capital Region, less than 250 m³ in total, with no indication of pollution.","evidenceIds":["e1"]}],"timing":[{"text":"Report sent before use; 30 days for the organisation's decision, 15 days after additions; in force from 1 August 2025.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"250 m³ thresholds in exceptions (1) and (4).","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Arts. 4.9.9, 4.9.12 and 4.9.13 (same archived source, in force 1 August 2025) were read for the second opinion; they are not quoted here and have no proposition yet. Art. 4.9.12: the party ordering the transport and the carrier are registered with a registered soil management organisation; a prior transport declaration (or, for reuse on the parcel of excavation, a use declaration by the waste holder) goes to the organisation, which answers within five days with a request to complete, an objection, or a transport or use authorisation; the traceability documents follow within five days after each transport. Art. 4.9.13: the end user, or the contractor or subcontractor it engaged, sends a receipt declaration within fifteen days after receiving the material. Art. 4.9.9: the waste holder and the end user put clauses in the tender or contract documents that guarantee the chapter is applied. Art. 4.9.8 (electronic exchange) is marked with an in-force date of 13 August 2027.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902

- inputSha256: `2823e730836166fa01cdafc83e1ca297df7fd8797712d05b968a9ab1937f4d34`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-582efe46fc005c0d30e5ae21 (context), brussels-brudalex-2016/p-b2e7bf6ce6861c880672ded8 (cited), brussels-brudalex-2016/p-a016ae5210d6f3a8a55b2e6e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902","kind":"obligation","title":"Brudalex art. 2.4.24 § 5 (waste oils): waste oils from professional activities are collected by the professional users entrusting them to licensed collectors, licensed collection installations or licensed treatment undertakings","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-b2e7bf6ce6861c880672ded8","quote":"§ 5. De inzameling van afgewerkte oliën uit beroepsactiviteiten gebeurt door dat de beroepsgebruikers deze toevertrouwen aan vergunde inzamelaars, vergunde inzamelinstallaties of vergunde verwerkingsbedrijven."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-b2e7bf6ce6861c880672ded8","quote":"§ 2. In afwijking van artikel 2.2.3 van deze titel zijn de kleinhandelaars in nieuwe oliën die op een zichtbare plaats in al hun verkooppunten duidelijk leesbare informatie verstrekken over de door de producenten ingerichte inzamelpunten, niet verplicht om de huishoudelijke afgewerkte oliën die hen door een consument worden teruggebracht, te aanvaarden."}],"actor":{"text":"Professional users of oils in the Brussels-Capital Region, such as a construction company servicing its machines and vehicles.","evidenceIds":["e1"]},"action":{"text":"Entrust waste oils from their professional activities to licensed collectors, licensed collection installations or licensed treatment undertakings.","evidenceIds":["e1"]},"exceptions":[{"text":"Retailers of new oils that display clearly legible information on the producers' collection points need not accept household waste oils returned by consumers (a household rule, not a route for professional oils).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 2.4.24 is shown without amendment markers; whether in force on 9 December 2026 was not verified.","The waste-oil section of Brudalex (arts. 2.4.22 to 2.4.29, same archived source) has no definition of waste oils; art. 2.4.22 defines only the collection and regeneration percentages and art. 2.4.23 applies extended producer responsibility to household and non-household waste oils. Producers' take-back, collection-rate (90%) and regeneration (85%) targets in arts. 2.4.24, 2.4.28 and 2.4.29 bind producers, not users. Under art. 2.4.26 § 2 the producer reimburses non-household users a flat rate for any take-back costs, and under art. 2.4.27 a treatment contribution limited to the extra cost may be asked from a professional user whose waste oils are mixed with solvents, cleaning products, antifreeze, PCB/PCT, fuels or other substances; neither is quoted here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e4e2a16f-053a-4bb8-b41e-ecb956203267

- inputSha256: `ea31ca44da17945eca944508fc6790969d0536f4d0df73635d7963d874e31aa0`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context), brussels-brudalex-2016/p-7014d11d38f98b9a4337408a (cited), brussels-brudalex-2016/p-0c57958f912cae5e3441d6a4 (cited), brussels-brudalex-2016/p-887e64be3229d9eb1b766b4e (cited), brussels-brudalex-2016/p-338f855cc5e11c0f08ac1a33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4e2a16f-053a-4bb8-b41e-ecb956203267","kind":"obligation","title":"Brudalex arts. 1.3 and 1.4 (Brussels waste decree of 1 December 2016): traceability of waste is guaranteed by a traceability document; for non-hazardous waste it contains at least the date of transport or delivery (or collection frequency), the name, address and enterprise number of the waste holder and the pick-up address, the collector, dealer or broker and the carrier(s) with their registration numbers, the receiving undertaking, the D or R code, the quantity, a description and the waste-list code; for hazardous waste also composition and physical properties, type and number of packages and special transport instructions; an invoice containing these data can serve as the document, and for recycled aggregates not used in or on the soil the data of the declaration of conformity apply instead","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-7014d11d38f98b9a4337408a","quote":"Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:\n1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;\n2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;\n3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;\n4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;\n5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;\n6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);\n7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;\n8. omschrijving van de afvalstoffen;\n9. de code van de afvalstoffenlijst."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:\n1. samenstelling en fysische eigenschappen van de afvalstof;\n2. type en aantal verpakkingen;\n3. speciale instructies voor het vervoer indien van toepassing."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.\n2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-887e64be3229d9eb1b766b4e","quote":"§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:\n1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;\n2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;\n3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-887e64be3229d9eb1b766b4e","quote":"(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever issues or keeps the traceability document for a waste transfer in the Brussels-Capital Region (waste holder, collector, carrier, receiving undertaking), including a contractor removing construction and demolition waste.","evidenceIds":["e1"]},"action":{"text":"Ensures traceability of waste through a traceability document containing at least the listed data.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Non-hazardous waste: date of transport or delivery (or collection frequency); name, address and enterprise number of the waste holder and the pick-up address if different; name, address and registration or recognition number of the collector, dealer or broker; name, address and registration number of the carrier(s); name, enterprise number and operating address of the receiving undertaking; D or R code; quantity in t, kg or m³ (or a summary of collected quantities); description; waste-list code.","evidenceIds":["e2"]},{"text":"Hazardous waste additionally: composition and physical properties, type and number of packages, special transport instructions if applicable.","evidenceIds":["e3"]},{"text":"Soils and recycled aggregates intended for use in or on the soil (§ 7): in addition to §§ 1 and 2, where applicable, the reference and date of the approval of the technical report and of the soil-movement authorisation, of the conformity declaration of the remediation or risk-management proposal, and of the notification of a limited-duration treatment.","evidenceIds":["e7"]}],"exceptions":[{"text":"Household waste is outside this traceability until accepted by a licensed installation or undertaking for collection, disposal or recovery.","evidenceIds":["e1"]},{"text":"An invoice containing the data of §§ 1 and 2 can serve as traceability document.","evidenceIds":["e4"]},{"text":"For recycled aggregates intended for use not in or on the soil, the document contains the data of the declaration of conformity of arts. 4.8.15-4.8.16 as confirmed in the aggregates management report.","evidenceIds":["e5"]},{"text":"For cross-border shipments under Regulation (EC) 1013/2006, and for animal by-products (except category 3 catering waste), the documents of those regulations count as traceability document.","evidenceIds":["e6"]}],"timing":[{"text":"§§ 6 and 7 were added by the decree of 24 October 2024, art. 1.3, in force on 1 August 2025.","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Arts. 1.3 and 1.4 as shown; § 5 was added by the decree of 23 June 2022 (in force 8 August 2022) and §§ 6 and 7 by the decree of 24 October 2024 (in force 1 August 2025), per the notes under the article. Whether this is the text in force on 9 December 2026 was not verified.","Art. 46 of the waste ordinance of 14 June 2012 (archived as brussels-waste-ordinance-2012) requires a traceability document for hazardous waste and lets the Government extend the duty to non-hazardous non-household waste; it is not quoted here. The model document of Bruxelles Environnement (§ 4) was not read. Who fills in and signs the document before transport is set by art. 1.5 § 5 (the waste holder carrying or having carried its own waste, or the collector, dealer or broker; no proposition yet), and the signature of the person accepting the waste by art. 1.6 (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-eda75a99-6e52-4f3a-9940-1963623c0596

- inputSha256: `2d761fe2c0ae9e560635088089e4731117cc51f1f352867b1448a4cb8138cf8a`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f6480217b69e525573532d8a (context), brussels-brudalex-2016/p-7747ef2999515141f34a33d4 (cited), brussels-brudalex-2016/p-05e60dcd546793525364c452 (cited), brussels-brudalex-2016/p-27769583c369bfd3b3db73b0 (cited), brussels-brudalex-2016/p-c5a30fa26404ddbd51dc4df9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eda75a99-6e52-4f3a-9940-1963623c0596","kind":"exception","title":"Brudalex arts. 3.5.15-3.5.17 (installations collecting waste as an accessory activity, version of 23 June 2022): an installation collecting, as a side activity, waste from several operating sites of the same person (same enterprise number, with a list of the sites kept), from persons on the same business park (non-hazardous waste, list kept) or from other holders (same kind and sector, at most 500 kg per delivery, list kept), and retailers' take-back points, is exempt from the authorisation as waste collection installation, without prejudice to the authorisation for the waste store; sections 1 and 2 of the chapter do not apply to it, and waste collected there may not be carried on to another such installation","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"Art. 3.5.15.[1 De bepalingen van huidige afdeling zijn enkel van toepassing op de hieronder vermelde inrichtingen gelegen in het Brussels Hoofdstedelijk Gewest die het inzamelen van afvalstoffen als nevenactiviteit uitoefenen:\n1° De inzamelinrichting van afvalstoffen afkomstig van verschillende uitbatingszetels van eenzelfde natuurlijke of rechtspersoon, onder de volgende voorwaarden:\n1. de inrichting en de verschillende uitbatingszetels beschikken over één en hetzelfde ondernemingsnummer;\n2. een lijst wordt bijgehouden van de uitbatingszetels waarvan afvalstoffen ingezameld worden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"3° De inzamelinrichting van afvalstoffen afkomstig van verschillende natuurlijke en rechtspersonen die gevestigd zijn op hetzelfde bedrijventerrein, onder de volgende voorwaarden:\n1. de afvalstoffen zijn geen gevaarlijke afvalstoffen of zijn dierlijke bijproducten bepaald in artikel 4.5.1. § 3;\n2. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden.\n4° De inzamelinrichting van afvalstoffen afkomstig van andere afvalstoffenhouders, onder de volgende voorwaarden:\n1. de ingezamelde afvalstoffen zijn van dezelfde soort en afkomstig van eenzelfde sector als degene van de inrichting of de ingezamelde afvalstoffen zijn de dierenkadavers bepaald in artikel 4.5.1. § 3;\n2. de hoeveelheid ingezamelde afvalstoffen bedraagt per afgifte maximaal 500 kg;\n3. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-05e60dcd546793525364c452","quote":"Art. 3.5.16. § 1. Onverminderd de verplichting een toelating te verkrijgen voor de opslagplaats van afvalstoffen, is de inrichting vallend onder deze afdeling vrijgesteld van de verplichting tot het verkrijgen van een toelating als een inrichting voor het inzamelen van afvalstoffen.\n§ 2. Deze inrichting is niet onderworpen aan de bepalingen van afdelingen 1 en 2 van dit hoofdstuk."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-27769583c369bfd3b3db73b0","quote":"Art. 3.5.17. De afvalstoffen ingezameld in een inrichting zoals bedoeld in deze afdeling mogen niet worden vervoerd naar een andere inrichting vallend onder deze afdeling."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"(1)<BESL 2022-06-23/14, art. 1.27, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"5° De exploitatiezetel van de kleinhandelaar waar afvalstoffen in het kader van de uitgebreide producentenverantwoordelijkheid, volgens titel II worden teruggenomen. De afvalstoffen worden rechtstreeks aangebracht door de consument.\n6° De exploitatiezetel van de kleinhandelaar waar afvalstoffen worden teruggenomen buiten het kader van de uitgebreide producentenverantwoordelijkheid. De afvalstoffen zijn van gelijke aard als de verkochte producten en worden rechtstreeks aangebracht door de consument ]1."}],"actor":{"text":"Operator of an installation in the Brussels-Capital Region that collects waste as a side activity, for example a contractor's depot that gathers waste from its own sites.","evidenceIds":["e1"]},"action":{"text":"Is exempt from the authorisation as a waste collection installation and from sections 1 and 2 of chapter 5 of title III, but still needs the authorisation for the waste store, and may not pass the collected waste on to another such installation.","evidenceIds":["e3","e4"]},"conditions":[{"text":"1°: waste from several operating sites of the same natural or legal person; the installation and those sites have one and the same enterprise number, and a list of the sites is kept.","evidenceIds":["e1"]},{"text":"3°: waste from several persons established on the same business park, not hazardous (or the animal by-products of art. 4.5.1 § 3), list of persons kept; 4°: waste from other holders, of the same kind and sector as the installation's own (or the animal carcasses of art. 4.5.1 § 3), at most 500 kg per delivery, list kept.","evidenceIds":["e2"]},{"text":"5° and 6°: the retailer's operating site where waste is taken back under extended producer responsibility (title II), or outside it when the waste is of the same nature as the products sold; in both cases brought directly by the consumer.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 3.5.15 wording of the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 500 kg per delivery for collection from other holders (4°).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Whether a contractor's 'operating sites' (uitbatingszetels) include temporary building sites, rather than fixed establishments registered under the enterprise number, is not settled by the text; this proposition does not decide it.","Linked rules: delivery to a 1° facility needs no traceability document (art. 1.6 § 2) and a producer carrying its own waste to such a facility need not register as carrier (art. 3.1.1); the storage authorisation (classified-installation rubrics 45 and 47) still applies.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-waste-ordinance-2012 p-b4a257fe37633dc841901ebe (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 2. Deze ordonnantie zet Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot opheffing van een aantal Richtlijn en om.
Deze ordonnantie zet, in haar toepassingsgebied, Richtlijn 2008/99/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende de bescherming van het milieu door middel van het strafrecht om.
HOOFDSTUK 2. - Algemene bepalingen
Afdeling 1. - Definities
```

### brussels-waste-ordinance-2012 p-b74e0d4be5c2d23db02d8782 (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 3.Voor de toepassing van deze ordonnantie wordt verstaan onder :
1° " afvalstof " : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
2° " gevaarlijke afvalstof " : een afvalstof die een of meer van de in bijlage 3 genoemde gevaarlijke eigenschappen bezit;
[2 2/1° " niet-gevaarlijke afvalstof " : een afvalstof die niet onder 2° valt ;]2
3° " afgewerkte olie " : alle soorten minerale of synthetische smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor zij oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsmede smeerolie, olie voor turbines en hydraulische oliën;
4° " bioafval " : biologisch afbreekbaar tuin- en plantsoenafval, levensmiddelen- en keukenafval [2 van huishoudens, kantoren, restaurants, groothandel, kantines]2, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
[2 4/1° " levensmiddelenafval " : alle levensmiddelen als omschreven in artikel 2 van Verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad die afvalstoffen zijn geworden ;]2
[2 4/2° " bouw- en sloopafval " : afvalstoffen die geproduceerd worden door bouw- en sloopwerkzaamheden ;]2
5° " huishoudelijke afvalstoffen " : afvalstoffen die afkomstig zijn van normale huishoudelijke activiteiten;
6° [2 " stedelijk afval " :
a) gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakking, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, en grofvuil, met inbegrip van matrassen en meubels ;
b) gemengd afval en gescheiden ingezameld afval uit andere bronnen indien dat afval in aard en samenstelling vergelijkbaar is met afval van huishoudens.
Stedelijk afval omvat niet afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval.
Deze definitie doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer tussen publieke en private actoren ;]2
7° " afvalstoffenproducent " : eenieder wiens activiteiten afvalstoffen voortbrengen (eerste producent) of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
8° " afvalstoffenhouder " : de afvalstoffen-producent dan wel de persoon die de afvalstoffen in zijn bezit heeft;
9° " handelaar " : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
10° " makelaar " : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
11° " inzamelaar " : elke onderneming die beroepsmatig afvalstoffen inzamelt;
12° " vervoerder " : elke onderneming die beroepsmatig afvalstoffen vervoert;
```

### brussels-waste-ordinance-2012 p-6798378f73b4230128d3f313 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
13° " producent van het product " : de persoon die beroepsmatig producten ontwikkelt, vervaardigt, behandelt, verwerkt, verkoopt of invoert;
[2 13/1° : " regeling voor uitgebreide producentenverantwoordelijkheid " : een reeks door de Regering vastgestelde maatregelen om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase van de levenscyclus van een product ;]2
14° " afvalstoffenbeheer " : inzameling, vervoer, nuttige toepassing [2 (inclusief sortering)]2 en verwijdering van afvalstoffen, met inbegrip van het toezicht op die handelingen en de nazorg voor de stortplaatsen na sluiting en met inbegrip van activiteiten van handelaars of makelaars;
15° " inzameling " : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om ze daarna te vervoeren naar een afvalverwerkingsinstallatie;
16° " gescheiden inzameling " : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
17° " preventie " : maatregelen die worden genomen voordat een stof, materiaal of product afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van producten of de verlenging van de levensduur van producten;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid; of
c) het gehalte aan [2 gevaarlijke]2 stoffen in materialen en producten;
18° " hergebruik " : elke handeling waarbij producten of componenten die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
19° " verwerking " : nuttige toepassing of verwijdering, met inbegrip van aan toepassing of verwijdering voorafgaande voorbereidende handelingen;
20° " nuttige toepassing " : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt. Bijlage 2 bevat een niet-limitatieve lijst van nuttige toepassingen;
[2 20/1° " materiaalterugwinning " : andere handeling voor nuttige toepassing dan de terugwinning van energie en de herverwerking tot materialen die bestemd zijn om te worden gebruikt als brandstoffen of andere middelen voor het opwekken van energie. Daartoe behoren onder meer voorbereiding voor hergebruik, recycling en opvulling ;
20/2° " opvulling " : handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om deze doelen te bereiken ;]2
21° " voorbereiding voor hergebruik " : elke nuttige toepassing bestaande uit controleren, schoonmaken of repareren, waarbij producten of componenten van producten, die afvalstoffen zijn geworden, worden klaargemaakt zodat ze zullen worden hergebruikt zonder dat verdere voorbehandeling nodig is;
22° " recycling " : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten, materialen of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dit omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
23° " verwijdering " : iedere handeling die geen nuttige toepassing is zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen. Bijlage 1 bevat een niet-limitatieve lijst van verwijderingshandelingen;
24° " regeneratie van afgewerkte oliën " : iedere recycling die door middel van zuivering van afgewerkte, met name door extractie van verontreinigingen, oxidatieproducten en additieven die deze oliën bevatten, basisolie oplevert;
25° " beste beschikbare technieken " : de beste beschikbare technieken gedefinieerd in artikel 3, 21°, van de ordonnantie van 5 juni 1997;
26° " afvalverbrandingsinstallatie " : elke uitrusting of vaste of mobiele technische eenheid die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. De thermische behandeling omvat de verbranding door oxidatie of elk ander thermisch behandelingsproces zoals pyrolise, vergassing en plasmaproces, voor zover de producten van de behandeling vervolgens worden verbrand;
```

### brussels-waste-ordinance-2012 p-0254ebff1b769b650af71aff (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 4.Bij deze ordonnantie worden maatregelen vastgesteld ter bescherming van het milieu en de menselijke gezondheid door preventie of beperking [1 van de productie van afvalstoffen en]1 van de negatieve gevolgen van de productie en het beheer van afvalstoffen, door beperking van gevolgen in het algemeen van het gebruik van hulpbronnen en door verbetering van de efficiëntie van het gebruik ervan [1 die van cruciaal belang zijn voor de overgang naar een circulaire economie en voor het waarborgen van het concurrentievermogen op de lange termijn]1.
----------
(1)<ORD 2021-05-06/01, art. 3, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-4a46553e3fd1127360c1c39d (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 5.Deze ordonnantie is niet van toepassing op :
1° afvalwater onderworpen aan de bepalingen van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, van de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid of hun uitvoeringsmaatregelen;
2° gasvormige effluenten die in de atmosfeer worden uitgestoten en het koolstofdioxide dat wordt opgevangen en getransporteerd met het oog op de geologische opslag ervan en dat daadwerkelijk wordt opgeslagen in geologische formaties overeenkomstig Richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van koolstofdioxide of uitgesloten van het toepassingsdomein van die Richtlijn krachtens haar artikel 2, paragraaf 2;
3° bodem (in situ) met inbegrip van niet-uitgegraven verontreinigde grond en duurzaam met de bodem verbonden gebouwen;
4° radioactieve afvalstoffen andere dan de vrijgegeven afvalstoffen in de zin van het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
5° stoffelijke overschotten, met uitzondering van dierenlijken;
[1 6° stoffen die bestemd zijn voor gebruik als voedermiddelen als omschreven in artikel 3, paragraaf 2, onder g), van Verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad en die geen dierlijke bijproducten bevatten of daaruit bestaan.]1
----------
(1)<ORD 2021-05-06/01, art. 4, 008; Inwerkingtreding : 22-05-2021>
Afdeling 3. - Algemene principes
Onderafdeling 1. - Afvalhiërarchie
```

### brussels-waste-ordinance-2012 p-bceab1c04299e90438e73ea3 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 6.Bij het opstellen van wetgeving en beleidsinitiatieven voor de preventie en het beheer van afvalstoffen wordt als prioriteitsvolgorde de volgende afvalhiërarchie gehanteerd :
1° preventie;
2° voorbereiding voor hergebruik;
3° recycling;
4° andere nuttige toepassing, met name energieterugwinning; en tevens
5° verwijdering.
De Regering kan beslissen dat wordt afgeweken van de in het eerste lid beoogde hiërarchie, wanneer de voor bepaalde afvalstromen goedgekeurde maatregelen het mogelijk maken om over het geheel genomen een beter milieuresultaat te bereiken en indien dit op grond van het levenscyclusdenken met betrekking tot de algemene effecten van het produceren en beheren van dergelijke afvalstoffen gerechtvaardigd is.
Er wordt rekening gehouden met de algemene milieubeschermingsprincipes, zoals het voorzorgs- en duurzaamheidsbeginsel, de technische uitvoerbaarheid en economische haalbaarheid, de bescherming van hulpbronnen, alsook met de algemene effecten voor milieu en menselijke gezondheid en op economisch en maatschappelijk gebied, overeenkomstig de artikelen 4 en 17.
[1 De Regering maakt gebruik van economische instrumenten en andere maatregelen om prikkels te bieden voor de toepassing van de afvalstoffenhiërarchie, zoals die welke zijn vermeld in bijlage 5 of andere passende instrumenten en maatregelen.]1
----------
(1)<ORD 2021-05-06/01, art. 5, 008; Inwerkingtreding : 22-05-2021>
Onderafdeling 2. - Beginselen van zelfvoorziening en nabijheid
```

### brussels-waste-ordinance-2012 p-12e113129d88c2774dcda83e (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
27° " ingedeelde inrichting " : de gehele ingedeelde inrichting gedefinieerd in artikel 3, 1° van de ordonnantie van 5 juni 1997;
28° " milieuvergunning " : de toelating voor ingedeelde inrichtingen van klasse I.A, I.B en II in overeenstemming met de ordonnantie van 5 juni 1997;
29° " aangifte " : de verrichte aangifte betreffende de ingedeelde inrichtingen van klasse III en I.C in overeenstemming met de ordonnantie van 5 juni 1997;
30° " erkenning " : de afgeleverde erkenning in overeenstemming met titel IV van de ordonnantie van 5 juni 1997;
31° " registratie " : de verrichte registratie in overeenstemming met titel IVbis van de ordonnantie van 5 juni 1997;
32° [2 " Leefmilieu Brussel " : de instelling van openbaar nut als bedoeld in artikel 1, § 1, van het koninklijk besluit van 8 maart 1989 tot oprichting van Leefmilieu Brussel, bevestigd bij artikel 41 van de wet van 16 juni 1989 houdende diverse institutionele hervormingen;]2
33° " Agentschap " : Gewestelijk Agentschap voor Netheid, opgericht door de ordonnantie van 19 juli 1990 houdende oprichting van het Gewestelijk Agentschap voor Netheid;
34° " Verordening (EG) nr. 1013/2006 " : Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
35° " Richtlijn 2008/98/EG " : Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal Richtlijn en;
36° " ordonnantie van 5 juni 1997 " : de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
37° " ordonnantie van 25 maart 1999 " : de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu;
38° " ordonnantie van 18 maart 2004 " : de ordonnantie van 18 maart 2004 betreffende de milieueffectenbeoordeling van bepaalde plannen en programma's.
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(2)<ORD 2021-05-06/01, art. 2, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Doel en toepassingsgebied
```

### brussels-soil-ordinance-2009 p-b6901288798bbce45a715626 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 71.§ 1. De houders van de verplichting inzake behandeling van de bodemverontreiniging die de afwijking bedoeld in artikel 17, § 2, wensen toe te passen of de verplichting bedoeld in artikel 23, § 3, wensen over te dragen, stellen aan het Instituut per aangetekend schrijven [1 of via elektronische weg]1 een bedrag ter financiële zekerheid voor dat overeenstemt met de [2 ...]2 geraamde kostprijs voor de uitvoering van de verplichting inzake de behandeling van de bodemverontreiniging. Dat bedrag wordt berekend en verantwoord door een bodemverontreinigingsdeskundige, rekening houdend met de reële situatie van het terrein [2 ...]2.
[2 § 1/1. De houders van de verplichting inzake behandeling van de bodemverontreiniging die de afwijking bedoeld in artikel 17, § 3 wensen toe te passen of deze verplichting bedoeld in artikel 23, § 3 wensen over te dragen, stellen aan het Instituut per aangetekend schrijven of via elektronische weg een bedrag ter financiële zekerheid voor dat overeenstemt met de maximale geraamde kostprijs voor de uitvoering van de verplichting inzake de behandeling van de bodemverontreiniging. Dat bedrag wordt berekend en verantwoord door een bodemverontreinigingsdeskundige, rekening houdend met de reële situatie van het terrein en, in voorkomend geval, de financieel minst gunstige hypothesen. ]2
§ 2. Deze financiële zekerheden kunnen de vorm aannemen van waarborgen, bankgaranties, of van het inpandgeven van gelden of effecten in handen van de instrumenterende notaris of verzekeringen. Ze worden gesteld ten voordele [2 van de overnemer van de zakelijke rechten ]2, binnen de termijn en volgens de modaliteiten die het Instituut bepaalt, onverminderd de bepalingen in § 3. De financiële zekerheden kunnen progressief vrijgegeven worden naar gelang de vorderingen van de uitvoering van de verplichting inzake behandeling van de bodemverontreiniging [2 , mits het gunstig advies van het Instituut. Een overnemer die gebruik wil maken van de financiële garantie, brengt het Instituut en de huidige houder van de verplichting er per aangetekend schrijven of via elektronische weg van op de hoogte dat hij houder van de verplichting inzake behandeling wil worden. ]2
§ 3. De Regering kan de aard en de modaliteiten voor de berekening en de samenstelling van de financiële zekerheden nader bepalen.
----------
(1)<ORD 2011-02-03/01, art. 3, 002; Inwerkingtreding : 04-02-2011>
(2)<ORD 2017-06-23/23, art. 75, 004; Inwerkingtreding : 23-07-2017>
Uitgegraven en aangevulde grond.
```

### brussels-soil-ordinance-2009 p-40ed65ecf2579212f251d628 (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 72. Om bodemaantasting te voorkomen, legt de Regering de voorwaarden vast voor het gebruik, het transport, de opslag, de behandeling en de traceerbaarheid van uitgegraven en aangevulde grond.
HOOFDSTUK IX. - Financiering.
[1 Fondsen, premies en subsidies]1
----------
(1)< ORD 2017-06-23/23, art. 76, 004; Inwerkingtreding : 23-07-2017>
```

### brussels-soil-ordinance-2009 p-d8a88ee85f87c463259b6ade (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 73.[1 §1.]1 Binnen de grenzen van het beschikbare budget kan het Instituut premies toekennen voor de uitvoering van een verkennend bodemonderzoek of de behandeling van een weesverontreiniging van de bodem.
De Regering bepaalt het bedrag, de begunstigden, de toekenningsvoorwaarden en de aanvraag- en toekenningsprocedure van de premies.
[1 Deze premies dekken de totale kostprijs van het verkennend bodemonderzoek indien er geen verontreiniging vastgesteld is of in het geval van een weesverontreiniging. Bij aanwezigheid van een weesverontreiniging dekken deze premies ook de totale kostprijs van de daaropvolgende onderzoeken en voorstellen. De Regering kan, uitzonderlijk, in feite of in rechte, de premies voor risicobeheer of de sanering van weesverontreinigingen verhogen. De redenen waarom een aanvullende financiële steun toegekend zou kunnen worden, worden in een uitvoeringsbesluit vastgelegd ;]1
[1 § 2. Een gewestelijk fonds voor de behandeling van weesverontreinigingen in de bodem kan opgericht worden, dat hierna " het Fonds " wordt genoemd.
De opdracht van het Fonds is om alle of een deel van de kosten terug te betalen die ter uitvoering van deze ordonnantie voor de behandeling van deze verontreiniging werden gemaakt door de houders van verplichtingen die voortvloeien uit de toepassing van de ordonnantie of door het Instituut met toepassing van de ordonnantie. Elke tussenkomst van het Fonds maakt het voorwerp uit van een overeenkomst tussen het Fonds en de begunstigde.
De Regering kan onder meer het financieringsbeleid, de voorwaarden en de tegemoetkomingsgrenzen van het Fonds bepalen en de tussenkomstprocedure verduidelijken. ]1
----------
(1)<ORD 2017-06-23/23, art. 76, 004; Inwerkingtreding : 23-07-2017>
Sectorale overeenkomsten.
```

### brussels-brudalex-2016 p-e4ebcf4fde990015ae578473 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0, lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.8.30. [1 Rapportering aan Leefmilieu Brussel
De geregistreerde beheerorganisatie bezorgt jaarlijks aan Leefmilieu Brussel, vóór 15 maart van het jaar volgend op het boekjaar, een rapport dat minstens volgende gegevens bevat:
1. de hoeveelheid geproduceerde gerecycleerde granulaten voor een gebruik niet in of op de bodem in het Brussels Hoofdstedelijk Gewest, per breker op basis van de conformiteitsverklaringen en plaats van productie;
2. de hoeveelheid gebruikte gerecycleerde granulaten niet in of op de bodem in het Brussels Hoofdstedelijk Gewest op basis van de ontvangstmeldingen en de toepassingen zoals bepaald in artikel 4.8.1;
3. het jaarverslag van de werking van de geregistreerde beheerorganisatie met inbegrip van het aantal periodieke controles per breker.
De vorm en de modaliteiten van deze rapportering worden bepaald door Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 9. [1 - Gronden en gerecycleerde granulaten gebruikt in of op de bodem]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ab2132c9a6196180a0d2af90 (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0, lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.9.1. [1 § 1. In dit hoofdstuk zijn de volgende definities van toepassing:
1° "grond": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.
Ditzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;
2° "gebruik in of op de bodem": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;
3° "bodemvreemde stoffen": stoffen of afvalstoffen die niet aanwezig zijn in een natuurlijke onverstoorde bodem, waaronder:
- bodemvreemde stenen zoals metselwerkpuin, betonpuin en steenslag;
- bodemvreemd steenachtig materiaal zoals asfaltpuin, freesasfalt, slakken, assen, sintels, glas, tegels, keramiek, kunstleien, cellenbeton, geëxpandeerde klei;
- bodemvreemd niet-steenachtig materiaal zoals plastic, gips, kalk, roofing, bitumen, rubber, isolatiematerialen (zoals piepschuim), metalen (zoals bouten, moeren, schroot), hout (behandeld of onbehandeld), asbestverdacht materiaal, papier, kurk, textiel;
4° "reeds bestaande ophoging": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);
5° "werkzone": de zone die vastgesteld is in het kader van eenzelfde project en die bestaat uit een geheel van aaneensluitende percelen met soortgelijke kenmerken. Het betreft kenmerken die een betekenisvol effect op het milieu hebben of een betekenisvol risico voor de volksgezondheid inhouden.
§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder "afvalstoffenhouder", in de aangegeven volgorde:
1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;
2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;
3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;
4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen.
§ 3. Dit hoofdstuk is van toepassing op het gebruik van:
1. gronden;
2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8.
§ 4. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0, lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0, lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (context by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-d613bd655a356f87a7effdec (context by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.13. [1 Ontvangstverklaring
Na de ontvangst van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, maakt de eindgebruiker, of de door hem gelaste aannemer of onderaannemer, binnen een termijn van vijftien dagen, een ontvangstverklaring over aan de grondbeheerorganisatie.
Door middel van deze ontvangstverklaring bevestigt ofwel de eindgebruiker ofwel de aannemer of de door hem gelaste aannemer of onderaannemer, de geleverde hoeveelheden en het beoogde gebruik overeenkomstig de bepalingen van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-894a6a635a0a14272fb854e2 (cited by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.14. [1 Grondbeheerrapport
§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.
Het grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating.
§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.
In dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 4. [1 - Grondbeheerorganisatie]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-672298096b2c5ae3b0be74e2 (context by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.15. [1 § 1. Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen.
§ 2. De registratieaanvraag gebeurt met behulp van het formulier dat Leefmilieu Brussel ter beschikking stelt. De minimale inhoud van dit formulier is vastgesteld in bijlage 21 van huidig besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (cited by lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (cited by lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (cited by lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.3. [1 Toelatingsaanvraag
§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit.
§ 4. De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing.
§ 5. De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Productie van gerecycleerde granulaten]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (context by lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.4.TOEKOMSTIG_RECHT.
[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:
1. de correcte positie van de installatie;
2. de activiteitsstatus van de installatie;
3. de productieperiode.
§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen.
§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf.
§ 4. Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker.
Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken.
§ 5. Het puin bevat de volgende stoffen en materialen niet:
1. teerhoudend asfalt;
2. roofing;
3. spoorwegballast;
4. vlieg- en bodemassen, slakken.
Het puin is niet:
1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;
2. afkomstig van een site waar een brand heeft plaatsgevonden;
3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;
4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen.
De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem.
```

### brussels-brudalex-2016 p-63972c5e61480dc55a17f533 (context by lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4)

```text
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-067ce8fe470d4ee5255b07fe (cited by lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4)

```text
Art. 4.9.6. [1 § 1. In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die op hetzelfde perceel van waar ze ontgraven zijn in of op de bodem gebruikt worden, indien de concentraties aan verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de bodemordonnantie en dit onder de volgende cumulatieve voorwaarden:
1. de gronden brengen geen toename van verontreiniging teweeg in de zin van artikel 3 25° van de ordonnantie bodem. In dit opzicht betreffen de overschrijdingen van de saneringsnormen in deze gronden uitsluitend (groepen van) verontreinigingen die i) de saneringsnormen van de ter plekke zijnde bodem, in de onmiddellijke omtrek van de uitgraving overschrijden en ii) die geen (groepen van) te saneren verontreinigingen zijn;
2. de verontreinigingen betreffen geen stoffen die, overeenkomstig de ordonnantie bodem, door sanering moeten behandeld worden.
§ 2. In afwijking van de voorwaarden van artikel 4.9.4 en 4.9.5 § 1 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een zelfde perceel van waar ze ontgraven is in of op de bodem hergebruikt worden, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;
2. ze bevat geen gevaarlijke afvalstoffen en ze is zelf geen gevaarlijke afvalstof;
3. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;
4. ze wordt gebruikt in een zone van het perceel waar een reeds bestaande ophoging van dezelfde aard aanwezig is en waarvan de maximale en gemiddelde concentraties aan polycyclische aromatische koolwaterstoffen en zware metalen gelijk of hoger zijn;
5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.
§ 3. In afwijking met de voorwaarden van artikel 4.9.4 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een werkzone, in of op de bodem gebruikt worden, indien de concentraties aan deze verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de ordonnantie bodem en dit onder de volgende cumulatieve voorwaarden:
1. ze veroorzaakt geen inschrijving van een perceel of wijziging van de categorie van een perceel in de inventaris van de bodemtoestand;
2. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;
3. ze veroorzaakt geen toename van verontreiniging in de zin van artikel 3 25° van de ordonnantie bodem;
4. ze wordt gebruikt in een zone waar een reeds bestaande ophoging van dezelfde aard aanwezig is;
5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 4. [1 - Ander gebruik van gronden]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-d9808de8cebaeba70cb310f4 (cited by lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4)

```text
Art. 4.9.7. [1 In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die verwerkt worden in een ander materiaal gebruikt worden volgens de voorwaarden van artikel 4.8.7.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Traceerbaarheidsprocedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ad2798bb587ef753e5ab4f9b (context by lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4)

```text
Art. 4.9.8.De uitwisseling van de in deze administratieve procedure voorziene documenten gebeurt via elektronische weg.[1 De uitwisseling van de in deze administratieve procedure voorziene documenten gebeurt via elektronische weg.]1
----------
(1)<BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b5301b70fd07695cfff023f8 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.10. [1 Technisch verslag
§ 1. Het technisch verslag bepaalt de milieuhygiënische kwaliteit van de gronden en de gerecycleerde granulaten met een beoogd gebruik in of op de bodem.
§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel.
§ 3. Een verslag met betrekking tot het gebruik van gronden, opgesteld overeenkomstig de bepalingen van een ander Belgisch gewest, kan gelijk gesteld worden met een technisch verslag, overeenkomstig de bepalingen van dit besluit, onder de volgende cumulatieve voorwaarden:
1. het is opgesteld door een volgens de ordonnantie bodem erkend bodemverontreinigingsdeskundige;
2. het omvat een evaluatie van de gebruiksvoorwaarden zoals bepaald in artikelen 4.9.4, 4.9.5 et 4.9.6.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-a5b24b84b838b0f9c136b737 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.11. [1 Uitvoering, kennisgeving en goedkeuring van het technisch verslag
§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:
1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;
2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;
3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;
4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria.
§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder.
§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten.
§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:
- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;
- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.
§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.
§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:
- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;
- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-152c6e95ceb199406b9a64af (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.12. [1 Vervoer en vervoerstoelating
§ 1. Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie.
§ 2. Vóór het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, bezorgt de opdrachtgever voor het vervoer, een voorafgaande aangifte tot vervoer aan de grondbeheerorganisatie.
§ 3. Vóór het gebruik van gronden op hetzelfde perceel van waar ze ontgraven zijn, bezorgt de afvalstoffenhouder een aangifte tot gebruik aan de grondbeheerorganisatie.
§ 4. Na ontvangst van de voorafgaande aangifte zoals bepaald in paragrafen 2 en 3, maakt de geregistreerde grondbeheerorganisatie binnen een termijn van vijf dagen, aan de aangever het volgende over:
- ofwel een beslissing dat de aangifte onvolledig is en waarin wordt verzocht om ze te vervolledigen. Na de ontvangst van de aanvullingen herbegint de procedure overeenkomstig de huidige paragraaf;
- ofwel een beslissing die zich verzet tegen het vervoer en het gebruik van grond of de gerecycleerde granulaten, wegens niet-naleving van de voorwaarden van dit hoofdstuk;
- ofwel een vervoerstoelating of een gebruikstoelating.
§ 5. De vervoerstoelating bevestigt het beoogde gebruik en staat toe dat de gronden of de gerecycleerde granulaten verplaatst worden naar een voorziene plaats van opslag, behandeling of gebruik.
§ 6. De opdrachtgever voor het vervoer maakt binnen een termijn van vijf dagen na elk transport, de traceerbaarheidsdocumenten over aan de grondbeheerorganisatie.
§ 7. Enkel partijen gronden of gerecycleerde granulaten van dezelfde milieuhygiënische kwaliteit mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders teneinde fysicochemische kruisverontreinigingen te voorkomen.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-fa10355aaf03d15f5a1fce5f (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.9. [1 De afvalstoffenhouder en de eindgebruiker nemen in de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten, clausules op die waarborgen dat de regels met betrekking tot de bepalingen van dit hoofdstuk, toegepast worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Administratieve procedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-582efe46fc005c0d30e5ae21 (context by lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 2.4.23. De uitgebreide producentenverantwoordelijkheid is van toepassing op afgewerkte huishoudelijke en andere dan huishoudelijke oliën.
Onderafdeling 2. - Terugnameplicht
```

### brussels-brudalex-2016 p-b2e7bf6ce6861c880672ded8 (cited by lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 2.4.24. § 1. De producent moet gratis de afgewerkte olie terugnemen die aan de distributeurs en de kleinhandelaars werd geleverd.
Hij bouwt een gratis inzamelnetwerk uit met een voldoende groot aantal inzamelpunten die evenwichtig geografisch verspreid zijn over het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van artikel 2.2.3 van deze titel zijn de kleinhandelaars in nieuwe oliën die op een zichtbare plaats in al hun verkooppunten duidelijk leesbare informatie verstrekken over de door de producenten ingerichte inzamelpunten, niet verplicht om de huishoudelijke afgewerkte oliën die hen door een consument worden teruggebracht, te aanvaarden.
§ 3. De producent moet de afgewerkte huishoudelijke olie die ingezameld werd door de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen, gratis terugnemen en ze in een hiertoe vergunde inrichting laten verwerken.
§ 4. In afwijking op artikel 2.2.3 § 1er, moeten de distributeur en de kleinhandelaar zoals vermeld in huidig artikel, niet de door hen aanvaardde afvalstoffen teruggeven aan de producent.
§ 5. De inzameling van afgewerkte oliën uit beroepsactiviteiten gebeurt door dat de beroepsgebruikers deze toevertrouwen aan vergunde inzamelaars, vergunde inzamelinstallaties of vergunde verwerkingsbedrijven.
§ 6. De producent is verplicht alle afgewerkte oliën afkomstig van de demonteercentra en de centra voor vernietiging en recycling van afgedankte voertuigen terug te nemen.
Onderafdeling 3. - Verwerking
```

### brussels-brudalex-2016 p-a016ae5210d6f3a8a55b2e6e (context by lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 2.4.25. De producent waarborgt dat de afgewerkte oliën bij voorkeur door regeneratie of hergebruik worden gevaloriseerd met inachtneming van de doelstellingen vermeld in artikel 2.4.29.
De overige afgewerkte oliën worden voor energieterugwinning verwerkt in een hiertoe vergunde installatie.
Onderafdeling 4. - Financiering
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7014d11d38f98b9a4337408a (cited by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming.
```

### brussels-brudalex-2016 p-0c57958f912cae5e3441d6a4 (cited by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.4.Traceerbaarheidsdocument
§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:
1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;
2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;
3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;
4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;
5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;
6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);
7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;
8. omschrijving van de afvalstoffen;
9. de code van de afvalstoffenlijst.
§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:
1. samenstelling en fysische eigenschappen van de afvalstof;
2. type en aantal verpakkingen;
3. speciale instructies voor het vervoer indien van toepassing.
§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument.
§ 4. Het Instituut kan een model van het traceerbaarheidsdocument ter beschikking stellen aan het publiek.
[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.
2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1
[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport.
```

### brussels-brudalex-2016 p-887e64be3229d9eb1b766b4e (cited by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:
1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;
2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;
3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2
----------
(1)<BESL 2022-06-23/14, art. 1.4, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-338f855cc5e11c0f08ac1a33 (context by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.5.Traceerbaarheid tijdens vervoer
§ 1. Uitgezonderd de gevallen voorzien in § 2, vergezelt een voldoende ingevuld traceerbaarheidsdocument steeds het vervoer van afvalstoffen.
§ 2. In de volgende gevallen kan het vervoer van afvalstoffen gebeuren zonder een traceerbaarheidsdocument:
1. [1 de inzameling in één ophaalronde bij de eerste producenten op voorwaarde dat de lijst van ophaalpunten beschikbaar is in het voertuig:
- van niet gevaarlijke afvalstoffen, of
- van keukenafval en etensresten van categorie 3]1;
2. de inzameling van marktafval en afvalstoffen afkomstig van het reinigen van riolen in één ophaalronde;
3. het vervoer van afvalstoffen onderworpen aan de uitgebreide producentenverantwoordelijkheid door de kleinhandelaar naar zijn uitbatingszetel;
4. het vervoer door de persoon die geen uitbater van een inzamel- of verwerkingsinrichting is, van zijn eigen afvalstoffen naar:
- [1 een inzamel- of verwerkingsinrichting van afvalstoffen voor zover de vervoerde hoeveelheid afvalstoffen niet groter is dan 500 kg en de afvalstoffen geen dierlijke bijproducten of afgeleide producten zijn bedoeld in Verordening (EG) nr. 1069/2009, of]1
- een inrichting zoals bepaald in artikel 3.5.15.
[1 5. het vervoer van mest tussen twee plaatsen op hetzelfde agrarische bedrijf.]1
§ 3. Het traceerbaarheidsdocument, volledig ingevuld, is aanwezig in het vervoersmiddel of kan onmiddellijk ter beschikking gesteld worden van de overheden die belast zijn met het uitvoeren van controles.
Bij gebruik van een traceerbaarheidsdocument in elektronische vorm, worden dit document en de ondersteunende software voorafgaand goedgekeurd door het Instituut.
§ 4. [1 ...]1
§ 5. Het traceerbaarheidsdocument wordt ingevuld en ondertekend vóór het vervoer van de afvalstoffen aanvangt, door:
- de afvalstoffenhouder die zijn eigen afvalstoffen vervoert of laat vervoeren, of
- de inzamelaar, handelaar of makelaar.
Hij is verantwoordelijk voor het opvolgen van het document en bewaart het volledig ingevulde document.
Het document wordt overhandigd aan de vervoerder.
```

### brussels-brudalex-2016 p-f6480217b69e525573532d8a (context by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.14. Informatiebord
Tenzij anders bepaald in de milieuvergunning van de inzamel- of verwerkingsinrichting en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang een informatiebord van minstens 1 m grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:
1. een beschrijving van de activiteiten van de inrichting;
2. naam, adres, ondernemingsnummer en het telefoonnummer van de uitbater;
3. vervaldatum van de vergunning: "Vergund tot ...";
4. normale openingsuren;
5. bij brand of onheil: telefoonnummer van de brandweerdiensten.
Afdeling 3. - Bepalingen voor sommige inzamelinrichtingen van afvalstoffen
```

### brussels-brudalex-2016 p-7747ef2999515141f34a33d4 (cited by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.15.[1 De bepalingen van huidige afdeling zijn enkel van toepassing op de hieronder vermelde inrichtingen gelegen in het Brussels Hoofdstedelijk Gewest die het inzamelen van afvalstoffen als nevenactiviteit uitoefenen:
1° De inzamelinrichting van afvalstoffen afkomstig van verschillende uitbatingszetels van eenzelfde natuurlijke of rechtspersoon, onder de volgende voorwaarden:
1. de inrichting en de verschillende uitbatingszetels beschikken over één en hetzelfde ondernemingsnummer;
2. een lijst wordt bijgehouden van de uitbatingszetels waarvan afvalstoffen ingezameld worden.
2° [...]
3° De inzamelinrichting van afvalstoffen afkomstig van verschillende natuurlijke en rechtspersonen die gevestigd zijn op hetzelfde bedrijventerrein, onder de volgende voorwaarden:
1. de afvalstoffen zijn geen gevaarlijke afvalstoffen of zijn dierlijke bijproducten bepaald in artikel 4.5.1. § 3;
2. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden.
4° De inzamelinrichting van afvalstoffen afkomstig van andere afvalstoffenhouders, onder de volgende voorwaarden:
1. de ingezamelde afvalstoffen zijn van dezelfde soort en afkomstig van eenzelfde sector als degene van de inrichting of de ingezamelde afvalstoffen zijn de dierenkadavers bepaald in artikel 4.5.1. § 3;
2. de hoeveelheid ingezamelde afvalstoffen bedraagt per afgifte maximaal 500 kg;
3. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden.
5° De exploitatiezetel van de kleinhandelaar waar afvalstoffen in het kader van de uitgebreide producentenverantwoordelijkheid, volgens titel II worden teruggenomen. De afvalstoffen worden rechtstreeks aangebracht door de consument.
6° De exploitatiezetel van de kleinhandelaar waar afvalstoffen worden teruggenomen buiten het kader van de uitgebreide producentenverantwoordelijkheid. De afvalstoffen zijn van gelijke aard als de verkochte producten en worden rechtstreeks aangebracht door de consument ]1.
----------
(1)<BESL 2022-06-23/14, art. 1.27, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-05e60dcd546793525364c452 (cited by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.16. § 1. Onverminderd de verplichting een toelating te verkrijgen voor de opslagplaats van afvalstoffen, is de inrichting vallend onder deze afdeling vrijgesteld van de verplichting tot het verkrijgen van een toelating als een inrichting voor het inzamelen van afvalstoffen.
§ 2. Deze inrichting is niet onderworpen aan de bepalingen van afdelingen 1 en 2 van dit hoofdstuk.
```

### brussels-brudalex-2016 p-27769583c369bfd3b3db73b0 (cited by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.17. De afvalstoffen ingezameld in een inrichting zoals bedoeld in deze afdeling mogen niet worden vervoerd naar een andere inrichting vallend onder deze afdeling.
Afdeling 4. [1 Bepalingen betreffende bijkomende inzamelpunten ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.28, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-c5a30fa26404ddbd51dc4df9 (context by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.18. [1 Toepassingsgebied
§ 1. De afdeling is van toepassing op inzamelpunten.
§ 2. De afdelingen 1, 2 en 3 van huidig hoofdstuk zijn niet van toepassing op inzamelpunten. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.28, 005; Inwerkingtreding : 08-08-2022>
```

