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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 }
]
```

## lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8

- inputSha256: `ca427b0b8d2f9d3970abcf8a9d1457c2c1764aee1e4ed4311111c0c6545594e9`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8","kind":"deadline","title":"Brudalex art. 4.9.3 § 1, second paragraph (from 1 August 2025): an irregularity under chapter 9 found by a registered management organisation is reported to Brussels Environment within five working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The registered management organisation that finds the irregularity (read from 'vastgestelde'; the sentence is in the passive).","evidenceIds":["e1"]},"action":{"text":"Report the irregularity to Brussels Environment.","evidenceIds":["e1"]},"timing":[{"text":"Within five working days. The text does not state the starting point; the finding of the irregularity is the natural reading.","evidenceIds":["e1"]},{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.3 § 1, second paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Whether an irregularity the organisation only received from an expert must also be passed on is not stated.","Split on 23 December 2026 from lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9; this record states only the registered management organisation's report of an irregularity (art. 4.9.3 § 1, second paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","evidenceIds":["e1"],"note":"Atomic successor: the registered management organisation's report of an irregularity (art. 4.9.3 § 1, second paragraph)."}]}
```

## lk-014f0c5f-28ff-4a24-bc1b-6642078e4365

- inputSha256: `2aec56dbaf6073527477bd6b12dca30312903101ad4a992179eb5d6af333c0ed`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.2.0","id":"lk-014f0c5f-28ff-4a24-bc1b-6642078e4365","kind":"obligation","title":"Brudalex art. 4.8.4 §§ 4-6 (future law from 13 August 2027): the crusher operator accepts only rubble that is not harmful to the environment and health and yields acceptable end-of-waste materials, checks asphalt rubble with the PAH spray test, and may not accept rubble with the listed materials, contamination or origin or with more than 5 % (mass) gypsum, glass, wood, aerated concrete and plastics","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 5. Het puin bevat de volgende stoffen en materialen niet:\n1. teerhoudend asfalt;\n2. roofing;\n3. spoorwegballast;\n4. vlieg- en bodemassen, slakken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Het puin is niet:\n1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;\n2. afkomstig van een site waar een brand heeft plaatsgevonden;\n3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;\n4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1\n----------\n(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"The operator of the crusher.","evidenceIds":["e1","e2"]},"action":{"text":"Accept only rubble that is not harmful to the environment and health and that after processing yields end-of-waste materials that are sound for environmental hygiene and construction; check asphalt rubble additionally with the PAH spray test on acceptance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rubble does not contain tar-containing asphalt, roofing, railway ballast, fly or bottom ash or slag.","evidenceIds":["e3"]},{"text":"The rubble is not visually or organoleptically contaminated with asbestos fibres or suspected asbestos materials, tar or other hazardous waste and contaminants (such as soot, lead paint, mineral oils), does not come from a site where a fire took place or from soil treatment works under the soil ordinance, and is not physically contaminated with more than 5 % (mass/mass) of gypsum, glass, wood, aerated concrete and plastics.","evidenceIds":["e4"]},{"text":"Physical contamination with soil and sand may not hinder the production of compliant recycled aggregates; the criteria are set in the quality management system.","evidenceIds":["e5"]},{"text":"Other substances in a quantity that may endanger the quality of the recycled aggregates, as set in art. 4.8.7, are prohibited (§ 6).","evidenceIds":["e6"]}],"timing":[{"text":"Future law: this wording applies from 13 August 2027.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than 5 % (mass/mass) of gypsum, glass, wood, aerated concrete and plastics excludes the rubble.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.8.4 §§ 4-6. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The archived copy holds no earlier or current version of art. 4.8.4; until 13 August 2027 this rule is not in Brudalex chapter 8 as archived.","The PAH spray test details are left to a code of good practice of Bruxelles Environnement; the 'other substances' of § 6 refer to art. 4.8.7 (separate proposition).","For a demolition contractor the practical consequence is upstream: rubble offered to a crusher must be free of the listed materials, which presupposes selective demolition; that inference is not in the text.","Split on 23 December 2026 from lk-41befcf4-e1af-4d46-a39e-77d89d33971a; this record states only which rubble the crusher operator may accept (art. 4.8.4 §§ 4-6).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","evidenceIds":["e1"],"note":"Atomic successor: which rubble the crusher operator may accept (art. 4.8.4 §§ 4-6)."}]}
```

## lk-110be243-49c6-4f96-890b-9adf66db12a2

- inputSha256: `2fe5220ca0464474536470e05f2eef8e13d3439d8bd8c63bf23eb9f7cf1e473b`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.2.0","id":"lk-110be243-49c6-4f96-890b-9adf66db12a2","kind":"prohibition","title":"Brudalex art. 4.8.4 § 3 (future law from 13 August 2027): a mobile crusher on a building or demolition site processes only rubble from that site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"A mobile crusher on a building or demolition site, that is, whoever operates it.","evidenceIds":["e1"]},"action":{"text":"Process only rubble from the site concerned.","evidenceIds":["e1"]},"timing":[{"text":"Future law: this wording applies from 13 August 2027.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.8.4 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The archived copy holds no earlier or current version of art. 4.8.4; until 13 August 2027 this rule is not in Brudalex chapter 8 as archived.","Split on 23 December 2026 from lk-41befcf4-e1af-4d46-a39e-77d89d33971a; this record states only rubble that a mobile crusher on a site may process (art. 4.8.4 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","evidenceIds":["e1"],"note":"Atomic successor: rubble that a mobile crusher on a site may process (art. 4.8.4 § 3)."}]}
```

