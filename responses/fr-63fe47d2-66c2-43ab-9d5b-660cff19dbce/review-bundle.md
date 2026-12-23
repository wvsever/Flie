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

## lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a

- inputSha256: `4fb7fd02d31ca6b0ecc7d0e0fe2f66836f461f9982ca4bd17ad63515a09b3de0`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-78e42d1afaa25040170fc066 (context), brussels-public-road-code-2024/p-94aec3bcca184be85361b0dd (cited), brussels-public-road-code-2024/p-265212917169b14e5abf8ceb (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a","kind":"threshold","title":"Brussels Code of the public road art. 11 § 3, 1° (from 1 June 2027): inside built-up areas, vehicles with a maximum authorised mass above 7.5 tonnes may be parked on the public road only with a parking disc and for at most 8 consecutive hours, unless local rules provide otherwise","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-94aec3bcca184be85361b0dd","quote":"De parkeerschijf wordt ook in de volgende gevallen gebruikt:\n1° om, binnen de bebouwde kommen, op de openbare weg voertuigen met een maximale toegelaten massa van meer dan 7,5 ton te parkeren; de maximale parkeertijd is beperkt tot 8 uur na elkaar behoudens plaatselijke reglementering;"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-94aec3bcca184be85361b0dd","quote":"Het voertuig moet de parkeerplaats verlaten hebben uiterlijk bij het verstrijken van de vergunde parkeerduur."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Driver parking a vehicle above 7.5 t maximum authorised mass (for example a truck or tipper) on the public road inside a built-up area in Brussels.","evidenceIds":["e1"]},"action":{"text":"Use the parking disc and leave the place at the latest when the permitted parking time expires.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Inside built-up areas, on the public road.","evidenceIds":["e1"]}],"exceptions":[{"text":"Local regulations may provide otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"At most 8 consecutive hours; applies from 1 June 2027 (art. 26).","evidenceIds":["e1","e3"]}],"quantities":[{"text":"7.5 tonnes; 8 hours.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Parking of site vehicles inside a works zone covered by a road works permit or a parking reservation is governed by those authorisations, which this article does not address.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2

- inputSha256: `ac6a8f36cffb6260f3b62955d5dc1d686cd49cded202ca8dcc8ae380d1301670`
- dependencyDigests: `{}`
- passages: brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-7f48a6c99ebf53b1651c315b (context), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-dc6e504fc9c3b9843cca56da (cited), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-a5c8ec7c7c3352db25ad1dfe (context), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-dac6dd9601c7b74aa3a3add4 (context), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-91137edda5ba77c602f203be (cited), brussels-exceptional-vehicles-amendment-decree-2019-10-03/p-c01884bc31df97c21be7bb01 (context), exceptional-vehicles-royal-decree-2010/p-06301d79508186c104dbcbad (context), exceptional-vehicles-royal-decree-2010/p-3069523122739de0492ae693 (cited), exceptional-vehicles-royal-decree-2010/p-acc35a6ca2ed19098ed35a9d (cited), exceptional-vehicles-royal-decree-2010/p-80036ae54231cfe3bb714904 (context), exceptional-vehicles-royal-decree-2010/p-e8ea9447e9e3ed31d4b04399 (context), exceptional-vehicles-royal-decree-2010/p-9526292f50fab1163582eee9 (cited), exceptional-vehicles-royal-decree-2010/p-798964d1bee400e5f939e274 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2","kind":"exception","title":"Brussels government decree of 3 October 2019 art. 2 (replacing art. 3/1 of the royal decree of 2 June 2010 on exceptional vehicles, in force 24 October 2019): the exceptional-vehicles decree does not apply to exceptional vehicles put on the public road by or on behalf of the army, police, road managers, civil protection or the fire service, to government-organised disaster-relief transport, to double-articulated buses of four or more axles up to 25.25 m and to parade floats under art. 56bis of the Highway Code; in those cases the transport is run under the direction of the authority using the vehicle, which takes all traffic-safety measures","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-dc6e504fc9c3b9843cca56da","quote":"3 OKTOBER 2019. - Besluit van de Brusselse Hoofdstedelijke Regering tot wijziging van artikel 32bis van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen"},{"id":"e2","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-dc6e504fc9c3b9843cca56da","quote":"Bron: Brussels Hoofdstedelijk Gewest"},{"id":"e3","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-dc6e504fc9c3b9843cca56da","quote":"Inwerkingtreding : 24 oktober 2019"},{"id":"e4","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"Art. 2. Artikel 3/1 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, ingevoegd bij het koninklijk besluit van 27 februari 2013, wordt vervangen door wat volgt:"},{"id":"e5","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"\"Art. 3/1. Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:\n1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:\na) het leger;\nb) de politiediensten;\nc) de wegbeheerders;\nd) de civiele bescherming;\ne) de brandweer;"},{"id":"e6","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;\n3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 m;\n4° praalwagens, binnen de voorwaarden vermeld in artikel 56bis van de Wegcode;"},{"id":"e7","sourceId":"brussels-exceptional-vehicles-amendment-decree-2019-10-03","passageId":"p-91137edda5ba77c602f203be","quote":"In de gevallen, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, die het uitzonderlijk voertuig gebruikt. De overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.\""},{"id":"e8","sourceId":"exceptional-vehicles-royal-decree-2010","passageId":"p-3069523122739de0492ae693","quote":"Art. 3/1_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:"},{"id":"e9","sourceId":"exceptional-vehicles-royal-decree-2010","passageId":"p-acc35a6ca2ed19098ed35a9d","quote":"(1)<BESL 2019-10-03/02, art. 2, 007; Inwerkingtreding : 24-10-2019>"},{"id":"e10","sourceId":"exceptional-vehicles-royal-decree-2010","passageId":"p-9526292f50fab1163582eee9","quote":"tekstbijwerking tot 13-08-2024"}],"actor":{"text":"Operators of exceptional vehicles on public roads in the Brussels-Capital Region, including those operating by or on behalf of a road manager.","evidenceIds":["e2","e5"]},"action":{"text":"The royal decree of 2 June 2010 on exceptional vehicles (including its permit system) does not apply to the listed exceptional vehicles; the transport is then run under the direction of the authority that uses the vehicle.","evidenceIds":["e4","e5","e7"]},"conditions":[{"text":"In these cases the authority using the exceptional vehicle directs the transport and takes all measures needed for road safety and for safe and smooth movement of the vehicle.","evidenceIds":["e7"]}],"exceptions":[{"text":"Exempt: exceptional vehicles put on the public road by or on behalf of (a) the army, (b) police services, (c) road managers, (d) civil protection, (e) the fire service.","evidenceIds":["e5"]},{"text":"Also exempt: exceptional vehicles in government-organised disaster-relief transport, double-articulated buses with four or more axles up to 25.25 m, and parade floats within the conditions of art. 56bis of the Highway Code.","evidenceIds":["e6"]}],"timing":[{"text":"Amending decree of the Brussels government of 3 October 2019, in force 24 October 2019.","evidenceIds":["e1","e3"]},{"text":"The archived consolidated royal decree of 2 June 2010 (text updated to 13 August 2024) carries this wording as the Brussels-Capital Region version of art. 3/1, in force since 24 October 2019.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Double-articulated buses: four or more axles, maximum length 25.25 m.","evidenceIds":["e6"]}],"limitations":["Archived Justel page of the amending decree (SHA-256 e92cf727…). The consolidated royal decree of 2 June 2010 is also archived (exceptional-vehicles-royal-decree-2010, updated to 13 August 2024) and prints the same text as the Brussels version of art. 3/1, next to a federal and a Flemish version. Its header note that the decree is repealed for the Brussels-Capital Region cites the Walloon decree of 21 March 2024; docs/legal-sources.md treats that as a labelling error and the 2010 decree as still applicable in Brussels and Flanders. Brussels amendments after 13 August 2024 were not checked.","Whether a contractor carrying out road works for a Brussels road manager operates 'in opdracht van' that manager in the sense of 1°, c), and so needs no exceptional-transport permit, is a legal question not settled by this text; the authority must still direct the transport. Treat it as a question for the road manager, not as a general permit exemption. For comparison, the federal version of art. 3/1, § 1 in the consolidated copy exempts road managers 'voor het uitvoeren van hun opdrachten' and their contractors only for winter snow clearing and gritting; the Brussels text dropped that wording and says 'door of in opdracht van'.","The first sentence of the last paragraph ('In de gevallen, ...') is quoted as published; it does not say to which of the cases it refers.","Art. 1 of the same decree (adding 38,000 kg for double-articulated vehicles with four or more axles to art. 32bis, 2.2 of the royal decree of 15 March 1968) and art. 3 (the government may allow such vehicles up to 25.25 m on routes it sets) concern double-articulated vehicles and are not part of this proposition.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-exceptional-vehicles-amendment-decree-2019-10-03 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5

- inputSha256: `b0a7c8d8c298c19b8e0c07b4a25d3b47e189ec8cf5ef0750d1b33ba3c6c84ffe`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (cited), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (context), brussels-pesticides-ordinance-2013-implementing-decrees-list/p-327e80dfb2f98facfbf1cc90 (context), brussels-pesticides-ordinance-2013-implementing-decrees-list/p-a043fc1fd96bc65b77229c23 (cited), brussels-pesticides-ordinance-2013-implementing-decrees-list/p-c2e47eef04fe77f63f1de67e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5","kind":"prohibition","title":"Brussels pesticides ordinance art. 8 § 2: mandatory buffer zones without derogation","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e9","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever"},{"id":"e10","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e31","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide"},{"id":"e32","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 %"},{"id":"e47","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling."},{"id":"e48","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"Het gebruik van pesticiden is verboden in :"},{"id":"e49","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"},{"id":"e50","sourceId":"brussels-pesticides-ordinance-2013-implementing-decrees-list","passageId":"p-a043fc1fd96bc65b77229c23","quote":"23 november 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het verbod op pesticiden in zones met risico's voor het aquatische milieu en aquatische niet-doelwitorganismen"}],"actor":{"text":"User of plant protection products near protected surface water or covered drainage surfaces and slopes.","evidenceIds":["e9","e10","e32"]},"action":{"text":"Respects statutory no-pesticide buffer zones, with no art. 9 derogation.","evidenceIds":["e9","e10","e13","e31","e32"]},"conditions":[{"text":"Article 8, § 2 regional buffer zones without Article 9 derogation: (1) at least six metres from the bank crest along surface water and no less than the product-authorisation width; (2) one metre along non-cultivable paved terrain connected to a rainwater collection network; (3) one metre measured from the break in slope, upstream of permanently uncultivated loose soil subject to runoff because of a slope of at least 10%, and contiguous with surface water or non-cultivable paved terrain connected to a rainwater collection network.","evidenceIds":["e9","e31","e10","e32","e13","e47"]},{"text":"Separate prohibitions, not buffers: art. 8, § 1 forbids pesticide use in listed protected groundwater and nature areas (record lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7), and the Government may add areas to the lists of §§ 1 and 2 (art. 8, § 3); the Brussels Government decree of 23 November 2017 on the prohibition of pesticides in zones at risk for the aquatic environment (NUMAC 2017031729) is listed as such an implementing decree, but its text is not archived. Being outside an art. 8, § 2 buffer zone is therefore not by itself permission to apply pesticides.","evidenceIds":["e48","e49","e50"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: archived Dutch Article 8, § 2 and French published-text reproduction (NUMAC 2013031469) corroborate adjacency, permanent uncultivated loose soil and slope-break measurement. These are regional prohibitions, not a universal safe distance. Federal Royal Decree 19 March 2013 (NUMAC 2013024124), Articles 7–9, separately distinguishes application methods and product authorisations: absent a specified buffer the default is 3 m for non-downward spraying (Article 8, 4°), 1 m for cases 3° and 5°; Article 9/1, inserted by the decree of 3 June 2025 (NUMAC 2025004441), adds specified 75% drift reduction requirements effective 1 January 2026. Verify authentic current federal sources, applicability and existing dependencies before operational use; do not infer regional exceptions from federal ones. Acceptance probes: isolated slope versus contiguous slope, exactly 10%, larger authorisation width, different spray directions. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-15: following the GPT-6.2 final review of 14 December (COVERAGE), a condition now separates the three art. 8, § 2 buffer zones (unchanged: at least six metres along surface water and not less than the authorisation width; one metre along connected paved terrain; one metre from the break of slope of at least 10%) from the art. 8, § 1 protected-area prohibitions and the Government's power to extend both lists, and states that being outside a buffer is not permission. The decree of 23 November 2017 (NUMAC 2017031729) is only listed in the archived Justel implementing-decree list; its content and any change it made to art. 8 are unknown here. The archived art. 8, § 2, 1° still refers to the product authorisation under the royal decree of 28 February 1994; which authorisation instrument applies today was not verified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-pesticides-ordinance-2013-06-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e9","e10","e32","e13","e31"],"note":"Independently applicable research claim retaining original version-bound evidence."}]}
```

## lk-79580889-f2a1-4f41-9581-ad14854a4f64

- inputSha256: `c5a919db1cc74739ee2bf1272a962c43491559cc838d012320a4efd67d51714c`
- dependencyDigests: `{}`
- passages: brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-79580889-f2a1-4f41-9581-ad14854a4f64","kind":"amendment","title":"Brussels LEZ authority designation changes to Atlas.brussels fiscal services","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e2","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten"},{"id":"e3","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën"},{"id":"e4","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"of bij ontstentenis van dergelijke beslissing, op 1 januari 2027"}],"actor":{"text":"Fiscal Services department of Atlas.brussels, replacing the former regional public service designation in the LEZ decree.","evidenceIds":["e1"]},"action":{"text":"Amend the authority designation in article 1(2°) of the Brussels LEZ decree of 25 January 2018.","evidenceIds":["e1"]},"timing":[{"text":"Effective on the minister-determined integration date or, absent such a decision, 1 January 2027; article 29 is not among the listed exceptions.","evidenceIds":["e2","e3","e4"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-5078890bfafd9b292dd947d2e28a45b5; archived Brussels decree of 17 September 2026, NUMAC 2026007333, published 30 November 2026. Relevant operative articles 29–30 are contextual passages beyond the assigned signals; article 48 is an assigned passage.","The precise effective date for articles 29–30 depends on the integration decision under article 23 of the 9 July 2026 Atlas.brussels decree; verify authentic publication, that decision, and the consolidated LEZ text. The archive's general metadata lists 10 December 2026 and 1 January 2027, but neither establishes the article-specific date without this verification.","No executable rule. Empty collections do not imply absence. No change to LEZ vehicle emission thresholds is inferred.","This is a designation change, not evidence that a specific portal, API, payment account or registration channel changes.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-lez-amendment-2026-09-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a22bb26-0240-4997-ba35-cc2bf99c97be

- inputSha256: `8312ac84aaac139da8e84bed6d51fb4a27610ed32367680e9d96f588a11a8db8`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-4a94efe2bb17a0b30d529401 (context), brussels-public-road-code-2024/p-cfe22c4fb6e4dcdf520f3782 (cited), brussels-public-road-code-2024/p-3bf6675c3975c38c03af2dc3 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), public-road-code-royal-decree-2024/p-73f066c1e4f190a0d71b46f1 (context), public-road-code-royal-decree-2024/p-4dc1c75a2f5f2ae36dd0d734 (cited), public-road-code-royal-decree-2024/p-61227a9f347460675afb0e99 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a22bb26-0240-4997-ba35-cc2bf99c97be","kind":"threshold","title":"Brussels Code of the public road art. 8, 5°, b) (from 1 June 2027): trains of vehicles used by works contractors that, by derogation from art. 40 § 1 of the federal Code, tow more than one trailer, are limited to 25 km/h when driving between their depot and the site or from one site to another","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-cfe22c4fb6e4dcdf520f3782","quote":"5° De snelheid van de volgende voertuigen of slepen van voertuigen die in afwijking van art. 40 § 1 van de federale Code van de openbare weg meer dan één aanhangwagen trekken, tot 25 km per uur:"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-cfe22c4fb6e4dcdf520f3782","quote":"b) slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-cfe22c4fb6e4dcdf520f3782","quote":"2° tot 60 km per uur voor andere voertuigen en slepen met luchtbanden en met een maximale toegelaten massa van meer dan 7,5 ton, behalve op openbare wegen binnen de bebouwde kom en op openbare wegen buiten de bebouwde kom verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn"},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken."},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"2° slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;"},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"De totale lengte van de slepen mag niet meer dan 25 m bedragen, behalve voor de voertuigen van de krijgsmacht."}],"actor":{"text":"Driver of a train of vehicles used by a works contractor towing more than one trailer.","evidenceIds":["e1","e2"]},"action":{"text":"Must not exceed 25 km/h.","evidenceIds":["e1"]},"conditions":[{"text":"The train runs between the contractor's depot and the site, or between sites, and tows more than one trailer by derogation from art. 40 § 1 of the federal Code.","evidenceIds":["e1","e2"]},{"text":"The federal Code of the public road (art. 40) lets a motor vehicle tow only one vehicle, but exempts trains used by works contractors driving between their depot and the site or between sites; the total length of such a train may not exceed 25 m.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e4"]}],"quantities":[{"text":"25 km/h for such trains.","evidenceIds":["e1"]},{"text":"Separately, other vehicles and trains with pneumatic tyres above 7.5 t maximum authorised mass are limited to 60 km/h, except inside built-up areas and outside them on roads with four or more lanes, at least two per direction, whose directions are separated otherwise than by road markings.","evidenceIds":["e3"]},{"text":"Total length of a contractor's train at most 25 m (federal Code art. 40 § 2).","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Art. 40 § 2, 2° of the federal Code of the public road (royal decree of 3 June 2024, archived Justel text updated to 31 August 2026) exempts these contractors' trains from the one-towed-vehicle rule and caps their total length at 25 m; the federal Code also enters into force on 1 June 2027 (its art. 86). Technical and exceptional-transport rules for such trains were not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024, public-road-code-royal-decree-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360

- inputSha256: `a908775dc1230bac25bcab214a9ef4c01393452fa053dee69baf71ae19f725ba`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-ec2415b4a7d8b6a93bd51b3d (context), brussels-planning-code-cobat-2004/p-d336fe2f7faad4a977cfb256 (cited), brussels-planning-code-cobat-2004/p-727d3b9a0ebc49ddabae7849 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-b200dcb18c0eac9bc6e38f6c (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-8b5c353ecfd2ed65b4c763b5 (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-06a121faa000612c78a0f5c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360","kind":"obligation","title":"Brussels Planning Code art. 194/2, third sentence, with the Government decree of 8 September 2011, art. 6: the permit holder must notify the college of mayor and aldermen and the delegated official by registered letter of the start of the permitted works or acts and of the posting of the permit notice, at least eight days before starting the works; the notification states the permit references (file reference, address, date of issue, issuing authority), the holder's name or company name, the start date, the date the notice was posted and the name, address and telephone number of the contractor or site manager","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d336fe2f7faad4a977cfb256","quote":"De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten."},{"id":"e2","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-8b5c353ecfd2ed65b4c763b5","quote":"Art. 6. Dans l'avertissement visé à l'article 194/2, alinéa 3, du CoBAT, le titulaire du permis mentionne les informations suivantes :\n1° les références du permis : références du dossier, adresse du bien, date de délivrance du permis, autorité ayant délivré le permis;\n2° son nom ou sa raison sociale;\n3° la date de commencement des actes ou travaux;\n4° la date d'affichage de l'avis indiquant que le permis a été délivré;\n5° le nom, l'adresse et le numéro de téléphone de l'entrepreneur ou du responsable du chantier."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d336fe2f7faad4a977cfb256","quote":"De Regering stelt de nadere regels voor de toepassing van dit artikel vast."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d336fe2f7faad4a977cfb256","quote":"(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The permit holder (houder van de vergunning). The contractor is not addressed, but its name, address and telephone number (or those of the site manager) must be in the notification.","evidenceIds":["e1","e2"]},"action":{"text":"Must notify the college of mayor and aldermen and the delegated official, by registered letter, of the start of the permitted works or acts and of the posting of the permit notice.","evidenceIds":["e1"]},"conditions":[{"text":"The Government sets the detailed rules for applying art. 194/2.","evidenceIds":["e3"]},{"text":"Decree art. 6: the notification states (1) the permit references: file reference, address of the property, date of issue and issuing authority; (2) the holder's name or company name; (3) the start date of the acts or works; (4) the date the permit notice was posted; (5) the name, address and telephone number of the contractor or the person responsible for the site.","evidenceIds":["e2"]}],"timing":[{"text":"At least eight days before the works start.","evidenceIds":["e1"]}],"quantities":[{"text":"Eight days.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The start date also depends on other periods: a college permit may only be used after the delegated official's twenty-day suspension period (art. 157, record lk-1846c63d-bf60-4aad-995c-900348398241), and the college's suspensive appeal against a delegated-official permit (art. 188/1, record lk-e9557f6b-5f3e-46cd-a5e8-b2912b81c645). Failure to observe art. 194/2 is an offence under art. 300, 4° (read; record lk-f817d258-3f2e-4c61-96de-3c9f27a84dec).","Clear Flie candidate: record the permit reference, the date and proof of the registered notification and the earliest start date as the company's own data. The decree of 8 September 2011 is archived in French only; its entry into force and any later amendment were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-797f65bf-0ee7-4105-be1b-d325590496e8, which the blind Opus initial review run-lr5-opus-w21-e9d2-a (review -b passed it but noted the same three duties) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the permit holder's registered start notification under art. 194/2 with art. 6 of the decree of 8 September 2011. Quotations re-checked against the archived text. The original keeps its text and history.","Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-cobat-194-2-notice-decree-2011-09-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e4"],"note":"Inserted by ORD 2009-05-14/09, art. 97, per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-797f65bf-0ee7-4105-be1b-d325590496e8","evidenceIds":["e1"],"note":"Atomic successor: art. 194/2, registered start notification by the permit holder, with decree art. 6."}]}
```

## lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7

- inputSha256: `c82df063e4adae5f2e612b5935ab6337c13f05d9a4ecc16ba8c23715955315ac`
- dependencyDigests: `{"lk-1613e42d-8905-475c-8a15-abc902afe187": "0de9ee541b5357b58cf6e5a54756259a5dd643f79a4a242527bba5d842e2b5f3", "lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d": "30a304475df0eeb0bcd74cbeef35d19096d71cabd11e41eab46643f2260fd3d7"}`
- passages: brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-6872354fed11a95f092e08ef (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7","kind":"obligation","title":"Brussels government decree of 6 June 2024, art. 4 (in force from the first day of the thirteenth month after publication on 17 July 2024, i.e. 1 August 2025 by count): every use in a publicly accessible space of plant protection products other than low-risk ones, permitted under art. 2, § 2 or art. 3, §§ 1 and 3 of the decree, is subject to the conditions of art. 10 of the pesticides ordinance of 20 June 2013 (closing the treated parts visited by the public and announcing the treatment at least twenty-four hours before)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico"},{"id":"e2","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing."},{"id":"e3","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"9° \"publiekelijk toegankelijke ruimte\": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek"},{"id":"e4","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e5","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"},{"id":"e6","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"gewasbeschermingsmiddelen met een laag risico\": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009"}],"actor":{"text":"Not named: art. 4 and art. 10 of the ordinance are worded impersonally. In practice the person applying the products and the owner or manager of the treated space; that attribution is an inference (see lk-1613e42d-8905-475c-8a15-abc902afe187).","evidenceIds":["e1","e2"]},"action":{"text":"Apply the conditions of art. 10 of the ordinance to the use: the parts visited by the public are closed to everyone but those applying the products until the re-entry period ends, the areas are marked off and a notice giving the date, the product and the planned duration of the access ban is posted at least twenty-four hours before (lk-1613e42d-8905-475c-8a15-abc902afe187).","evidenceIds":["e2"]},"conditions":[{"text":"Trigger: a use of plant protection products other than low-risk ones (art. 47 of Regulation (EC) No 1107/2009), permitted under decree art. 2, § 2 or art. 3, §§ 1 and 3, in a publicly accessible space. Basic substances used under art. 3, § 2 are not named.","evidenceIds":["e1","e6"]},{"text":"A publicly accessible space is any space accessible to persons, wholly or partly, including private-law parts insofar as they are made accessible to the public on a recurring basis.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 4 (with arts. 2 and 3) enter into force on the first day of the thirteenth month after publication in the Belgian Gazette; published 17 July 2024, that is 1 August 2025 by our count (the text gives no calendar date).","evidenceIds":["e4","e5"]}],"limitations":["Read from the Justel copy of the Brussels government decree of 6 June 2024 (brussels-plant-protection-low-risk-decree-2024-06-06, numac 2024006081, all nine articles and the preamble read). Justel pages carry no version dates and Justel shows no amendment. The quotes stop before words the extraction garbles ('§', 'drieënzeventigste'); the passages were read in full.","The content of art. 10 of the ordinance is described in lk-1613e42d-8905-475c-8a15-abc902afe187, which notes this extension; it was not re-read for this record.","Related rules of the same decree: art. 2 with its art. 3 exceptions is in lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d; the art. 5 report to Leefmilieu Brussel is in lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11.","For Flie: a company that treats weeds or green areas in Brussels could show this as context on a work order; Flie never decides that a product is low-risk or that a space is publicly accessible.","LR5 improvement 2026-12-16: split from lk-cb2e1073-29db-4f17-a645-f226e914ad10 after two blind Opus reviews (run-lr5-opus-w21-03e4-a and -b) found it compound; this record holds art. 4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-plant-protection-low-risk-decree-2024-06-06 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cb2e1073-29db-4f17-a645-f226e914ad10","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 4 (art. 10 conditions for non-low-risk use in publicly accessible spaces)."},{"type":"DEPENDS_ON","target":"lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d","evidenceIds":["e1"],"note":"Applies to uses permitted under decree art. 2, § 2 or art. 3, §§ 1 and 3."},{"type":"DEPENDS_ON","target":"lk-1613e42d-8905-475c-8a15-abc902afe187","evidenceIds":["e2"],"note":"The conditions applied are those of art. 10 of the ordinance."}]}
```

## lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d

- inputSha256: `30a304475df0eeb0bcd74cbeef35d19096d71cabd11e41eab46643f2260fd3d7`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "66ae42dc3d55ede7013083b9c18195d8566aca8019491915aff5c6e051a828c6"}`
- passages: brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-fd581e8555f3c269ff52a6dc (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-6872354fed11a95f092e08ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d","kind":"prohibition","title":"Brussels government decree of 6 June 2024, art. 2 with the exceptions of art. 3 (in force from the first day of the thirteenth month after publication on 17 July 2024, i.e. 1 August 2025 by count; for surfaces for plant production art. 2 applies from the seventy-third month after publication, August 2030 by count): only low-risk plant protection products may be used in the Brussels-Capital Region; other plant protection products only under the conditions of art. 9, §§ 1 and 4 of the pesticides ordinance of 20 June 2013, except that producers may use products allowed in organic farming on surfaces for plant production, basic substances may be used, and the Minister may allow temporary exemptions of at most one year in an exceptional plant-protection emergency","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest."},{"id":"e2","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9,"},{"id":"e3","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie."},{"id":"e4","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan"},{"id":"e5","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan"},{"id":"e6","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt."},{"id":"e7","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e8","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-628544ef645a1ebcce64f842","quote":"Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de dri"},{"id":"e9","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"},{"id":"e10","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"gewasbeschermingsmiddelen met een laag risico\": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009"},{"id":"e11","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"basisstof\": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009"},{"id":"e12","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"6° \"oppervlak voor plantaardige productie\": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie"}],"actor":{"text":"Anyone using plant protection products in the Brussels-Capital Region, including a contractor that maintains green areas or treats weeds on paving; the art. 3, § 1 exception is for producers, and the art. 3, § 3 exemptions are granted by the Minister.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Use only low-risk plant protection products; use other plant protection products only under the conditions of art. 9, §§ 1 and 4 of the ordinance or within one of the art. 3 exceptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Low-risk plant protection products are those referred to in art. 47 of Regulation (EC) No 1107/2009; basic substances are those of art. 23 of that Regulation.","evidenceIds":["e10","e11"]},{"text":"Other products may be used under the conditions of art. 9, §§ 1 and 4 of the ordinance (restricted exceptional use for listed purposes, by a P2 phytolicence holder, as a last resort, with the owner or manager ensuring compliance; lk-85eaf370-389b-474a-8ec2-2b7c8c49e016).","evidenceIds":["e2"]}],"exceptions":[{"text":"Producers may use all plant protection products allowed in organic farming on surfaces for plant production, without prejudice to arts. 6 to 8, 12 and 19 of the ordinance.","evidenceIds":["e3","e12"]},{"text":"Basic substances may be used, without prejudice to arts. 6 to 8 and 12 of the ordinance, with no other conditions than those set, where applicable, in the federal communication that follows the approval of the substance.","evidenceIds":["e4","e11"]},{"text":"The Minister may, on a proposal of Leefmilieu Brussel, allow temporary exemptions of at most one year to use certain other products as a last resort against harmful organisms the Minister determines, in an exceptional plant-protection emergency that cannot be countered by other reasonable means; the exemption can be extended under the same conditions as long as the situation lasts.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Arts. 2, 3 and 4 enter into force on the first day of the thirteenth month after publication in the Belgian Gazette; published 17 July 2024, that is 1 August 2025 by our count (the text gives no calendar date).","evidenceIds":["e7","e9"]},{"text":"For surfaces for plant production art. 2 first applies from the seventy-third month after publication (August 2030 by the same count).","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Ministerial exemptions of at most 1 year, extendable while the emergency lasts.","evidenceIds":["e5","e6"]}],"limitations":["Read from the Justel copy of the Brussels government decree of 6 June 2024 (brussels-plant-protection-low-risk-decree-2024-06-06, numac 2024006081, all nine articles and the preamble read). Justel pages carry no version dates and Justel shows no amendment. The quotes stop before words the extraction garbles ('§', 'drieënzeventigste'); the passages were read in full.","Art. 9, §§ 1 and 4 of the ordinance are described in lk-85eaf370-389b-474a-8ec2-2b7c8c49e016. Which products are low-risk, basic substances or allowed in organic farming is decided under Regulation (EC) No 1107/2009, Implementing Regulation (EU) 2021/1165 and the federal authorisations, which were not read. Arts. 6 and 7 of the decree amend the Brussels decree of 16 July 2015 on storage and handling, which is not archived.","Art. 2, § 1 does not say how it relates to the ordinance's own bans (arts. 6 to 8: public spaces, the annex IV places and buffer zones; see lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e and lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7). The decree rests on art. 1, third paragraph, art. 9, § 4 and arts. 12, 19 and 20 of the ordinance (preamble), and its art. 3, §§ 1 and 2 are expressly without prejudice to arts. 6 to 8. This proposition does not read art. 2, § 1 as allowing low-risk products where the ordinance bans pesticides.","The preamble names a detailed opinion of the European Commission against the draft (C(2024) 1284 of 26 February 2024, notification 2023/0656/B), the Belgian reply of 16 April 2024 and the end of the standstill period on 27 May 2024 without a reaction of the Commission. Whether the decree is contested and how it relates to Regulation (EC) No 1107/2009 were not researched.","Related rules of the same decree: art. 4 (conditions of ordinance art. 10 for non-low-risk use in publicly accessible spaces) is in lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7; art. 5 (the owner and/or manager makes sure the user reports a derogated use to Leefmilieu Brussel at least 2 working days ahead, in force 27 July 2024) is in lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11.","For Flie: a company that treats weeds or green areas in Brussels could see this as context on a work order; Flie never decides that a product is low-risk or that an exception applies, and sends nothing to Leefmilieu Brussel.","LR5 improvement 2026-12-16: split from lk-cb2e1073-29db-4f17-a645-f226e914ad10 after two blind Opus reviews (run-lr5-opus-w21-03e4-a and -b) found it compound; this record holds art. 2 with the art. 3 exceptions that qualify it and the art. 8 dates. The art. 3 exceptions stay here as exceptions to art. 2 rather than a separate record (review -b's proposal; review -a proposed a separate art. 3 record).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-plant-protection-low-risk-decree-2024-06-06 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cb2e1073-29db-4f17-a645-f226e914ad10","evidenceIds":["e1","e2","e3","e7"],"note":"Atomic successor holding art. 2 with its art. 3 exceptions and the art. 8 commencement."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e2"],"note":"Products other than low-risk ones may be used only under the conditions of art. 9, §§ 1 and 4 of the ordinance."}]}
```

## lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7

- inputSha256: `2ccb5fd58ee6048195412112dbf2a1a403e1aa4c90f3a7d0e4c87a880f310500`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "66ae42dc3d55ede7013083b9c18195d8566aca8019491915aff5c6e051a828c6"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (cited), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (cited), brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-446ff841f1256994ff843794 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-pesticides-ordinance-2013-06-20/p-00b2259bb0e695f92572d6c4 (cited), brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7","kind":"prohibition","title":"Brussels pesticides ordinance art. 8 § 1: protected groundwater and nature areas","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e11","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"},{"id":"e12","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e25","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"},{"id":"e26","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"},{"id":"e27","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;"},{"id":"e28","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"},{"id":"e29","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"},{"id":"e30","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"f) de Natura 2000-gebieden bedoeld in artikel 3, 27"},{"id":"e33","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"In afwijking op de artikelen 6, "},{"id":"e34","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"met naleving van de beginselen van ge"},{"id":"e35","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De gebruikte pesticiden mogen geen symbool T of C dragen"},{"id":"e36","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"},{"id":"e37","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De afwijkingsregeling die van toepassing is op artikel 8, "},{"id":"e47","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie."},{"id":"e48","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"},{"id":"e14","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :"},{"id":"e38","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;"},{"id":"e15","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013"},{"id":"e39","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"de voorkeur geeft aan niet-chemische alternatieve methoden;"},{"id":"e40","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;"},{"id":"e41","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;"},{"id":"e42","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"bepaalde bufferzones respecteert;"},{"id":"e43","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu."},{"id":"e60","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"worden aangevuld met onderstaande voorwaarden"},{"id":"e61","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel"},{"id":"e62","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert"},{"id":"e63","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"},{"id":"e64","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"},{"id":"e65","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9"},{"id":"e70","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, "},{"id":"e71","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"is de toegang tot het deel van de in de artikelen 6 tot en met 8"},{"id":"e72","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Die informatieve aanplakking wordt ten minste vierentwintig uur"},{"id":"e73","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-00b2259bb0e695f92572d6c4","quote":"moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt"}],"actor":{"text":"User of plant protection products within listed Brussels protection zones.","evidenceIds":["e25","e26","e27","e28","e29","e30","e47","e48"]},"action":{"text":"Does not apply pesticides in the zones expressly listed in Article 8, § 1, except where the applicable derogation regime permits it. The list is not exhaustive of all regional pesticide prohibitions.","evidenceIds":["e25","e26","e27","e28","e29","e30"]},"conditions":[{"text":"Zones of art. 8, § 1: the groundwater protection zones of types I and II, and from 1 January 2016 type III, of the Brussels decree of 19 September 2002; a circle 10 metres in diameter around groundwater catchment installations, in use or not; nature reserves (arts. 25, 26 and 32), forest reserves (art. 36) and Natura 2000 areas of the nature-conservation ordinance of 1 March 2012, without prejudice to prohibitions adopted under its Article 47, § 2. Article 8, § 3 permits the Government to add protected areas.","evidenceIds":["e25","e26","e27","e28","e29","e30","e47","e48"]}],"exceptions":[{"text":"By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2. The derogation is available only subject to the cumulative conditions of art. 9, § 4: the owner and/or manager of the area to be treated makes sure that the person applying the pesticides uses them only when the available non-chemical methods prove ineffective, holds at least a P2 phytolicence ('Professioneel gebruik') under the royal decree of 19 March 2013, follows the integrated pest management principles of annex I and prefers non-chemical alternatives, uses suitable, well-adjusted drift-limiting equipment in good condition, follows the label and packaging recommendations, respects the buffer zones of art. 8, § 2 and takes all other appropriate measures to avoid harm to the environment. Since 27 July 2024 the decree of 6 June 2024, art. 5, adds that the owner and/or manager makes sure the user reports the exceptional use to Leefmilieu Brussel beforehand by e-mail (date, enterprise number of the applying company, art. 9, § 1 reason and product name) at least 2 working days before the planned date (owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016 and lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11). Under decree art. 2, § 2 (in force from the first day of the thirteenth month after publication on 17 July 2024), products other than low-risk ones may be used in the Region only under the conditions of art. 9, §§ 1 and 4 (see lk-cb2e1073-29db-4f17-a645-f226e914ad10). Every use under art. 9, § 1 also triggers art. 10 (no public access to the treated part of places visited by the public during treatment and the re-entry period; demarcation and a notice posted at least 24 hours before use) and art. 11 (the manager of the treated area keeps a register of the pesticides used for at least three years).","evidenceIds":["e33","e11","e34","e12","e35","e36","e13","e14","e38","e15","e39","e40","e41","e42","e43","e60","e61","e62","e63","e64","e65","e70","e71","e72","e73"]},{"text":"For the nature reserves, forest reserves and Natura 2000 areas of art. 8, § 1, d) to f), the derogation regime is that of arts. 27, 38 and 47 of the nature-conservation ordinance of 1 March 2012, not art. 9, § 1 of this ordinance.","evidenceIds":["e37"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: the 10 m catchment diameter is retained. The published-text reproduction of the Brussels Government decree of 23 November 2017 (NUMAC 2017031729), Article 1, adds aquatic risk zones under Article 8, § 1, including water/banks, specified connected hardstanding and qualifying contiguous runoff slopes. Obtain authenticated current text and version-bound archive evidence; search existing records for that decree before linking or adding claims. Do not infer Article 9 permission for added zones. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-15: the art. 9 derogation now states its cumulative art. 9, § 4 conditions, the decree of 6 June 2024 (arts. 2 and 5) and the art. 10 and 11 duties attached to every derogated use, verified against the archived texts; DEPENDS_ON lk-85eaf370 added.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-pesticides-ordinance-2013-06-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e25","e26","e27","e28","e29","e30","e33","e11","e34","e12","e35","e36","e13","e37"],"note":"Independently applicable research claim retaining original version-bound evidence."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e33","e14","e60"],"note":"The art. 9, § 1 derogation stated in the exceptions is subject to the art. 9, § 4 conditions and the decree of 6 June 2024, art. 5 notice, owned by lk-85eaf370."}]}
```

## lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0

- inputSha256: `fe9d7ad4540288e47750a6835463309556d5624a04b4449c3b69d9aeae44f5fa`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0","kind":"threshold","title":"Brudalex art. 5.1 § 1 (2016 replacement of rubrics of the Brussels classified-installations list of 4 March 1999), rubric 22.3 as inserted: a treatment installation, including collection, for sludge and/or excavated soil is class 2 up to 1,000 t/year and class 1B above 1,000 t/year","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)\nA tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2\nB van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a treatment installation, including collection, for sludge or excavated soil in the Brussels-Capital Region.","evidenceIds":["e2"]},"action":{"text":"Treats the installation as a classified installation of class 2 (up to 1,000 t/year) or class 1B (above 1,000 t/year).","evidenceIds":["e2"]},"conditions":[{"text":"Treatment installation, including collection, of sludge and/or excavated soil: sub-rubric A up to 1,000 t/year class 2; sub-rubric B above 1,000 t/year class 1B.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"1,000 t/year.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels Government decree of 4 March 1999 listing classified installations of classes IB, IC, ID, II and III under art. 4 of the environmental-permits ordinance of 5 June 1997; this record states the row as inserted in 2016. The consolidated classification list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list. The permit or declaration consequences of each class (permits ordinance of 5 June 1997) are not read here.","Whether a temporary store or installation on a building or demolition worksite is a separate classified installation or part of the rubric 28 worksite (which includes installations of other rubrics, with listed exceptions; see lk-51093f40-687c-4f16-88f8-18d92426e728) is not resolved.","LR5 improvement 2026-12-16: split from lk-38f9f27b-e868-4e46-a059-01a3750168f8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined the classification rows of several independently amendable rubrics (22, 45.1, 47, 48, 51); the MINOR CURRENCY finding (reviewer b) is handled by keeping the list currency UNKNOWN and phrasing the title as the row inserted by art. 5.1. Values re-checked against the art. 5.1 table. This record holds only row 22.3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e3"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e3","e4"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.1 only amended the Brussels Government decree of 4 March 1999 listing classified installations (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38f9f27b-e868-4e46-a059-01a3750168f8","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 22.3 (treatment of sludge and excavated soil) of the classification list as inserted by Brudalex art. 5.1 § 1."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-code-2024 p-78e42d1afaa25040170fc066 (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a)

