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
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 }
]
```

## lk-201ed82d-2455-4c3a-9763-5589611885b2

- inputSha256: `d9b16c864667041df9d03b6696732d5d30879485cef3a6b1dc7a45daaab299f6`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7e59cdb8e9dc781b0ef1c2bf (context), social-penal-code-2010/p-8e32747f3e3f6c9302f61dd5 (cited), social-penal-code-2010/p-9e4b5916c26f7e22be69899c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-201ed82d-2455-4c3a-9763-5589611885b2","kind":"obligation","title":"Social Penal Code, art. 19: social inspectors ensure that the means they use are appropriate and necessary for supervision","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-8e32747f3e3f6c9302f61dd5","quote":"Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te\nzorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de\nbepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten\nwaarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de\nbepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten."}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Ensure, when using the powers of the chapter, that the means they use are appropriate and necessary for the supervision of compliance.","evidenceIds":["e1"]},"conditions":[{"text":"The supervision concerns the Social Penal Code, the Acts named in Book 2 of the Code, the other Acts that they supervise, and the implementing decrees.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-889141c4-031c-4b4e-a276-286d1299c1e1; this record states only the principle of proportionality (art. 19).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-889141c4-031c-4b4e-a276-286d1299c1e1","evidenceIds":["e1"],"note":"Atomic successor: the principle of proportionality (art. 19)."}]}
```

## lk-2fc8b258-c123-478e-8e65-a65da50c824e