## lk-1322e283-e322-4d25-8907-83c79ab6fb8c

- inputSha256: `dbfcea069673631693d38688e2be64f74d3eba73f1e65378f8cb2b0290bc4bea`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (cited), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1322e283-e322-4d25-8907-83c79ab6fb8c","kind":"threshold","title":"Brudalex art. 4.9.5 § 1 (from 1 August 2025): soil is used in or on the soil only if it has at most 5 % by mass of stones or stony foreign matter with a grain size of at most 50 mm, at most 1 % by mass and volume of other foreign matter, no hazardous waste and no invasive species","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"Art. 4.9.5. [1 § 1. Onverminderd artikel 4.9.4 worden gronden enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan stenen of steenachtige bodemvreemde stoffen bedraagt maximaal vijf massaprocent;\n2. de granulometrie van de stenen of steenachtige bodemvreemde stoffen, is niet groter dan vijftig millimeter;\n3. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;\n4. ze bevatten geen gevaarlijke afvalstoffen;\n5. ze bevatten geen invasieve dier- of plantensoorten in de zin van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud en de verordening (EU) Nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-7b1bebdb0842629d66cd451d","quote":"Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses soil (gronden) in or on the soil in the Brussels-Capital Region, for example an earthworks contractor; the text is in the passive.","evidenceIds":["e1"]},"action":{"text":"Use soil in or on the soil only if all conditions of § 1 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Cumulative conditions: stones or stony foreign matter at most five per cent by mass, with a grain size not above fifty millimetres; foreign matter other than stony materials at most one per cent by mass and volume; no hazardous waste; no invasive animal or plant species within the meaning of the ordinance of 1 March 2012 and Regulation (EU) No 1143/2014.","evidenceIds":["e1"]},{"text":"Art. 4.9.4 continues to apply (contaminant concentrations at or below the remediation standards of the soil ordinance). Material not used under a construction must also meet § 3 (lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"5 % by mass; 50 mm; 1 % by mass and volume.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.5 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Art. 4.9.5 § 1 counts 'stones or stony foreign matter' (5%), which is wider than the 25% limit on stony foreign matter in the definition of 'soil' in art. 4.9.1 § 1, 1° (separate proposition): the text of § 1 also names stones as such.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Split on 23 December 2026 from lk-754a0b54-e2a8-4450-bff9-291567095365; this record states only the use of soil in or on the soil (art. 4.9.5 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-754a0b54-e2a8-4450-bff9-291567095365","evidenceIds":["e1"],"note":"Atomic successor: the use of soil in or on the soil (art. 4.9.5 § 1)."}]}
```

## lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d

- inputSha256: `fc0263f880a2cb0a24a4d4bc395f79beb7083538bd8a5d32ec27f396e2e93385`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d","kind":"exception","title":"Brudalex art. 4.9.6 § 3 (from 1 August 2025): by derogation from art. 4.9.4, excavated existing fill with only orphan pollution by PAHs or heavy metals may be used in or on the soil in a work zone if those concentrations are below 80 % of the intervention values and no parcel is entered in, or changes category in, the soil-status inventory, under further cumulative conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"§ 3. In afwijking met de voorwaarden van artikel 4.9.4 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een werkzone, in of op de bodem gebruikt worden, indien de concentraties aan deze verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de ordonnantie bodem en dit onder de volgende cumulatieve voorwaarden:\n1. ze veroorzaakt geen inschrijving van een perceel of wijziging van de categorie van een perceel in de inventaris van de bodemtoestand;\n2. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;\n3. ze veroorzaakt geen toename van verontreiniging in de zin van artikel 3 25° van de ordonnantie bodem;\n4. ze wordt gebruikt in een zone waar een reeds bestaande ophoging van dezelfde aard aanwezig is;\n5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.]1"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses excavated existing fill in a work zone, for example an earthworks contractor or client.","evidenceIds":["e1"]},"action":{"text":"May use the fill in or on the soil in a work zone by derogation from art. 4.9.4.","evidenceIds":["e1"]},"conditions":[{"text":"The existing fill contains only orphan pollution by polycyclic aromatic hydrocarbons (PAHs) or heavy metals.","evidenceIds":["e1"]},{"text":"The concentrations of these contaminants are below 80 % of the intervention values of the soil ordinance.","evidenceIds":["e1"]},{"text":"Cumulative conditions: no entry of a parcel in, or change of a parcel's category in, the inventory of the soil status; no risk or use restriction under the soil ordinance; no increase of pollution; use in a zone with existing fill of the same nature; within the horizontal limits and depth of that fill.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Below 80 % of the intervention values.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.6 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Unlike § 2, § 3 derogates from art. 4.9.4 only, not from art. 4.9.5 § 1. The definition of 'work zone' (werkzone) is not quoted here.","The intervention values, remediation standards, 'increase of pollution' (art. 3, 25°) and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, which was not read here.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only use of existing fill in a work zone (art. 4.9.6 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: use of existing fill in a work zone (art. 4.9.6 § 3)."}]}
```

## lk-2d31bc4a-4496-4e71-836c-86cfe6f66282

- inputSha256: `7e831ea6ea653ef2b694b97998a684ed8185f71e069badbf6c16d96caca0b1f6`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (cited), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d31bc4a-4496-4e71-836c-86cfe6f66282","kind":"obligation","title":"Brudalex art. 1.6 §§ 1-3: every handover of waste is proved by a traceability document signed by the person who accepts the waste, except for deliveries to an art. 3.5.15, 1° facility and the cases where a document at least once a year suffices","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"[1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"[1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:\n1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;\n2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;\n3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"The person who accepts the waste signs the document. § 1 is in the passive and does not name who must be able to produce it.","evidenceIds":["e1"]},"action":{"text":"Prove every handover of waste with a traceability document signed by the person who accepts the waste.","evidenceIds":["e1"]},"exceptions":[{"text":"Delivery by the waste holder to a facility of art. 3.5.15, 1° may take place without a traceability document (§ 2).","evidenceIds":["e2"]},{"text":"A traceability document given to the waste holder at least once a year suffices for non-hazardous non-household waste collected at the first waste producer (except animal by-products under Regulation (EC) No 1069/2009), for waste delivered to a facility of art. 3.5.15, 3°, and, by derogation from the first case, for category 3 kitchen and catering waste collected at the first waste producer (§ 3).","evidenceIds":["e3"]}],"timing":[{"text":"§§ 2 and 3 in the wording of the decree of 23 June 2022, in force 8 August 2022; under § 3 the document is given at least once a year.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.6 §§ 1-3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The contents of the document are in art. 1.4 (separate proposition). Art. 1.5 (document accompanying the transport; no document needed, among other cases, when a person who does not operate a collection or treatment facility carries its own waste of not more than 500 kg to such a facility, or to an art. 3.5.15 facility) and art. 1.7 (waste register, kept among others by the holder of non-household waste and containing the traceability documents) are in the same archived source; they are not quoted here and have no proposition yet.","Split on 23 December 2026 from lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4; this record states only the traceability document for each handover of waste (art. 1.6 §§ 1-3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4","evidenceIds":["e1"],"note":"Atomic successor: the traceability document for each handover of waste (art. 1.6 §§ 1-3)."}]}
```

## lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7

- inputSha256: `d4322846b1d0e6545267ee242c8d29a2b6b6385a94308123056c254a98155345`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08cb072e3683f74841c83075 (context), brussels-brudalex-2016/p-3d1aff8e368e19fcb750dfea (cited), brussels-brudalex-2016/p-24da6e437dd31243626e0195 (cited), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (context), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (cited), brussels-brudalex-2016/p-a24cfb18f6175e92eeb493b2 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7","kind":"obligation","title":"Brudalex art. 1.8 § 4: the Institute may request a waste report from any person who keeps a waste register under art. 1.7 § 1; it selects those persons and publishes the selection, the modalities and the date of submission on its website by 31 December of the year before the reporting year","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"In dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.\nZij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:\n- de selectie van de personen;\n- de modaliteiten van het afvalstoffenrapport;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"§ 1. Het afvalstoffenregister wordt bijgehouden door:\n1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"- de datum van indiening."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 2. Artikel 1.8 treedt in werking op 1 januari 2018."}],"actor":{"text":"Any person of art. 1.7 § 1 whom the Institute (Bruxelles Environnement) selects, among them the holder of non-household waste for the waste it produces or holds.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Send the waste report requested by the Institute.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The duty arises only if the Institute selects the person. It publishes the selection, the modalities of the report and the date of submission on its website.","evidenceIds":["e2","e4"]},{"text":"A waste holder's report distinguishes only by waste-list code (1), collector, dealer or broker (4), receiving undertaking (5) and type of treatment, D or R code (6).","evidenceIds":["e5"]},{"text":"It is sent electronically, in the form and under the modalities set by the Institute (§ 5).","evidenceIds":["e6"]}],"timing":[{"text":"On the date of submission the Institute publishes. The publication is due at the latest on 31 December of the year before the reporting year.","evidenceIds":["e2","e4"]},{"text":"Art. 1.8 is in force from 1 January 2018.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.8 §§ 1, 4 and 5. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","Art. 1.7 § 1 (same archived source) lists who keeps a waste register: the holder of non-household waste, the carrier, the collector, dealer and broker, the operator of a collection or treatment facility and, since 1 August 2025, the producer of recycled aggregates and the end user of recycled aggregates and soils. A construction company holding non-household waste is therefore among the persons the Institute may select under § 4; whether it has been selected in a given year is not in the text.","Split on 23 December 2026 from lk-2f748e43-537e-4f5c-afdc-b927fb98bebf; this record states only the waste report on selection by the Institute (art. 1.8 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2f748e43-537e-4f5c-afdc-b927fb98bebf","evidenceIds":["e1"],"note":"Atomic successor: the waste report on selection by the Institute (art. 1.8 § 4)."}]}
```

## lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062

- inputSha256: `be489577d32caf5756c5d9ec3a5c45d93b0d9307a31610fa185c5f1472eea073`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (cited), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062","kind":"obligation","title":"Brudalex art. 1.6 § 4: a waste producer who produces waste in its professional activity at an installation or on the site of a third party, and takes responsibility for removing it, gives a traceability document to the owner and/or manager of that installation or site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen."}],"actor":{"text":"A waste producer who produces waste in its professional activity at a third party's installation or site, such as a contractor working on a client's site.","evidenceIds":["e1"]},"action":{"text":"Give a traceability document to the owner and/or manager of the installation or site where the waste is produced.","evidenceIds":["e1"]},"conditions":[{"text":"Only if the producer takes responsibility for removing the waste.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.6 § 4. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","§ 4 sets no term for giving the document.","Whether the main contractor, a subcontractor or the client is the 'producer' who takes responsibility for removal depends on the contracts; this proposition does not decide it.","The contents of the document are in art. 1.4 (separate proposition).","Split on 23 December 2026 from lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4; this record states only the traceability document of a producer working at a third party's installation or site (art. 1.6 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4","evidenceIds":["e1"],"note":"Atomic successor: the traceability document of a producer working at a third party's installation or site (art. 1.6 § 4)."}]}
```

## lk-4db33a7a-d5a4-4bad-a755-662f9d092140

- inputSha256: `05aedfe8f535fefff7779ae476434af0d6cdfc0b5e42361f5351080e612ff8ed`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (cited), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context), brussels-air-climate-energy-code-2013-fr/p-960ed0e9b75e9370552e2cbf (context), brussels-air-climate-energy-code-2013-fr/p-fedfc7ffa4c3e0da711ccd06 (cited), brussels-air-climate-energy-code-2013-fr/p-36a8e3fb9b131b70d830eb44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4db33a7a-d5a4-4bad-a755-662f9d092140","kind":"deadline","title":"COBRACE art. 2.2.11 § 1: the declarant submits the EPB declaration in writing at the latest two months after the end of the works and, where applicable, at the latest two months after their provisional acceptance, to Brussels Environment for new, assimilated or heavily renovated EPB units or to the permitting authority for simply renovated units","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, §§ 1 en 2 bij de EPB-aangifte."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-fedfc7ffa4c3e0da711ccd06","quote":"au plus tard [1 deux]1 mois après la fin des travaux et, le cas échéant, au plus tard deux mois après la réception provisoire des travaux, à [2 Bruxelles Environnement]2 pour les unités PEB neuves"}],"actor":{"text":"The declarant (aangever) of EPB units in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Submit the EPB declaration in writing to the competent recipient, with the derogation of art. 2.2.4 §§ 1-2 attached where one was granted.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Recipient: Brussels Environment for new, assimilated-to-new or heavily renovated units and in the art. 2.2.10 § 5/1 case (a simply renovated unit in the same planning permit application as such a unit); the permitting authority for other simply renovated units. The French text places the recipient directly after both terms, so the provisional-acceptance term is not limited to new or heavily renovated units.","evidenceIds":["e1","e3","e4"]}],"timing":[{"text":"At the latest two months after the end of the works and, where applicable, at the latest two months after the provisional acceptance of the works.","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.11 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The French text (source brussels-air-climate-energy-code-2013-fr) was read alongside; it settles the reading of the Dutch sentence on provisional acceptance. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","How the two terms relate when provisional acceptance takes place long after the end of the works is not explained in the article.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Split on 23 December 2026 from lk-93297964-31d7-488b-b4b3-b784a9acadcf; this record states only the term for submitting the EPB declaration (art. 2.2.11 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-93297964-31d7-488b-b4b3-b784a9acadcf","evidenceIds":["e1"],"note":"Atomic successor: the term for submitting the EPB declaration (art. 2.2.11 § 1)."}]}
```

## lk-5816b11a-212f-4dc1-9fce-b03d1ef44059

- inputSha256: `b7ce56f6476f2e9a40af4dedd33d6771be3e92e693f6000127d3d0b20d2eafc4`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5816b11a-212f-4dc1-9fce-b03d1ef44059","kind":"obligation","title":"COBRACE art. 3.2.16 §§ 1-3 and 5: the government sets permanent low-emission zones in the Brussels-Capital Region, restricting access by pollutant emissions of the motor vehicle, subject to § 6; it may define derogations by the vehicle's nature, type, use, socio-economic criteria and time-limited exceptional situations; certain vehicle types must register to enter; every vehicle not registered in the Belgian vehicle register must register beforehand to access the zone; and the government may introduce paid temporary access","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s)."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering."},{"id":"e7","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"1° in paragraaf 2, eerste lid, worden de woorden \", onder voorbehoud van de toepassing van paragraaf 6,\" ingevoegd"},{"id":"e8","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"2° het artikel wordt aangevuld met een paragraaf 6, luidende:"},{"id":"e9","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"Drivers and owners of motor vehicles entering the Brussels LEZ, notably vehicles not in the Belgian register (foreign-registered vans of posted or foreign subcontractors).","evidenceIds":["e3"]},"action":{"text":"Register beforehand where required; access is restricted by the vehicle's pollutant emissions as set by the government, subject to the application of § 6 (see the condition on § 6).","evidenceIds":["e1","e6","e3","e5"]},"conditions":[{"text":"§ 2 makes the emission restriction subject to § 6. The ordinance of 17 October 2024 added that reservation and a first § 6, in force 1 January 2025; the ordinance of 21 March 2025 gave § 6 another wording. The Constitutional Court annulled the ordinance of 21 March 2025 (ruling 174/2025 of 11 December 2025). What § 6 says since that annulment is UNKNOWN from the archived sources: no consolidated text after the ruling is archived. § 6 is not presented here as a right of access.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Derogations defined by the government; paid temporary access if introduced.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 §§ 1-3 and 5; this copy predates ruling 174/2025 and still prints § 6 in the annulled wording. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Concrete criteria, derogations and the day pass are in the government decree of 25 January 2018 as amended, not read here.","The annulled wording of § 6 is recorded in lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194 and the ruling in lk-33a546b7-bec6-41cf-934f-40b783a71a78.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: added the reservation for § 6 and its status after ruling 174/2025 of the Constitutional Court; the current wording of § 6 stays UNKNOWN."]}
```

## lk-6eed03b7-fed4-44a1-85bf-b0af78b81da1

- inputSha256: `5e42f7a803b5ff9398bd3f1cd35bc611b266f116e387c6f4955f6e6d1d90d369`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (cited), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6eed03b7-fed4-44a1-85bf-b0af78b81da1","kind":"deadline","title":"COBRACE art. 2.2.11 § 3: after works on a new, assimilated or heavily renovated EPB unit, an EPB certificate is drawn up from the EPB declaration and sent by the EPB expert to the declarant, and to the association of co-owners for units in co-ownership, within 30 days after Brussels Environment declares the declaration and calculation file complete","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"Na de werkzaamheden aan een nieuwe, met nieuw gelijkgestelde, of zwaar gerenoveerde EPB-eenheid"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"(3)<ORD 2024-03-07/16, art. 34, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The EPB expert (EPB-deskundige).","evidenceIds":["e1"]},"action":{"text":"Send the EPB certificate, drawn up on the basis of the EPB declaration, to the declarant and, for EPB units in co-ownership, to the association of co-owners.","evidenceIds":["e1"]},"conditions":[{"text":"Only after works on a new, assimilated-to-new or heavily renovated EPB unit.","evidenceIds":["e2"]}],"timing":[{"text":"Within 30 days after Brussels Environment has declared the EPB declaration and the calculation file complete.","evidenceIds":["e1"]},{"text":"Wording of the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e3"]}],"quantities":[{"text":"30 days.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.11 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Split on 23 December 2026 from lk-93297964-31d7-488b-b4b3-b784a9acadcf; this record states only the EPB certificate after the works (art. 2.2.11 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-93297964-31d7-488b-b4b3-b784a9acadcf","evidenceIds":["e1"],"note":"Atomic successor: the EPB certificate after the works (art. 2.2.11 § 3)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef9d29db7e7167192a2b30fb (cited by lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8, lk-1322e283-e322-4d25-8907-83c79ab6fb8c)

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

### brussels-brudalex-2016 p-7b1bebdb0842629d66cd451d (cited by lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8, lk-1322e283-e322-4d25-8907-83c79ab6fb8c)

```text
Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (context by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2)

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

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (cited by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2)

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

### brussels-brudalex-2016 p-acebd09b5b612318ffb3d40f (cited by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2)

```text
§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (context by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2)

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

### brussels-brudalex-2016 p-8400a532ee589c8ceca2d5a8 (cited by lk-1322e283-e322-4d25-8907-83c79ab6fb8c)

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

### brussels-brudalex-2016 p-63972c5e61480dc55a17f533 (context by lk-1322e283-e322-4d25-8907-83c79ab6fb8c, lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d)

```text
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-067ce8fe470d4ee5255b07fe (cited by lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d)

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

### brussels-brudalex-2016 p-d9808de8cebaeba70cb310f4 (context by lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d)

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

### brussels-brudalex-2016 p-9c52a37bce94901285631853 (context by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062)

```text
[2 § 6. Het traceerbaarheidsdocument van gerecycleerde granulaten wordt ingevuld en ondertekend, vóór het vervoer aanvangt, door de producent van de gerecycleerde granulaten.
Hij is verantwoordelijk voor het aanmelden van het document in het digitaal platform van de geregistreerde beheerorganisatie waarbij hij is aangesloten.
Het document wordt overhandigd aan de vervoerder.]2
----------
(1)<BESL 2022-06-23/14, art. 1.5, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.4, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (cited by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (cited by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-3d1aff8e368e19fcb750dfea (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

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

### brussels-brudalex-2016 p-24da6e437dd31243626e0195 (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
- de datum van indiening.
§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut.
§ 6. Het Instituut kan een model van afvalstoffenrapport ter beschikking stellen van het publiek.
----------
(1)<BESL 2022-06-23/14, art. 1.8, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 3. - Afvalstoffenlijst
```

### brussels-brudalex-2016 p-a24cfb18f6175e92eeb493b2 (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
Art. 1.9. De lijst van afvalstoffen zoals bepaald in artikel 10 van de ordonnantie afvalstoffen is de lijst zoals vastgelegd door de beschikking van de commissie 2000/532/EG van 3 mei 2000 tot vaststelling van een lijst van afvalstoffen.
HOOFDSTUK 4. [1 Verwerking van persoonsgegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
Afdeling 1. [1 . - Gebruik van de gegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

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

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140, lk-6eed03b7-fed4-44a1-85bf-b0af78b81da1)

```text
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de [5 EPB-deskundige]5 en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De [5 EPB-deskundige]5 of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de [5 EPB-deskundige]5 voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de [5 EPB-deskundige]5 indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De [5 EPB-deskundige]5 of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De [5 EPB-deskundige]5, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de [5 EPB-deskundige]5, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (cited by lk-4db33a7a-d5a4-4bad-a755-662f9d092140, lk-6eed03b7-fed4-44a1-85bf-b0af78b81da1)

```text
Art. 2.2.11.§ 1. De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1 of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden. In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, §§ 1 en 2 bij de EPB-aangifte.
§ 2. De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm respectievelijk aan [2 Leefmilieu Brussel]2 of aan de vergunningverlenende overheid.
§ 3. [3 § 3. Na de werkzaamheden aan een nieuwe, met nieuw gelijkgestelde, of zwaar gerenoveerde EPB-eenheid, wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3.
§ 4. De Regering bepaalt de inhoud en de vorm van de EPB-aangifte.
§ 5. De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte.
----------
(1)<ORD 2018-07-23/10, art. 11, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 34, 017; Inwerkingtreding : 01-04-2024>
Afdeling 4. [1 - Verplichtingen bij transactie]1
----------
(1)<ORD 2024-03-07/16, art. 35, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Bij werkzaamheden met EPB-aangifte]1
----------
(1)<ORD 2024-03-07/16, art. 36, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-643eb5bce24d78685895a834 (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140, lk-6eed03b7-fed4-44a1-85bf-b0af78b81da1)

```text
Art. 2.2.12.[1 De toekomstige houder of overnemer van het recht op de EPB-eenheid, die het voorwerp uitmaakt van een vastgoedtransactie zoals bedoeld in artikel 2.2.13, § 1, waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd, verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:
1° de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, § 1, de aangever is;
2° een tussentijds verslag van minder dan één jaar:
a) wordt opgesteld door de EPB-deskundige of de architect;
b) is gekoppeld aan de akte van de vastgoedtransactie;
c) wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;
d) omvat alle maatregelen die zijn uitgevoerd of moeten worden uitgevoerd om aan de EPB-eisen te voldoen en de berekening van de naleving van de EPB-eisen; en
e) geeft aan wie verantwoordelijk is voor de uitvoering van de verschillende maatregelen;
3° de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, § 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden die de titularis van het recht op de EPB-eenheid heeft uitgevoerd of die voor zijn rekening werden uitgevoerd met het oog op het opstellen van de EPB-aangifte.]1
----------
(1)<ORD 2024-03-07/16, art. 37, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 2. [1 - Algemene bepalingen]1
----------
(1)<ORD 2024-03-07/16, art. 38, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-960ed0e9b75e9370552e2cbf (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
L'[4 expert PEB]4 et l'architecte tiennent les données nécessaires au calcul à disposition de [2 Bruxelles Environnement]2, pour les unités PEB neuves [3 , assimilées à du neuf]3 ou rénovées lourdement, ou de l'autorité délivrante pour les unités PEB rénovées simplement.
§ 2. Dès le début du chantier, lorsque l'[4 expert PEB]4 ou l'architecte constate, en cours de réalisation du projet, que celui-ci s'écarte des exigences PEB telles que calculées avant le début du chantier, il effectue un nouveau calcul, et en informe le déclarant.
§ 3. L'[4 expert PEB]4 ou l'architecte évalue et constate sur chantier les dispositions prises en vue de respecter les exigences PEB et nécessaires à l'établissement de la déclaration PEB. Il calcule le respect des exigences PEB des unités PEB neuves [3 , assimilées à du neuf]3 ou rénovées, telles que réalisées.
§ 4. Dès que le chantier est terminé, une déclaration PEB conforme à la réalité est établie par :
1° l'[4 expert PEB]4 pour les unités PEB neuves [3 , assimilées à du neuf]3 ou rénovées lourdement;
2° l'architecte ou l'[4 expert PEB]4 quand il est désigné par le déclarant, pour les unités PEB rénovées simplement;
3° le déclarant pour les unités PEB rénovées simplement dont la [5 demande de permis d'urbanisme]5 est dispensée de l'intervention d'un architecte.
L'[4 expert PEB]4 ou l'architecte envoie au déclarant le calcul final des exigences PEB et la déclaration PEB qu'ils établissent sur la base de toutes les données et constats nécessaires au calcul.
§ 5. L'[4 expert PEB]4, l'architecte ou le déclarant en cas d'unité PEB rénovée simplement dispensée de l'intervention d'un architecte conserve, pendant une durée de cinq ans à dater de l'envoi de la déclaration PEB, les données et constats nécessaires au calcul, les justificatifs techniques et les fichiers de calcul.
Sur demande de [2 Bruxelles Environnement]2 ou de l'autorité délivrante du permis, l'[4 expert PEB]4, l'architecte, ou le déclarant en cas d'unité PEB rénovée simplement dispensée de l'intervention d'un architecte, mettra un exemplaire de ces documents à disposition.
[1 § 5/1. En dérogation au § 4, dans le cas où une unité PEB rénovée simplement se trouve dans la même [5 demande de permis d'urbanisme]5 qu'une unité PEB neuve [3 , assimilée à du neuf]3 ou rénovée lourdement, l'[4 expert PEB]4 établit la déclaration PEB pour l'unité PEB rénovée simplement.]1
§ 6. Le Gouvernement peut préciser les modalités d'application des paragraphes précédents.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; En vigueur : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; En vigueur : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; En vigueur : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-fedfc7ffa4c3e0da711ccd06 (cited by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Art. 2.2.11.§ 1er. La déclaration PEB est adressée par le déclarant, [3 par écrit]3, au plus tard [1 deux]1 mois après la fin des travaux et, le cas échéant, au plus tard deux mois après la réception provisoire des travaux, à [2 Bruxelles Environnement]2 pour les unités PEB neuves [3 assimilées à du neuf]3 ou rénovées lourdement [1 ou dans le cas visé à l'article 2.2.10, § 5/1]1, ou à l'autorité délivrante du permis pour les unités PEB rénovées simplement. Le cas échéant, le déclarant joint à la déclaration PEB la dérogation visée à l'article 2.2.4, §§ 1er et 2.
§ 2. Le conseiller PEB ou l'architecte qui a établi la déclaration PEB conformément à l'article 2.2.10 communique, respectivement à [2 Bruxelles Environnement]2 ou à l'autorité délivrante, dans le même délai, le fichier de calcul sous forme électronique.
§ 3. [3 A l'issue des travaux d'une unité PEB neuve, assimilée à du neuf ou rénovée lourdement, un certificat PEB est établi sur la base de la déclaration PEB et transmis par l'expert PEB au déclarant et à l'association des copropriétaires en cas d'unités PEB en copropriété, dans un délai de 30 jours à compter du moment où la déclaration PEB avec le fichier de calcul sont déclarés complets par Bruxelles Environnement]3.
§ 4. Le Gouvernement détermine le contenu et la forme de la déclaration PEB.
§ 5. Les installations ou constructions mentionnées dans la déclaration PEB ne peuvent être modifiées ou remplacées que dans la mesure où ces modifications ou remplacements ne sont pas défavorables pour le calcul du respect des exigences PEB, tel que mentionné dans la déclaration PEB.
----------
(1)<ORD 2018-07-23/10, art. 11, 007; En vigueur : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 34, 017; En vigueur : 01-04-2024>
Section 4. [1 - Obligations en cas de transaction]1
----------
(1)<ORD 2024-03-07/16, art. 35, 017; En vigueur : 01-04-2024>
Sous-section 1re. [1 - Lors de travaux avec déclaration PEB]1
----------
(1)<ORD 2024-03-07/16, art. 36, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-36a8e3fb9b131b70d830eb44 (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Art. 2.2.12.[1 Le futur titulaire ou cessionnaire du droit sur l'unité PEB faisant l'objet d'une transaction immobilière visée à l'article 2.2.13, § 1er, pour laquelle une proposition PEB a été jointe à la demande de permis d'urbanisme, acquiert qualité de déclarant et introduit la déclaration PEB lorsque les trois conditions suivantes sont réunies:
1° l'acte de transaction immobilière prévoit que le futur titulaire ou cessionnaire du droit sur l'unité PEB faisant l'objet d'une transaction immobilière visée à l'article 2.2.13, § 1er, est le déclarant;
2° un rapport intermédiaire datant de moins d'un an:
a) est établi par l'expert PEB ou l'architecte;
b) est joint à l'acte de transaction immobilière;
c) est signé avec ses pièces justificatives et le fichier de calcul par les parties à l'acte de transaction;
d) reprend toutes les mesures qui ont été mises en oeuvre ou qui doivent être exécutées pour répondre aux exigences PEB ainsi que le calcul du respect des exigences PEB; et
e) indique la personne chargée de la mise en oeuvre des différentes mesures;
3° la personne qui, pour son compte ou à titre d'intermédiaire, procède à la transaction immobilière visée à l'article 2.2.13, § 1er, met les informations nécessaires concernant les travaux que le titulaire du droit sur l'unité PEB a exécutés ou qui ont été exécutés pour son compte à la disposition du futur titulaire ou cessionnaire du droit sur l'unité PEB en vue de l'établissement de la déclaration PEB.]1
----------
(1)<ORD 2024-03-07/16, art. 37, 017; En vigueur : 01-04-2024>
Sous-section 2. [1 Dispositions communes]1
----------
(1)<ORD 2024-03-07/16, art. 38, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-3f280159fd7fe29e7918fafd (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Art. 3.2.15.Bij overschrijding van één of meer alarmdrempels, wordt het persbericht gepubliceerd in twee Nederlandstalige kranten en in twee Franstalige kranten die in het Gewest worden verspreid en officieel op radio en televisie aangekondigd op een uur met grote luister- en kijkdichtheid. Dat bericht wordt ook gepubliceerd op de internetsite van [1 Leefmilieu Brussel]1.
Bovendien kan [1 Leefmilieu Brussel]1 de Regering bijkomende informatiemaatregelen voorstellen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 8. - Lage-emissiezones
```

### brussels-air-climate-energy-code-2013 p-6cd7c4fe494b046fb665204e (cited by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Art. 3.2.16.[1 § 1. De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren.
§ 2. De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering.
De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd.
De Regering bepaalt de procedure voor de toekenning van de afwijkingen en stelt de statutaire of contractuele ambtenaren aan die deze zullen toekennen.
Onverminderd de registratie zoals bedoeld in § 3, dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ.
De Regering bepaalt de voorwaarden van de registratie.
§ 3. Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s).
De Regering bepaalt de voorwaarden van de registratie.
§ 4. Het plaatsen van verkeerstekens die de lage-emissiezone(s) aangeven, met name de verkeerstekens F117 en F118, bedoeld in artikel 71.2 van de Wegcode, gebeurt overeenkomstig de bepalingen van de ordonnantie van 3 april 2014 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
§ 5. De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren.
De Regering :
1° legt de modaliteiten van dit systeem vast en legt de procedure voor aanvraag, toekenning en betaling van deze tijdelijke toegang tegen betaling vast ;
2° bepaalt desgevallend het bedrag van de retributie die voor deze toegang verschuldigd is.]1
[2 § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2
----------
(1)<ORD 2017-12-07/03, art. 3, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>
(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>
```

### brussels-air-climate-energy-code-2013 p-7777280b50433a5dd41eb87e (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Art. 3.2.17.[1 § 1. De uitvoering van de bepalingen van dit hoofdstuk en zijn uitvoeringsbesluiten, met uitzondering van artikel 3.2.27, en van artikel 3.4.1/1, leidt tot de verwerking van persoonsgegevens door de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7), van de AVG, die door de Regering is aangewezen voor de uitvoering van de in artikel 3.2.16 bedoelde taken.
Deze verwerking van persoonsgegevens streeft de volgende doeleinden na:
1° het verlenen van afwijkingen op de door de Regering met toepassing van artikel 3.2.16, § 2, tweede lid, vastgestelde beperkingen van het toegangsrecht;
2° de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3;
3° het verlenen van tijdelijke toegang tegen betaling bepaald door de Regering met toepassing van artikel 3.4.16, § 5;
4° het toezicht op de naleving van de door de Regering krachtens artikel 3.2.16, § 1, vastgestelde beperkingen inzake de toegang tot lage-emissiezones en, in geval van niet-naleving, het bestraffen van de niet-naleving van deze beperkingen overeenkomstig artikel 3.4.1/1;
5° het toezicht op de naleving van de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3, en, in voorkomend geval, het bestraffen van de niet-naleving van deze verplichting overeenkomstig artikel 3.1.1/1, § 6;
6° het uitvoeren van statistische en wetenschappelijke onderzoeken om de effecten van de invoering van de lage-emissiezones op de luchtkwaliteit in het Brussels Hoofdstedelijk Gewest te analyseren.
§ 2. De categorieën van persoonsgegevens waarop de in paragraaf 1 bedoelde verwerking betrekking heeft en de categorieën van betrokkenen op wie deze verwerking betrekking heeft, zijn:
1° met het oog op de toekenning van afwijkingen die door de Regering zijn bepaald in toepassing van artikel 3.2.16, § 2, tweede lid:
a) de identificatiegegevens van de persoon die de afwijkingsaanvraag indient, van de nummerplaathouder van het motorvoertuig waarop de afwijkingsaanvraag betrekking heeft en, in voorkomend geval, de identificatiegegevens van de persoon wiens situatie in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van het identificatienummer van het Rijksregister bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
b) de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp vormt van de afwijkingsaanvraag alsmede, indien de door de Regering vastgestelde afwijking daarmee rekening houdt, de bewijzen van het gebruik van het motorvoertuig of van de bijzondere aanpassingen die aan het motorvoertuig zijn aangebracht;
c) de gegevens die nodig zijn voor de verificatie van de situatie van de betrokkene die in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van gegevens over gezondheid in de zin van artikel 4, 15) van de AVG, die verband houden met een bijzondere, door de bevoegde overheidsinstantie erkende, toestand van kwetsbaarheid of lichamelijke of mentale beperking, wanneer de door de Regering vastgestelde afwijking rekening houdt met dergelijke omstandigheden;
2° voor de registratie van voertuigen als bedoeld in artikel 3.2.16, § 3:
a) de identificatiegegevens van de persoon die de inschrijving van het motorvoertuig verricht en de identificatiegegevens van de nummerplaathouder van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld overeenkomstig artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
3° voor het verlenen van tijdelijke toegang tegen betaling in uitvoering van artikel 3.2.16, § 5:
a) de identificatiegegevens van de persoon die de aanvraag van tijdelijke toegang tegen betaling heeft ingediend;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld met toepassing van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig waarvoor tijdelijke toegang tegen betaling wordt gevraagd;
4° met het oog op de controle op de naleving van de toegangsbeperkingen tot lage-emissiezones die de Regering met toepassing van artikel 3.2.16, § 1, heeft vastgelegd en op de naleving van de verplichting tot registratie van de voertuigen bedoeld in artikel 3.2.16, § 3:
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