```text
Art. 10. § 1. Op autosnelwegen en autowegen is de verkoop of het te koop aanbieden van enig voorwerp verboden, behoudens toelating van de minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of van zijn gemachtigde.
§ 2. De minister tot wiens bevoegdheid het beheer van de autosnelwegen en autowegen behoort of zijn gemachtigde kan, wegens bijzondere omstandigheden, alle voorlopige maatregelen treffen tot regeling van het verkeer op een bepaalde plaats van een autosnelweg of autoweg.
§ 3. De minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of zijn gemachtigde kan, onder de door hem vastgestelde voorwaarden, het uitzonderlijk vervoer toelaten de autosnelwegen te volgen en er te rijden met een lagere snelheid dan 70 km per uur.
HOOFDSTUK 3. - Parkeren
Afdeling 1. - Beperkte parkeertijd
```

### brussels-public-road-code-2024 p-94aec3bcca184be85361b0dd (cited by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a)

```text
Art. 11. § 1. Het model van de parkeerschijf wordt bepaald door de minister bevoegd voor verkeersveiligheid.
Met de hierboven bedoelde parkeerschijf wordt gelijkgesteld de parkeerschijf die overeenstemt met het model dat is bepaald door de bevoegde overheid van het land waar het voertuig waarin de parkeerschijf wordt aangebracht, is ingeschreven.
§ 2. Wanneer het gebruik ervan verplicht is, wordt de parkeerschijf of de parkeerkaart overeenkomstig de voorschriften die erop zijn vermeld, zichtbaar en leesbaar aangebracht op de binnenkant van de voorruit of, als er geen voorruit is, op het voorste gedeelte van de auto, de vierwielige bromfiets of de drie- of vierwieler met motor.
Behalve wanneer er bijzondere voorwaarden zijn aangebracht op de signalisatie, is het gebruik van de schijf voorgeschreven van 9 uur tot 18 uur, behalve op zondag en feestdagen, en voor een maximumduur van twee uur.
§ 3. De parkeerschijf wordt ook in de volgende gevallen gebruikt:
1° om, binnen de bebouwde kommen, op de openbare weg voertuigen met een maximale toegelaten massa van meer dan 7,5 ton te parkeren; de maximale parkeertijd is beperkt tot 8 uur na elkaar behoudens plaatselijke reglementering;
2° om, op de openbare weg reclamevoertuigen te parkeren voor publicitaire doeleinden; de maximale parkeertijd is beperkt tot 3 uur na elkaar;
3° om op de openbare weg motorvoertuigen die niet meer kunnen rijden en aanhangwagens te laten parkeren; de maximale parkeertijd is beperkt tot 24 uur na elkaar.
§ 4. De bestuurder plaatst de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.
Het is verboden onjuiste aanduidingen op de schijf te laten verschijnen. De aanduidingen van de schijf mogen niet gewijzigd worden voordat het voertuig de parkeerplaats verlaten heeft.
Het voertuig moet de parkeerplaats verlaten hebben uiterlijk bij het verstrijken van de vergunde parkeerduur.
Afdeling 2. - Betalend parkeren
```