- inputSha256: `09ddb51467c0ab4505db3a602f185ea4b52828ddbc9250624cde25e09e5587ed`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a77c8e3271f616da56914c55 (context), social-penal-code-2010/p-87bd590fedb882b5dcb8ad75 (cited), social-penal-code-2010/p-14e19e4fa305f7ce6439158d (context), social-penal-code-2010/p-15673ff26b9dec068acb87b7 (context), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fc8b258-c123-478e-8e65-a65da50c824e","kind":"reference","title":"Social Penal Code, art. 39, § 1: social inspectors may make findings with images and may use lawful images of third parties","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-87bd590fedb882b5dcb8ad75","quote":"§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1\nongeacht het technisch hulpmiddel of de drager ervan]1."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-87bd590fedb882b5dcb8ad75","quote":"Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal\nrechtmatig hebben gemaakt of verkregen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May make findings by making images, whatever the technical means or carrier, and may also use images of third parties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Images of third parties may be used only if those persons made or obtained them lawfully.","evidenceIds":["e2"]}],"timing":[{"text":"The current wording of art. 39 includes changes from 1 July 2024 according to the publisher.","evidenceIds":["e3"]}],"limitations":["Images in inhabited rooms and the value as evidence follow §§ 2 and 3.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5; this record states only images by inspectors and by third parties (art. 39, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","evidenceIds":["e1"],"note":"Atomic successor: images by inspectors and by third parties (art. 39, § 1)."}]}
```

## lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947

- inputSha256: `b922ebf75ab4b76c71c1e78b3542d14c3714d19bce5c534519132e25da03ebb7`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-8e32747f3e3f6c9302f61dd5 (context), social-penal-code-2010/p-9e4b5916c26f7e22be69899c (cited), social-penal-code-2010/p-c992b7342dede5672a63780c (context), social-penal-code-2010/p-ff3c74cd8ff547474d51d71d (context), social-penal-code-2010/p-1ebc642fb047ec4ce5c86e44 (cited), social-penal-code-2010/p-73439c3ef3346ada898e4112 (cited), social-penal-code-2010/p-67344442d95fc56a07331d94 (cited), social-penal-code-2010/p-786c4abb9f92d8fe3a4f0e5a (cited), social-penal-code-2010/p-de94e5f7e3a30b3063fb999f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947","kind":"obligation","title":"Social Penal Code, art. 20: social inspectors carry and always show their legitimation card, except in discrimination checks under art. 42/1","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"Wanneer de sociaal inspecteurs optreden met het oog op het opsporen en vaststellen van inbreuken op de\nantidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het\nlegitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-1ebc642fb047ec4ce5c86e44","quote":"§ 1. Met het oog op het opsporen en vaststellen van inbreuken op de antidiscriminatiewetgeving en zijn\nuitvoeringsbesluiten, hebben de sociaal inspecteurs de bevoegdheid om, [2 bij objectieve aanwijzingen van\ndiscriminatie, of na een onderbouwde klacht of een melding of op basis van resultaten van datamining en\ndatamatching]2, zich voor te doen als klanten, potentiële klanten, werknemers of potentiële werknemers om na\nte gaan of op grond van een wettelijk beschermd criterium gediscrimineerd werd of wordt."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-786c4abb9f92d8fe3a4f0e5a","quote":"§ 4. De uitoefening van de bijzondere bevoegdheid inzake discriminatie zoals bedoeld in § 1 kan slechts\ngebeuren na een schriftelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-786c4abb9f92d8fe3a4f0e5a","quote":"Alle acties ondernomen tijdens de opsporing en de resultaten ervan worden opgetekend in een verslag en\nworden meegedeeld aan de arbeidsauditeur of de procureur des Konings."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-73439c3ef3346ada898e4112","quote":"§ 2. Onverminderd paragraaf 3 is het de sociaal inspecteurs, belast met de uitvoering van de bijzondere\nbevoegdheid inzake discriminatie zoals bedoeld in paragraaf 1, verboden in het kader van hun opdracht\nstrafbare feiten te plegen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-67344442d95fc56a07331d94","quote":"de sociaal inspecteurs die, in het kader van hun opdracht en met het oog\nop het welslagen ervan of ter verzekering van hun eigen veiligheid, strikt noodzakelijke strafbare feiten plegen\nmet het uitdrukkelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-67344442d95fc56a07331d94","quote":"Die strafbare feiten [3 ...]3 moeten noodzakelijkerwijs evenredig zijn met het nagestreefde doel."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-9e4b5916c26f7e22be69899c","quote":"(1)<W 2018-01-15/02, art. 33, 026; Inwerkingtreding : 01-04-2018>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Carry the legitimation card of their office when performing their duties and always show it.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The card need not be shown and the capacity need not be disclosed when the inspectors act to trace and establish infringements of anti-discrimination legislation as referred to in art. 42/1.","evidenceIds":["e3"]},{"text":"Art. 42/1 limits that power. It requires objective indications of discrimination, a substantiated complaint or report, or results of data mining and data matching.","evidenceIds":["e4"]},{"text":"It also requires the prior written agreement of the labour auditor or the public prosecutor, and all actions and results are recorded in a report and communicated to that magistrate.","evidenceIds":["e5","e6"]},{"text":"Inspectors may not commit offences in this task, except strictly necessary and proportionate offences with the express prior agreement of the labour auditor or public prosecutor.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The exception applies from 1 April 2018 according to the publisher.","evidenceIds":["e10"]}],"limitations":["Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","§ 5 of art. 42/1 was not examined for this record. Its content is not stated here.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-889141c4-031c-4b4e-a276-286d1299c1e1; this record states only the legitimation card (art. 20).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-889141c4-031c-4b4e-a276-286d1299c1e1","evidenceIds":["e1"],"note":"Atomic successor: the legitimation card (art. 20)."}]}
```

## lk-6788d4f0-a123-4f36-8f72-1a4809c4923c

