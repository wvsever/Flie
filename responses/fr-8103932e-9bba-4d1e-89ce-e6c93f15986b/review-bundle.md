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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at a96b335ee1285e5d052a61a11f638d280db6aaae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at a96b335ee1285e5d052a61a11f638d280db6aaae"
 }
]
```

## lk-f614f379-7ba4-4fec-a9f3-a280855a309d

- inputSha256: `b432820897180e889441c02bd8610355ef48bd55823dbbbd6ef89b1ca65ecdaa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (cited), flemish-vlarem-ii-1995/p-613c0deed116cd01a5462207 (cited), flemish-vlarem-ii-1995/p-c073426029fb4a785714986b (cited), flemish-vlarem-ii-1995/p-0029e68bef9e4282fe1655f4 (cited), flemish-vlarem-ii-1995/p-57b59c5a77873b7803c82c72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f614f379-7ba4-4fec-a9f3-a280855a309d","kind":"obligation","title":"VLAREM II art. 4.1.7.2 (general conditions for classified installations, hazardous liquids): unless the regulation or permit provides otherwise, above-ground tanks or drums containing annex 2B liquids or CLP-hazardous liquids stand in a resistant containment bund; for tanks over 220 litres a clearance of half the tank height to the bund walls and a 1 m passage are kept; the bund capacity is equal to or greater than the values listed in § 2 (half the total capacity; the largest tank plus 25% of the others; for drums and cans under 220 litres it may be limited to 10%), the text not saying whether these apply together or as alternatives; a tank under repair is surrounded by a liquid-tight wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0690100b031bffcc5725bad","versionStart":"2017-02-23","quote":"Gevaarlijke vloeistoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"§ 1. Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten bovengrondse tanks of vaten, die vloeistoffen van bijlage 2B en gevaarlijke vloeistoffen volgens de CLP-verordening bevatten, in een inkuiping worden geplaatst, die voldoet aan de hierna vermelde voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"1° de vloeren en wanden moeten bestand zijn tegen de inwerking van de opgeslagen vloeistoffen en moeten kunnen weerstaan aan de vloeistofmassa die bij lekkage uit de grootste in de inkuiping geplaatste tank of vat kan ontsnappen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"Voor tanks en vaten met een waterinhoud van meer dan 220 liter moet bovendien:\n1° tussen deze en de binnenste onderkant van de wanden een minimumafstand, gelijk aan de helft van de hoogte van de tanks of vaten, worden gelaten;\n2° een doorgang van tenminste 1 meter breedte tussen de tanks, de vatenopslag en de wanden volledig worden vrijgelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073426029fb4a785714986b","versionStart":"2017-02-23","quote":"§ 2. De in § 1 bedoelde inkuiping moet een inhoudsvermogen hebben dat gelijk is aan of groter dan:\n1° de helft van het totaal inhoudsvermogen van de erin geplaatste tanks of vaten;\n2° het inhoudsvermogen van de grootste tank of vat, vermeerderd met 25 % van het totale inhoudsvermogen der andere in de inkuiping aangebrachte tanks of vaten;\n3° voor de opslag van vaten en bussen met een waterinhoud van minder dan 220 liter mag het inhoudsvermogen van de inkuiping worden beperkt tot 10 % van het totale inhoudsvermogen van de erin opgeslagen vaten of bussen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0029e68bef9e4282fe1655f4","versionStart":"2017-02-23","quote":"§ 3. In geval van herstelling van een der tanks die deel uitmaakt van een groep tanks of vaten opgesteld in éénzelfde inkuiping, moet deze tank gedurende de hele herstellingsperiode door een vloeistofdichte wand worden omringd, waarvan de hoogte gelijk is aan deze van de opstaande rand of muren die de hele groep omringt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"2° buizen of leidingen mogen slechts doorheen de wanden worden geleid mits toepassing van afdoende dichtingen.\n3° de wanden moeten tenminste alle 50 meter van reddingsladders of trappen worden voorzien."}],"actor":{"text":"The operator of a classified installation storing hazardous liquids above ground (part 4 sets general conditions for classified installations).","evidenceIds":["e1","e2"]},"action":{"text":"Place above-ground tanks or drums with annex 2B liquids or CLP-hazardous liquids in a containment bund that meets the stated conditions.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Bund floors and walls resist the stored liquids and the mass of liquid that can escape from the largest tank or drum.","evidenceIds":["e3"]},{"text":"Pipes pass through the bund walls only with adequate seals; the walls have escape ladders or stairs at least every 50 metres.","evidenceIds":["e7"]},{"text":"For tanks and drums over 220 litres: clearance of half the tank height to the inner foot of the walls and a free passage of at least 1 m.","evidenceIds":["e4"]},{"text":"During repair of one tank in a shared bund, that tank is surrounded by a liquid-tight wall as high as the bund edge.","evidenceIds":["e6"]}],"exceptions":[{"text":"Other provisions in the applicable regulation or in the environmental permit.","evidenceIds":["e2"]}],"quantities":[{"text":"Bund capacity: the stated minimum capacities (half the total; the largest tank plus 25% of the others; 10% for drums and cans under 220 litres).","evidenceIds":["e5"]}],"limitations":["Whether 'equal to or greater than' applies to the highest or any of the three listed capacities is ambiguous in the extracted text; read the original. Sectoral chapters (for example 5.6 for fuels and 5.17 for hazardous products) may set other rules that take precedence; diesel tanks on a contractor's yard fall under whatever rubric classifies them, not checked here. The source shows this version from 23 February 2017. Rubric 6.4 of the classification list in the same copy classes storage of flammable liquids from 200 litres (class 3), which is how a contractor's depot can become a classified installation; the rubrics for other hazardous liquids were not read.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f6491bee-c879-4e17-a4c8-298de71c1978