### brussels-public-road-code-2024 p-265212917169b14e5abf8ceb (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a)

```text
Art. 12. § 1. Op plaatsen met parkeermeters of parkeerautomaten, of op parkeerplaatsen voorzien van een laadinfrastructuur voor elektrische voertuigen, gebeurt het parkeren op de wijze en onder de voorwaarden die op deze toestellen zijn vermeld.
§ 2. Is de dichtstbijzijnde parkeermeter of parkeerautomaat buiten gebruik, dan is de parkeerschijf gebruikt volgens de nadere regels van artikel 11 van dit besluit.
§ 3. Het betalend parkeren kan eveneens gebeuren op andere wijzen en onder andere voorwaarden die ter plaatse ter kennis van de betrokkenen worden gebracht.
§ 4. Wanneer het gebruik ervan verplicht is, wordt de parkeerkaart overeenkomstig de voorschriften die erop zijn vermeld, zichtbaar en leesbaar aangebracht op de binnenkant van de voorruit of, als er geen voorruit is, op het voorste gedeelte van het motorvoertuig.
Afdeling 3. - Voorbehouden parkeerplaatsen voor houders van een bewonerskaart of een parkeerkaart voor autodelen
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a, lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a, lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-0ca7b0ae-3656-4ecc-a3cf-e6aea64fbc8a, lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-7f48a6c99ebf53b1651c315b (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2019100302
Naar boven
Naar boven
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-dc6e504fc9c3b9843cca56da (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Titel
2019042183
3 OKTOBER 2019. - Besluit van de Brusselse Hoofdstedelijke Regering tot wijziging van artikel 32bis van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 14 oktober 2019
Nummer: 2019042183
bladzijde: 94018
Dossiernummer: 2019-10-03/02
Inwerkingtreding : 24 oktober 2019
Deze tekst heeft de volgende teksten gewijzigd:
2010014111 1968031501
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-a5c8ec7c7c3352db25ad1dfe (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Inhoudstafel
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-dac6dd9601c7b74aa3a3add4 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Artikel 1. Aan artikel 32bis, 2.2 van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen, ingevoegd bij koninklijk besluit van 23 september 1991 en gewijzigd bij het besluit van de Brusselse Hoofdstedelijke Regering van 14 juni 2018, wordt een punt toegevoegd, dat luidt als volgt:
"voor dubbel gelede voertuigen met vier of meer assen: 38.000 kg.".
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-91137edda5ba77c602f203be (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 2. Artikel 3/1 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, ingevoegd bij het koninklijk besluit van 27 februari 2013, wordt vervangen door wat volgt:
"Art. 3/1. Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:
1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:
a) het leger;
b) de politiediensten;
c) de wegbeheerders;
d) de civiele bescherming;
e) de brandweer;
2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;
3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 m;
4° praalwagens, binnen de voorwaarden vermeld in artikel 56bis van de Wegcode;
In de gevallen, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, die het uitzonderlijk voertuig gebruikt. De overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen."
```

