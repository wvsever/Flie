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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42

- inputSha256: `19d91645b6883fdced3ee0d07af2c5a09ad8b4d3c7292601db99a54858c14513`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42","kind":"exception","title":"Brudalex art. 4.9.6 § 2 (from 1 August 2025): by derogation from arts. 4.9.4 and 4.9.5 § 1, excavated existing fill with only orphan pollution by PAHs or heavy metals may be reused in or on the soil of the same parcel, within existing fill of the same nature with equal or higher concentrations and under further cumulative conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"§ 2. In afwijking van de voorwaarden van artikel 4.9.4 en 4.9.5 § 1 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een zelfde perceel van waar ze ontgraven is in of op de bodem hergebruikt worden, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;\n2. ze bevat geen gevaarlijke afvalstoffen en ze is zelf geen gevaarlijke afvalstof;\n3. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;\n4. ze wordt gebruikt in een zone van het perceel waar een reeds bestaande ophoging van dezelfde aard aanwezig is en waarvan de maximale en gemiddelde concentraties aan polycyclische aromatische koolwaterstoffen en zware metalen gelijk of hoger zijn;\n5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever reuses excavated existing fill on the parcel where it was excavated, for example an earthworks contractor or client.","evidenceIds":["e1"]},"action":{"text":"May reuse the fill in or on the soil of the same parcel by derogation from arts. 4.9.4 and 4.9.5 § 1.","evidenceIds":["e1"]},"conditions":[{"text":"The existing fill contains only orphan pollution by polycyclic aromatic hydrocarbons (PAHs) or heavy metals.","evidenceIds":["e1"]},{"text":"Cumulative conditions: foreign matter other than stony materials at most one per cent by mass and volume; no hazardous waste, and the fill is not itself hazardous waste; no risk or use restriction under the soil ordinance; use in a zone of the parcel with existing fill of the same nature whose maximum and average concentrations of PAHs and heavy metals are equal or higher; within the horizontal limits and depth of that fill.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"At most 1 % by mass and volume of non-stony foreign matter.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.6 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The intervention values, remediation standards, 'increase of pollution' (art. 3, 25°) and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, which was not read here.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only reuse of existing fill on the same parcel (art. 4.9.6 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: reuse of existing fill on the same parcel (art. 4.9.6 § 2)."}]}
```

## lk-8b2a1fdd-e341-464d-ab95-a12d072da39f

- inputSha256: `572381dbb59124bb34a1696b6c1124a4f1ae72d94dc76b2769ca26b1e475315c`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08cb072e3683f74841c83075 (context), brussels-brudalex-2016/p-3d1aff8e368e19fcb750dfea (cited), brussels-brudalex-2016/p-24da6e437dd31243626e0195 (cited), brussels-brudalex-2016/p-a24cfb18f6175e92eeb493b2 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b2a1fdd-e341-464d-ab95-a12d072da39f","kind":"deadline","title":"Brudalex art. 1.8 § 2: collectors, dealers and brokers of waste, and operators of waste collection or treatment facilities subject to an environmental permit (except art. 3.5.15 facilities), send the Institute a waste report every year before 15 March of the year after the reporting year","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:\n1. de inzamelaar, handelaar en makelaar van afvalstoffen;\n2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 3. Het afvalstoffenrapport wordt opgesteld per:\n- maatschappelijke zetel door de inzamelaar, handelaar en makelaar;\n- uitbatingszetel door de uitbater van de inzamel- of verwerkingsinrichting van afvalstoffen."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 2. Artikel 1.8 treedt in werking op 1 januari 2018."}],"actor":{"text":"Collectors, dealers and brokers of waste; operators of a waste collection or treatment facility subject to an environmental permit, for the waste they collect or treat and, as waste holder, for the waste they produce or hold.","evidenceIds":["e1"]},"action":{"text":"Send the Institute (Bruxelles Environnement) a waste report with at least the calendar-year totals per waste stream recorded in the waste register.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The report is drawn up per registered office by collectors, dealers and brokers, and per operating site by the operator of a collection or treatment facility (§ 3).","evidenceIds":["e3"]},{"text":"It is sent electronically, in the form and under the modalities set by the Institute (§ 5).","evidenceIds":["e4"]}],"exceptions":[{"text":"The operator of a facility described in art. 3.5.15 is excluded.","evidenceIds":["e1"]}],"timing":[{"text":"Every year, before 15 March of the year following the reporting year.","evidenceIds":["e1"]},{"text":"Art. 1.8 is in force from 1 January 2018.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.8 §§ 1-3 and 5. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. § 1, point 3 and § 5 carry amendment markers of the decree of 23 June 2022, in force 8 August 2022.","The breakdown of the report (§ 1, points 1 to 6) is quoted only in part.","Split on 23 December 2026 from lk-2f748e43-537e-4f5c-afdc-b927fb98bebf; this record states only the yearly waste report of collectors, dealers, brokers and permitted facilities (art. 1.8 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2f748e43-537e-4f5c-afdc-b927fb98bebf","evidenceIds":["e1"],"note":"Atomic successor: the yearly waste report of collectors, dealers, brokers and permitted facilities (art. 1.8 § 2)."}]}
```

## lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5

- inputSha256: `483ca87236462b0d1abf35659ba4ca04467e7e3a567ce6e7f6732b016eef5b4e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5","kind":"threshold","title":"Brudalex art. 4.9.5 § 3 (from 1 August 2025): soil or recycled aggregates not used under a construction must also keep at least 2 % organic matter in a root zone, guarantee the infiltration potential of the soil, avoid erosion and preserve the original biodiversity of the soil and the site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses soil or recycled aggregates in or on the soil other than under a construction; the text is in the passive.","evidenceIds":["e1"]},"action":{"text":"Meet the extra cumulative conditions of § 3, on top of art. 4.9.4 and §§ 1 and 2.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to soil or recycled aggregates that are not used under a construction. Conditions: organic matter in a root zone at least 2 %; preservation of the soil's infiltration potential guaranteed; erosion avoided; preservation of the original biodiversity of the soil and the site from before the start of the works.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"2 % organic matter in a root zone.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.5 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The soil conditions of § 1 are in lk-1322e283-e322-4d25-8907-83c79ab6fb8c and the aggregate conditions of § 2 in lk-dffe338a-e568-4c28-8ef0-ebfb88597b11.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Split on 23 December 2026 from lk-754a0b54-e2a8-4450-bff9-291567095365; this record states only the extra conditions for material not used under a construction (art. 4.9.5 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-754a0b54-e2a8-4450-bff9-291567095365","evidenceIds":["e1"],"note":"Atomic successor: the extra conditions for material not used under a construction (art. 4.9.5 § 3)."}]}
```

## lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3

- inputSha256: `ca94d6bc476c880b896bea504819dde350528b55769e9094bab9bf53295d4045`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3","kind":"obligation","title":"Brudalex art. 4.9.3 § 2 (from 1 August 2025): where soil or recycled aggregates are used in or on the soil contrary to chapter 9, the parcel is entered in category 0 of the soil-status inventory, unless it is already in category 4, and the material is removed under the soil ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The parcel on which the material was used; § 2 does not name who enters it in the inventory or who removes the material.","evidenceIds":["e1","e2"]},"action":{"text":"The parcel is entered in category 0 of the inventory of the soil status; the soil or aggregates are removed in accordance with the soil ordinance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Trigger: soil or recycled aggregates were used in or on the soil contrary to the provisions of chapter 9.","evidenceIds":["e1"]}],"exceptions":[{"text":"No entry in category 0 if the parcel is already in category 4.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.3 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The legal effects of category 0 under the soil ordinance (for example investigation duties on sale or permit) were not read here; who pays for removal is not stated in the passage.","Split on 23 December 2026 from lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9; this record states only the consequence for the parcel of use contrary to chapter 9 (art. 4.9.3 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","evidenceIds":["e1"],"note":"Atomic successor: the consequence for the parcel of use contrary to chapter 9 (art. 4.9.3 § 2)."}]}
```

## lk-cd03147d-da9a-4044-b917-e2375c56dcfd

- inputSha256: `d82616ca2db3ee1d4347621af72c869c498243294f2bed262a3ee69ef7a7ed7d`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (context), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (cited), brussels-brudalex-2016/p-ad2798bb587ef753e5ab4f9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd03147d-da9a-4044-b917-e2375c56dcfd","kind":"exception","title":"Brudalex art. 4.9.7 (from 1 August 2025): by derogation from art. 4.9.4, soil processed into another material may be used under the conditions of art. 4.8.7","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-d9808de8cebaeba70cb310f4","quote":"Art. 4.9.7. [1 In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die verwerkt worden in een ander materiaal gebruikt worden volgens de voorwaarden van artikel 4.8.7.]1"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-d9808de8cebaeba70cb310f4","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses soil that has been processed into another material.","evidenceIds":["e1"]},"action":{"text":"May use the soil under the conditions of art. 4.8.7, by derogation from art. 4.9.4.","evidenceIds":["e1"]},"conditions":[{"text":"The soil is processed into another material and the conditions of art. 4.8.7 are met.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.7. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Art. 4.8.7 is future law from 13 August 2027 (separate proposition). How art. 4.9.7 applies before that date is UNKNOWN.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only use of soil processed into another material (art. 4.9.7).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: use of soil processed into another material (art. 4.9.7)."}]}
```

## lk-cdde6063-8c55-497f-83c9-57ab88747864

- inputSha256: `57c9ed0b3ee93f676065c57efe2813d3a1a7cd940b2fae6402a13327a35146d3`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdde6063-8c55-497f-83c9-57ab88747864","kind":"exception","title":"Brudalex art. 4.9.6 § 1 (from 1 August 2025): by derogation from art. 4.9.4, soil may be used in or on the soil of the same parcel where it was excavated if contaminant concentrations are below 80 % of the intervention values, it causes no increase of pollution and it contains no substances that must be remediated","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"Art. 4.9.6. [1 § 1. In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die op hetzelfde perceel van waar ze ontgraven zijn in of op de bodem gebruikt worden, indien de concentraties aan verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de bodemordonnantie en dit onder de volgende cumulatieve voorwaarden:\n1. de gronden brengen geen toename van verontreiniging teweeg in de zin van artikel 3 25° van de ordonnantie bodem. In dit opzicht betreffen de overschrijdingen van de saneringsnormen in deze gronden uitsluitend (groepen van) verontreinigingen die i) de saneringsnormen van de ter plekke zijnde bodem, in de onmiddellijke omtrek van de uitgraving overschrijden en ii) die geen (groepen van) te saneren verontreinigingen zijn;\n2. de verontreinigingen betreffen geen stoffen die, overeenkomstig de ordonnantie bodem, door sanering moeten behandeld worden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever reuses excavated soil on the parcel where it was excavated, for example an earthworks contractor or client.","evidenceIds":["e1"]},"action":{"text":"May use the soil in or on the soil of the same parcel by derogation from art. 4.9.4.","evidenceIds":["e1"]},"conditions":[{"text":"Contaminant concentrations are below 80 % of the intervention values of the soil ordinance.","evidenceIds":["e1"]},{"text":"The soil causes no increase of pollution: exceedances of the remediation standards concern only (groups of) contaminants that already exceed those standards in the soil in the immediate surroundings of the excavation and that are not contaminants to be remediated.","evidenceIds":["e1"]},{"text":"The contaminants are not substances that must be treated by remediation under the soil ordinance.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Below 80 % of the intervention values.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.6 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The derogation concerns art. 4.9.4 only; art. 4.9.5 § 1 (stones, foreign matter, hazardous waste, invasive species) is not set aside.","The intervention values, remediation standards, 'increase of pollution' (art. 3, 25°) and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, which was not read here.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only reuse of excavated soil on the same parcel (art. 4.9.6 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: reuse of excavated soil on the same parcel (art. 4.9.6 § 1)."}]}
```

## lk-d90dd894-fefb-408b-a6da-1ebada24907f

- inputSha256: `de45c9812509ac409a0eaf18a09112b76300334bd6e78377a25e9ec79f776bc0`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-d053e19d5764c719369389d9 (context), brussels-brudalex-2016/p-e50e30cbadc796f4e7707316 (cited), brussels-brudalex-2016/p-0aedfed1d7dd2a6349244ca2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d90dd894-fefb-408b-a6da-1ebada24907f","kind":"prohibition","title":"Brudalex art. 2.4.5 § 1: batteries and accumulators are treated in a licensed treatment installation, waste batteries may not be disposed of without prior treatment aimed at full or partial recycling, and removing the acid from lead-acid batteries outside a licensed treatment installation is prohibited","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"§ 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's."}],"actor":{"text":"Whoever treats or disposes of waste batteries or removes the acid from them; § 1 names no one.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Treat batteries only in a licensed treatment installation, do not dispose of waste batteries without prior treatment aimed at full or partial recycling, and do not remove the acid from lead-acid batteries outside a licensed treatment installation.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 2.4.5 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","Regulation (EU) 2023/1542 on batteries applies in stages from 18 February 2024 and may have displaced parts of these rules. It is not archived and was not read; its effect on this rule is UNKNOWN.","§§ 2 and 3 of art. 2.4.5 (minimum treatment, storage conditions in treatment installations) are not covered.","Split on 23 December 2026 from lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a; this record states only treatment, disposal and acid removal of waste batteries (art. 2.4.5 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a","evidenceIds":["e1"],"note":"Atomic successor: treatment, disposal and acid removal of waste batteries (art. 2.4.5 § 1)."}]}
```

## lk-dffe338a-e568-4c28-8ef0-ebfb88597b11

- inputSha256: `40ba96a1c44b9553cdd33b0615cb1b52b00787c01bf39ccfda551583e67247bb`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (cited), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dffe338a-e568-4c28-8ef0-ebfb88597b11","kind":"threshold","title":"Brudalex art. 4.9.5 § 2 (from 1 August 2025): recycled aggregates are used in or on the soil only if other waste is at most 1 % by mass and volume, the layer is no thicker than strictly necessary for the building project, the grain size is below 4 mm on a parcel in the 'residential area' class (except specific applications in the code of good practice), and the parcel is not in the 'special zone' class","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 2. Onverminderd artikel 4.9.4 worden gerecycleerde granulaten enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan afvalstoffen andere dan de gerecycleerde granulaten zelf, bedraagt maximaal één massa- en volumeprocent;\n2. de dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject;\n3. de granulometrie is lager dan 4 mm indien de gerecycleerde granulaten gebruikt worden op een perceel dat ingedeeld is in de kwetsbaarheidsklasse \"woonzone\" in de zin van de bodemordonnantie, met uitzondering van de gerecycleerde granulaten die ingezet worden voor specifieke toepassingen zoals vastgelegd in de code van goede praktijken;\n4. ze worden niet gebruikt op een perceel dat ingedeeld is in de kwetsbaarheidsklasse \"bijzondere zone\" zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-7b1bebdb0842629d66cd451d","quote":"Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses recycled aggregates in or on the soil in the Brussels-Capital Region; the text is in the passive.","evidenceIds":["e1"]},"action":{"text":"Use recycled aggregates in or on the soil only if all conditions of § 2 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Cumulative conditions: waste other than the aggregates themselves at most one per cent by mass and volume; layer thickness limited to what is strictly necessary for the building project; grain size below 4 mm on a parcel in the vulnerability class 'woonzone', except for specific applications laid down in the code of good practice; no use on a parcel in the vulnerability class 'bijzondere zone'.","evidenceIds":["e1"]},{"text":"Art. 4.9.4 continues to apply (contaminant concentrations at or below the remediation standards of the soil ordinance). Material not used under a construction must also meet § 3 (lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"1 % by mass and volume; below 4 mm in the 'woonzone' class.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.5 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Split on 23 December 2026 from lk-754a0b54-e2a8-4450-bff9-291567095365; this record states only the use of recycled aggregates in or on the soil (art. 4.9.5 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-754a0b54-e2a8-4450-bff9-291567095365","evidenceIds":["e1"],"note":"Atomic successor: the use of recycled aggregates in or on the soil (art. 4.9.5 § 2)."}]}
```

## lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe

- inputSha256: `c33c0ead3311ecac02542b76406da3a054695b517799f2f11a86aab5d1c2efe6`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe","kind":"obligation","title":"Brudalex art. 4.8.4 §§ 1-2 (future law from 13 August 2027): the crusher has a web-based information system linked to a GPS tracking system that independently sends at least its position, activity status and production period to a central server followed by the registered management organisation and open to Brussels Environment at any time","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:\n1. de correcte positie van de installatie;\n2. de activiteitsstatus van de installatie;\n3. de productieperiode."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"The crusher (de breker), that is, whoever operates the crushing installation; § 1 names only 'the crusher'.","evidenceIds":["e1"]},"action":{"text":"Have a web-based information system linked to a GPS tracking system that independently and wirelessly sends information to a central server.","evidenceIds":["e1"]},"conditions":[{"text":"The information covers at least the correct position of the installation, its activity status and the production period. The registered management organisation follows the server; Brussels Environment may consult its data at any time.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Future law: this wording applies from 13 August 2027.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.8.4 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The archived copy holds no earlier or current version of art. 4.8.4; until 13 August 2027 this rule is not in Brudalex chapter 8 as archived.","The system tracks the installation. It is no ground for tracking the location of workers.","Split on 23 December 2026 from lk-41befcf4-e1af-4d46-a39e-77d89d33971a; this record states only the crusher's GPS-linked information system (art. 4.8.4 §§ 1-2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","evidenceIds":["e1"],"note":"Atomic successor: the crusher's GPS-linked information system (art. 4.8.4 §§ 1-2)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-63972c5e61480dc55a17f533 (context by lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42, lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5, lk-cdde6063-8c55-497f-83c9-57ab88747864, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-067ce8fe470d4ee5255b07fe (cited by lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42, lk-cd03147d-da9a-4044-b917-e2375c56dcfd, lk-cdde6063-8c55-497f-83c9-57ab88747864)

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

### brussels-brudalex-2016 p-d9808de8cebaeba70cb310f4 (cited by lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42, lk-cd03147d-da9a-4044-b917-e2375c56dcfd, lk-cdde6063-8c55-497f-83c9-57ab88747864)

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

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (context by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-3d1aff8e368e19fcb750dfea (cited by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 1.8.Afvalstoffenrapport
§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:
1. volgens de codes van de afvalstoffenlijst en
2. tussen enerzijds de huishoudelijke afvalstoffen, straat- en veegvuil, afvalstoffen uit openbare vuilbakken, zwerfafval dat niet kan toegewezen worden aan de afvalstoffenhouder en anderzijds afvalstoffen andere dan huishoudelijke en
3. volgens naam, adres en ondernemingsnummer van de afvalstoffenhouder met uitzondering van de houder van [1 huishoudelijke afvalstoffen]1, en het adres van inontvangstneming van de afvalstoffen indien verschillend en
4. volgens naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing en
5. volgens naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven; indien van toepassing en
6. volgens aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code).
Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf.
§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:
1. de inzamelaar, handelaar en makelaar van afvalstoffen;
2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit.
§ 3. Het afvalstoffenrapport wordt opgesteld per:
- maatschappelijke zetel door de inzamelaar, handelaar en makelaar;
- uitbatingszetel door de uitbater van de inzamel- of verwerkingsinrichting van afvalstoffen.
§ 4. Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen.
In dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.
Zij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:
- de selectie van de personen;
- de modaliteiten van het afvalstoffenrapport;
```

### brussels-brudalex-2016 p-24da6e437dd31243626e0195 (cited by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
- de datum van indiening.
§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut.
§ 6. Het Instituut kan een model van afvalstoffenrapport ter beschikking stellen van het publiek.
----------
(1)<BESL 2022-06-23/14, art. 1.8, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 3. - Afvalstoffenlijst
```

### brussels-brudalex-2016 p-a24cfb18f6175e92eeb493b2 (context by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 1.9. De lijst van afvalstoffen zoals bepaald in artikel 10 van de ordonnantie afvalstoffen is de lijst zoals vastgelegd door de beschikking van de commissie 2000/532/EG van 3 mei 2000 tot vaststelling van een lijst van afvalstoffen.
HOOFDSTUK 4. [1 Verwerking van persoonsgegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
Afdeling 1. [1 . - Gebruik van de gegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-brudalex-2016 p-7b1bebdb0842629d66cd451d (cited by lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5, lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8400a532ee589c8ceca2d5a8 (cited by lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
Art. 4.9.5. [1 § 1. Onverminderd artikel 4.9.4 worden gronden enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan stenen of steenachtige bodemvreemde stoffen bedraagt maximaal vijf massaprocent;
2. de granulometrie van de stenen of steenachtige bodemvreemde stoffen, is niet groter dan vijftig millimeter;
3. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;
4. ze bevatten geen gevaarlijke afvalstoffen;
5. ze bevatten geen invasieve dier- of plantensoorten in de zin van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud en de verordening (EU) Nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten.
§ 2. Onverminderd artikel 4.9.4 worden gerecycleerde granulaten enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan afvalstoffen andere dan de gerecycleerde granulaten zelf, bedraagt maximaal één massa- en volumeprocent;
2. de dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject;
3. de granulometrie is lager dan 4 mm indien de gerecycleerde granulaten gebruikt worden op een perceel dat ingedeeld is in de kwetsbaarheidsklasse "woonzone" in de zin van de bodemordonnantie, met uitzondering van de gerecycleerde granulaten die ingezet worden voor specifieke toepassingen zoals vastgelegd in de code van goede praktijken;
4. ze worden niet gebruikt op een perceel dat ingedeeld is in de kwetsbaarheidsklasse "bijzondere zone" zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen.
§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:
1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;
2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;
3. het vermijden van erosie;
4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken.
§ 4. Leefmilieu Brussel kan de technische details voor deze voorwaarden bepalen via een code van goede praktijken.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 3. [1 - Gebruik van gronden op een zelfde perceel of een werkzone]1
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef9d29db7e7167192a2b30fb (cited by lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
Art. 4.9.3. [1 § 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie.
Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel.
§ 2. Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4.
Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Algemeen gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ad2798bb587ef753e5ab4f9b (context by lk-cd03147d-da9a-4044-b917-e2375c56dcfd)

```text
Art. 4.9.8.De uitwisseling van de in deze administratieve procedure voorziene documenten gebeurt via elektronische weg.[1 De uitwisseling van de in deze administratieve procedure voorziene documenten gebeurt via elektronische weg.]1
----------
(1)<BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-d053e19d5764c719369389d9 (context by lk-d90dd894-fefb-408b-a6da-1ebada24907f)

```text
Art. 2.4.4. De producent zorgt ervoor dat alle afgedankte industriële of autobatterijen of -accu's gescheiden van de andere afvalstromen kunnen worden ingezameld, ongeacht hun chemische samenstelling en herkomst.
Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht.
De kleinhandelaar moet alle afgedankte industriële of autobatterijen of -accu's, afkomstig van de producten die hij op de markt aanbiedt, kosteloos van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen. Kleinhandelaars die zorgen voor het onderhoud, de herstelling en de vervanging van autobatterijen en -accu's, moeten alle autobatterijen en -accu's die hen door de consumenten worden gebracht, kosteloos terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De distributeur moet op eigen kosten, regelmatig en ter plaatse bij de kleinhandelaars alle, overeenkomstig de vorige leden ontvangen afgedankte industriële of autobatterijen en -accu's, terugnemen en aan de producent overmaken.
De producent moet op eigen kosten regelmatig alle afgedankte industriële of autobatterijen en -accu's die bij de in de vorige leden bedoelde distributeurs of eventueel kleinhandelaars worden teruggenomen, ongeacht hun chemische samenstelling en oorsprong, inzamelen om ze in een hiertoe vergunde inrichting te laten verwerken.
Daarenboven dient de producent alle afgedankte industriële of autobatterijen en -accu's afkomstig van de installaties voor de ontmanteling en depollutie van afgedankte elektrische of elektronische apparatuur en afgedankte voertuigen terug te nemen.
De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen.
Overeenkomstig artikel 2.2.3 § 4 kan er, voor wat betreft autobatterijen, van de afgifteplicht van de distributeurs en de kleinhandelaars bedoeld in leden 3 en 4 van dit artikel worden afgeweken in een milieuovereenkomst.
Onderafdeling 3. - Verwerking
```

### brussels-brudalex-2016 p-e50e30cbadc796f4e7707316 (cited by lk-d90dd894-fefb-408b-a6da-1ebada24907f)

```text
Art. 2.4.5. § 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie. Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan. Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's.
§ 2. De verwerking houdt minimaal het verwijderen van alle vloeistoffen en zuren in.
§ 3. De verwerking en de opslag, met inbegrip van tijdelijke opslag, in verwerkingsinstallaties vinden plaats op locaties met ondoorlaatbare oppervlakken en passende weerbestendige afdekkingen of in hiertoe geschikte containers.
Onderafdeling 4. - Financiering
```

### brussels-brudalex-2016 p-0aedfed1d7dd2a6349244ca2 (context by lk-d90dd894-fefb-408b-a6da-1ebada24907f)

```text
Art. 2.4.6. § 1. De producenten van batterijen en accu's zijn verantwoordelijk voor de financiering van de inzameling, de verwerking en de recyclage van de afvalstoffen van alle batterijen en van alle accu's, ongeacht wanneer die in de handel werden gebracht.
Zij dragen ook de kosten van de voorlichtingscampagnes ten behoeve van de consumenten die handelen over de preventie, de inzameling, de verwerking en de recyclage van de afgedankte batterijen en accu's.
§ 2. De producenten en de gebruikers van industriële en autobatterijen en -accu's mogen overeenkomsten sluiten waarin andere dan de in lid 1 bedoelde financieringsregelingen worden gestipuleerd.
Onderafdeling 5. - Doelstellingen
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (context by lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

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

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (cited by lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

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

### brussels-brudalex-2016 p-acebd09b5b612318ffb3d40f (cited by lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

```text
§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (context by lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

```text
Art. 4.8.5.TOEKOMSTIG_RECHT.
[1 Kwaliteitbeheersysteem
§ 1. De uitbater van de breker beschikt over een kwaliteitbeheersysteem zoals bepaald in artikel 3.5.4 en dit bevat bijkomend volgende elementen:
1. acceptatiecriteria en -procedure;
2. strategie voor staalname en analyses;
3. procedure bij aanlevering van afvalstoffen die niet voldoen aan de acceptatiecriteria.
§ 2. De acceptatiecriteria zijn op elk moment beschikbaar voor de afvalstoffenhouder en worden aan iedere offerte toegevoegd.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