- inputSha256: `74b8dfdbcafe48d394b561421f853ca9ebc69e5fa58337649ebbbfcea08722af`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (context), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (cited), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6788d4f0-a123-4f36-8f72-1a4809c4923c","kind":"obligation","title":"Social Penal Code, art. 24, § 2: what a request to the investigating judge for a visit of inhabited rooms must contain","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"§ 2. Voor het bekomen van een machtiging tot visitatie richten de sociaal inspecteurs een met redenen omkleed\nverzoek aan de onderzoeksrechter. Dit verzoek bevat minstens de volgende gegevens :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- de identificatie van de bewoonde ruimten die het voorwerp zijn van de visitatie;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- de wetgeving die het voorwerp is van het toezicht en waarvoor de sociaal inspecteurs van oordeel zijn een\nmachtiging tot visitatie nodig te hebben;"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- wanneer dit het geval is, de eventuele inbreuken die het voorwerp zijn van het toezicht;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"- alle bescheiden en inlichtingen waaruit blijkt dat het gebruik van dit middel nodig is."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"Een machtiging tot visitatie kan door de sociaal inspecteurs worden bekomen voor de toegang tot de\nbewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt\ngemotiveerd."}],"actor":{"text":"Social inspectors who seek an authorisation for a visit.","evidenceIds":["e1"]},"action":{"text":"Address a reasoned request to the investigating judge with at least the listed information.","evidenceIds":["e1"]},"conditions":[{"text":"Identification of the inhabited rooms to be visited.","evidenceIds":["e2"]},{"text":"The legislation supervised for which the inspectors consider the authorisation necessary.","evidenceIds":["e3"]},{"text":"Where applicable, the possible infringements that are the object of the supervision.","evidenceIds":["e4"]},{"text":"All documents and information showing that this means is necessary.","evidenceIds":["e5"]},{"text":"For access after 21:00 and before 5:00 the request must state special reasons.","evidenceIds":["e6"]}],"limitations":["Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the request for an authorisation (art. 24, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the request for an authorisation (art. 24, § 2)."}]}
```

## lk-7aedd97e-2d2f-4a1b-a121-204514c2582d

- inputSha256: `cf7db981e8e571abf83778a1fadc6aaf7ad71bcb0d29a43de25492adad463352`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (context), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aedd97e-2d2f-4a1b-a121-204514c2582d","kind":"reference","title":"Social Penal Code, art. 24, §§ 4 and 5: powers of social inspectors during a visit of inhabited rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden\nbedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van\ninformatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,\ntweede lid."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot\nvisitatie uit te voeren."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors who visit inhabited rooms.","evidenceIds":["e1"]},"action":{"text":"Have all powers of Book 1, Title 2, Chapter 2, sections 1, 2 and 3.","evidenceIds":["e1"]},"conditions":[{"text":"Under § 5 they can call on the police, where necessary, to carry out an authorisation for a visit.","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded are the search for information carriers of art. 28 and the powers of arts. 30, 31, 32, 33 and 34, second paragraph.","evidenceIds":["e1"]}],"timing":[{"text":"§ 5 applies from 1 July 2024 according to the publisher.","evidenceIds":["e3"]}],"limitations":["The articles referred to were not examined for this record.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the powers during the visit and police assistance (art. 24, §§ 4 and 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the powers during the visit and police assistance (art. 24, §§ 4 and 5)."}]}
```

## lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61

- inputSha256: `a267299655eca41fbcd461309b08dfb07cd625318ff17aec9130812a55c4f499`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-87bd590fedb882b5dcb8ad75 (context), social-penal-code-2010/p-14e19e4fa305f7ce6439158d (cited), social-penal-code-2010/p-15673ff26b9dec068acb87b7 (cited), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61","kind":"prohibition","title":"Social Penal Code, art. 39, § 2: images by social inspectors in inhabited rooms require an authorisation of the investigating judge, with one exception","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken\nvan beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe\nbeschikken over een machtiging uitgereikt door de onderzoeksrechter."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-14e19e4fa305f7ce6439158d","quote":"Het verzoek dat de sociaal inspecteur\naan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"artikel 24, § 2."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-15673ff26b9dec068acb87b7","quote":"Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de\nvaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering\nvan hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May make findings with images in inhabited rooms only with an authorisation issued by the investigating judge.","evidenceIds":["e1"]},"conditions":[{"text":"The request to the investigating judge contains at least the information listed in art. 24, § 2.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"No authorisation for the images is required if two conditions are met together. The images are intended to establish infringements of the legislation on the well-being of workers at work, and an occupational accident has occurred or could occur as a result of that infringement.","evidenceIds":["e4"]}],"timing":[{"text":"The current wording of art. 39 includes changes from 1 July 2024 according to the publisher.","evidenceIds":["e5"]}],"limitations":["The exception concerns only the authorisation for making images. It gives no access to the inhabited rooms; art. 24 governs access.","The index labels two passages of art. 39 as art. 24, because the text refers to \"artikel 24, § 2\" at the start of a line. In the archived text they follow art. 39, § 2, directly and belong to art. 39.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5; this record states only images in inhabited rooms (art. 39, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","evidenceIds":["e1"],"note":"Atomic successor: images in inhabited rooms (art. 39, § 2)."}]}
```

## lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346

- inputSha256: `79a502409684310b4423047248bd0dea644f6f0be2f6193727ac40446a2eee34`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (context), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (cited), social-penal-code-2010/p-505b2baa3a161f6dea333327 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346","kind":"deadline","title":"Social Penal Code, art. 24, § 3: the investigating judge gives a reasoned decision within 48 hours, and the supporting documents are added to the file","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"De beslissing van de onderzoeksrechter is met redenen omkleed."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Tegen deze beslissing is geen beroep mogelijk."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de\nbewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan\nworden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot\nhet bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het\ndossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd."}],"actor":{"text":"The investigating judge who receives the request.","evidenceIds":["e1"]},"action":{"text":"Gives a reasoned decision on the request. No appeal is possible.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For access after 21:00 and before 5:00 the decision states special reasons.","evidenceIds":["e4"]},{"text":"All supporting documents for the authorisation are added to the criminal file or to the file in which an administrative fine can be imposed.","evidenceIds":["e5"]}],"exceptions":[{"text":"Documents from which the identity of a person who made a complaint or report can be derived are not added. Art. 59 continues to apply.","evidenceIds":["e5"]}],"timing":[{"text":"Within at most 48 hours after receipt of the request.","evidenceIds":["e1"]}],"quantities":[{"text":"48 hours.","evidenceIds":["e1"]}],"limitations":["Art. 59 was not examined for this record.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the decision of the investigating judge and the file (art. 24, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the decision of the investigating judge and the file (art. 24, § 3)."}]}
```