### brussels-exceptional-vehicles-amendment-decree-2019-10-03 p-c01884bc31df97c21be7bb01 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 3. De Regering van het Brusselse Hoofdstedelijk Gewest kan de inverkeerstelling van dubbel gelede voertuigen met vier of meer assen toelaten, zolang de maximale lengte hiervan 25,25m niet overschrijdt. De Regering bepaalt de trajecten die deze voertuigen mogen afleggen.
```

### exceptional-vehicles-royal-decree-2010 p-06301d79508186c104dbcbad (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 3.Een uitzonderlijk voertuig is een auto, een aanhangwagen of een sleep, zoals gedefinieerd in artikel 1 van het technisch reglement, die wegens zijn constructie of wegens zijn ondeelbare lading, de grenzen inzake massa of afmetingen overschrijdt vastgesteld in de Wegcode en het technisch reglement.
[1 De vergunning kan, indien het vervoer het vereist, afwijken van artikel 49.1, eerste lid van de Wegcode.]1
----------
(1)<KB 2013-02-27/03, art. 2, 003; Inwerkingtreding : 10-04-2013>
```

### exceptional-vehicles-royal-decree-2010 p-3069523122739de0492ae693 (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 3/1. [1 § 1. Praalwagens zijn, binnen de voorwaarden van artikel 56bis van de Wegcode, niet onderworpen aan de bepalingen van dit besluit, evenals uitzonderlijke voertuigen, op de openbare weg in het verkeer gebracht :
- door het leger;
- door de politiediensten;
- door de wegbeheerders voor het uitvoeren van hun opdrachten;
- door de aannemers van de wegbeheerders die tijdens de winterperiode belast zijn met het ruimen van sneeuw of het strooien, voor zover het uitzonderlijk karakter van het voertuig ontstaat door de sneeuwschop of de strooiïnstallatie;
- door de civiele bescherming;
- door de brandweer;
of opgevorderd door de overheid voor rampenbestrijding.
In deze gevallen gebeurt het uitzonderlijk vervoer onder de leiding van de overheid die het uitzonderlijk voertuig gebruikt. Deze overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsmede om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.
§ 2. De gemeenteraden mogen aanvullende reglementen vaststellen waarbij de toepassing van de bepalingen van dit besluit wordt geschorst of gewijzigd voor het verkeer tussen de laad- en loskaaien, de opslagplaatsen, de hangars en de magazijnen gelegen binnen de zee- of de rivierhavens.]1
----------
(1)<Ingevoegd bij KB 2013-02-27/03, art. 3, 003; Inwerkingtreding : 10-04-2013>
Art. 3/1_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:
1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:
a) het leger;
b) de politiediensten;
c) de wegbeheerders;
d) de civiele bescherming;
e) de brandweer;
2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;
```

### exceptional-vehicles-royal-decree-2010 p-acc35a6ca2ed19098ed35a9d (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 m;
4° praalwagens, binnen de voorwaarden vermeld in artikel 56bis van de Wegcode;
In de gevallen, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, die het uitzonderlijk voertuig gebruikt. De overheid neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.]1
----------
(1)<BESL 2019-10-03/02, art. 2, 007; Inwerkingtreding : 24-10-2019>
Art. 3/1_VLAAMS_GEWEST.
[1 Dit besluit is niet van toepassing op de volgende uitzonderlijke voertuigen:
1° de uitzonderlijke voertuigen die in het verkeer op de openbare weg worden gebracht door of in opdracht van:
a) het leger;
b) de politiediensten;
c) de wegbeheerder;
d) de civiele bescherming;
e) de brandweer;
2° de uitzonderlijk voertuigen die in het verkeer op de openbare weg worden gebracht naar aanleiding van door de overheid georganiseerd vervoer voor rampenbestrijding;
3° dubbel gelede bussen met vier of meer assen met een lengte van maximum 25,25 meter;
4° praalwagens, binnen de voorwaarden, vermeld in artikel 56bis van de Wegcode.
In de gevallen, vermeld in het eerste lid, gebeurt het uitzonderlijk vervoer onder de leiding van de overheid, de natuurlijke persoon of de rechtspersoon die het uitzonderlijk voertuig gebruikt. De overheid, de natuurlijke persoon of de rechtspersoon neemt alle vereiste maatregelen om de verkeersveiligheid te verzekeren alsook om het verkeer van het uitzonderlijk voertuig veilig en vlot te laten verlopen.]1
----------
(1)<BVR 2018-10-26/06, art. 2, 006; Inwerkingtreding : 07-12-2018>
```