- inputSha256: `8938fd882beaec1ff4c700d8929479e22c610f22af1e60d1ce588d8181a40c82`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf269740a315d1ba46418cc0 (context), flemish-vlarem-ii-1995/p-b8f16aefaeada2b9395b98f4 (cited), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6491bee-c879-4e17-a4c8-298de71c1978","kind":"obligation","title":"VLAREM II art. 6.5.5.4 (private heating-oil storage, version from 1 January 2025): the operator keeps the installation in good working order and maintenance, prevents environmental pollution and keeps the marking plate legible; on pollution or a found or suspected leak all measures to limit damage are taken without delay, and if further soil and groundwater pollution cannot be stopped at once the installation is taken out of use, the tank cleaned and emptied and the supervisor (and in water-catchment or protection zones the drinking-water company) warned immediately; after a professional repair the tank is reused only after a recognised technician's certificate, and directly buried tanks first pass a tightness test","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"ART. 6.5.5.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken. Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk."}],"actor":{"text":"Operator of a private heating-oil storage installation.","evidenceIds":["e2"]},"action":{"text":"Keeps the installation in good working order, prevents pollution, keeps the marking plate legible and, on pollution or a found or suspected leak, immediately takes all measures to limit damage.","evidenceIds":["e2","e3"]},"conditions":[{"text":"If further soil and groundwater pollution cannot be stopped immediately, the installation is taken out of use, the tank is cleaned and emptied, and the supervisor is warned immediately, as well as the drinking-water company for tanks in a water-catchment area or protection zone type I, II or III.","evidenceIds":["e3"]},{"text":"After professional repair the tank is reused only after a recognised technician's certificate showing unambiguously that tank and installation comply; directly buried tanks must first pass the tightness test of art. 6.5.5.1, § 2, 8°.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Measures without delay (onverwijld); warning immediately (onmiddellijk); article version from 1 January 2025.","evidenceIds":["e3","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.5.4 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","A heating contractor discovering a leak on a client's tank is not named as the duty-holder; the operator (normally the occupant or owner) is. Soil Decree notification duties may apply separately and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f765182f-6f7b-4930-b588-161199192f4a