## lk-d459aa84-f6d1-439e-85c2-86122653766e

- inputSha256: `e2a420b0693b5d1e834b31521d42b2f8d84226f12c1988a1e977fb08692059ca`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-15673ff26b9dec068acb87b7 (context), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d459aa84-f6d1-439e-85c2-86122653766e","kind":"reference","title":"Social Penal Code, art. 39, § 3: findings from images made by social inspectors count until proven otherwise if the official report contains all listed information","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan\nde hierna vermelde voorwaarden :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk\ndoor middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens\nmoet bevatten :"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;\n- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is\ngemaakt;\n- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- het beeldmateriaal als bijlage bij het proces-verbaal"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"- wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,\ndie eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op\nde beelden is te zien"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors who made findings with their own images.","evidenceIds":["e1"]},"action":{"text":"Their findings count as evidence until proven otherwise, for the application of the Social Penal Code.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The findings are the subject of an official report that establishes an infringement by means of images and contains the information of art. 64 and all the following information.","evidenceIds":["e3"]},{"text":"The identity of the official who made the images; the day, date, time and exact description of the place; and the full identification of the technical means.","evidenceIds":["e4"]},{"text":"A description of what the images show and the link with the infringement.","evidenceIds":["e5"]},{"text":"For a detail shot, an indication of the scale on the image.","evidenceIds":["e6"]},{"text":"The images as an annex to the report.","evidenceIds":["e7"]},{"text":"For several images or carriers, a numbering that also appears in the matching description in the report.","evidenceIds":["e8"]}],"timing":[{"text":"The rules on the annex and the numbering apply from 1 July 2024 according to the publisher.","evidenceIds":["e7","e8","e9"]}],"limitations":["§ 3 concerns images made by the inspectors. It does not give images of third parties this value.","Art. 64 was not examined for this record.","The index labels two passages of art. 39 as art. 24, because the text refers to \"artikel 24, § 2\" at the start of a line. In the archived text they follow art. 39, § 2, directly and belong to art. 39.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5; this record states only the value as evidence of images made by inspectors (art. 39, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","evidenceIds":["e1"],"note":"Atomic successor: the value as evidence of images made by inspectors (art. 39, § 3)."}]}
```

## lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c

- inputSha256: `0483255ba29d8caeb526841980c17602d57665972bda0d3915414d0b6bd27e35`
- dependencyDigests: `{"lk-6788d4f0-a123-4f36-8f72-1a4809c4923c": "74b8dfdbcafe48d394b561421f853ca9ebc69e5fa58337649ebbbfcea08722af"}`
- passages: social-penal-code-2010/p-c971b4213ad9a2f2b36bcfda (context), social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (cited), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c","kind":"prohibition","title":"Social Penal Code, art. 24, § 1: social inspectors may enter inhabited rooms only on five grounds","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van oproep vanuit die plaats;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van brand of overstroming;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de\nonderzoeksrechter."}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Have access to inhabited rooms only in one of the five listed cases.","evidenceIds":["e1"]},"conditions":[{"text":"They go there to establish an infringement in the act.","evidenceIds":["e2"]},{"text":"At the request or with the consent of the person who actually enjoys the use of the room, given in writing and before the visit.","evidenceIds":["e3","e4"]},{"text":"In case of a call from that place.","evidenceIds":["e5"]},{"text":"In case of fire or flood.","evidenceIds":["e6"]},{"text":"They hold an authorisation for the visit issued by the investigating judge.","evidenceIds":["e7"]}],"limitations":["The cases are alternatives. The special reasons for access between 21:00 and 5:00 belong to the authorisation of the investigating judge and not to the other cases.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71; this record states only the five grounds of access (art. 24, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","evidenceIds":["e1"],"note":"Atomic successor: the five grounds of access (art. 24, § 1)."},{"type":"DEPENDS_ON","target":"lk-6788d4f0-a123-4f36-8f72-1a4809c4923c","evidenceIds":["e1"],"note":"The fifth case rests on the authorisation requested under § 2."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-penal-code-2010 p-7e59cdb8e9dc781b0ef1c2bf (context by lk-201ed82d-2455-4c3a-9763-5589611885b2)

```text
Art. 18. Finaliteitsbeginsel
De sociaal inspecteurs oefenen de in dit hoofdstuk bedoelde bevoegdheden uit met het oog op het toezicht op
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede met het oog op het
toezicht op de naleving van de bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (cited by lk-201ed82d-2455-4c3a-9763-5589611885b2, lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (cited by lk-201ed82d-2455-4c3a-9763-5589611885b2, lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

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

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited by lk-2fc8b258-c123-478e-8e65-a65da50c824e, lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (cited by lk-2fc8b258-c123-478e-8e65-a65da50c824e, lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (cited by lk-2fc8b258-c123-478e-8e65-a65da50c824e, lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61, lk-d459aa84-f6d1-439e-85c2-86122653766e)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (cited by lk-2fc8b258-c123-478e-8e65-a65da50c824e, lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61, lk-d459aa84-f6d1-439e-85c2-86122653766e)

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

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context by lk-2fc8b258-c123-478e-8e65-a65da50c824e, lk-aad5e879-a0bd-4321-89aa-4d4d44c19b61, lk-d459aa84-f6d1-439e-85c2-86122653766e)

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

### social-penal-code-2010 p-c992b7342dede5672a63780c (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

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

### social-penal-code-2010 p-ff3c74cd8ff547474d51d71d (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
Art. 42/1.[1 Bijzondere bevoegdheid inzake discriminatie
```

### social-penal-code-2010 p-1ebc642fb047ec4ce5c86e44 (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 1. Met het oog op het opsporen en vaststellen van inbreuken op de antidiscriminatiewetgeving en zijn
uitvoeringsbesluiten, hebben de sociaal inspecteurs de bevoegdheid om, [2 bij objectieve aanwijzingen van
discriminatie, of na een onderbouwde klacht of een melding of op basis van resultaten van datamining en
datamatching]2, zich voor te doen als klanten, potentiële klanten, werknemers of potentiële werknemers om na
te gaan of op grond van een wettelijk beschermd criterium gediscrimineerd werd of wordt.
```

### social-penal-code-2010 p-73439c3ef3346ada898e4112 (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 2. Onverminderd paragraaf 3 is het de sociaal inspecteurs, belast met de uitvoering van de bijzondere
bevoegdheid inzake discriminatie zoals bedoeld in paragraaf 1, verboden in het kader van hun opdracht
strafbare feiten te plegen.
```

### social-penal-code-2010 p-67344442d95fc56a07331d94 (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 3. [3 Plegen geen strafbaar feit]3, de sociaal inspecteurs die, in het kader van hun opdracht en met het oog
op het welslagen ervan of ter verzekering van hun eigen veiligheid, strikt noodzakelijke strafbare feiten plegen
met het uitdrukkelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings.
Die strafbare feiten [3 ...]3 moeten noodzakelijkerwijs evenredig zijn met het nagestreefde doel.
[3 Pleegt geen strafbaar feit]3 de magistraat die machtiging verleent aan een sociaal inspecteur tot het plegen
van strafbare feiten in het kader van de uitoefening van de bijzondere bevoegdheid inzake discriminatie zoals
bedoeld in paragraaf 1.
```

### social-penal-code-2010 p-786c4abb9f92d8fe3a4f0e5a (cited by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 4. De uitoefening van de bijzondere bevoegdheid inzake discriminatie zoals bedoeld in § 1 kan slechts
gebeuren na een schriftelijk en voorafgaand akkoord van de arbeidsauditeur of de procureur des Konings. Dit
Pagina 25 van 130 Copyright Belgisch S taatsblad 10-09-2026
akkoord heeft eveneens betrekking op de strikt noodzakelijke strafbare feiten en de machtiging daartoe, zoals
bedoeld in § 3.
Alle acties ondernomen tijdens de opsporing en de resultaten ervan worden opgetekend in een verslag en
worden meegedeeld aan de arbeidsauditeur of de procureur des Konings.
```

### social-penal-code-2010 p-de94e5f7e3a30b3063fb999f (context by lk-6083f60d-6d3d-40b6-b9e9-3d47593a0947)

```text
§ 5. De betrokken persoon of personen waarbij vaststellingen worden gedaan, mogen niet worden
geprovoceerd in de zin van het artikel 30 van de voorafgaande titel van het Wetboek van Strafvordering.
De opsporingsmethode moet zich beperken tot het creëren van de gelegenheid om een discriminerende
praktijk aan het licht te brengen. Deze bevoegdheid kan enkel worden uitgeoefend indien het voor de uitoefening
van het toezicht noodzakelijk is om de reële omstandigheden die gelden voor gewone klanten, potentiële klanten,
werknemers of potentiele werknemers te kunnen vaststellen [4 en indien deze vaststellingen, rekening houdend
met het proportionaliteitsbeginsel, niet op een andere manier kunnen gebeuren]4. Zij mag niet tot gevolg hebben
dat een discriminerende praktijk gecreëerd wordt terwijl er geen ernstige aanwijzing was van praktijken die men
kan bestempelen als directe of indirecte discriminatie.]1
[5 § 6. De sociaal inspecteur kan, onder de voorwaarden en volgens de nadere regels die de Koning bij een in
Ministerraad overlegd besluit bepaalt, in het kader van de opdrachten die hem door dit artikel worden
toevertrouwd kortstondig een beroep doen op een persoon die niet tot de inspectiediensten behoort indien zulks
kennelijk noodzakelijk is voor het welslagen van zijn opdracht.
De in het eerste lid bedoelde persoon die niet tot de inspectiediensten behoort is onderworpen aan de
bepalingen van paragraaf 5.]5
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 32, 026; Inwerkingtreding : 01-04-2018>
(2)<W 2022-04-01/14, art. 2, 053; Inwerkingtreding : 08-05-2022>
(3)<W 2022-04-01/14, art. 3, 053; Inwerkingtreding : 08-05-2022>
(4)<W 2022-04-01/14, art. 4, 053; Inwerkingtreding : 08-05-2022>
```

### social-penal-code-2010 p-6ee93de0fd9f67172d9ab109 (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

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

### social-penal-code-2010 p-fea356e9abe17aa11a6d6035 (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346, lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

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

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (cited by lk-6788d4f0-a123-4f36-8f72-1a4809c4923c, lk-7aedd97e-2d2f-4a1b-a121-204514c2582d, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346)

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

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-7aedd97e-2d2f-4a1b-a121-204514c2582d, lk-adf89f59-e3b3-4d7a-bc4a-1af8593f7346)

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

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-7aedd97e-2d2f-4a1b-a121-204514c2582d)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

### social-penal-code-2010 p-c971b4213ad9a2f2b36bcfda (context by lk-d4a17383-d6fb-48a3-b88d-95b02ea8e23c)

```text
Art. 24.Toegang tot de bewoonde ruimten
```