### exceptional-vehicles-royal-decree-2010 p-80036ae54231cfe3bb714904 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Art. 4. De categorieën van uitzonderlijke voertuigen zijn de volgende :
1° Categorie 1 : het uitzonderlijk voertuig van deze categorie voldoet aan volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte kleiner dan of gelijk aan 19,00 meter;
b) voor een sleep is zijn lengte kleiner dan of gelijk aan 27,00 meter;
c) zijn breedte is kleiner dan of gelijk aan 3,50 meter;
d) zijn hoogte en zijn massa voldoen aan de Wegcode en het technisch reglement;
2° Categorie 2 : het uitzonderlijk voertuig van deze categorie voldoet aan minstens één van de volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;
b) voor een sleep is zijn lengte groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;
c) zijn breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;
d) zijn hoogte overschrijdt de grenzen voorzien in de Wegcode en het technisch reglement en is kleiner dan of gelijk aan 4,50 meter;
e) zijn massa overschrijdt de grenzen voorzien in het technisch reglement en is kleiner dan of gelijk aan 90,000 ton;
3° Categorie 3 : het uitzonderlijk voertuig van deze categorie voldoet aan minstens één van volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;
b) voor een sleep is zijn lengte groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
c) zijn breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;
d) zijn hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;
e) zijn massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;
4° Categorie 4 : het uitzonderlijk voertuig van deze categorie voldoet aan minstens één van volgende voorwaarden :
a) voor een enkelvoudig voertuig is zijn lengte groter dan 28,00 meter;
```

### exceptional-vehicles-royal-decree-2010 p-e8ea9447e9e3ed31d4b04399 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2010060213
Naar boven
Naar boven
```