- inputSha256: `c0b8884c3caa118b423ed00d0eeb8554ff3a4b8c6e81b89fef7d4653a1781305`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (cited), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (cited), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (cited), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (cited), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f765182f-6f7b-4930-b588-161199192f4a","kind":"obligation","title":"Electrical installations at gas installations and stores (VLAREM II art. 5.16.1.5 §§ 1-3 and 5.17.3.1.5 § 2): electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI, in particular the articles on spaces where an explosive atmosphere can form; the installation meets the royal decree of 26 March 2003 on workers exposed to explosive atmospheres; with GHS02 gases, tanks, metal supports, flanged pipe sections and all metal parts are kept at the same electrical potential by effective conductors or an equivalent system accepted by an environmental expert; the operator keeps each electrical inspection certificate and any zoning plan until the certificate of the second following inspection is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b8d94daf02c3fa770fadd97","versionStart":"2015-06-01","quote":"§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe7223c8d77071559d2b125a","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a732b6a0e8dee6ec7d6c2189","versionStart":"2015-06-01","quote":"§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee501086fc19440841a13c0","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."}],"actor":{"text":"The operator of a gas-handling installation (chapter 5.16) or a store of dangerous gases (section 5.17.3).","evidenceIds":["e1","e7"]},"action":{"text":"Makes electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI (in particular the rules on explosive atmospheres), and the installation meet the royal decree of 26 March 2003 on explosive atmospheres.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"With gases marked GHS02: tanks, metal supports, flanged pipe sections and all metal parts are permanently at the same electrical potential, connected by effective conductors.","evidenceIds":["e4"]},{"text":"The operator keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available to the environmental expert and the inspector.","evidenceIds":["e6"]}],"exceptions":[{"text":"Other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e5"]}],"timing":[{"text":"Certificates and the zoning plan are kept at least until the certificate of the second following similar inspection is available.","evidenceIds":["e6"]},{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e7"]}],"limitations":["Research packages rq-524b49bd205ec486db0d371458ea444f, rq-11ba9efd1e2caf6fe4afb1700dad08a3, rq-79be8929fe8c0dcc36e3318e1e4949e9 (flemish-vlarem-ii-1995). Assigned passages p-42346bc451cc6d84066dafe1, p-604229024e4224915f19692b, p-8b8d94daf02c3fa770fadd97, p-e34df77c3fc8ae915b09fe24, p-fe7223c8d77071559d2b125a, p-fee501086fc19440841a13c0; context passages p-a732b6a0e8dee6ec7d6c2189.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.5 and 5.17.3.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.5 §§ 1, 3 and 4 (same wording as art. 5.16.1.5) were read but only § 2 is an assigned passage of this batch; § 4 is cited from art. 5.16.1.5 (context passage p-a732b6a0e8dee6ec7d6c2189). The AREI and the royal decree of 26 March 2003 themselves were not read here.","For Flie: the electrical inspection certificate and zoning plan could be stored as dated documents of the depot with a reminder before the next inspection; Flie must not judge AREI conformity.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f8382acb-d041-4379-983c-7b702441b88a

- inputSha256: `255e0634958b8700a50677ffea7d1339a5bea67e92be5c7e4babd118512c6a6e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (context), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (context), flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (cited), flemish-vlarem-ii-1995/p-e393b4caebe76ba31d281581 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8382acb-d041-4379-983c-7b702441b88a","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 3 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): collection devices and collection pits are emptied regularly and at least after every incident, and the resulting waste stream is removed in an appropriate manner","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57053eb67f9c0f2d108f3151","versionStart":"2015-06-01","quote":"§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e3"]},"action":{"text":"Empties the collection devices and collection pits regularly and at least after every incident, and removes the resulting waste stream in an appropriate manner.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Regularly, and at least after every incident ('calamiteit'); the text sets no fixed interval.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","The paragraph does not say what an appropriate manner of removal is; the waste rules (VLAREMA) and VLAREM II part 4.2 were not read for this proposition.","Existing-tank transitional rules (arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1) disapply construction and installation rules; this operational duty is not among the rules they name.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.9, § 3 (emptying collection devices and pits)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II arts. 5.6.1.3.9 and 5.6.1.1.1, the only articles quoted. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3

- inputSha256: `5e351f26e1379841a98e0d3ae73c277393b79a96c4eef87bc85626084633e04e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","kind":"exception","title":"Noise rules and construction works (VLAREM II art. 4.5.1.1, wording from 26 November 2022): unless other provisions apply to certain categories of installations, the noise provisions of sections 4.5.2 to 4.5.5 apply except during the actual building, demolition or road works; the general duty of § 1 to limit noise at the source and its transmission remains","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to limit noise production at the source and noise transmission to the surroundings, in compliance with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Sections 4.5.2 to 4.5.5 do not apply during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e1"]}],"limitations":["The exception covers only sections 4.5.2-4.5.5 of chapter 4.5; noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions, chapter 6.7 on music) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher, a concrete plant or a site transformer fall under it was not verified (art. 6.13.1.4 refers site transformers to section 4.5.5).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-fd397969-82c9-488f-bb4d-cd337b32dc7b

- inputSha256: `b991f1135fc8644251592e6d8f6d67560394df4d1f676b7ac6461425d29cccdc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e6f5f0d0737485fcb5bdd6c (context), flemish-vlarem-ii-1995/p-ab5c9999bcfb83604d2c17bd (cited), flemish-vlarem-ii-1995/p-475c7bf15ca2c448428309a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd397969-82c9-488f-bb4d-cd337b32dc7b","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 4.3 (mechanical, pneumatic or electrostatic application of coatings; version from 3 November 2026): application of coatings with a roller, spray can, brush, applying coatings to a building or other fixed construction, and applying road markings are excepted from the rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken))"}],"actor":{"text":"A painting, coating or road-marking contractor that applies paints, varnishes or similar coatings.","evidenceIds":["e2","e3"]},"action":{"text":"Does not classify under rubric 4.3 the application of coatings with a roller, spray can, brush or similar brush, coating of a building or other fixed construction, or the application of road markings.","evidenceIds":["e3"]},"conditions":[{"text":"Rubric 4.3 otherwise covers installations for mechanical, pneumatic or electrostatic application of coatings (paints, varnishes, inks, enamels, metal powders and similar, strippers and stains, surface treatment), with thresholds by installed driving power and area.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Excepted: roller, spray can, brush; coatings applied to a building or other fixed construction; road markings; printing activities of rubric 11.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The class thresholds of rubric 4.3 (by kW of installed driving power and industrial or other area, and VOS content) continue in the next passage and were not claimed; a contractor's own spray booth at its workshop can still be classified. Solvent-emission rules for coatings (VOS) elsewhere in VLAREM II were not read.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-fd96c781-7bc4-477f-a652-a438652404d0

- inputSha256: `d2b5e87e726cd292a0f41c46d8489adc9d5784372a4311f6c80b8ebe0f4aa42e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-04a9d01737665d6610f8ed43 (context), flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (cited), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (context), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (context), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (cited), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd96c781-7bc4-477f-a652-a438652404d0","kind":"obligation","title":"VLAREM II art. 4.2.1.3 § 5 (version from 1 October 2019): for discharges covered by chapter 4.2, without prejudice to other legal provisions, special environmental conditions in the environmental permit or environmental permit conditions, preference is given for the disposal of rainwater, in decreasing priority, to collection for reuse, infiltration on own land, buffering with delayed discharge into surface water or an artificial rainwater drain, and discharge into the street's rainwater pipe (RWA); only if best available techniques allow none of these may rainwater be discharged into the public sewer in accordance with the legal provisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2c17a683d18253824b0bf2e","versionStart":"2019-10-01","quote":"ART. 4.2.1.3. (vanaf 2019-10-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bac9655d73b7a06f5f25f927","versionStart":"2019-10-01","quote":"§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.\nZijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation or activity whose discharges fall under chapter 4.2 (relevant to contractors who build or adapt drainage for such installations or operate a classified yard).","evidenceIds":["e3","e4"]},"action":{"text":"Gives rainwater disposal preference in the order reuse, infiltration on own land, buffering with delayed discharge, street rainwater pipe; the public sewer only as last resort.","evidenceIds":["e3"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, drainage water and cooling water under rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from treatment installations under rubric 3.6 and of domestic wastewater under rubric 3.2 (art. 4.2.1.1, version from 8 April 2025); the conditions for discharging domestic wastewater from dwellings, and other domestic wastewater of at most 600 m³ a year, are in part 6.","evidenceIds":["e5","e4"]},{"text":"The public sewer may receive rainwater only when best available techniques allow none of the four preferred disposal methods, and then in accordance with the legal provisions.","evidenceIds":["e3"]}],"exceptions":[{"text":"The hierarchy applies without prejudice to other legal provisions and special permit conditions.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e6"]}],"limitations":["The regional rainwater regulation (now the 2023 rainwater decree sources in the archive) and municipal rules may impose further requirements; this proposition does not reconcile them.","Archived VLAREM II consolidation (Codex Vlaanderen open data); art. 4.2.1.3 in its version from 1 October 2019 and art. 4.2.1.1 in its version from 8 April 2025. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-6d79123327d32749b345864b and p-7609570718e9591b381b374f) lists them only as '(01/10/2019 - ...)' and '(08/04/2025 - ...)', with no later or future version, so the amendments applying from 11 December 2026 do not reach them in that copy. Force rests on the Codex consolidation; the authentic Belgian Official Gazette text was not read.","The separation duty of § 4 is stated in lk-61c469c7-4add-43a6-9ff7-74614e32ea17.","LR5 improvement 2026-12-23: split from the compound record lk-bd62db85-b202-47f2-be85-d3ba2b67c161, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 5 (rainwater disposal priority and its last-resort condition). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bd62db85-b202-47f2-be85-d3ba2b67c161","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.1.3 § 5 (rainwater disposal priority)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e5","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 4.2.1.1 (scope of chapter 4.2), the latest version start among the quoted passages. The order of preference in art. 4.2.1.3, § 5, is quoted from its version from 1 October 2019, so it applied earlier with an earlier scope text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (context by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-c0690100b031bffcc5725bad (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
ART. 4.1.7.2. (vanaf 2017-02-23)
Gevaarlijke vloeistoffen
```

### flemish-vlarem-ii-1995 p-613c0deed116cd01a5462207 (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 1. Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten bovengrondse tanks of vaten, die vloeistoffen van bijlage 2B en gevaarlijke vloeistoffen volgens de CLP-verordening bevatten, in een inkuiping worden geplaatst, die voldoet aan de hierna vermelde voorwaarden:
1° de vloeren en wanden moeten bestand zijn tegen de inwerking van de opgeslagen vloeistoffen en moeten kunnen weerstaan aan de vloeistofmassa die bij lekkage uit de grootste in de inkuiping geplaatste tank of vat kan ontsnappen.
2° buizen of leidingen mogen slechts doorheen de wanden worden geleid mits toepassing van afdoende dichtingen.
3° de wanden moeten tenminste alle 50 meter van reddingsladders of trappen worden voorzien.
Voor tanks en vaten met een waterinhoud van meer dan 220 liter moet bovendien:
1° tussen deze en de binnenste onderkant van de wanden een minimumafstand, gelijk aan de helft van de hoogte van de tanks of vaten, worden gelaten;
2° een doorgang van tenminste 1 meter breedte tussen de tanks, de vatenopslag en de wanden volledig worden vrijgelaten.
```

### flemish-vlarem-ii-1995 p-c073426029fb4a785714986b (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 2. De in § 1 bedoelde inkuiping moet een inhoudsvermogen hebben dat gelijk is aan of groter dan:
1° de helft van het totaal inhoudsvermogen van de erin geplaatste tanks of vaten;
2° het inhoudsvermogen van de grootste tank of vat, vermeerderd met 25 % van het totale inhoudsvermogen der andere in de inkuiping aangebrachte tanks of vaten;
3° voor de opslag van vaten en bussen met een waterinhoud van minder dan 220 liter mag het inhoudsvermogen van de inkuiping worden beperkt tot 10 % van het totale inhoudsvermogen van de erin opgeslagen vaten of bussen.
```

### flemish-vlarem-ii-1995 p-0029e68bef9e4282fe1655f4 (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 3. In geval van herstelling van een der tanks die deel uitmaakt van een groep tanks of vaten opgesteld in éénzelfde inkuiping, moet deze tank gedurende de hele herstellingsperiode door een vloeistofdichte wand worden omringd, waarvan de hoogte gelijk is aan deze van de opstaande rand of muren die de hele groep omringt.
```

### flemish-vlarem-ii-1995 p-57b59c5a77873b7803c82c72 (context by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 4. In éénzelfde inkuiping mogen enkel vloeistoffen worden opgeslagen die bij vermenging hetzij geen, hetzij uitsluitend een chemische reactie kunnen doen ontstaan waarbij de vorming van andersoortige gevaarlijke stoffen dan deze die binnen de bak zijn opgeslagen, is uitgesloten.
```

### flemish-vlarem-ii-1995 p-cf269740a315d1ba46418cc0 (context by lk-f6491bee-c879-4e17-a4c8-298de71c1978)

```text
ART. 6.5.5.3. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-b8f16aefaeada2b9395b98f4 (cited by lk-f6491bee-c879-4e17-a4c8-298de71c1978)

```text
ART. 6.5.5.4. (vanaf 2025-01-01)
De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft.
Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken. Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd.
Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan.
Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-a430c144d87dbdee2cd50dd1 (context by lk-f6491bee-c879-4e17-a4c8-298de71c1978)

```text
ART. 6.5.5.5. (vanaf 2025-01-01)
Met behoud van de toepassing van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen worden de houders van een opslaginstallatie die de eigenaar definitief buiten gebruik stelt, binnen 36 maanden na de buitengebruikstelling, geledigd en gereinigd.
Als de bovengrondse houder ook wordt verwijderd, stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 oktober 2019 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Dat attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Rechtstreeks in de grond ingegraven houders worden verwijderd. Als het onmogelijk is om de houder te verwijderen, wordt in overleg met een erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de houder gevuld met zand, schuim of een ander inert materiaal. Alle nodige maatregelen worden genomen om milieuverontreiniging te voorkomen.
Naar aanleiding van de buitengebruikstelling van de rechtstreeks in de grond ingegraven houder stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 maart 2009 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Als de houder wordt opgevuld, motiveert de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op het attest waarom de houder niet kan worden verwijderd. Het attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-7c1088b4d3b8eaa7979a1f8f (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2f55ef72404561fe9459554f (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-57053eb67f9c0f2d108f3151 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.
```

### flemish-vlarem-ii-1995 p-e393b4caebe76ba31d281581 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.3.10. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Als het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-9e6f5f0d0737485fcb5bdd6c (context by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
2° | van meer dan 2 m3/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
2. | […]
3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 5 m3/h:
a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
1° | […]
2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
```

### flemish-vlarem-ii-1995 p-ab5c9999bcfb83604d2c17bd (cited by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
1° | tot en met 2 m3/h | 3
2° | van meer dan 2 m3/h tot 100 m3/h | 2 | M
3° | van meer dan 100 m3/h | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T
Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 10 kW | 3
2° | meer dan 10 kW tot en met 200 kW | 2 | T | | | B
3° | meer dan 200 kW | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
```

### flemish-vlarem-ii-1995 p-475c7bf15ca2c448428309a1 (context by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | meer dan 200 kW | 2 | T,G | B | | A
b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | | meer dan 200 kW | 2 | T,G | B | | A
c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T | | | A
3° | | meer dan 200 kW | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
a) meer dan 150 kg organisch oplosmiddel per uur | 1 | G,M,T,X | A | M1 | B,S
b) meer dan 200 ton per jaar | 1 | G,M,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-04a9d01737665d6610f8ed43 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 3. De milieucoördinator stelt ten behoeve van de bedrijfsleiding en, in voorkomend geval, ten behoeve van de ondernemingsraad en het comité voor preventie en bescherming op het werk, of bij ontstentenis van deze organen, van de vakbondsafvaardiging jaarlijks een verslag op over de wijze waarop hij zijn opdracht heeft vervuld. Dit verslag bevat onder meer een overzicht van de door hem uitgebrachte adviezen en het gevolg dat eraan werd gegeven.
Hij bezorgt het verslag vóór 1 april van het jaar volgend op het kalenderjaar waarop dit betrekking heeft, aan de bedrijfsleiding, de ondernemingsraad en het comité voor veiligheid, gezondheid en verfraaiing der werkplaatsen, of bij ontstentenis van deze organen, van de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd voor 1 april van het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf kalenderjaren volgend op het kalenderjaar waarop de gegevens betrekking hebben ter inzage gehouden van de afdeling Milieu, bevoegd voor de omgevingsvergunning alsook van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