### exceptional-vehicles-royal-decree-2010 p-9526292f50fab1163582eee9 (cited by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Titel
2010014111
2 JUNI 2010. - Koninklijk besluit betreffende het wegverkeer van uitzonderlijke voertuigen (NOTA: Opgeheven voor het Brussels Hoofdstedelijk Gewest door <BWG 2024-03-21/80, art.49, 009; Inwerkingtreding : 01-03-2024>) (NOTA : Raadpleging van vroegere versies vanaf 14-06-2010 en tekstbijwerking tot 13-08-2024)
Bron: Mobiliteit en Vervoer
Publicatie: 14 juni 2010
Nummer: 2010014111
bladzijde: 37083
Dossiernummer: 2010-06-02/13
Inwerkingtreding : 1 juli 2010
Deze tekst wijzigt de volgende tekst:
1975120109
8 gearchiveerde versies
11 uitvoeringbesluiten
```

### exceptional-vehicles-royal-decree-2010 p-798964d1bee400e5f939e274 (context by lk-23654d93-dc83-4d86-8e6e-fc0e318a32e2)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Inleidende bepaling
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 7. § 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
§ 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (cited by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 8. § 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie.
§ 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1° langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2° langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van één meter;
3° stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling.
§ 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 9. § 1. In afwijking op de artikelen 6, § 1, 7, § 1 en 8, § 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van geïntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1° Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2° invasieve soorten;
3° schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
§ 2. De afwijkingsregeling die van toepassing is op artikel 8, § 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
§ 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, § 2.
§ 4. In de gevallen bedoeld in § 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1° slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2° minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3° de beginselen van geïntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4° geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5° zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6° de in artikel 8, § 2 bepaalde bufferzones respecteert;
7° alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (cited by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 10. § 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2 en 9, § 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 geïdentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
§ 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 geïdentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur vóór het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
§ 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-327e80dfb2f98facfbf1cc90 (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
29 april 2021. - Ministerieel besluit betreffende een tijdelijke afwijking op het verbod pesticiden die glyfosaat bevatten te gebruiken om de veiligheid van de uitbating van de spoorwegen te garanderen
Gepubliceerd op : 5 mei 2021
Bron : Brussels Hoofdstedelijk Gewest
05 mei 2021
2021031215
6 april 2020. - Ministerieel besluit betreffende een tijdelijke afwijking op het verbod pesticiden die glyfosaat bevatten te gebruiken om de veiligheid van de uitbating van de spoorwegen te garanderen
Gepubliceerd op : 15 april 2020
Bron : Brussels Hoofdstedelijk Gewest
15 april 2020
2020020761
20 december 2018. - Besluit van de Brusselse Hoofdstedelijke Regering dat het gebruik van pesticiden die neonicotinoïden of soortgelijke werkzame stoffen bevatten verbiedt
Gepubliceerd op : 17 januari 2019
Bron : Brussels Hoofdstedelijk Gewest
17 januari 2019
2018015702
27 april 2018. - Ministerieel besluit houdende de tijdelijke afwijking op het verbod pesticiden die glyfosaat bevatten te gebruiken om de veiligheid van de uitbating van de spoorwegen te garanderen
Gepubliceerd op : 20 juni 2018
Bron : Brussels Hoofdstedelijk Gewest
20 juni 2018
2018012288
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-a043fc1fd96bc65b77229c23 (cited by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
23 november 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het verbod op pesticiden in zones met risico's voor het aquatische milieu en aquatische niet-doelwitorganismen
Gepubliceerd op : 12 december 2017
Bron : Brussels Hoofdstedelijk Gewest
12 december 2017
2017031729
19 juli 2017. - Besluit van de Brusselse Hoofdstedelijke Regering ter goedkeuring van het Gewestelijk Programma voor Pesticidenreductie 2018-2022 in het Brussels Hoofdstedelijk Gewest
Gepubliceerd op : 13 december 2017
Bron : Brussels Hoofdstedelijk Gewest
13 december 2017
2017031727
31 maart 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Gepubliceerd op : 9 mei 2017
Bron : Brussels Hoofdstedelijk Gewest
09 mei 2017
2017011564
26 januari 2017. - Besluit van de Brusselse Hoofdstedelijke Regering dat het gebruik van pesticiden die fipronil of neonicotinoïden bevatten in het Brussels Hoofdstedelijk Gewest verbiedt
Gepubliceerd op : 10 februari 2017
Bron : Brussels Hoofdstedelijk Gewest
10 februari 2017
2017010522
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-c2e47eef04fe77f63f1de67e (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
10 november 2016. - Besluit van de Brusselse Hoofdstedelijke Regering dat het gebruik van pesticiden die glyfosaat bevatten in het Brussels Hoofdstedelijk Gewest verbiedt
Gepubliceerd op : 2 december 2016
Bron : Brussels Hoofdstedelijk Gewest
02 december 2016
2016031775
10 november 2016. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de aankondiging en afbakening in het raam van het gebruik van pesticiden
Gepubliceerd op : 2 december 2016
Bron : Brussels Hoofdstedelijk Gewest
02 december 2016
2016031776
10 november 2016. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het toepassingsplan van pesticiden in openbare ruimten
Gepubliceerd op : 2 december 2016
Bron : Brussels Hoofdstedelijk Gewest
02 december 2016
2016031777
16 juli 2015. - Besluit van de Brussels Hoofdstedelijke Regering betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Gepubliceerd op : 10 augustus 2015
Bron : Brussels Hoofdstedelijk Gewest
10 augustus 2015
2015031494
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-4a94efe2bb17a0b30d529401 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 7.De snelheid is beperkt volgens het type openbare weg:
1° buiten de bebouwde kommen:
a) tot 120 km per uur op de openbare wegen verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; de snelheid van voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton, van autobussen en autocars, is hier evenwel beperkt tot 90 km per uur; de lagere snelheidsbeperkingen opgelegd door het verkeersbord C43 of voortvloeiend uit artikel 8 blijven van toepassing;
b) tot 70 km per uur op de andere openbare wegen; de lagere of hogere snelheidsbeperkingen opgelegd of toegelaten door verkeersborden, of de beperkingen voortvloeiend uit artikel 8 wanneer deze lager zijn dan de andere snelheidsbeperkingen, blijven van toepassing;
2° binnen de bebouwde kommen tot 30 km per uur; op sommige openbare wegen kan evenwel een lagere of hogere snelheidsbeperking opgelegd of toegelaten worden door verkeersborden; de lagere snelheidsbeperkingen voortvloeiend uit artikel 8 blijven van toepassing;
3° op wegen voorbehouden voor voetgangers, fietsers, ruiters en bestuurders van speedpedelecs afgebakend door de borden R9 en R11 tot 30 km per uur;
4° In [1 fietszones]1 aangeduid door de borden R17 en R19 tot 30 kilometer per uur;
5°[1 binnen de erven afgebakend door de borden R5 en R7 tot 20 km per uur]1;
6° [1 in de voetgangerszones afgebakend door de borden R14 en R15, de speelstraten afgebakend door het verkeersbord C1 met onderbord M63 en de schoolstraten afgebakend door het verkeersbord C1 met onderbord M65]1tot het stapvoets rijden.
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 4, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-cfe22c4fb6e4dcdf520f3782 (cited by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 8.De snelheid van de voertuigen is volgens de aard van het voertuig, beperkt :
1° tot 70 km per uur voor autobussen en autocars behalve op openbare wegen binnen de bebouwde kom en op openbare wegen buiten de bebouwde kom verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden; op de andere openbare wegen buiten de bebouwde kom waar een verkeersbord een hogere snelheid toelaat, blijft de snelheid evenwel beperkt tot 70 km per uur;
[1 1° /1 100 km/u, voor autocars die uitgerust zijn met een snelheidsbegrenzer tot 100 km/u en waarvan alle zitplaatsen zijn uitgerust met een veiligheidsgordel; ]1
2° tot 60 km per uur voor andere voertuigen en slepen met luchtbanden en met een maximale toegelaten massa van meer dan 7,5 ton, behalve op openbare wegen binnen de bebouwde kom en op openbare wegen buiten de bebouwde kom verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; op de andere openbare wegen buiten de bebouwde kom waar een verkeersbord een hogere snelheid toelaat, blijft de snelheid evenwel beperkt tot 60 km per uur;
3° tot de grens vastgesteld in het technische reglement van de auto's of, bij ontstentenis daarvan, tot 40 km per uur voor voertuigen met cushionbanden, met elastische of onbuigzame banden alsook voor de voertuigen die naar bouw en oorsprong niet met een ophanging uitgerust zijn;
4° tot 20 km per uur voor de gemotoriseerde voortbewegingstoestellen;
5° De snelheid van de volgende voertuigen of slepen van voertuigen die in afwijking van art. 40 § 1 van de federale Code van de openbare weg meer dan één aanhangwagen trekken, tot 25 km per uur:
a) slepen van kermisvoertuigen, woonwagens inbegrepen;
b) slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;
c) slepen van landbouwvoertuigen die rijden binnen een straal van 25 km van de hoeve;
d) toeristische miniatuurtreinslepen mits de exploitatie ervan, door de gemeenteoverheid als "openbare ontspanning" wordt toegelaten en zij voldoen aan de voorschriften van de gemeentelijke machtiging;
e) slepen van publiciteitsmaterieel;
f) slepen van folkloristische voertuigen;
g) de voertuigen van de politie of de krijgsmacht;
h) langere en zwaardere slepen die onder de voorwaarden bepaald door de minister bevoegd voor infrastructuur aan het verkeer deelnemen;
i) de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet;
6° Voor de voertuigen die conform artikel 40 § 4 van de federale Code van de openbare weg gebruik maken van noodkoppelingen of hulpkoppelingen, tot 25 km per uur [1 ;]1
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 5, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3bf6675c3975c38c03af2dc3 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Afdeling 3. - Inhaalverbod
```

### public-road-code-royal-decree-2024 p-73f066c1e4f190a0d71b46f1 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 39.Gedrag tegenover georganiseerde groepen weggebruikers.
§ 1. Het is de bestuurder verboden te breken door een georganiseerde groep van weggebruikers, zoals een rij scholieren, een op mars zijnde militaire kolonne, een stoet of samenkomst naar aanleiding van een [1 cultureel, sportief of toeristisch]1 evenement.
§ 2. [1 Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat een wedstrijdkaravaan of een publiciteitskaravaan met een rode vlag aankondigt;
2° bij het naderen van de renner of de groep renners die aan een wielerwedstrijd deelnemen;
3° bij het naderen van het voertuig of de voertuigen van een wedstrijdkaravaan of een publiciteitskaravaan, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten.]1
----------
(1)<KB 2026-06-30/09, art. 24, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-4dc1c75a2f5f2ae36dd0d734 (cited by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
Art. 40.Slepen.
§ 1. Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken.
Evenwel:
1° een motorfiets met zijspanwagen mag alleen een aanhangwagen trekken indien het zijspanwiel uitgerust is met een rem;
2° een takelwagen mag een trekkend voertuig met oplegger trekken, uitsluitend [1 met het oog op een herstelling]1.
§ 2. Paragraaf 1 geldt niet voor de hierna genoemde voertuigen:
1° slepen van [1 foorvoertuigen]1, woonwagens inbegrepen;
2° slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;
3° slepen van landbouwvoertuigen die rijden binnen een straal van 25 km van de hoeve;
4° toeristische [1 miniatuurtreinen]1 mits de exploitatie ervan, door de gemeenteoverheid als "openbare ontspanning" wordt toegelaten en zij voldoen aan de voorschriften van de gemeentelijke machtiging;
5° slepen van publiciteitsmaterieel;
6° slepen van folkloristische voertuigen;
7° slepen van voertuigen van de politie of de krijgsmacht, als de bepaling onder paragraaf 1 onverenigbaar is met de aard of met de tijdelijke of vaste aanwending van het voertuig.
De totale lengte van de slepen mag niet meer dan 25 m bedragen, behalve voor de voertuigen van de krijgsmacht.
§ 3. Het is verboden een motorvoertuig te slepen behalve indien dit voertuig zich niet meer op eigen kracht kan verplaatsen of niet meer alle veiligheidswaarborgen biedt.
§ 4. Mogen slechts door de bestuurders van auto's worden gebruikt in geval van overmacht en uitsluitend om het voertuig tot op de plaats van herstelling te brengen:
1° de hulpkoppeling alleen voor een aanhangwagen waarvan de hoofdkoppeling of de bevestiging ervan niet meer de vereiste veiligheid biedt;
2° de noodkoppeling voor een auto of een vierwieler met motor die zich niet meer op eigen kracht kan verplaatsen of die niet alle veiligheidswaarborgen biedt.
§ 5. Zodra de afstand tussen de voorkant van een getrokken voertuig en de achterkant van het trekkend voertuig groter is dan 3 m, moet de koppeling gesignaleerd worden:
1° als het voertuig niet moet verlicht zijn: door een rode lap;
```

### public-road-code-royal-decree-2024 p-61227a9f347460675afb0e99 (context by lk-8a22bb26-0240-4997-ba35-cc2bf99c97be)

```text
2° als het voertuig moet verlicht zijn: door een van de zijkant zichtbaar oranje-geel licht, tenzij de koppeling verlicht is.
----------
(1)<KB 2026-06-30/09, art. 25, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 4. - Zitplaatsen en veiligheidsuitrusting.
```

### brussels-planning-code-cobat-2004 p-ec2415b4a7d8b6a93bd51b3d (context by lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360)

```text
Art. 194/1.[1 � 1. Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten. Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222, � 5.
Wanneer bij de Regering, met toepassing van afdeling III van dit hoofdstuk, reeds beroep is aangetekend op het moment waarop de ontvangst bevestigd is van het volledig dossier van een voorstel of aanvraag tot bescherming, dan worden het onderzoek van de aanvraag en de in de vernoemde afdeling III gestelde termijnen geschorst vanaf de kennisgeving van dit ontvangstbewijs tot de kennisgeving van de beslissing van de Regering om wel of niet de beschermingsprocedure te starten of tot het moment waarop de procedure van rechtswege nietig is met toepassing van artikel 222, � 5. Hetzelfde geldt wanneer de ontvangst van het volledige dossier wordt bevestigd tijdens de termijn geopend om het beroep bij de Regering aan te tekenen.
� 2. Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.
De opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd.]1
----------
(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d336fe2f7faad4a977cfb256 (cited by lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360)

```text
Art. 194/2.[1 Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, v��r de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan.
Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht.
De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-727d3b9a0ebc49ddabae7849 (context by lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360)

```text
Art. 195.De Regering bepaalt de vorm van de vergunningen, van de beslissingen tot weigering van de vergunning, van de schorsingsbeslissingen en van de vernietigingsbeslissingen van de vergunning.
[1 De Regering bepaalt tevens de termijnen waarbinnen en de modaliteiten volgens welke de vergunnende overheden :
- de bevolking en de overheden die werden geraadpleegd tijdens de behandeling van de vergunningsaanvraag moeten informeren over de goedkeuring van hun beslissingen tot verlening of weigering van vergunning;
- deze beslissingen aan hen ter beschikking moeten stellen.]1
----------
(1)<ORD 2017-11-30/19, art. 172, 025; Inwerkingtreding : 01-09-2019>
Afdeling XI.
<Opgeheven bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-b200dcb18c0eac9bc6e38f6c (context by lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360)

```text
Art. 5. § 1er. L'affiche est imprimée en noir sur papier blanc de format DIN A3. Elle est disposée de façon à pouvoir être lue aisément, à la limite du bien et de la voie publique contiguë, parallèlement à celle-ci et à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet. Elle est maintenue en parfait état de visibilité et de lisibilité durant toute la durée de l'affichage.
§ 2. Lorsqu'il s'agit d'un permis d'urbanisme relatif à des travaux d'infrastructure, l'avis doit être affiché de la même manière à deux endroits au moins sur la section de l'infrastructure concernée.
Si les actes et travaux portent sur une section de plus de 100 mètres de long ou sur plusieurs sections différentes, cet affichage est requis, selon le cas, tous les 100 mètres ou sur chacune des sections.
§ 3. Lorsqu'il s'agit d'actes ou de travaux portant sur une superficie de plancher de plus de 1 000 m2, les mentions reprises dans l'annexe doivent, en outre, être reproduites en grands caractères sur un panneau d'au moins 4 m2.
CHAPITRE III. - Obligation d'avertissement
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-8b5c353ecfd2ed65b4c763b5 (cited by lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360)

```text
Art. 6. Dans l'avertissement visé à l'article 194/2, alinéa 3, du CoBAT, le titulaire du permis mentionne les informations suivantes :
1° les références du permis : références du dossier, adresse du bien, date de délivrance du permis, autorité ayant délivré le permis;
2° son nom ou sa raison sociale;
3° la date de commencement des actes ou travaux;
4° la date d'affichage de l'avis indiquant que le permis a été délivré;
5° le nom, l'adresse et le numéro de téléphone de l'entrepreneur ou du responsable du chantier.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-06a121faa000612c78a0f5c2 (context by lk-a6fd4c37-cd41-4003-b17d-ba7a3bf08360)

```text
Art. 7. L'arrêté de l'Exécutif de la Région de Bruxelles-Capitale du 3 juillet 1992 relatif à l'affichage prescrit pour les actes et travaux autorisés en matière d'urbanisme est abrogé.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-9f0486a9efbb3b6f222c0044 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 3. § 1. In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie.
§ 2. In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan zonder andere voorwaarden dan die welke desgevallend worden vastgesteld in de federale mededeling die volgt op de goedkeuring van de stof overeenkomstig artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad.
§ 3. In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan om bepaalde andere gewasbeschermingsmiddelen dan deze bedoeld in de artikelen 2 en 3, § 1, te gebruiken, om als laatste redmiddel te strijden tegen de schadelijke organismen die hij bepaalt, wanneer een dergelijke maatregel nodig is wegens een uitzonderlijke noodsituatie op het vlak van gewasbescherming die niet met andere redelijke middelen kan worden bestreden. De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-54c6428dcc29edf62d96a294 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 4. Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico, toegestaan overeenkomstig artikel 2, § 2, of artikel 3, §§ 1 en 3, zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing.
HOOFDSTUK II. - Toevoeging van gebruiksvoorwaarden in artikel 9, § 4, van de ordonnantie
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-f8472ad5ad8e3b9464339b53 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 5. De gebruiksvoorwaarden zoals vastgesteld in artikel 9, § 4, van de ordonnantie worden aangevuld met onderstaande voorwaarden:
- de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9, § 1, van de ordonnantie en de naam van het product, ten minste 2 werkdagen vóór de geplande datum van gebruik.
De Minister kan het formaat en de communicatiekanalen voor deze kennisgeving bepalen.
HOOFDSTUK III. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-6872354fed11a95f092e08ef (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-3b9b9a2d18feb320c241ce6e (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° "ordonnantie": de ordonnantie van 20 juni 2013 betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest;
2° "gewasbeschermingsmiddelen met een laag risico": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
3° "basisstof": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
4° " gewasbeschermingsmiddel dat in de biologische landbouw mag worden gebruikt": om het even welk gewasbeschermingsmiddel dat uitsluitend werkzame stoffen bevat die mogen worden gebruikt in de biologische landbouw, overeenkomstig bijlage I van uitvoeringsverordening (EU) 2021/1165 van de Commissie van 15 juli 2021 betreffende de toelating van bepaalde producten en stoffen voor gebruik in de biologische productie en de opstelling van de lijsten van die producten en stoffen;
5° "plantaardige productie": de beroepsactiviteit betreffende het inzaaien, het aanplanten, het onderhoud of de oogst van planten of plantaardige producten voor ofwel commerciële doeleinden, ofwel zelfproductie wanneer het gaat om openbare diensten, met inbegrip van landbouw, tuinbouw, de productie van voeder-, sier- of energiegewassen, of elk ander type van marktgewassen, met inbegrip van de gewassen die verwant zijn met de teelt van landbouwhuisdieren;
6° "oppervlak voor plantaardige productie": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie, met uitsluiting van agro-ecologische infrastructuren die eraan grenzen zoals hagen, poelen, bloemenstroken of met gras bezaaide perceelsranden;
7° "exploitatie": het geheel, al dan niet doorlopend, van de oppervlakken voor plantaardige productie en de eraan grenzende agro-ecologische infrastructuren, die onder de verantwoordelijkheid staan van een producent en waarvan de zetel geografisch gezien identificeerbaar is door een adres;
8° "producent": de natuurlijke persoon, de groep van natuurlijke personen of de rechtspersoon die de juridische en economische verantwoordelijkheid draagt voor de exploitatie, ongeacht of die persoon zelf al dan niet de werkzaamheden van plantaardige productie verricht, en die een professionele gebruiker is of kan zijn;
9° "publiekelijk toegankelijke ruimte": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek, ofwel omdat de personen worden geacht gewoonlijk toegang te hebben tot de bewuste plaats, met name in het kader van vrijetijdsbesteding of werk, ofwel omdat ze er worden toegelaten of er toegang toe hebben zonder daartoe individueel te zijn uitgenodigd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a5c55e3ec9739a6bf12c034b (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 2. § 1. Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9, §§ 1 en 4, van de ordonnantie.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-15d13d934b36a9bb3671938e (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 7. In artikel 8, tweede lid, van hetzelfde besluit worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden ", dan is de hantering" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
HOOFDSTUK 4. - Slotbepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-180df51dda5bcc5f252becfe (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 8. De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-628544ef645a1ebcce64f842 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de drieënzeventigste maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-ffefc435d93281376bda9034 (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2024060607
Naar boven
Naar boven
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a92553b65c94b748fa7e75e3 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Titel
2024006081
6 JUNI 2024. - Besluit van de Brusselse Hoofdstedelijke Regering tot reglementering van het gebruik van gewasbeschermingsmiddelen, behalve die met een laag risico, tot toevoeging van gebruiksvoorwaarden aan de afwijkingen bedoeld in artikel 9 van de ordonnantie van 20 juni 2013 en tot wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 17 juli 2024
Nummer: 2024006081
bladzijde: 85717
Dossiernummer: 2024-06-06/07
Inwerkingtreding : 27 juli 2024
Deze tekst wijzigt de volgende tekst:
2015031494
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-7c5cb27cd05c03ebf250cdbd (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-fd581e8555f3c269ff52a6dc (context by lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 9. De minister die bevoegd is voor Leefmilieu is belast met de uitvoering van dit besluit.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-446ff841f1256994ff843794 (context by lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 6. In artikel 5, tweede lid, van het besluit van de regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden "dan is de opslag" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
```

### brussels-pesticides-ordinance-2013-06-20 p-00b2259bb0e695f92572d6c4 (cited by lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 11. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2, en 9, § 1, moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt, met vermelding van de naam van het pesticide, de datum van gebruik, de gebruikte dosis, het gebied en het gewas waarvoor het pesticide werd gebruikt, conform artikel 67 van verordening nr. 1107/2009/EG.
Afdeling 4. - Algemene bepaling
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van geïntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-brudalex-2016 p-9579f9329d1047f194dfcd99 (context by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
Art. 4.9.23. [1 Registratie van rechtswege
De grondbeheerorganisaties die in het bezit zijn van een registratie of een gelijkwaardige titel verstrekt in een ander Gewest worden van rechtswege geregistreerd indien ze de voorwaarden van het besluit respecteren.
De grondbeheerorganisaties die van rechtswege geregistreerd willen worden, melden dit aan Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
TITEL V. - Wijzigings-, opheffings-, overgangs- en slotbepalingen
HOOFDSTUK 1. - Wijzigingsbepalingen
```

### brussels-brudalex-2016 p-fa382d4d313919620bff90c8 (cited by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen
§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag)
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
28.1 Werf voor:
- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;
- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;
met inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :
- de in-situ afvalverwijderingsinrichting,
- de opslagplaats voor springstoffen,
- saneringswerven Chantier de :
- construction, transformation ou démolition de bâtiments hors voirie ou d'ouvrages d'art mettant en oeuvre des installations ayant une force motrice totale de plus de 50 kW ;
- transformation ou démolition d'une surface brute de plus de 500 m d'un bâtiment, d'un ouvrage d'art ou d'une conduite, dont le permis d'urbanisme autorisant la construction a été délivré avant le 1er octobre 1998 ;
y compris les installations reprises à d'autres rubriques à l'exception de :
- l'élimination de déchets in-situ,
```

### brussels-brudalex-2016 p-895a0d6ef656bb76996426f5 (context by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
- dépôt d'explosifs,
- chantiers d'assainissement
- 3 Chantiers/Werven
28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/Tanken (schoonmaak)
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
A van 10 tot en met 1000 t/jaar A de 10 à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
44 Inrichtingen voor het sorteren en/of voor het voorbereiden met het oog op hergebruik van afvalstoffen met een capaciteit: Installations de tri et/ou de préparation en vue du réemploi des déchets d'une capacité : Déchets
(Centre de tri/
Réemploi)
Afvalstoffen (Sorteercentrum/
Hergebruik)
A tot en met 10 t/jaar A inférieure ou égale à 10 t/an 3
B van meer dan 10 tot en met 1000 t/jaar B supérieure à 10 et jusqu'à 1000 t/an 2
C van meer dan 1000 tot en met 100.000 t/jaar C supérieure à 1000 et jusqu'à 100.000 t/an 1B
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-f6a15abc-98b7-4e99-95c0-cbf7372cfac0)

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

