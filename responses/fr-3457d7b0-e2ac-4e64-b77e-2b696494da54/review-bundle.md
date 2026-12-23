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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490

- inputSha256: `01948bbffa37d02884e9519b7795ab34fed0f0bfe2ab527a601c5043296f56f1`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c3ef18a6eb5e9f1dd163031b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e534c30dabedefad43d0c96b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490","kind":"financial","title":"PC 124 special-works supplement percentages (trenches, demolition, refineries and nuclear hot zones, factory chimneys, shell work at height, scaffolding): 2011 art. 22, same wording as art. 2 of agreement 123049/CO/124 from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 m . . . . . 10"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"Bouwen van fabrieksschoorstenen . . . . . 40"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"De hoogte wordt altijd berekend van de funderingsplaat af."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"In de hoogte uitgevoerde ruwbouvvwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"- werken op een hoogte van 80 meters en hoger . . . . . 40"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"- meer dan 10 meters in de ruimte . . . . . 10"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"- meer dan 15 meters in de ruimte . . . . . 25"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn."},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e18","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e19","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"mise ............................................................................................................... 25 verkeren ....................................................................................................... 25"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk"},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij."},{"id":"e34","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"travaillant au sol. op de grond tewerkgesteld zijn."},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10"},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:"},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e46","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e47","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e48","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 workers performing works listed in the special-works table (Art. 22 of the 2011 agreement; art. 2 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e1"]},"action":{"text":"Are entitled to percentage wage supplements that depend on the type of work and height.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Sewer and other pipe works in narrow trenches at least 1.70 m deep: 10%.","evidenceIds":["e1","e24"]},{"text":"Demolition of buildings in unstable condition: 25%.","evidenceIds":["e2","e25","e26"]},{"text":"Building factory chimneys: 40%; this supplement goes only to workers specialised in building factory chimneys, not to those working on the ground.","evidenceIds":["e4","e14","e34","e35","e36"]},{"text":"Shell works at height (tower and apartment buildings) with the worker directly in open space: 10% from 25 m rising to 40% at 80 m and above; cooling-tower heights measured from the foundation slab.","evidenceIds":["e5","e6","e7","e37","e38","e39","e40"]},{"text":"Erecting and dismantling scaffolding: 10% above 10 m and 25% above 15 m in open space.","evidenceIds":["e8","e9","e41","e42","e43"]},{"text":"Works inside or on buildings of operating petroleum refineries and in the hot zone of nuclear plants: 25%, which the parties ask to be regarded as a maximum ('Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen'); in any case never less than 15%. Differences of interpretation are examined jointly by the local worker and employer organisations; failing a local agreement, the normal conciliation procedure is started at the request of the most diligent party.","evidenceIds":["e3","e12","e13","e27","e28","e29","e30","e31","e32","e33"]}],"exceptions":[{"text":"The scaffolding (>15 m) and suspended-ladder gutter supplements do not apply to works by roofers.","evidenceIds":["e10","e44","e45"]}],"timing":[{"text":"Art. 22 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 2 repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e11","e15","e16","e17","e18","e19","e20","e21","e22","e23","e47","e46","e48"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose arts. 2-4 repeat it with the same wording (see timing).","Only selected rows of the Art. 22 table are recorded; read the full table (blocks 213-253) before use. The other rows are in lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09 (2011 deposited text and the 2014 rows) and lk-a781b8a8-0acb-4a8c-8d11-03890337b73b (posting sheet; slate roofs, metal structures, sliding formwork and spire and dome coverings with the 2014 rows); the general rules of the article (time only, conventional wage, not compensation for danger) are in lk-ee114bef-2619-46df-b06d-c72364bead7c and the cumulation rule of art. 24 (art. 4 from 1 July 2014) in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: currency settled from the archived binding text. The royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Gazette of 6 May 2015, second edition, pp. 24699-24703) makes agreement 123049/CO/124 of 12 June 2014 generally binding and reproduces it; its art. 8 puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement. Art. 2 of that agreement repeats every row recorded here with the same percentage and condition (compared line by line with the Gazette annex and with the deposited text pc124-cao-2014-06-12-wage-supplements; only the article numbers and OCR differ). A timing entry, legalValidity (2011-01-01, open-ended) and the 2014 quotations were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application (publication 6 May 2015, so the one-year limit reaches back to 6 May 2014, before 1 July 2014). No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11: the refinery/nuclear condition now keeps the text's modality: the 25% is a maximum the parties ask to be respected ('Gevraagd wordt'), only the 15% floor is categorical, and the local-interpretation and conciliation mechanism is recorded; the chimney condition now cites the sentence restricting it to specialised workers not working on the ground; the title says 'special-works' instead of 'hazardous-work', since art. 22 says the supplements do not compensate danger.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): unresolved related instrument. The FPS Employment posting sheet for PC 124 (guidance, latest modification 13/10/2026, section 2.2.9, passages p-fa9b2c03d4f202f9baf36b5f, p-e2eec1abb943ba98d0b5dc51, p-978a8636a5bbd65fa3ba785a and p-c4d553fb5bbca9df40fa5cb1) lists a separate PC 124 agreement of 10 May 1990 (25432, amended by agreement 59961) granting an indexed hourly wage supplement for work within the confines of petrochemical installations in operation, recorded from the sheet in lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16. That agreement is not archived and was not read; whether it and the 25% refinery supplement recorded here can both be due for the same work is unknown.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e11","e47","e46","e48","e22","e23"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 2 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 2 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-45a78abf-ab69-40f4-be77-e9fc063eab9c

- inputSha256: `c2e40103c7d4b60babef5787713d6e532f9fb31db2e29547b908b58b8d64cf07`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45a78abf-ab69-40f4-be77-e9fc063eab9c","kind":"financial","title":"PC 124 employer bears tachograph driver card cost with pro-rata repayment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"Art. 7. De werkgever neemt de kosten op zich die verbonden zijn"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e10","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"quitte volontairement l’entreprise ou est licencié pour motif grave dans"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"binnen de 5 jaar de onderneming verlaat of"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-678ef1314d89a07e1761b99f","quote":"indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden"}],"actor":{"text":"PC 124 employers of workers who need a personal tachograph card.","evidenceIds":["e1","e3"]},"action":{"text":"Bear the cost of the personal tachograph card.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"The worker repays a pro-rata part if, within 5 years, he leaves the undertaking or is dismissed for serious cause. The two authentic texts differ: the Dutch says 'de onderneming verlaat' (leaves the undertaking; same in art. 34 of the 2011 text), the French of art. 7 of 123026/CO/124 says 'quitte volontairement l'entreprise' (leaves voluntarily). Whether an ordinary dismissal by the employer triggers repayment is therefore not settled by the text. Context only: in the same 2011 agreement, art. 33 (medical selection costs) says in Dutch 'indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden', which supports the voluntary reading but does not settle art. 7. Recorded as documentation only in row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md).","evidenceIds":["e2","e5","e13","e14","e15"]}],"timing":[{"text":"Art. 34 of the agreement of 13 October 2011 (chapter XVII) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 7 of the 2014 agreement repeats that the employer bears the cost of the personal tachograph card and that a worker who leaves (French: 'voluntarily') or is dismissed for serious cause within 5 years repays a part pro rata temporis. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"5-year pro-rata period.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVII (art. 34) was replaced from 1 July 2014 by art. 7 of agreement 123026/CO/124, which repeats the rule (see timing).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Art. 7 of the 2014 agreement repeats the employer's cost of the tachograph card and the pro rata repayment within 5 years in the same words, so the 2011 text recorded here is history from 1 July 2014; the 2014 binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 7 of the annexed text was added to the actor, action and exception. The new chapter Vbis (code 95 training, transport, exam and administrative costs borne by the employer) is a separate rule that no proposition records yet. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: language difference recorded, not resolved. Art. 7 of 123026/CO/124 (passage p-3874b65e820b4486bed8247a) says in French 'quitte volontairement l'entreprise ou est licencié pour motif grave' and in Dutch 'de onderneming verlaat of ontslagen wordt om dringende redenen'. Both are authentic; the contrast with dismissal for serious cause suggests the worker's own departure, but the Dutch does not say so. Flie must not compute a repayment after an ordinary dismissal by the employer without the company's own recorded decision. The register entry is now row 66 of Q-e694eb3e (see the next line).","LR5 improvement 2026-12-11: under D-047877e9-2593-41f5-8123-bc55b8264a28 the language difference of art. 7 is recorded once, as documentation only, in row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md), because Flie computes no tachograph-card repayment; both readings are kept and neither is the default. Art. 33 of the 2011 agreement (p-678ef1314d89a07e1761b99f) added as context for the voluntary reading.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11

- inputSha256: `bbabf4429a29a4b094a1f2a3eadc5439a5ee01200b49949b532422dbc15364cd`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-cao-2011-10-13-conditions/p-f11cc6629cceb4b3786db3c8 (cited), pc124-cao-2011-10-13-conditions/p-4edf397b2ed8c413f5ac613b (cited), pc124-cao-2011-10-13-conditions/p-059ff60975efac927b35cc80 (cited), pc124-cao-2011-10-13-conditions/p-673ecefdd10aa02f08382ee5 (context), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (context), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11","kind":"financial","title":"PC 124 unhealthy-work supplements (list A; 2011 agreement art. 23 A, same wording as art. 3 A of agreement 123049/CO/124 from 1 July 2014): torch, spray painting, sandblasting, cement, wood impregnation, tunnels, ovens, cesspits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"A. Lijst der ongezonde werken A. Liste des travaux insalubres"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"métaux ayant été peint, galvanisés ou plombés ... 10"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"Reinigen met zandstralen 10 Nettoyage au jet de sable 10"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"werken alleen maar verschuldigd voor de tijd waarin"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"continue pendant au moins 1 heure d'affilée 10"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"molen 12,5 nière 12,5"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"duits nocifs et/ou façonnage des bois ainsi traités 15"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"kers. ouvriers-couvreurs."},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"Réparation de chaudières (briques réfractaires) ... 25"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"Werken in ingebruik zijnde tunnels 25 Travaux dans les tunnels en service 25"},{"id":"e11","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"van riolen in gebouwen 25 désobstruction d'égouts dans les bâtiments 25"},{"id":"e12","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"het cementgum 50 travail au cement-gum à l'extérieur 50"},{"id":"e13","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"mentgum 100 gum à l'intérieur 100"},{"id":"e14","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e15","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"sont en contact direct avec ces produits 10"},{"id":"e17","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"Het werk met pistool in de stukadoorwerken 10"},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-4edf397b2ed8c413f5ac613b","quote":"Graven van putten en tunnels met de kaphamer .. 25"},{"id":"e19","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"des suies, des gaz, de matières corrosives, d'acides,"},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"ce; nettoyage et réparation de fours industriels dans"},{"id":"e21","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f11cc6629cceb4b3786db3c8","quote":"Article 23. Comme pour l'article 22, c'est en raison"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Les pourcentages indiqués doivent être calculés sur"},{"id":"e23","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"le salaire conventionnel et ne doivent être payés"},{"id":"e24","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"ment de salaire total supérieur à 50% du salaire nor-"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e34","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"A. Liste des travaux insalubres A. Lijst der ongezonde werken"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10"},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10"},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25"},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"rieur ............................................................................................................. 100 gum ............................................................................................................ 100"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers."},{"id":"e62","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e63","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e64","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers performing the unhealthy works in list A of Art. 23 of the 2011 working-conditions agreement (list A of art. 3 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e38"]},"action":{"text":"Are entitled, only for the time the works are actually performed, to a supplement of: 10% for torch or electric-arc work on painted, galvanised or leaded metal, spray painting and atomising, spray-gun work in plastering, sandblasting, spreading liquid hydrocarbon products (tar or bitumen) under pressure or direct contact with them, and disc-cutter work done continuously for at least 1 hour; 12.5% for emptying cement bags into the mixer, handling loose cement without special installations with serious exposure to cement dust, and major plaster-stripping work by plasterers; 15% for impregnating wood with harmful products and/or working wood so treated; 25% for boiler repairs (refractory bricks), digging wells or tunnels with a pick hammer, work in tunnels in service, and work with serious exposure to decomposing organic matter, fire, water, radioactive radiation, swamps, mud, soot, gases, corrosive matter, acids or dust in closed rooms, including unblocking sewers in buildings; 50% for cleaning and repairing old cesspits, cleaning and repairing industrial ovens giving off harmful emissions, and outdoor cement-gum work; 100% for tarring cesspits and indoor cement-gum work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e9","e10","e11","e12","e13","e16","e17","e18","e19","e20","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e35","e36","e37"]},"conditions":[{"text":"Due only for the time during which the works are actually performed.","evidenceIds":["e4","e35","e36","e37"]},{"text":"Cumulation with Art. 22 supplements is possible in some cases, not within the same article, and capped at 50% of the normal wage. From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124 (quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"The wood-impregnation supplement does not apply to roofers.","evidenceIds":["e7","e8","e61"]}],"timing":[{"text":"Art. 23 A of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 A repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e34","e25","e26","e27","e28","e29","e30","e31","e32","e33","e63","e62","e64"]}],"quantities":[{"text":"10%, 12.5%, 15%, 25%, 50% or 100% depending on the work; disc grinder: at least 1 hour continuous.","evidenceIds":["e2","e5","e6","e7","e9","e12","e13"]},{"text":"Base of the percentages: art. 23 does not state it. Art. 22, to which art. 23 refers ('Comme pour l'article 22') for the rule that supplements are due only for the time worked, says its own percentages are calculated on the conventional wage (salaire conventionnel / regelingsloon); applying that base to the art. 23 list is an inference the text does not state. The art. 24 cumulation cap is expressed as 50% of the normal wage (salaire normal).","evidenceIds":["e21","e22","e23","e24"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose art. 3 A repeats list A with the same wording (see timing).","The action paraphrases every row of list A as read in the 2011 text; exact row wording governs. Passages p-f11cc6629cceb4b3786db3c8, p-059ff60975efac927b35cc80, p-7c4296cc60e5c5d07cb8d749 and p-857149795cfe569f168147c7 (art. 22) are outside the assigned passages and cited as context.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency. The FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026) lists the CLA of 13 October 2011 (106851) only for its arts. 1-3, 11 and 35 (passages p-13785ee87444126e867574d8 and p-f2ad57b0bf83df9a11db3621) and attributes the wage allowances for special work, including the list of unhealthy activities (its art. 3) and the 50% cumulation cap (its art. 4), to the 'CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)', which it says comes into effect on 1 July 2014 (passages p-f2ad57b0bf83df9a11db3621, p-26408cc76ead80c6c0ca28d1, p-83a96805d70870efa39b588b and p-d462fa77aca15a4ce58f3444). That agreement and its binding royal decree of 10 April 2015 (Belgian Official Gazette 6 May 2015) are not archived and were not read. The archived 12 June 2014 agreements replace chapters 2 to 9, 11 and 14 to 17 of the 2011 agreement, not chapter 10. Whether agreement 123049 replaced chapter 10 from 1 July 2014, and with what wording, is therefore unknown, and so is whether the 2011 text stated here is the version in force. The sheet's English list shows the same rows and rates, but guidance does not establish the binding wording.","LR5 improvement 2026-12-11: the action now covers every row of list A (spray-gun work in plastering, pick-hammer digging, acids and industrial ovens were missing), and a quantity states what the text says and does not say about the base of the percentages (art. 22 conventional wage; art. 24 normal wage). Formal review cleared because it bound the previous digest.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: currency settled from the archived binding text (second improvement of the day). The royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 A repeats every row of list A recorded here with the same percentage, the time-only rule and the roofer exclusion for wood impregnation (compared with the Gazette annex and the deposited text). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended; schema 1.2.0) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The cumulation rule in its 2014 wording is quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and not repeated. The 2014 text, like the 2011 text, states no base for the list A percentages (the quantity on the base stays as it is). The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e34","e63","e62","e64","e32","e33"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 A of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 A of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13

- inputSha256: `61be1abfd8f22b22cb69e0bb8c9abab02033dda353d3ffbf822d68b0ffdc5d2e`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-0bf548b4b8466329d4433128 (cited), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98ter-binding-royal-decree/p-ce91947b877ffddd96046846 (cited), nar-cao-98ter-binding-royal-decree/p-ec5467d87fb32be996214afe (context), nar-cao-98ter-binding-royal-decree/p-7f5886f6994629f85ded33c7 (cited), nar-cao-98ter-binding-royal-decree/p-25ccd029996920cbad3327d9 (context), nar-cao-98ter-binding-royal-decree/p-586aeeb93fece27620909009 (context), nar-cao-98ter-binding-royal-decree/p-341a923af0fd8cf608887150 (cited), nar-cao-98ter-binding-royal-decree/p-bfce02d3fb30f09c2d7c0c9d (context), nar-cao-98quater-binding-royal-decree/p-c6874a2f1c7be700e57f7ae8 (cited), nar-cao-98quater-binding-royal-decree/p-bdb071551c369ae0af1abc49 (context), nar-cao-98quater-binding-royal-decree/p-86f6fc0fa8b6b25f1ef7f817 (cited), nar-cao-98quater-binding-royal-decree/p-2c0f285dbe05bef0cf6ed745 (context), nar-cao-98quater-binding-royal-decree/p-7e3341965c1cb118b008acf1 (context), nar-cao-98quater-binding-royal-decree/p-926c821dae659c6152e6c31c (cited), nar-cao-98quater-binding-royal-decree/p-aa6783e725b8a85ec11c4a07 (context), nar-cao-98quinquies-binding-royal-decree/p-c4f1df8286b13d458fc8cfa1 (cited), nar-cao-98quinquies-binding-royal-decree/p-5c6bfb61da4b6a32d7f1ee80 (context), nar-cao-98quinquies-binding-royal-decree/p-6ba58bf9edc28d94a63e89c7 (cited), nar-cao-98quinquies-binding-royal-decree/p-099fa2cd2fb1d38ed95738e2 (context), nar-cao-98quinquies-binding-royal-decree/p-4007d099463a71e141308a51 (context), nar-cao-98quinquies-binding-royal-decree/p-78bd0146e62f2e5b7f60afc4 (cited), nar-cao-98quinquies-binding-royal-decree/p-d6e112d967411fc054a14f41 (context), nar-cao-98-6-binding-royal-decree/p-7329d59733de197a87da3b3b (cited), nar-cao-98-6-binding-royal-decree/p-30b91749a4e601443abab079 (context), nar-cao-98-6-binding-royal-decree/p-1ec87aac8db70a1702e6515d (cited), nar-cao-98-6-binding-royal-decree/p-1d78937227fd389374f7a8b5 (context), nar-cao-98-6-binding-royal-decree/p-3c817461f5d9f562cd611ce3 (context), nar-cao-98-6-binding-royal-decree/p-57fdc94e2ecd497d7a3640df (cited), nar-cao-98-6-binding-royal-decree/p-f1b03c69589d5da75389bed2 (context), nar-cao-98-7-binding-royal-decree/p-9b89e84d9261eef6c534f668 (cited), nar-cao-98-7-binding-royal-decree/p-ee7ca24a0d5aee308b5ab8db (context), nar-cao-98-7-binding-royal-decree/p-3ec08ae0a8e341f42ace8295 (cited), nar-cao-98-7-binding-royal-decree/p-4b580abee8b49c8279754b3d (context), nar-cao-98-7-binding-royal-decree/p-3a4e374f69739b707e031544 (context), nar-cao-98-7-binding-royal-decree/p-00ba43d494087481825e7e35 (cited), nar-cao-98-7-binding-royal-decree/p-8bfbfc214a0bd4724bfa31bf (context), nar-cao-98-8-binding-royal-decree/p-24a821084011ec46a41e6410 (cited), nar-cao-98-8-binding-royal-decree/p-7ba63ca8ba87eef5192a2642 (context), nar-cao-98-8-binding-royal-decree/p-8b851c0eba6efc98921ef842 (cited), nar-cao-98-8-binding-royal-decree/p-5de1a33250e2ad29345bc8f3 (context), nar-cao-98-8-binding-royal-decree/p-99b3db3348407e4c3656c3d6 (context), nar-cao-98-8-binding-royal-decree/p-3d19feb0d5ffac103379c165 (cited), nar-cao-98-8-binding-royal-decree/p-2d412b7d5ee77f640d75d2b4 (context), nar-cao-98-9-binding-royal-decree/p-640c6611ae21b30ca9d0f347 (cited), nar-cao-98-9-binding-royal-decree/p-f4dba7f3c4eb500407e70e26 (context), nar-cao-98-9-binding-royal-decree/p-38feeb012ece1c5ffd12c326 (cited), nar-cao-98-9-binding-royal-decree/p-5b58962afe2f3c8648e38d42 (context), nar-cao-98-9-binding-royal-decree/p-39801ae455d5a3d3e7970e7d (context), nar-cao-98-9-binding-royal-decree/p-2d95d8de8c154837fd79c9a9 (cited), nar-cao-98-9-binding-royal-decree/p-7db2e6487c1f6fe0fbea0f28 (context), nar-cao-98-10-binding-royal-decree/p-a72c68c258597ffc3a325072 (cited), nar-cao-98-10-binding-royal-decree/p-b3e7137ad4b7debb013d3a52 (context), nar-cao-98-10-binding-royal-decree/p-387addab5ad0f1507e32e625 (cited), nar-cao-98-10-binding-royal-decree/p-fce53c01e6a31e23dcf220e6 (context), nar-cao-98-10-binding-royal-decree/p-418fdbf0a8c6a33da728fa84 (context), nar-cao-98-10-binding-royal-decree/p-d6c885cff4c687baf82e9301 (cited), nar-cao-98-10-binding-royal-decree/p-848df57996a438754b2ac912 (context), nar-cao-98-11-binding-royal-decree/p-1440328e1fe9e65e39d44fc0 (cited), nar-cao-98-11-binding-royal-decree/p-b1498b677ceb930acab0a05f (context), nar-cao-98-11-binding-royal-decree/p-79b8ae31c4163189bd011428 (cited), nar-cao-98-11-binding-royal-decree/p-ece692ae53ccbed5feed3516 (context), nar-cao-98-11-binding-royal-decree/p-4239d03e7b615ff4bed59c27 (context), nar-cao-98-11-binding-royal-decree/p-8fd3eef2de1663bf6c6a96c0 (cited), nar-cao-98-11-binding-royal-decree/p-26d0e5390e141a63ce3e1972 (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-078bc36012699945ab3a048e (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-c8c41ec594c56cff3fc5e8f4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-f1edbaaf037d1fddbc033c6c (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-cdd8aad6fcd5f27157c0497b (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-1fa3e03fc7828621cdb9f92b (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-72626e88560c1320dd710dba (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-15d3e96dc609065281927e5f (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-ba66c865b45a030a31288ab4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-3eb9b22483b791b64c14a430 (context), nar-cao-98-eco-cheques-coordinated/p-e07471d84f5cdf2657b6e287 (cited), nar-cao-98-eco-cheques-coordinated/p-2e26fec89ff4f034a7919f3b (context), nar-cao-98-eco-cheques-coordinated/p-aca41d850a24ab74d1ce55da (cited), nar-cao-98-eco-cheques-coordinated/p-3e96ce6746c054e9321c8cf1 (cited), nar-cao-98-eco-cheques-coordinated/p-87e08f1213616fdda2974ddf (context), nar-cao-98-eco-cheques-coordinated/p-639bf1442b17d71fe1f5834f (context), nar-cao-98-binding-royal-decree-2009-06-28/p-2f838152824b158e1801f9cd (context), nar-cao-98-binding-royal-decree-2009-06-28/p-7951e68d5925203bd4b7c35e (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-645a626208329011953d9970 (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (context), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (cited), nar-cao-98bis-binding-royal-decree/p-c645a61b5706043d231463a8 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-dc6c9939733605f84981d786 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-bc2a5fac5f75e30364fa878c (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-b37ae64fa60f9d84ede1fa20 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-cdc8f33f4240d13ce158fdce (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-107d68eb2363a61a4aa2b5d0 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-be91438f23c8d1fa263e288e (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-898ea5fba0968a5a2fc78028 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-07bbd872c96faeae45bce516 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-1cd9d78bb596ab27043a2022 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-af60c37b19c5bd0ac48987bc (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-84d3114bca0d74baaf949805 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-abea7509a58d40820fed0cdc (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-7f0b94d174dcc178b1b2f4a3 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13","kind":"reference","title":"National CAO no. 98 on eco-cheques: every amendment from 98bis (2010) to 98/12 (2026) was made generally binding by royal decree; entry-into-force dates and differences between the NAR coordinated text and the Gazette annexes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e3","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-0bf548b4b8466329d4433128","quote":"Inhoudstafel van 8 april 2011"},{"id":"e4","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e5","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven."},{"id":"e6","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-ce91947b877ffddd96046846","quote":"Inhoudstafel van 12 mei 2015"},{"id":"e7","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-7f5886f6994629f85ded33c7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015"},{"id":"e8","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-341a923af0fd8cf608887150","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2015."},{"id":"e9","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-c6874a2f1c7be700e57f7ae8","quote":"Inhoudstafel van 2 juni 2016"},{"id":"e10","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-86f6fc0fa8b6b25f1ef7f817","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016"},{"id":"e11","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-926c821dae659c6152e6c31c","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2016."},{"id":"e12","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-c4f1df8286b13d458fc8cfa1","quote":"Inhoudstafel van 21 november 2017"},{"id":"e13","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-6ba58bf9edc28d94a63e89c7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017"},{"id":"e14","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-78bd0146e62f2e5b7f60afc4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2017."},{"id":"e15","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-7329d59733de197a87da3b3b","quote":"Inhoudstafel van 10 september 2019"},{"id":"e16","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-1ec87aac8db70a1702e6515d","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019"},{"id":"e17","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-57fdc94e2ecd497d7a3640df","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2019."},{"id":"e18","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-9b89e84d9261eef6c534f668","quote":"Inhoudstafel van 5 mei 2021"},{"id":"e19","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-3ec08ae0a8e341f42ace8295","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021"},{"id":"e20","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-00ba43d494087481825e7e35","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2021."},{"id":"e21","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-24a821084011ec46a41e6410","quote":"Inhoudstafel van 4 oktober 2021"},{"id":"e22","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-8b851c0eba6efc98921ef842","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021"},{"id":"e23","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-3d19feb0d5ffac103379c165","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021."},{"id":"e24","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-640c6611ae21b30ca9d0f347","quote":"Inhoudstafel van 5 mei 2022"},{"id":"e25","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-38feeb012ece1c5ffd12c326","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021"},{"id":"e26","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-2d95d8de8c154837fd79c9a9","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2022."},{"id":"e27","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-a72c68c258597ffc3a325072","quote":"Inhoudstafel van 28 juni 2023"},{"id":"e28","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-387addab5ad0f1507e32e625","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023"},{"id":"e29","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-d6c885cff4c687baf82e9301","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2023."},{"id":"e30","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-1440328e1fe9e65e39d44fc0","quote":"Inhoudstafel van 5 november 2025"},{"id":"e31","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-79b8ae31c4163189bd011428","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025"},{"id":"e32","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-8fd3eef2de1663bf6c6a96c0","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 15 juli 2025."},{"id":"e33","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Publicatie: 1 april 2026"},{"id":"e34","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-1fa3e03fc7828621cdb9f92b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026"},{"id":"e35","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026."},{"id":"e36","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-e07471d84f5cdf2657b6e287","quote":"NR. 98/11 VAN 15 JULI 2025"},{"id":"e37","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-3e96ce6746c054e9321c8cf1","quote":"- cao nr. 98/11 : 15 juli 2025"},{"id":"e38","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-aca41d850a24ab74d1ce55da","quote":"dend wordt verklaard, met uitzondering van artikel 4."},{"id":"e39","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-7951e68d5925203bd4b7c35e","quote":"Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan"},{"id":"e40","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-b89479c0846d006c68adc35c","quote":"Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden"},{"id":"e41","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-7a34097b7b3ca0860d51fd29","quote":"Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd"},{"id":"e42","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-3d19feb0d5ffac103379c165","quote":"Voor de raadpleging van de tabel, zie beeld"},{"id":"e43","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638"},{"id":"e44","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-dc6c9939733605f84981d786","quote":"BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635"},{"id":"e45","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-cdc8f33f4240d13ce158fdce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e46","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e47","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-"},{"id":"e48","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-af60c37b19c5bd0ac48987bc","quote":"Gezienomtewordengevoegdbijhetkoninklijkbesluitvan"},{"id":"e49","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-7f0b94d174dcc178b1b2f4a3","quote":"Vupourêtreannexeàl’arrêtéroyaldu"},{"id":"e50","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e51","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"National Labour Council (interprofessional organisations of employers and workers), with the King declaring each agreement generally binding.","evidenceIds":["e2","e4","e7","e10","e13","e16","e19","e22","e25","e28","e31","e34","e45"]},"action":{"text":"Each of the twelve agreements (98 and its amendments 98bis to 98/12) is declared generally binding by a royal decree that annexes the agreement, so it binds all employers and workers within the scope of the 1968 Act, not only members of the signing organisations.","evidenceIds":["e2","e4","e7","e10","e13","e16","e19","e22","e25","e28","e31","e34","e45"]},"timing":[{"text":"Original: national CAO no. 98 of 20 February 2009, made generally binding by royal decree of 28 June 2009 (Gazette 13 July 2009).","evidenceIds":["e1","e2"]},{"text":"Amendment 98bis (21 December 2010; royal decree of 24 March 2011, Gazette 8 April 2011; in force 1 January 2011, its arts. 2 and 3 for eco-cheques issued from 1 January 2011).","evidenceIds":["e3","e4","e5"]},{"text":"Amendment 98ter (24 March 2015; royal decree of 28 April 2015, Gazette 12 May 2015; in force 1 June 2015).","evidenceIds":["e6","e7","e8"]},{"text":"Amendment 98quater (26 January 2016; royal decree of 13 May 2016, Gazette 2 June 2016; in force 1 March 2016).","evidenceIds":["e9","e10","e11"]},{"text":"Amendment 98quinquies (23 May 2017; royal decree of 2 November 2017, Gazette 21 November 2017; in force 1 June 2017).","evidenceIds":["e12","e13","e14"]},{"text":"Amendment 98/6 (16 July 2019; royal decree of 17 August 2019, Gazette 10 September 2019; in force 1 September 2019).","evidenceIds":["e15","e16","e17"]},{"text":"Amendment 98/7 (3 March 2021; royal decree of 28 March 2021, Gazette 5 May 2021; in force 1 March 2021).","evidenceIds":["e18","e19","e20"]},{"text":"Amendment 98/8 (13 July 2021; royal decree of 16 September 2021, Gazette 4 October 2021; in force 1 September 2021).","evidenceIds":["e21","e22","e23"]},{"text":"Amendment 98/9 (21 December 2021; royal decree of 15 March 2022, Gazette 5 May 2022; in force 1 January 2022).","evidenceIds":["e24","e25","e26"]},{"text":"Amendment 98/10 (24 January 2023; royal decree of 7 April 2023, Gazette 28 June 2023; in force 1 March 2023).","evidenceIds":["e27","e28","e29"]},{"text":"Amendment 98/11 (15 July 2025; royal decree of 23 October 2025, Gazette 5 November 2025; in force 15 July 2025).","evidenceIds":["e30","e31","e32"]},{"text":"Amendment 98/12 (24 February 2026; royal decree of 22 March 2026, Gazette 1 April 2026, pp. 19635-19641, with the list as images on pp. 19638-19641; in force 1 June 2026); content recorded in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad.","evidenceIds":["e33","e34","e35","e44","e45","e46","e47"]},{"text":"The NAR/FOD coordinated text covers amendments up to 98/11 and lists the same entry-into-force dates; it does not include 98/12.","evidenceIds":["e36","e37"]},{"text":"Text versions, documentation only. Article numbering: the 2009 Gazette annex numbers the pro rata article as art. 8 and the review clause as art. 6, whereas the amending agreements amend 'artikel 6, § 1' (pro rata) and the coordinated text numbers the review clause art. 4 and records that the NAR asked for binding force except art. 4; the Gazette annexes of the later list replacements publish the list as an image only; for 98/12 the Gazette list images (Dutch and French) were read and match the NAR list, the closing formula on the list pages leaving the decree date blank.","evidenceIds":["e38","e39","e40","e41","e42","e43","e47","e48","e49"]},{"text":"Act of 5 December 1968, art. 32: each binding decree takes effect from the date its agreement enters into force, but never more than one year before the decree's publication.","evidenceIds":["e50","e51"]}],"limitations":["Sources: Gazette/Justel pages of the eleven binding decrees (nar-cao-98-binding-royal-decree-2009-06-28, nar-cao-98bis-, -98ter-, -98quater-, -98quinquies-, -98-6- to -98-11-binding-royal-decree, nar-cao-98-12-binding-royal-decree-2026-03-22) and the Gazette of 1 April 2026 with the 98/12 agreement and list (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01), all LEGISLATION, VERIFIED; the NAR text of 98/12 (nar-cao-98-12-eco-cheques) and the NAR coordinated text up to 98/11 (nar-cao-98-eco-cheques-coordinated, CAO). Read 9 December 2026. The binding decrees govern; the coordinated text is an unofficial consolidation.","What each amendment changed: 98bis inserted art. 5bis (information to a leaving worker), a second subparagraph in art. 6, § 1 (ordinary inactivity days), changed art. 6, § 3 (days of suspension), inserted chapter Vbis with art. 6bis (amount below EUR 10) and replaced the list; 98quinquies replaced art. 4 (list review every two years, in even years) and the list; 98ter, 98quater, 98/6, 98/7, 98/8, 98/9, 98/10, 98/11 and 98/12 only replaced the list of products and services. The rules on part-year workers, information and the EUR 10 alternative are recorded in lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61 and lk-94e7144e-621f-4435-9685-b63fd5a5b392.","Differences between the coordinated text and the Gazette annexes (documentation only, no Flie behaviour depends on them): (1) the Gazette annex of 2009 numbers the articles 3 to 9 (art. 8 holds the pro rata rule), while the NAR text, the coordinated text and every amending agreement use articles 1 to 7 (art. 6 for the pro rata rule; 98bis amends 'artikel 6, § 1'); (2) the coordinated text records that the NAR asked for the agreement to be made binding except art. 4 (annual and two-yearly review of the list, a commitment of the signatories), but the 2009 Gazette annex reproduces that article (as art. 6) and the decree declares the annexed agreement binding without that exception; art. 4 was in any case replaced by 98quinquies; (3) the 2009 annex writes 'eco-cheques', later texts 'ecocheques'; (4) the coordinated text stops at 98/11 and its annex is the list in force on 15 July 2025, so it is outdated for eco-cheques used from 1 June 2026; (5) the Gazette annexes of 98quinquies to 98/11 publish the list only as an image ('zie beeld') and the Justel page of 98/12 omits it ('Beeld niet opgenomen'), so the list texts of the 98quinquies to 98/11 Gazette annexes could not be compared with the NAR versions here; for 98/12 the Gazette of 1 April 2026 (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01, pp. 19638-19641) was archived and its list images read on 9 December 2026: Dutch and French lists match the NAR text of 98/12 in every entry, and the only differences are of form (the closing formula 'Gezien om te worden gevoegd bij het koninklijk besluit van' / 'Vu pour être annexé à l'arrêté royal du' is left without a date on the list pages, while it reads 22 maart / 22 mars 2026 under the articles; details in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad); the wording of arts. 1 to 7 in the coordinated text matches the 2009 annex as amended by 98bis and 98quinquies.","The binding decrees of 98bis, 98quater, 98quinquies, 98/6, 98/7, 98/8, 98/9, 98/10 and 98/11 were published in the Gazette after the date their agreement took effect; those of 98ter (Gazette 12 May 2015, in force 1 June 2015) and 98/12 (Gazette 1 April 2026, in force 1 June 2026) were published before it; the entry into force of the original CAO 98 is tied to another royal decree and is not dated here. The agreements' own dates are used. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force but can never reach back more than one year before its publication (timing entry on art. 32); every late publication listed here falls within that year.","LR5 improvement 2026-12-11: the list of binding decrees published after their agreement's start was wrong (it named 98/12, published before its start, and omitted 98bis, 98quater, 98quinquies, 98/6, 98/9 and 98/11); it was corrected from the record's own decree evidence, and the open question on binding before publication is answered by art. 32 of the archived Act of 5 December 1968.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4cdca7b6-f3cc-464e-8882-cf817b56965f

- inputSha256: `1a961003e4a8c7b0e0351de0a82ae9fe1a8e01b63d6d2343deeb6abbe89424f3`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-190af72816ebb5acbf75e08b (context), pc124-cao-2014-06-12-travel-costs/p-aafdf4872ab8939051bf44ca (cited), pc124-cao-2014-06-12-travel-costs/p-34b15f19e5fb6ddd3504e932 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2019-09-30-travel/p-b0370f71ff5bf31e05189b19 (context), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (cited), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4cdca7b6-f3cc-464e-8882-cf817b56965f","kind":"obligation","title":"PC 124 travel costs 2014-2019: mobility allowance on the pay slip and a monthly written detail of daily kilometres, unless waived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"afgegeven worden voor juli 2014. juillet 2014."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"Le détail comprend par jour le nombre réel de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"die de werkgever toepast conform artikel 3 van deze appliqué par l'employeur conformément à l'article 3"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"met de loonfiche afgegeven. est délivré en même temps que la fiche de salaire."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"collectief kunnen de werkgever vrijstellen van deze collectivement peuvent dispenser l'employeur de"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"nieuw akkoord gesloten tegen 30 september 2014. nouvel accord est conclu pour le 30 septembre"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire."},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"vrijstellen van deze verplichting. l'employeur de cette obligation."},{"id":"e19","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e20","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e21","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): state the mobility allowance on the pay slip and give the worker each month, with the pay slip, a written detail of the actual kilometres per day under the calculation method applied and the amount granted, first for July 2014.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"The worker individually or the union delegation collectively may release the employer from the detail; existing company agreements had to be reconfirmed or replaced by 30 September 2014.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Monthly, with the pay slip, from July 2014; company agreements by 30 September 2014. The agreement applied until replaced from 1 December 2019.","evidenceIds":["e2","e3","e6","e8","e9","e10"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Continuation: art. 9 of the replacing agreement of 30 September 2019 (in force 1 December 2019) keeps the mention of the mobility allowance on the pay slip, the monthly written detail per day of the kilometres actually travelled under the art. 3 calculation method and the amount granted, delivered with the pay slip, and the individual or collective waiver, without the 2014 dates (first detail for July 2014, reconfirmation by 30 September 2014). Later amendments of art. 9 (2023, 2026) were not checked here.","evidenceIds":["e15","e16","e17","e18","e9","e10"]},{"text":"The art. 3 calculation method on which the monthly detail is based was amended by the agreement of 11 February 2016 (in force 1 February 2016): where the method is not fixed at company level or is disputed, the kilometres are determined with the route planner Google Maps from 1 February 2016 (Mappy until 31 January 2016).","evidenceIds":["e19","e21","e20"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Possible relevance to Flie: time and trip records could support such a monthly detail; art. 9 of the 2019 agreement keeps the obligation (see timing); later amendments of that article were not checked.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); continuation of the duty under art. 9 of the 2019 agreement and the 2016 amendment of the art. 3 calculation method (Google Maps from 1 February 2016) added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-510c865b-c1e9-480f-b076-0cf8d9f5900f

- inputSha256: `8764f6799b7dabe200d432a7b1786bb5971174fc1b9f02307e3d5624b693c859`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (cited), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-510c865b-c1e9-480f-b076-0cf8d9f5900f","kind":"financial","title":"PC 124 team leader pay: at least 10% above the wage of his own category (or of the highest-qualified team member); the posting sheet's euro amounts are guidance and its team leader (IV) amount is below that minimum","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The hourly wage of the Head of a team has to be at least 10% higher than the wage."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"wage paid to the head of a team may not be inferior to the conventional wage of the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 July 2014 for an indefinite period"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-477c493de4364d36d50e2b60","quote":"Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IA (Cat. I + 5%) 19,680 €"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (III) (Cat. III + 10%) 23,379 €"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Contremaître (Cat. IV + 20%) 27,003 €"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IV 22,561 €"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"ouvriers et qui surveille un travail requérant sa parti-"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"handenarbeid pleegt te verrichten."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt"},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. III 21,254 €"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."}],"actor":{"text":"Employer of a PC 124 manual worker acting as team leader (\"chef d'équipe\").","evidenceIds":["e1","e5","e11"]},"action":{"text":"Must pay the team leader an hourly wage at least 10% above the wage of his own qualification; for a team of workers with different qualifications, at least the conventional wage of the highest-qualified worker plus 10%.","evidenceIds":["e1","e2","e5","e14","e28"]},"conditions":[{"text":"A team leader is a manual worker who is assisted by several workers and supervises work in which he himself takes part manually (FR: 'requérant sa participation manuelle'; NL: 'waarbij hij handenarbeid pleegt te verrichten').","evidenceIds":["e11","e15","e25","e26"]}],"timing":[{"text":"Agreement 123570 of 12 June 2014 enters into force on 1 July 2014 (art. 15) and replaces chapters 3, 4 and 9 of the agreement of 13 October 2011 on working conditions (106851); the EN and NL sheets give the same date. The FR sheet gives 1 January 2009 for the same CLA reference, which the agreement does not support.","evidenceIds":["e3","e6","e12","e13","e27"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Binding minimum (art. 14 of agreement 123570): the team leader's hourly wage is at least 1.10 x the wage of his own category, and in a team of workers with different qualifications at least 1.10 x the conventional wage of the highest-qualified worker. The category wages in force (for example after the indexation of 1 October 2026) are not set by an archived binding instrument, so the minimum in euro is unknown here.","evidenceIds":["e1","e2","e5","e14","e22","e28"]},{"text":"Guidance only (FPS posting sheet, 40-hour week, last update 01/10/2026; it never sets the value): cat. IA EUR 19.680, cat. III EUR 21.254, cat. IV EUR 22.561, team leader (III) EUR 23.379 (= 1.10 x 21.254), team leader (IV) EUR 24.790. On the sheet's own cat. IV figure, art. 14 requires at least 1.10 x 22.561 = EUR 24.817, so the sheet's team leader (IV) amount is EUR 0.027 below the binding minimum and conflicts with it; the binding percentage rule prevails; recorded as documentation only in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65.","evidenceIds":["e4","e7","e8","e10","e29","e30"]},{"text":"Context, a separate rule (foreman, art. 13, recorded in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and not part of this proposition): at least 20% above the category IV wage. The sheet's foreman amount EUR 27.003 is below 1.20 x 22.561 = EUR 27.073 on the sheet's own cat. IV figure and conflicts with art. 13 in the same way (same register row 65).","evidenceIds":["e9","e10","e16","e31"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-477c493de4364d36d50e2b60.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Sheet error: EN p-b42c5c5e1624312c1f06590e says the CLA of 12 June 2014 (123570) \"comes into effect on 1 July 2014\"; FR p-96fb8e07d1421538dc84a3f1 says \"entre en vigueur le 1er janvier 2009\" for the same CLA. Art. 15 of the agreement says 1 July 2014 in Dutch and French, so the French sheet is wrong on this point. Hourly amounts are indexed (index January 2026 noted on the sheet) and change; read the current wage-scale CLA and indexation rather than these figures. EN wage table passage p-477c493de4364d36d50e2b60 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 15 settles the start date (1 July 2014); art. 14 confirms the team-leader definition and the two 10% rules, and art. 13 the foreman's 20% above category IV. Still open: the royal decree declaring 123570 binding is not in the copy; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update. The hourly amounts come from the sheet only.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Arts. 13, 14 and 15 of 123570 are unchanged by the 2019, 2020 and 2022 amendments; no claim changed. Still open: the binding royal decrees are not in the copies; amendments after 2022 were not searched for.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. It settles the point left open in the text updates of 8 December ('the binding royal decree is not in the copy'): agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 14 (team leader, 10%) and art. 13 (foreman, 20% above category IV) as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-c3ae467862c992d21a3236fe) is now archived and was read. Under the heading 'CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015' it says 'Deze CAO treedt in werking op 1 juli 2014', as the English sheet and art. 15 of the agreement do, which confirms that the French sheet's 1 January 2009 is an error of that version only; the team-leader rules and the hourly amounts read the same. The royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020) and was read: its art. 3 only adds an indent to art. 5 (category IA), so it does not touch arts. 13 to 15; the point left open on 9 December is settled. Still open: amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: quantities restated: the binding art. 14 percentage rule is the value, the posting-sheet amounts are guidance only; on the sheet's own cat. IV figure (EUR 22.561) its team leader (IV) amount (EUR 24.790 < 24.817) and foreman amount (EUR 27.003 < 27.073) fall below the binding minima of arts. 14 and 13, which prevail; the category wage in force stays unknown (no archived binding wage instrument). The foreman rule was removed from the title and kept only as context, since it is recorded in lk-97bd6450.","LR5 improvement 2026-12-11 (second): the conflict between the posting sheet's team leader (IV) and foreman amounts and the binding percentages of arts. 14 and 13 of agreement 123570 is now recorded once, as documentation only, in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65 (docs/open-questions-details.md), under D-047877e9-2593-41f5-8123-bc55b8264a28; the binding percentage governs and guidance never sets the value. No claim changed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-69851fdc-ced9-456e-86f0-5c1685dc143d

- inputSha256: `c324198a311bf28190c5a113cde97ec0c30dddf0c0e001006edb8518d409e392`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (context), fps-employment-posting-sheet-pc124-en/p-3a6513328c3023e00887e720 (cited), fps-employment-posting-sheet-pc124-en/p-e2e1a4df97b6e1e79fd13dcd (cited), fps-employment-posting-sheet-pc124-en/p-37a6eca33d8a2caebf6c1505 (context), fps-employment-posting-sheet-pc124-fr/p-0ab1757ed6127977b723a616 (context), fps-employment-posting-sheet-pc124-fr/p-d463442ba358d170b7a9b928 (cited), fps-employment-posting-sheet-pc124-fr/p-d97cf598863e8beab37bc425 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-5f9ca06baa38584ef901f81b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","kind":"definition","title":"PC 124 category II and asbestos workers: category II functions; asbestos workers (and, under art. 11bis, workers processing weakly bound asbestos waste) reach IIA after a 32-hour certificate and two positive evaluations, then category III after 2 years; workers in service on 1 December 2021 without the certificate moved to IIA unless enrolled in a certificate training before 1 April 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3a6513328c3023e00887e720","quote":"Art. 6. The category II includes blue collar workers who are not completely familiar with one of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3a6513328c3023e00887e720","quote":"• Demolition and/or removal of asbestos or materials containing asbestos: workers who use"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3a6513328c3023e00887e720","quote":"Their salary is increased to at least that of category II A provided they have obtained the person's"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3a6513328c3023e00887e720","quote":"certificate after a basic training of 32 hours and after 2 positive evaluations with the same employer (a"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3a6513328c3023e00887e720","quote":"evaluation, they move to category III after 2 years. The evaluation must be carried out according to the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e2e1a4df97b6e1e79fd13dcd","quote":"automatically move to category II A after one year."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d463442ba358d170b7a9b928","quote":"Art. 6. Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la connaissance complète"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d463442ba358d170b7a9b928","quote":"salaire est augmenté jusqu'au moins celui de la catégorie lIA pour autant qu'ils ont obtenu le certificat"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Tot de categorie II behoren de arbeiders die niet volledig vertrouwd"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"zijn met één der in de artikelen 8 en 9 opgesomde beroepen."},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Onder meer worden volgende taken door de arbeiders van"},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e22","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve"},{"id":"e23","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"ding van deze collectieve arbeidsovereenkomst, en die het bedoelde"},{"id":"e24","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023"},{"id":"e25","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"halen, zo niet gaan zij op dat ogenblik automatisch over naar"},{"id":"e26","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"doivent être inscrits avant le 1er avril 2023"},{"id":"e27","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"passent automatiquement à ce moment à la catégorie II A."},{"id":"e28","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e29","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e30","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e31","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"d’application aux ouvriers actifs dans le traitement et le retrait des"},{"id":"e32","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"déchets d’amiante faiblement lié."}],"actor":{"text":"Employer of a PC 124 manual worker in category II, including asbestos demolition and removal workers and, from 1 December 2021, workers processing and removing weakly bound asbestos waste (art. 11bis of agreement 123570, added by art. 4 of agreement 172483).","evidenceIds":["e1","e2","e7","e18","e28","e29","e30"]},"action":{"text":"Category II covers workers not fully familiar with a trade listed in articles 8 and 9 and workers showing some ability (examples: bricklayer's, plasterer's and miner's assistants, ordinary concreter, demolisher, navvy, rail installer, compressed-air work, asbestos workers using specific protective gear); the definition and the function list are art. 6 of agreement 123570 in the Gazette annex of the royal decree of 10 April 2015, the asbestos indent as replaced by art. 3 of agreement 172483.","evidenceIds":["e1","e2","e7","e18","e19","e20","e21"]},"conditions":[{"text":"Asbestos workers' wage rises to at least category IIA once they hold the person's certificate after 32 hours of basic training and two positive evaluations with the same employer (6 months and 1 year after training); after a positive evaluation they move to category III after 2 years; evaluation follows Constructiv's standard form.","evidenceIds":["e3","e4","e5","e8","e13","e14"]},{"text":"Art. 11bis (added by art. 4 of agreement 172483, in force 1 December 2021): the provisions on the division into categories for workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials also apply to workers engaged in the processing and removal of weakly bound asbestos waste (also recorded in lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e28","e29","e30","e31","e32","e12"]}],"exceptions":[{"text":"New entrants not enrolled within one year of employment in a training course for the person's certificate move automatically to category IIA after one year.","evidenceIds":["e6","e15"]},{"text":"Transitional rule (art. 6 of agreement 172483): asbestos workers referred to in its art. 3 who were in service on the date that agreement entered into force (1 December 2021) and had not yet obtained the person's certificate had to be enrolled in a training for that certificate before 1 April 2023; otherwise they moved automatically to category II A at that moment.","evidenceIds":["e22","e23","e24","e25","e26","e27","e12"]}],"timing":[{"text":"The asbestos rule is the third indent of the third paragraph of art. 6 of agreement 123570/CO/124 as replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021. That agreement was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule binds generally from 22 December 2021 at the earliest.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Transitional deadline: workers in service on 1 December 2021 without the person's certificate had to be enrolled in a certificate training before 1 April 2023, failing which they moved to category II A on that date (art. 6 of agreement 172483).","evidenceIds":["e24","e26","e27","e12"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-e2e1a4df97b6e1e79fd13dcd.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The end of the sentence on new entrants (EN PDF page 9, line 42) lies in the passage after p-3a6513328c3023e00887e720, outside the packages; the FR text contains the OCR-like \"lIA\" for IIA, quoted as extracted. Art. 6, 3rd paragraph, 3rd indent was amended by CLA 172483 according to the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 14 October 2022 binding agreement 172483 is now archived as pc124-worker-categories-amendment-cao-binding-2022-10-14 (Gazette of 22 December 2022, annex in Dutch and French) and was read. It settles what the sheet only asserted: art. 3 of 172483 replaces the asbestos indent of art. 6 with the wording summarised here (category IIA after the personal certificate following 32 hours of basic training and two positive evaluations with the same employer at 6 months and 1 year; category III after 2 years; newcomers not enrolled within a year move to IIA automatically after 1 year; Constructiv's standard evaluation form), in force 1 December 2021 and generally binding from 22 December 2021 at the earliest. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. The base agreement 123570 is binding by the royal decree of 10 April 2015 (pc124-worker-categories-cao-binding-2015-04-10). Still open: the list of other category II functions was not compared with the Gazette annex of 123570 in this update; amendments after 2022 were not searched for.","Opus review 2026-12-10: removed the statement that between 1 and 21 December 2021 the amendment bound only through the signatory organisations. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) also makes the individual clauses of an agreement concluded in a joint committee binding on the other employers and workers within its scope, unless the individual contract contains a contrary written clause, from fifteen days after the publication referred to in art. 25; that publication date was not read, so the position for 1 to 21 December 2021 is left open.","LR5 improvement 2026-12-11: added from the binding Gazette annexes (i) the transitional rule of art. 6 of agreement 172483 (workers in service on 1 December 2021 without the certificate: enrolment in a certificate training before 1 April 2023, otherwise automatic move to category II A at that moment) as an exception and a timing entry, (ii) the extension of art. 11bis (added by art. 4 of 172483) to workers processing and removing weakly bound asbestos waste, in the actor and as a condition, and (iii) art. 6 of agreement 123570 in the Gazette annex of the royal decree of 10 April 2015 (pc124-worker-categories-cao-binding-2015-04-10, p-7947a0d752725f55200be318) for the category II definition and function list, which agree with the posting sheets; the sheets remain secondary evidence. This settles the comparison left open in the update of 2026-12-09. Whether the art. 6 transitional rule, which refers to the workers of art. 3, also reaches the weakly bound asbestos waste workers of art. 11bis is not stated in the text and stays unknown. The position of non-member employers between 1 and 21 December 2021 remains open as stated above.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-70ad6a97-ecfc-4846-b228-2d2211d54eed

- inputSha256: `da537bbb08b63438abd4c6d63300760d0f52bdbf01408e6e484e48edbc7e9efb`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (cited), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-70ad6a97-ecfc-4846-b228-2d2211d54eed","kind":"financial","title":"PC 124 travel reimbursement 2014-2019: from the first km, weekly scales A (train) and B (other means), separate calculation for combined modes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"ment est repris dans le barème A. Ce barème déter-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"B. Ce barème détermine le montant hebdomadaire"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"A chaque modification des tarifs des chemins de fer,"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"Dans le cas où l'ouvrier utilise plusieurs moyens de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"calculée séparément pour le trajet pour lequel"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"aldus bekomen bedragen opgeteld. ensuite additionnés."},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e16","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e17","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"}],"actor":{"text":"PC 124 blue-collar workers travelling by their own means.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): travel costs are reimbursed from the first kilometre; train users per scale A (weekly amount by rail-card distance), other means per scale B (weekly amount by actual total daily distance); where several modes are combined, the train part (scale A) and the other part (scale B) are calculated separately and added; the scales are adapted at each change of rail tariffs.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e9","e10"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Under the adaptation rule recorded here, the agreement of 11 February 2016 (in force 1 February 2016) adapted the reimbursement amounts to the rail tariffs of 1 February 2016 and annexed new scales A and B valid from that date; it also replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016). Other scale adaptations of 2016-2019 are not archived and were not checked.","evidenceIds":["e15","e16","e17"]}],"quantities":[{"text":"Weekly reimbursement amounts per scale A or B.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Art. 4 first paragraphs (p-c2ddd8d42ba98806af9fdeb3) are outside the assigned passages and cited as context.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the 2016 scale adaptation (agreement of 11 February 2016) added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e

- inputSha256: `bc444a61a29ff8dccb507c9605617082990744d82ab4539be054ccb188fb7932`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f7555311eead3e5e649055b8 (context), pc124-training-employment-cao-2021-12-16/p-64f907bdd47ac3d1511e3f3c (cited), pc124-training-employment-cao-2021-12-16/p-50d0a4f8e20fcefb985feeac (cited), pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e","kind":"threshold","title":"PC 124 training CAO 2021 art. 47 §§ 1-2 (historical, 2021-2022): a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in complementary theoretical training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"praktijkopleiding mag de meester-mentor bedoeld"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"bij artikel 39 gelijktijdig maximaal 3 arbeiders"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"betrekking heeft op de aanvullende theoretische"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e6","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Master-mentor in a PC 124 in-company training track.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): May simultaneously accompany at most 3 workers for the practical part of the training programme and at most 9 workers for the complementary theoretical training adapted to the trade.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Practical training: maximum 3 workers at once; theoretical training: maximum 9 workers at once.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passages p-64f907bdd47ac3d1511e3f3c (art. 47 § 1) and p-50d0a4f8e20fcefb985feeac (art. 47 § 2). Art. 47 § 3 (normal wage paid by the employer for in-company training hours) is outside the package; its 2023 successor is existing proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 47, §§ 1 and 2 (maximum 3 and 9 workers) [corrected LR5 2026-12-11; earlier text: could not be read].","Successor 2023 rule: existing proposition lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7 (art. 54 §§ 1-2 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a planning check could count the mentored workers assigned to one mentor; any such check would be a convenience warning, not a block.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e10, e11, e12): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 47, §§ 1 and 2 (maximum 3 and 9 workers).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-7f4c1d20-2cb4-4051-acea-a329ebda6381

- inputSha256: `4793da31f799cdb2cb2d5904a0b6f66844b76aa92083095de3f1fe2df8a0f759`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-6dcca5a52b8b7a832ca1366b (context), pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (cited), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (context), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (cited), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (context), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (context), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (cited), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f4c1d20-2cb4-4051-acea-a329ebda6381","kind":"financial","title":"PC 124 training CAO 2021 arts. 11, 12 § 2 and 13 § 3 (historical, 2021-2022): EUR 700 encouragement premium from Constructiv to a young person hired on a construction growth-path contract (BIB) after a recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"Artikel 11. Een aanmoedigingspremie van € 700"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"met een minimale duur van ten minste één jaar"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"statuten van Constructiv overeenkomstig artikel"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bouwingroeibaanovereenkomst (BIB), zoals"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bepaald bij Hoofdstuk 5 van de cao van 16"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"de premie ten vroegste betaald aan het einde van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"het eerste kwartaal dat volgt op de aanwerving in"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"§ 2. Wanneer een jongere die met succes een"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"bedoeld bij artikel 11 van deze overeenkomst hem"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"§ 3. Wanneer een jongere met succes een"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"bepaald bij artikel 11 van deze overeenkomst hem"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"succes een alternerende opleiding heeft"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"Deze premies worden binnen de grenzen van de"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e21","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e26","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."}],"actor":{"text":"Young person who successfully completed an alternating training organised by the communities or regions, lasting at least one year and recognised by Constructiv's management committee under art. 2 § 3, and who is then hired by a PC 124 undertaking.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives from Constructiv an encouragement premium of EUR 700 when hired under a construction growth-path contract (bouwingroeibaanovereenkomst, BIB).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The BIB is the contract defined in chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups.","evidenceIds":["e4","e5"]},{"text":"The same premium is granted to a young person who successfully completed a two-year (art. 12 § 2) or three-year (art. 13 § 3) recognised alternating training and is hired under a BIB.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Constructiv's management committee determines, where needed, what 'successfully completed an alternating training' means and further payment modalities (art. 15).","evidenceIds":["e12"]}],"exceptions":[{"text":"Premiums are paid only within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Paid at the earliest at the end of the first quarter following the hiring under a BIB.","evidenceIds":["e6","e7"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e15"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e16","e17","e18","e19","e23","e24","e25"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e20","e21","e22","e26","e23","e24"]}],"quantities":[{"text":"EUR 700.","evidenceIds":["e1"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-edc060ba716d6479065d7fd7, p-2ec382bb78d5af87b807cd43, p-ba088acb410d403240c0918b and p-e091b962b8895edd79bb0faf; the index labels the last passage 'Art. 13', but it holds the end of art. 14 and art. 15).","The PC 124 CAO of 16 December 2021 on risk groups (169183/CO/124) that defines the BIB is now archived as pc124-cao-2021-12-16-risk-groups (deposited text; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search). Its arts. 12 and 13 define the BIB as an 18-month coaching scheme for a young worker hired full time on an open-ended contract, no longer in compulsory schooling, not older than 26 when the contract is concluded and not employed as a worker in a PC 124 undertaking for more than 12 months; art. 34 runs it from 1 January 2021 to 31 December 2022, chapter 5 contracts keeping their effect. Not built into this proposition's claims. Art. 75 keeps this CAO in effect for agreements concluded under Title II during its term.","The premium is paid by Constructiv to the young person, not by the employer; on the text there is no employer payroll item. For Flie at most a contract-type marker (BIB) is relevant.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e23, e24, e25): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The risk-groups timing entry now quotes art. 34 of that agreement (e26) and applies art. 32: in force 1 January 2021, generally binding from 20 September 2021 (Gazette of 20 September 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-80abac44-1556-497d-8a44-b0268160292a

- inputSha256: `81ccee4c057a13db5bd74bedf417eef43b0e5a789e9f912dffa96fa81df09c4a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5dea6e057fdb7de714848e5 (cited), fps-employment-posting-sheet-pc124-en/p-05aefb71ec58ed02c94b975c (context), fps-employment-posting-sheet-pc124-fr/p-dd61114ab1988eb647552089 (cited), fps-employment-posting-sheet-pc124-fr/p-c1449039ae2819a1b117a7c8 (cited), fps-employment-posting-sheet-pc124-fr/p-42bfffb6c627a48ed5c92ca3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-80abac44-1556-497d-8a44-b0268160292a","kind":"reference","title":"PC 124 posting sheet: listed wages and conditions are minimums; a joint-committee CLA binds member employers from its entry into force and, for its individual clauses, all other employers in the committee's remit from 15 days after its Gazette notice (Act of 5 December 1968, arts. 19, 25, 26); the sheet applies them to posted workers once the CLA is declared generally binding (the decree takes effect from the CLA's entry into force, never more than one year before the decree's publication)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"This information sheet lists the wages and other terms of employment as concluded by collective labour"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"These wages and other provisions also apply to posted workers, when this CLA has been declared"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"Royal Decree in the Belgian Official Gazette, with retroactive effect (up to a maximum of one year before"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"Ces salaires et autres dispositions s'appliquent également aux travailleurs détachés, lorsque cette"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"vigueur 10 jours après la publication de l'arrêté royal au Moniteur belge, avec effet rétroactif (jusqu'à"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"Cette fiche est régulièrement mise à jour. Il est recommandé aux travailleurs détachés et à leurs"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c1449039ae2819a1b117a7c8","quote":"Concertation sociale ne peut pas être rendu responsable pour d'éventuelles imperfections."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."}],"actor":{"text":"Employers of workers employed in Belgium in joint committee 124, including foreign employers posting workers to Belgium.","evidenceIds":["e1","e2","e4"]},"action":{"text":"According to the sheet, employers must pay at least the wages and apply the terms of employment fixed by the committee's CLAs to workers employed in Belgium, according to the position performed, and for posted workers these apply when the CLA has been declared generally binding by royal decree. Under the Act of 5 December 1968: a CLA concluded in the joint committee binds of itself the signatory organisations and the employers that are their members or signed it (art. 19); its clauses on individual relations between employer and worker also bind all other employers and workers within the joint committee's remit and the agreement's scope (art. 26), so an employer in the committee's remit that is not a member of a signatory organisation is bound by those clauses without a royal decree; and a CLA declared generally binding binds all employers and workers within the committee's remit and the agreement's scope (art. 31).","evidenceIds":["e1","e2","e4","e10","e11","e12"]},"conditions":[{"text":"Whether and when a CLA was declared binding can be checked in the Gazette or FOD WASO's CLA search; the sheet is updated regularly and posted workers and employers are advised to consult it throughout the posting. FOD WASO disclaims responsibility for possible imperfections in the sheet, so the sheet is a pointer to the CLA and decree, not a substitute for them.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Art. 26: the binding effect on employers and workers other than those of art. 19 does not arise where the individual employment contract contains a written clause contrary to the agreement. Art. 31 on a CLA declared generally binding contains no such reservation.","evidenceIds":["e13","e10"]}],"timing":[{"text":"Act of 5 December 1968: members of signatory organisations and signatory employers are bound from the CLA's entry into force (art. 19); the binding effect of art. 26 on all other employers in the committee's remit applies fifteen days after the notice in the Belgian Official Gazette under art. 25, first paragraph (subject, date, duration, scope and place of filing of the CLA). The notice dates of the PC 124 CLAs summarised in the sheet were not checked and are unknown here.","evidenceIds":["e11","e14","e15"]},{"text":"Art. 32 of the Act of 5 December 1968: the royal decree declaring a CLA generally binding takes effect from the date on which the CLA enters into force, but can never reach back more than one year before the decree's publication.","evidenceIds":["e8","e9"]},{"text":"Guidance wording only (FOD WASO sheet, not law): the sheet says the provisions enter into force 10 days after the royal decree's publication in the Belgian Official Gazette, with retroactive effect of up to one year before publication. Art. 32 of the archived Act contains no 10-day rule; the legal basis of the sheet's 10-day wording was not checked and it is not used as the effective date.","evidenceIds":["e3","e5"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The sheet also states that it meets the information requirements of Directive (EU) 2020/1057 for posting of road-transport drivers; that claim was not examined. The table of contents of the French version (passage p-42bfffb6c627a48ed5c92ca3) is navigation only and was not turned into claims.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-10: timing and title restated from art. 32 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-0bdd4ed71d11f396d4bbc92d); the sheet's '10 days after publication' wording is kept only as attributed guidance (AUTHORITY, GUIDANCE_AS_LAW).","LR5 improvement 2026-12-10: the sheet's disclaimer is a statement about the source's reliability, not an exception to the employer's obligation; moved from exceptions to the condition on consulting the sheet, and exceptions are now empty.","LR5 improvement 2026-12-10: action attributed to the sheet and completed with the binding basis in arts. 19 and 31 of the Act of 5 December 1968 (passages p-384076158ee5caffb9ca3388, p-577d811dd337a771f8867700). The Posting Act's own reference to generally binding CLAs was not re-read here.","LR5 improvement 2026-12-10: two independent reviews found that the record implied a PC 124 employer that is not a member of a signatory organisation is bound only after a declaration of general binding force. Art. 26 of the Act of 5 December 1968 (passage p-a697d61c3b1144682431b98f), with the art. 25 notice (p-7e368a41bca44b22b1a24544), was added to title, action, exceptions and timing. Not determined here: which clauses of each PC 124 CLA are clauses on individual relations in the sense of art. 26, whether art. 26 reaches an employer established abroad that posts workers (the sheet ties posted workers to general binding force; the Posting Act was not re-read), and how a written contrary clause relates to a generally binding CLA beyond the wording of arts. 26 and 31.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9

- inputSha256: `c3d922fd3c3a4f43d023a66bcfe4046765ee7134a9c4ffdc5b3ed686254a065c`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-75dc61cd48a8faeac3eb6436 (cited), pc124-cao-2014-06-12-travel-costs/p-1e3e1c4b4a839d5e46623338 (cited), pc124-cao-2014-06-12-travel-costs/p-6d16d0918e065840649fb6f5 (cited), pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (context), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (cited), pc124-cao-2014-06-12-travel-costs/p-f48a2d0387d149e449c02f16 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9","kind":"financial","title":"PC 124 travel costs 2014-2019: employer reimbursement based on rail tariffs plus mobility allowance; company vehicle and bicycle variants","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"le lieu de travail par leurs propres moyens sauf si"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"ment, calculé sur la base des tarifs des chemins de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"du remboursement des frais de déplacement tel que"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"que de l'indemnité de mobilité pour la totalité du"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-6d16d0918e065840649fb6f5","quote":"nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers and blue-collar workers travelling between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): workers travel by their own means unless the employer provides a vehicle; the employer must contribute through a reimbursement calculated on rail tariffs when the worker travels by own means, supplemented by a mobility allowance that is also due when travelling in an employer vehicle; with an employer vehicle the worker receives the reimbursement for the trip from home to the pick-up point agreed at company level and the mobility allowance for the whole trip; a cyclist receives a bicycle allowance instead of both.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e12","e13"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17"]}],"quantities":[{"text":"Bicycle allowance EUR 0.22 per kilometre actually travelled (2014 text).","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","The bicycle amount is in Art. 6 (p-f91e917284f34772f988015d), outside the assigned passages, cited as context. It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). That amendment does not touch art. 2 or art. 6 recorded here; it adapts the rail-tariff reimbursement scales.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the 2016 amendment named.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b

- inputSha256: `95dca6a8fe34f72dd7f4629ccd8ad4006e15b9cf7eb25a6d953390b704cdf39b`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (cited), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2021-12-16-risk-groups/p-231dfe8a48c62a2a560c95d4 (context), pc124-cao-2021-12-16-risk-groups/p-bce7ab4ee4b5f48ba717d3d0 (cited), pc124-cao-2021-12-16-risk-groups/p-790fd65d65861e4d6c11b67f (context), pc124-cao-2021-12-16-risk-groups/p-6b681dc62ee6d4de741d1815 (context), pc124-cao-2021-12-16-risk-groups/p-cdfa9a81c3ca9ce69f90e45b (cited), pc124-cao-2021-12-16-risk-groups/p-33516a311fb5fc5763025bcb (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-6fad9b5dc70a699a64b67a0b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b","kind":"reference","title":"PC 124 training CAO 2021 art. 14 (historical, 2021-2022): complementary premium after one year in a construction growth-path job (BIB) for a young person who received a premium under art. 13, governed by the risk-groups CAO of 16 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"Artikel 14. Na een jaar tewerkstelling in het kader"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"van de bouwingroeibaanregeling (BIB-regeling)"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"wordt ook een aanvullende premie toegekend aan"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"de jongere die een premie genoot overeenkomstig"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"artikel 13 van deze overeenkomst. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"bepalingen van Hoofdstuk 5 van de cao van 16"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"Artikel 28. Na een jaar tewerkstelling in de regeling"},{"id":"e9","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e10","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"gevolgd en met succes heeft voltooid, die door het"},{"id":"e11","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"2°) mag niet ouder zijn dan 26 jaar bij het sluiten van"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e17","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-a77e2baf103be1ce379f10a1","quote":"kent Constructiv een premie van 700 EUR toe aan de jongere"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."}],"actor":{"text":"Young person who received a premium under art. 13 (three-year alternating training).","evidenceIds":["e4","e5"]},"action":{"text":"Is also granted a complementary premium after one year of employment under the construction growth-path scheme (BIB).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The complementary premium itself is determined by chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups. Chapter 5 of that agreement (archived as pc124-cao-2021-12-16-risk-groups) provides in art. 28 that, after one year of employment in the BIB scheme, Constructiv grants EUR 700 to the young person who followed and successfully completed a recognised alternating training and was then hired on a BIB contract; under art. 13, 2°, the young BIB worker may not be older than 26 when the employment contract is concluded.","evidenceIds":["e6","e8","e9","e10","e11","e19"]}],"timing":[{"text":"After one year of employment in the BIB scheme; CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e1","e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e16","e17","e18","e23","e20","e21"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-c7256056988e0c8c23a7b7a4 and p-e091b962b8895edd79bb0faf (art. 14 continues on the latter, which the index labels 'Art. 13')).","The text limits the premium to young people who had a premium 'overeenkomstig artikel 13' (three-year training) and does not mention arts. 11 or 12; whether that is intended was not resolved. The amount and conditions are in chapter 5 of the risk-groups CAO of 16 December 2021 (169183/CO/124), now archived as pc124-cao-2021-12-16-risk-groups (deposited text, 1 January 2021 to 31 December 2022 under its art. 34, chapter 5 contracts keeping their effect; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search): EUR 700 after one year in the BIB scheme (art. 28), young workers at most 26 when the contract is concluded (art. 13). That art. 28 is the premium this art. 14 refers to is a reading of the two texts, not stated in either.","Paid within Constructiv's available resources (art. 15, same passage). No employer payroll item on the text.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","The Gazette annex of the risk-groups agreement (pc124-risk-groups-binding-royal-decree-2022-05-01) states the same EUR 700 premium after one year in the BIB scheme in art. 28.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The risk-groups timing entry now quotes art. 34 of that agreement (e23) and applies art. 32: in force 1 January 2021, generally binding from 20 September 2021 (Gazette of 20 September 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8b66ad3e-e77a-4eea-9afc-831601c0d947

- inputSha256: `a9ea0696b159b7ab0f102ab59f86a1d91e420bc4d18d5216ef9975db0fae0bbd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b66ad3e-e77a-4eea-9afc-831601c0d947","kind":"financial","title":"PC 124 travel-cost reimbursement scales A and B (historical: 2011 text and 2014 agreement, until 30 November 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"de terugbetaling van de reiskosten opgenomen in barema A. Dit"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"barema’s A en B aangepast. De nieuwe barema’s maken telkens het"},{"id":"e9","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e27","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers reimbursing commuting costs.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text from 1 January 2011, continued by art. 4 of the 2014 agreement until 30 November 2019): must reimburse weekly amounts from scale A (train, per ticket distance) or scale B (other own means, per actual total daily distance), adjusted at every rail tariff change.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For multimodal trips, train and other segments are calculated separately on scales A and B and added.","evidenceIds":["e4"]}],"exceptions":[{"text":"Bicycle (from 1 July 2014, art. 6 of agreement 123377/CO/124; kept from 1 December 2019 by art. 6 of agreement 156421/CO/124): a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5; the allowance amounts are outside this record.","evidenceIds":["e16","e17","e18","e19"]},{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site.","evidenceIds":["e20","e21","e22","e23","e24"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e28","e29","e14","e15","e30"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 4 of the 2014 agreement keeps scale A (train) and scale B (other own means), their adjustment at every rail tariff change and the separate calculation for combined means, and makes reimbursement due from the first kilometre; it no longer contains the flat EUR 0.25 rate for missing distances under 10 km. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e10","e11","e12","e13","e14","e15"]},{"text":"New scales A and B valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124, deposited text), adapted to the rail tariffs of 1 February 2016 under art. 4 of the 2014 agreement.","evidenceIds":["e9"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019. Its art. 4 keeps scales A and B from the first kilometre (current rule: lk-9747ec07-467f-4889-8ef5-66d5a5dcd787).","evidenceIds":["e25","e26","e27","e14","e15"]}],"quantities":[{"text":"Until 30 June 2014: missing distances under 10 km not in the scales: flat 0.25 EUR per weekly travelled km.","evidenceIds":["e5"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 4 of the PC 124 travel agreement of 30 September 2019 (scale A train, scale B other means, from the first kilometre): lk-9747ec07-467f-4889-8ef5-66d5a5dcd787; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-e50847e7-af5c-4a78-a322-36c3079f3d7c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 4 of the annexed text and the 2016 scales agreement (pc124-cao-2016-02-11-travel-baremas, deposited text; its binding decree is not archived) were quoted; the flat-rate quantity is now marked as applying until 30 June 2014. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: added two exceptions, quoted from the binding texts: the bicycle allowance that replaces the reimbursement and mobility allowance from 1 July 2014 (art. 6 of 123377, Gazette annex of 10 April 2015; kept by art. 6 of 156421, Gazette annex of the royal decree of 6 September 2020; art. 6 was later replaced by the agreement of 26 June 2023 with the CAO no. 164 rate, lk-1983b488-67dc-458e-af80-61a4e74a59df) and the under-10-km exemption of art. 30, § 3, of the 2011 text with its two exceptions (train; from 1 January 2012, travel from home to a mobile site at the employer's request with own means). Added timing entries for the end of the 2014 agreement on 30 November 2019 (art. 12, §§ 1-2, of 156421) and for the general binding effect of the 2011 text from 11 October 2011 (art. 32; Gazette of 11 October 2012); the title and action now mark the rule as historical.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8c17c6ec-6ecd-452f-be3b-7c299b071967

- inputSha256: `ca292a1520da35c63fda8d9e829a2434f402bf4064890698bccabf150c385d9a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (context), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (cited), fps-employment-posting-sheet-pc124-en/p-3a6513328c3023e00887e720 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-318f15c2c591bb2944aeaac9 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-95cd9b9b689649b799717308 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b10caa8321cf65c9dc05d677 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-c6c651850356167400f464b5 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f7faffa0818c72c16c5b05ed (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-0178bdc94528152dbf02c0da (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-3ec6d27e945fa42b04d9c14e (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-2aaae3f22063c3e25ab8f03e (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-54423ad7d0d7bd67227941da (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-8c17c6ec-6ecd-452f-be3b-7c299b071967","kind":"definition","title":"PC 124 category IA: above-average category I workers, diploma starters and recruits after IBO/FPI/PFI/IBU training; category II wage after 6 months and category IIA within 24 months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• the blue collar workers who begin their working life and who have obtained a construction"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"diploma at the end of their full time education. After 6 months their wage amounts minimum"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"to that of the category II. Within a period of maximum 24 months from the recruitment, they"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• The blue collar workers recruited after completion of an \"individuele beroepsopleiding\""},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"After six months their wage amounts minimum to that of the category II. Within a maximum period of"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"employer, the period of 24 months can be reduced."},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-95cd9b9b689649b799717308","quote":"22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-95cd9b9b689649b799717308","quote":"9 januari 2020, gesloten in het Paritair Comité voor het bouwbe-"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-c6c651850356167400f464b5","quote":"BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-0178bdc94528152dbf02c0da","quote":"3 maart 2020 onder het nummer 157427/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-f966896ab3450af27f52254d","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le\n1 september 2019."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-ba8afcf862e55dadc8dc80f5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-ba8afcf862e55dadc8dc80f5","quote":"33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e22","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e23","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"(PFI via FOREM). Na 6 maanden"},{"id":"e24","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e25","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."}],"actor":{"text":"Employer of a PC 124 manual worker in category IA.","evidenceIds":["e1"]},"action":{"text":"Category IA covers category I workers with more than average ability in the employer's opinion, starters with a construction diploma from full-time education, and workers recruited after an individual vocational training (IBO via VDAB, FPI via Bruxelles Formation, PFI via FOREM, IBU via ADG).","evidenceIds":["e1","e2","e5"]},"timing":[{"text":"Diploma starters and recruits after these trainings earn at least the category II wage after 6 months and move to category IIA within at most 24 months of recruitment with the same employer; the employer may shorten the 24 months.","evidenceIds":["e3","e4","e6","e7"]},{"text":"Art. 5 of agreement 123570/CO/124 (generally binding by the royal decree of 10 April 2015, from 1 July 2014) has the rule for diploma starters; its last indent, on workers recruited after an individual vocational training (IBO, FPIe, PFI, IBU), reads as replaced by art. 3 of agreement 157427/CO/124 of 9 January 2020, in force from 1 September 2019. That agreement was made generally binding by the royal decree of 22 June 2020 (Gazette of 3 August 2020). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 September 2019 is less than a year before 3 August 2020, so the replaced indent binds generally from 1 September 2019.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"History of the indent: it was first added to art. 5 by art. 3 of agreement 155214/CO/124 of 30 September 2019 (workers recruited after an IBO via VDAB, FPIe via Bruxelles Formation or PFI via FOREM, without IBU), in force from 1 September 2019 and made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020); under art. 32 of the Act of 5 December 1968 that binding force runs from 1 September 2019, less than a year before publication. Agreement 157427 then replaced the indent from the same date and added IBU via ADG.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Art. 5 was amended by CLAs 155214 and 157427 according to the sheet; check the current consolidated text.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decrees binding agreement 123570 (10 April 2015, pc124-worker-categories-cao-binding-2015-04-10) and the amending agreement 157427 (22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) are now archived and were read. They settle what the sheet only asserted: art. 5 gives diploma starters at least the category II wage after 6 months and category IIA within at most 24 months from recruitment with the same employer (the employer may shorten the 24 months), and art. 3 of 157427 gives the same rule to workers recruited after an IBO (VDAB), FPIe (Bruxelles Formation; the sheet says FPI), PFI (FOREM) or IBU (ADG), in force 1 September 2019 and generally binding from that date. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: the amendment of 30 September 2019 (155214), which first added this indent, and its binding decree (6 March 2020 according to the sheet) were not read here; amendments after 2022 were not searched for.","Update 2026-12-10: the royal decree of 6 March 2020 binding agreement 155214 is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, annex in Dutch and French) and was read. It settles the point left open on 9 December: art. 3 of 155214 added the indent on workers recruited after an IBO (VDAB), FPIe (Bruxelles Formation) or PFI (FOREM), with the category II wage after 6 months and category IIA within at most 24 months (same employer, shortening at the employer's discretion), in force 1 September 2019 and generally binding from that date; IBU (ADG) came only with 157427, which replaced the indent from the same date. A timing entry was added. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-b8ff7699fdc5c328b72e33e7) reads as here and also spells the Brussels route 'FPle'. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-94d596fb-056f-43bc-9cf3-7ff96b214452

- inputSha256: `58c045121543e223fb58d19d57bd8b572195fc538221f8dc946a17af7d342eec`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-b92962cd635dd71ede4cbcab (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc6d5b648a364277e62c2b3a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-travel-cao-binding-2015-04-10/p-fc7564fdbddba77a59f3f445 (context), pc124-travel-cao-binding-2015-04-10/p-da2947ab39f84a772225ea2c (cited), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-b51753c6cc02829dfb802ca4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-aa57b5f23eae2327da3cbbb4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2766dfe674011b9d151672db (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-94d596fb-056f-43bc-9cf3-7ff96b214452","kind":"obligation","title":"PC 124 written detail of daily kilometres and mobility allowance: quarterly under the 2011 text (historical, first quarter 2012 to 30 June 2014), monthly since July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting."},{"id":"e5","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te"},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"afgegeven worden voor juli 2014."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"collectief), worden ze herbevestigd of wordt er een nieuw akkoord"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"gesloten tegen 30 september 2014."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-aa57b5f23eae2327da3cbbb4","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (first quarter 2012 to 30 June 2014): had to state the mobility allowance on the pay slip and give each worker a quarterly written detail listing, per day, the actually travelled kilometres (by the employer's calculation method) and the amount granted. Since July 2014 the detail is monthly (see timing; current rule lk-c065dfa8-d7d3-4033-aba4-daff86430744).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The worker individually or the union delegation collectively can exempt the employer from the quarterly detail.","evidenceIds":["e4"]}],"timing":[{"text":"Until 30 June 2014: quarterly, delivered with the pay slip for the last month of the quarter; first for the first quarter of 2012.","evidenceIds":["e2","e3"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 9 of the 2014 agreement makes the written detail monthly, first for July 2014, delivered with the pay slip, with the same daily content and the same possibility of exemption by the worker or the union delegation; existing company-level agreements (individual or collective) had to be reconfirmed or replaced by a new agreement by 30 September 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2); its art. 9 keeps the monthly written detail. It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e16","e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Relevant to Flie's mileage and payroll export features but does not by itself define a file format; current form requirements not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The detail is now monthly, not quarterly: art. 9 of the PC 124 travel agreement of 30 September 2019, lk-c065dfa8-d7d3-4033-aba4-daff86430744 (the 2014-2019 monthly rule is lk-4cdca7b6-f3cc-464e-8882-cf817b56965f). Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 9 of the annexed text was quoted; the quarterly timing is now marked as applying until 30 June 2014. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: the title and action now mark the quarterly detail as the historical rule of the 2011 text (first quarter 2012 to 30 June 2014) and point to the monthly rule: 2014-2019 in lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, current (art. 9 of the agreement of 30 September 2019) in lk-c065dfa8-d7d3-4033-aba4-daff86430744. A timing entry quotes the end of the 2014 agreement on 30 November 2019 (art. 12, §§ 1-2, and art. 9 of 156421 in the Gazette annex of the royal decree of 6 September 2020), and the 2014 timing entry now records that existing company-level exemption agreements had to be reconfirmed or replaced by 30 September 2014 (art. 9 of 123377). The record is kept for history; it is not superseded because its successors state different rules.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-97bd6450-8ae7-420f-bd35-e9bff2754e74

- inputSha256: `27744d9b8a8d7e85a666bfe822ec01c79062ca2618c9b783463c34a3062213d0`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-1b64a89200ca7adeb71294a9 (context), pc124-cao-2014-06-12-worker-categories/p-29428bb129ef0b7681e39688 (cited), pc124-cao-2014-06-12-worker-categories/p-d88f10bd1a5b74549c3e4950 (context), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (cited), pc124-cao-2014-06-12-worker-categories/p-2141938c9f7229aa9628aa59 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97bd6450-8ae7-420f-bd35-e9bff2754e74","kind":"amendment","title":"PC 124 worker-categories CAO of 12 June 2014 replaced chapters 3, 4 and 9 of the 2011 agreement from 1 July 2014, restating category II A, IV and foreman rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"De bestuurders van motorvoertuigen met een nuttig"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"draagvermogen van 18 ton en meer worden gelijk-"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"stuurders van de andere vrachtwagens worden even-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"Chapters 3, 4 and 9 of the PC 124 CAO of 13 October 2011 on working conditions (worker categories, classification and foremen).","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on worker categories, which restates among others that drivers of commercial vehicles under 18 tonnes payload are category II A (subject to the 3-year experience rule for lorry drivers in art. 8, see exceptions), that operators of listed machines of at least 50 hp with at least two years' practice receive the category IV wage, and that a qualified foreman is entitled to at least 20% above the category IV wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"The category II A rule for drivers under 18 tonnes (art. 7, third paragraph) is limited by art. 8 (category III), last paragraph, of the same agreement, repeated in the generally binding annex of the royal decree of 10 April 2015: drivers of motor vehicles of 18 tonnes or more payload are assimilated to category III, and drivers of the other lorries ('andere vrachtwagens', that is lorries under 18 tonnes payload) are also assimilated to category III when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and, for the 2011 wording, in lk-e6c17041-c675-454d-a202-c4d5122f36b8. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]},{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"18 tonnes; 50 hp; two years' practice; at least +20%; 3 years' experience (lorry drivers under 18 tonnes assimilated to category III).","evidenceIds":["e4","e5","e6","e7","e18","e20"]}],"limitations":["Research package rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 3, 4 and 9 of the CAO of 13 October 2011. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","The restated rules match existing propositions lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 and lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 (2011 decree text), which should be read with this replacement; they are not duplicated. The one-year reduced practice period for trained operators is in the source but not analysed. Passage p-217e707b42c30b48cca0c5cc is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the point left open on 9 December is settled: the royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Belgian Official Gazette of 13 May 2020; passages p-ba8afcf862e55dadc8dc80f5 and p-97e942f67aa2d19acfc56197 read). Its annexed amendment only adds an indent to art. 5 (category I A, art. 3 of the amendment); like the amendments of 9 January 2020 and 20 January 2022 (art. 5, and art. 6 and new art. 11bis), it leaves arts. 7, 9, 13 and 15 recorded here unchanged. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: a full-context reviewer found that the restated category II A rule for drivers under 18 tonnes was given without the counter-rule in art. 8, last paragraph, of the same agreement (drivers of 18 tonnes or more payload, and drivers of other lorries with at least 3 years' experience, are assimilated to category III). An exception quoting the deposited text (p-816e27f930a336af4d77439a, p-7207cce3b408a1f752c3ca3c) and the binding annex of the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b) was added, the action now points to it and the 3-year figure is in the quantities, consistent with the 2011 counterpart lk-e6c17041-c675-454d-a202-c4d5122f36b8. The amendments of 2019, 2020 and 2022 leave art. 8 unchanged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1

- inputSha256: `115e9d90104ea766f8302c3a24412e22395f21add2b35366caf15254d3470660`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (cited), fps-employment-posting-sheet-pc124-fr/p-de44c6505a121e51502e2df0 (context), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (context), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (cited), unified-status-act-2013-12-26/p-cd367900023ca5b5fe4ebe1e (context), unified-status-act-2013-12-26/p-654313e464857f4a8a2e7f26 (context), unified-status-act-2013-12-26/p-bd45ff9525870db90fe97418 (cited), unified-status-act-2013-12-26/p-310075acd72bd755dcf9c7f6 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-946f52437c3b8bf22358db00 (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-ed895d3aa7c10f178f560e68 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-93f3b199ebb686bcf71e5522 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-c0d8cfbdc1b366bdf15f091f (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-bd9f5cb22e259ab03adecdc3 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-3fd745d2b4413e5fd7d7829b (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-d63419f2cb3a498264218d84 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-2e175a955f8d08087c488039 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-8fc179b92b0f2ce768c008cd (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-db978f72ddc1ffc78d53e1f1 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-1ed05876ecd27c77b29ae978 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-b1795aef548165053468b9ae (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-23a7bc427457fe23d6738c9b (cited), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (cited), fps-employment-posting-sheet-pc124-nl/p-214dfc248a27a1d65d432142 (context), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (context), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (cited), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), collective-agreements-act-1968/p-8b75a0431d13a6a55096730e (context), collective-agreements-act-1968/p-bc10252bc45e4d02fd929953 (cited), collective-agreements-act-1968/p-ddafc1f45f920c9184e1b48c (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1","kind":"obligation","title":"PC 124 (agreement 85650 of 13 September 2007): seniority under earlier fixed-term or replacement contracts with the same employer counts for the wage scale and, in the agreement's text, the notice period (for notices from 1 January 2014 the statutory notice rules of arts. 37/2-37/4 of the Employment Contracts Act govern; effect of the agreement on notice unknown); no new probationary period after such contracts of at least 6 months for the same job (only for contracts begun before 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"No new probationary period can be agreed upon if, after several fixed-term or replacement contracts"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 November 2007 for an indefinite period."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a870c1b45e7d3a0799c769cc","quote":"Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen."},{"id":"e8","sourceId":"unified-status-act-2013-12-26","passageId":"p-bd45ff9525870db90fe97418","quote":"Art. 28. Artikel 48 van dezelfde wet wordt opgeheven."},{"id":"e9","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e10","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-ed895d3aa7c10f178f560e68","quote":"van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers"},{"id":"e11","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-93f3b199ebb686bcf71e5522","quote":"Artikel 2. De anciënniteit van een arbeider die bij Article 2. L'ancienneté d'un ouvrier qui, à l'issue\neenzelfde werkgever, na afloop van een contract d'un contrat à durée déterminée ou d'un contrat de\nvan bepaalde duur of een vervangingsovereen- remplacement, est engagé chez le même\nkomst wordt aangeworven met een contract van employeur dans le cadre d'un contrat à durée\nonbepaalde duur, wordt mee in rekening genomen indéterminée, est prise en considération pour la\nvoor de vaststelling van het loonbarema en van de fixation du barème salarial et du délai de préavis.\nopzeggingstermijn."},{"id":"e12","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-c0d8cfbdc1b366bdf15f091f","quote":"Artikel 3. Er kan geen nieuwe proefperiode Article 3. Une nouvelle période d'essai ne peut\nworden overeengekomen indien een arbeider na être convenue, si à l'issue de plusieurs contrats à\nafloop van opeenvolgende contracten van durée déterminée ou de remplacement de 6 mois\nbepaalde duur of vervangingsovereenkomsten van au moins, un ouvrier est engagé pour la même\ntelkens minstens 6 maanden, voor dezelfde functie fonction avec un contrat à durée indéterminée.\nwordt aangeworven in een contract van\nonbepaalde duur."},{"id":"e13","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"treedt in werking op 1 november 2007. travail entre en vigueur le 1 er novembre 2007."},{"id":"e14","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,"},{"id":"e15","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La"},{"id":"e16","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"BELGISCH STAATSBLAD — 03.07.2008"},{"id":"e17","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-2e175a955f8d08087c488039","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf,"},{"id":"e20","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e21","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"1 november 2007."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"wordt mee in rekening genomen voor de vaststelling van het loon-"},{"id":"e25","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"barema en van de opzeggingstermijn."},{"id":"e26","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-db978f72ddc1ffc78d53e1f1","quote":"bepaalde duur of vervangingsovereenkomsten van telkens minstens"},{"id":"e27","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"ze te allen tijde kan worden aangepast aan bepalingen van andere in het"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"wordt mee in rekening genomen voor de vaststelling van het loonbarema."},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair"},{"id":"e32","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven"},{"id":"e34","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker"},{"id":"e36","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e37","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013"},{"id":"e38","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-bc10252bc45e4d02fd929953","quote":"1. strijdig zijn met de dwingende bepalingen van wetten, besluiten en in Belgi"},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"}],"actor":{"text":"Employer that hires a PC 124 manual worker on an open-ended contract after fixed-term or replacement contracts with the same employer.","evidenceIds":["e1","e4","e10","e11"]},"action":{"text":"Must take the earlier seniority into account for the wage scale. Art. 2 of the agreement also counts it for the notice period; for a notice given from 1 January 2014 that limb is not a validated current obligation, because the statute fixes the notice periods and the seniority they are based on and a joint-committee agreement cannot deviate from those periods (see the fourth timing entry).","evidenceIds":["e1","e4","e11","e24","e25","e28","e31","e33","e34"]},"conditions":[{"text":"No new probationary period may be agreed if, after several fixed-term or replacement contracts of at least 6 months, the worker is hired for the same job on an open-ended contract (art. 3 of the agreement). The Dutch text of the agreement (also in the Gazette annex) and the Dutch posting sheet are more precise than the French text and the English and French sheets: successive contracts ('opeenvolgende') of at least 6 months each ('telkens minstens 6 maanden').","evidenceIds":["e2","e5","e12","e26","e29"]}],"timing":[{"text":"CLA of 13 September 2007 (85650), in effect from 1 November 2007 for an indefinite period (art. 4 of the agreement; the deposited text adds that either party may terminate it with six months' notice; the Gazette annex instead says it may at any time be brought into line with other agreements of the joint committee).","evidenceIds":["e3","e13","e14","e15","e27"]},{"text":"Probation after 2013: the Act of 26 December 2013, in force 1 January 2014, repealed art. 48 of the Employment Contracts Act (art. 28) and lets probation clauses in contracts whose performance began before 1 January 2014 keep their effects until they expire, under the rules that applied until 31 December 2013 (art. 71). The ban on a new probationary period in this agreement therefore only has an object for clauses from before 2014.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Binding force: agreement 85650/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 November 2007, less than a year before 3 July 2008, so it binds all PC 124 employers and manual workers from 1 November 2007.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e30"]},{"text":"Notice period from 1 January 2014: art. 37/3 of the Employment Contracts Act (inserted by art. 4 of the Act of 26 December 2013, in force 1 January 2014) provides that no collective agreement concluded in a joint committee may deviate from the notice periods of art. 37/2. Art. 37/4 computes them on the seniority acquired when the notice starts, meaning the period of uninterrupted service with the same undertaking, plus, for notice by the employer, up to one year of earlier work as an agency worker with that employer as user. For contracts that began before 1 January 2014, the employer's notice is the sum of two parts (art. 67 of the Act of 26 December 2013): the first based on uninterrupted service acquired on 31 December 2013 and the statutory, regulatory and conventional rules applying on that date (art. 68), the second based on uninterrupted service from 1 January 2014 and only the statutory or regulatory rules applying when notice is given (art. 69). Clauses of a collective agreement contrary to mandatory statute are void (art. 9 of the Act of 5 December 1968), and mandatory statute ranks above a generally binding agreement (art. 51). On these texts the statutory seniority of art. 37/4 is the default for a notice given from 1 January 2014; whether art. 2 of 85650 can still add earlier, interrupted fixed-term or replacement periods (for the second part, or for a contract begun from 2014) is unknown, as is its effect on the first part under art. 68. Where the earlier contracts followed each other without interruption, the service may already be uninterrupted under art. 37/4; that depends on facts and case law not read here. The wage-scale limb is not affected by these articles.","evidenceIds":["e31","e32","e33","e34","e35","e36","e37","e38","e9","e40","e41","e11","e24","e25"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-a870c1b45e7d3a0799c769cc.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Probation clauses were abolished for contracts starting from 1 January 2014 by the Act of 26 December 2013 (see the update of 9 December 2026 below). FR p-a870c1b45e7d3a0799c769cc is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles the point this proposition left unverified: art. 28 repeals art. 48 of the Employment Contracts Act (marked as repealed from 1 January 2014 in the archived consolidated Act) and art. 41 repeals art. 67; art. 71 keeps only the probation clauses of contracts that started before 1 January 2014; arts. 13 and 18 to 20 replace 'during the probation period' by 'during the first six months' in other articles. What remains of probation in the Act is the first three working days of a student contract (art. 127 as replaced by art. 22) and the rule for temporary agency work (art. 74). So the probation sentence of the 2007 agreement has no practical effect for contracts started from 1 January 2014; the seniority sentence (wage scale and notice) is not affected. Still open: the text of agreement 85650 and its binding royal decree are not archived [the text is archived since the second update of 2026-12-09 below; the decree is not]; the wording of art. 48 before its repeal is not in the archive; how the agreement's seniority rule relates to art. 37/4 of the Employment Contracts Act (seniority for notice is the uninterrupted service with the same undertaking) was not analysed.","Update 2026-12-09 (second): the deposited text of the agreement of 13 September 2007 (pc124-cao-2007-09-13-fixed-term-replacement-contracts, registration 85650/CO/124, one page, Dutch and French in two columns) is now archived and was read in full (arts. 1 to 4). It settles that the sheets render the agreement correctly: art. 1 (employers and manual workers of the joint committee for construction), art. 2 (seniority counted for the wage scale and the notice period when the same employer hires the worker on an open-ended contract after a fixed-term or replacement contract), art. 3 (no new probationary period) and art. 4 (in force 1 November 2007, indefinite period, terminable with six months' notice). One nuance was added to the condition: the Dutch text of art. 3 requires successive contracts of at least 6 months each, where the French text and both sheets say 'several contracts of at least 6 months'. The quotes from the agreement are taken from a two-column extraction, so Dutch and French fragments alternate on each line; read the original PDF. Still open: the royal decree of 18 May 2008 declaring the agreement generally binding (Belgian Official Gazette of 3 July 2008, according to the FOD WASO search recorded in the source registry) is not in the copy and not archived; later amendments or termination of the agreement were not searched; the wording of art. 48 of the Employment Contracts Act before its repeal is not in the archive; the relation of art. 2 to art. 37/4 of the Employment Contracts Act was not analysed.","Update 2026-12-10: the royal decree of 18 May 2008 is now archived as pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 (Gazette of 3 July 2008, edition 4, Dutch and French in two columns) and was read. It settles the point left open on 9 December: agreement 85650 is generally binding, from 1 November 2007 under art. 32 (a timing entry was added); the annex has art. 2 with both the wage scale and the notice period ('van het loonbarema en van de opzeggingstermijn') and art. 3 with 'telkens minstens 6 maanden'. One difference with the deposited text: the annex's art. 4 does not have the six-month notice for termination but says the agreement may at any time be brought into line with other agreements of the committee; the timing entry now records both. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passages p-c3ae467862c992d21a3236fe and p-7887b7561a443442f336a316) is also archived: it follows the Dutch text in art. 3 ('telkens minstens 6 maanden'), but its art. 2 mentions only the wage scale ('loonbarema') and leaves out the notice period, which the English and French sheets and the binding annex include. The effective dates are this reader's application of art. 32, for the reviewer to confirm. Still open: later amendments or termination of the agreement were not searched; the relation of art. 2 to art. 37/4 of the Employment Contracts Act and to the PC 124 notice-period decrees (pc124-notice-periods-royal-decree-2012-12-10, archived on 10 December) was not analysed.","LR5 improvement 2026-12-11: currency of the notice-period limb. Arts. 37/3 and 37/4 of the Employment Contracts Act (employment-contracts-act-1978, passages p-1f301fb5cb41c4ecdc16a91e and p-48db36317e5d7756c02bcdec), arts. 67 to 69 of the Act of 26 December 2013 (p-121cac168b882ef0e255ed53, p-685c522352731d4143c80b7f, p-4d493570f69d3307b88bc988) and arts. 9 and 51 of the Act of 5 December 1968 were read and cited (fourth timing entry, unresolved reference). The title and action no longer present the notice-period limb, or the probation limb, as current rules for every contract: the wage-scale limb stands; for notices from 1 January 2014 the statutory seniority of art. 37/4 is the default and the agreement's effect on notice is unknown; the probation limb concerns only contracts begun before 2014. The record was not split (the reviewers allowed a title fix instead). Under D-047877e9 the question whether art. 2 of 85650 can still lengthen a notice may need one open-question register entry with both readings; this improvement did not edit the register. Flie must not compute a notice period from the agreement's seniority without the company administrator's own recorded value, and never as validated compliance. This supersedes the 'not analysed' notes on art. 37/4 in the updates above.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"unresolvedReferences":[{"type":"CONFLICTS_WITH","citation":"Employment Contracts Act of 3 July 1978, arts. 37/2 to 37/4 (notice periods, no deviation by joint-committee agreement, seniority as uninterrupted service), and arts. 67 to 69 of the Act of 26 December 2013 (notice for contracts begun before 2014)","sourceId":"employment-contracts-act-1978","evidenceIds":["e31","e33","e34","e36","e37","e38"],"note":"No proposition records arts. 37/2 to 37/4 yet. The notice-period limb of art. 2 of agreement 85650 may conflict with them for notices from 1 January 2014; the probation limb is bounded separately by art. 71 of the Act of 26 December 2013."}]}
```

## lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9

- inputSha256: `a8cb546633202327b6d715d470bcb6f59514dbdda7d6ae0d82b651938759ab9c`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (cited), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (cited), pc124-travel-cao-binding-2024-09-01/p-e05501551ca4f67864fda369 (context), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9","kind":"reference","title":"Royal decree of 1 September 2024 (Gazette 7 January 2025) declares generally binding the PC 124 CAO of 26 June 2023 (181686/CO/124) amending the 2019 travel-cost CAO; the agreement is in force from 1 September 2023, generally binding by the decree from 7 January 2024 (art. 32 of the Act of 5 December 1968)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e2","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)"},{"id":"e3","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e4","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-48f90d63dc4170dea69a6f19","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)"},{"id":"e5","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"te wijzigen."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c35d901a488c4c48d9861cb4","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"The King (royal decree of 1 September 2024, on the request of PC 124).","evidenceIds":["e1","e10"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 26 June 2023 whose purpose is to amend the travel-cost agreement of 30 September 2019 (156421/CO/124); its annex replaces the art. 5 § 4 table for workers travelling alone to the site in a company vehicle, replaces art. 6 (bicycle allowance at the CAO no. 164 rate) and replaces art. 10, first paragraph (mobility day from 30,000 km a year).","evidenceIds":["e1","e2","e3","e5","e6","e11","e12","e13","e14","e15"]},"timing":[{"text":"The annexed agreement (registered 21 August 2023) enters into force on 1 September 2023 with the same validity and notice terms as the 2019 agreement it amends.","evidenceIds":["e4","e7","e8"]},{"text":"Decree dated 1 September 2024; Official Gazette of 7 January 2025 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. The agreement entered into force on 1 September 2023 and the decree was published in the Gazette of 7 January 2025, more than one year later, so the general binding effect by this decree runs from 7 January 2024, not from 1 September 2023. From 1 September 2023 to 6 January 2024 the agreement bound the signatory organisations and the employers that are members of them (art. 19 of the Act); whether and from when it bound other PC 124 employers in that period under art. 26 of the Act depends on the date of the notice of deposit published under art. 25, which is not archived, so that position is unknown.","evidenceIds":["e7","e9","e16","e17","e18"]}],"limitations":["Research package rq-7b0817663e76b89ca8f6344850a5f8bf. Assigned passages cited here: p-e48e5738f9a37663b00c4bf9 (title and preamble), p-e2546be1be955c0f2a6e3c91 (art. 1), p-48f90d63dc4170dea69a6f19 (art. 2 and annex heading), p-f10d37be0057b8e753a4cd24 (annex art. 2) and p-ec08af7588c73f51f927e13e (annex art. 6); p-c35d901a488c4c48d9861cb4 (page footer) is context.","The substantive annex articles (art. 3 table, p-6891b8ffff0f71a68f016629; art. 4 bicycle allowance, p-c9161992e2d90cd627b15edb; art. 5 mobility day, p-764f2e088b03c8b93b717d9d) are already stated from the deposited CAO in existing propositions lk-626f9514-9255-4ffa-bcc1-726b7479ea6b (base amounts 0.1000-0.1261 EUR/km), lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle allowance) and lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day 30,000 km, then 28,500 km); the Gazette annex was compared and matches (including the first band '0 tot 59 km'), so they are not duplicated. The summary of the three amendments in the action is read from those annex passages.","Later amendment: the CAO of 5 February 2026 (198496/CO/124) amends arts. 6 and 10 again (bicycle EUR 0.32/km from 1 October 2026; 28,500 km from 1 January 2026) and, by its art. 3, adds a fourth paragraph to art. 1 of the 2019 agreement: trips to and from the places where scheduled winter trainings are given give rise to travel-cost reimbursement and mobility allowance (deposited text pc124-cao-2026-02-05-travel, p-5b1e1b74edfb9dc667719693; added LR5 2026-12-11); no royal decree making that agreement binding is archived.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 7 January 2024) [corrected LR5 2026-12-11].","The Gazette publication date is taken from the archived page footer, not from the decree text.","For Flie (E3 mileage), the amended company-vehicle table, bicycle allowance and mobility-day threshold apply to all PC 124 employers by this decree from 7 January 2024 (art. 32 of the Act of 5 December 1968); from 1 September 2023 to 6 January 2024 they bind the signatory organisations and their members, and whether they bind other PC 124 employers in that period is unknown (the art. 25 deposit notice is not archived) [corrected LR5 2026-12-11; earlier text: from 1 September 2023].","Correction of 10 December 2026: the annex changes named in the action (art. 3 replacing the art. 5 § 4 table, art. 4 replacing art. 6, art. 5 replacing art. 10, first paragraph) are now quoted from the Gazette annex (e11 to e15).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: a timing entry quoting art. 32 (collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d) and art. 19 (p-384076158ee5caffb9ca3388) of the Act of 5 December 1968 was added: published on 7 January 2025, the decree makes the agreement (in force 1 September 2023) generally binding from 7 January 2024 only. The 'For Flie' limitation that put general binding effect on 1 September 2023 and the sentence saying the binding date was not verified from the Act were corrected, and the double comma removed. The position of non-member employers from 1 September 2023 to 6 January 2024 under art. 26 (p-a697d61c3b1144682431b98f) depends on the unarchived art. 25 deposit notice and stays unknown. The art. 1 amendment by the 2026 agreement was named in the later-amendment limitation.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb

- inputSha256: `f876925b26d0d66e7ef46fdfa706cc0f76fbc197384fbbb5b3eb7c98ab2c129b`
- dependencyDigests: `{"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418": "1f3a5f0b9db5f7dfb8cfe363fd751c86b259d91ec888a644c223fd48d37e1606"}`
- passages: pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (cited), pc124-training-employment-cao-2021-12-16/p-5bc5e6b25743bc292b0ecbbd (cited), pc124-training-employment-cao-2021-12-16/p-41f65fa6c2ad6161b01f84e9 (context), pc124-training-employment-cao-2021-12-16/p-436a6ee16f19fa20da5f3962 (cited), pc124-training-employment-cao-2021-12-16/p-336b8199708dbdc48349beef (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-c7754e5361b5532951a674f4 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-69f436bbe25aeecbf21c0c09 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-254316d5fdce564a1df26aae (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-278a7df193c0d6addcdf4006 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eef5322448fea8fdd656ffb0 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-7ee4a4f90e19b2c537df2bdf (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a8fea41f2233beba1874d978 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-65527ee480f5a3420b856fc3 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b677c4ed960a3a0b4e91557e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6b394aea195c429377933a3d (cited), pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb","kind":"financial","title":"PC 124 training CAO 2021 art. 31 §§ 3-4 (historical, 2021-2022): for weekday training recognised for paid educational leave, Constructiv advances EUR 25 per hour and tops it up by the difference between the regional wage-cost intervention and EUR 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"toestaat om Constructiv aan te stellen om alle"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"kalenderjaar de minimumduur bereikt van de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"§ 4. Als de opleiding aanleiding geeft tot een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"tussenkomst van de bevoegde gewestelijke of"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"zover het niet om een bedrijfsinterne opleiding gaat,"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"aangevuld met een bijkomend bedrag dat"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"overeenstemt met het verschil tussen de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"het bedrag van € 15. Dit bijkomende bedrag wordt"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"uitbetaald aan de onderneming bij de definitieve"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"afrekening die plaatsvindt vóór het einde van het"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"kwartaal dat volgt op de periode bedoeld bij artikel"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"betalingen aan Constructiv verschuldigd zijn, met"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"weerverletzegels, worden uitgesloten uit de"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof"},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren."},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-eef5322448fea8fdd656ffb0","quote":"Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt"},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a8fea41f2233beba1874d978","quote":"kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald"},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b677c4ed960a3a0b4e91557e","quote":"In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-6b394aea195c429377933a3d","quote":"heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van \"terugbetaling-indeplaatsstelling\""},{"id":"e30","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-278a7df193c0d6addcdf4006","quote":"Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven"},{"id":"e31","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e32","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"}],"actor":{"text":"PC 124 undertaking whose workers follow weekday training recognised by Constructiv for paid educational leave (Recovery Act of 22 January 1985, chapter 4 section 6).","evidenceIds":["e1","e4"]},"action":{"text":"Receives from Constructiv an advance of EUR 25 per hour of training actually followed and, where a regional or community authority intervenes in the wage costs, an additional amount equal to the difference between that regional intervention and EUR 15.","evidenceIds":["e2","e5","e6","e8","e9","e10"]},"conditions":[{"text":"Art. 31 § 3 (context): the hours followed per worker in the year 1 September-31 August reach the minimum duration of trainings recognised for paid educational leave, and the regional rules applicable to the establishment unit allow the undertaking to mandate Constructiv for the full administrative and financial follow-up (sector 'reimbursement-subrogation' system).","evidenceIds":["e4","e3","e24","e25"]},{"text":"The top-up applies only if the training is not an in-company training.","evidenceIds":["e7"]},{"text":"Art. 32 §§ 1 and 3 (cumulative eligibility condition for all sector support under arts. 30 and 31, recorded separately as lk-2d23fe78-1ae2-4d27-b4f4-3738baead418): the training is organised by a training centre with structural sector recognition under one of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie, FEMA), or by another centre that has or has obtained a recognition granted by Constructiv.","evidenceIds":["e26","e27"]},{"text":"Art. 31 §§ 6-7 (context): where the regional rules allow the sector 'reimbursement-subrogation' system, the employer may choose either to send its reimbursement claim directly to the competent regional administration or to use the sector system; whatever the choice under §§ 5 and 6, the undertaking may mandate Constructiv for the full administrative and financial follow-up of its dossier. The text does not say expressly whether the Constructiv advance is paid when the employer chooses the direct regional route, nor how a § 7 mandate relates to the advance where the sector system cannot be applied (§ 5); not resolved.","evidenceIds":["e29","e30"]}],"exceptions":[{"text":"Art. 31 § 2 (context): employers that still owe Constructiv payments, including for the fidelity and bad-weather stamps, are excluded from the sector system until they have regularised.","evidenceIds":["e14","e15"]},{"text":"Art. 31 § 5 (context): where the sector 'reimbursement-subrogation' system cannot be applied, the employer sends its reimbursement claim to the competent regional administration and no intervention is borne by Constructiv (no advance and no top-up).","evidenceIds":["e28"]},{"text":"Art. 55 § 3 (context, recorded as lk-72b6266c-dd27-41f2-ab5f-db19907c521e): the advantages of arts. 30 and 31 may not be cumulated with the premiums set by the collective agreement referred to in art. 55 § 1.","evidenceIds":["e31","e32"]}],"timing":[{"text":"The additional amount is paid at the final settlement before the end of the quarter following the period referred to in art. 30 § 2 (the 1 September-31 August year).","evidenceIds":["e11","e12","e13"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Advance EUR 25 per hour actually followed; top-up = difference between the regional intervention and EUR 15.","evidenceIds":["e2","e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-436a6ee16f19fa20da5f3962, which the index labels 'Art. 23 § 4'; it is art. 31 § 4 (its § 3 reference and the reference to art. 30 § 2 confirm the numbering). Art. 31 §§ 1-3 (p-d34e974b62911e2f818487f1, p-e6a9334d45901d53efca8c5e, p-5bc5e6b25743bc292b0ecbbd) are context).","The opening words of art. 31 § 3 are lost in the deposited PDF's text layer (page 11, garbled bottom line); the Dutch Gazette annex 1 of the royal decree of 7 October 2022 gives § 3 in full and confirms the reading (p-69f436bbe25aeecbf21c0c09) [updated LR5 2026-12-11; earlier text: reconstructed from the surviving lines]. The text does not say in which direction the 'difference' is calculated if the regional intervention exceeds EUR 15; the arithmetic was not resolved.","Paid educational leave has since been regionalised (for example Flemish training leave); the regional rules and amounts were not read. Training hours themselves are paid as normal wage by the employer (art. 29, context).","For Flie: concerns company reimbursements, not worker pay; recorded for training-cost history only.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e21, e22, e23): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00). Art. 31, § 3 is now also quoted from the Dutch Gazette annex 1 (e24, e25), which gives the paragraph in full and confirms the reading reconstructed from the deposited PDF; the reconstruction caveat was updated.","Negative scenario: training given by a centre that is neither structurally recognised under a listed partner nor recognised by Constructiv (art. 32 §§ 1 and 3) gives no advance and no top-up; an in-company training can give the advance but not the top-up (§ 4); where the regional rules do not allow the subrogation system, Constructiv pays nothing (§ 5).","LR5 improvement 2026-12-11: added the cumulative eligibility condition of art. 32 §§ 1 and 3 (training by a structurally recognised centre of the listed partners or a Constructiv-recognised centre; e26, e27) with a DEPENDS_ON edge to lk-2d23fe78-1ae2-4d27-b4f4-3738baead418; added art. 31 § 5 (no Constructiv intervention where the subrogation system cannot apply; e28), § 6 (employer's choice of the direct regional route; e29), § 7 (e30) and the art. 55 § 3 non-cumulation rule (lk-72b6266c-dd27-41f2-ab5f-db19907c521e; e31, e32), quoted from the Dutch Gazette annex 1 and the deposited text.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968, pc124-training-cao-2021-binding-royal-decree-2022-10-07 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","evidenceIds":["e26","e27"],"note":"Art. 32 § 1 makes eligibility for the sector support of arts. 30 and 31 (including this advance and top-up) conditional on the training being organised by a structurally recognised centre of the listed partners; § 3 extends it to centres recognised by Constructiv. The target records that condition."}]}
```

## lk-a781b8a8-0acb-4a8c-8d11-03890337b73b

- inputSha256: `5b4d042ceca416f5e93362845d35b4e9e6efcf7535db67ce444c9a2daaa50d08`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (context), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (cited), fps-employment-posting-sheet-pc124-en/p-a8658bb3b52b325ce5f9e703 (cited), fps-employment-posting-sheet-pc124-en/p-3efeb48d26eea251dd724289 (cited), fps-employment-posting-sheet-pc124-en/p-ba26a39cd2bad151751ca144 (cited), fps-employment-posting-sheet-pc124-en/p-26408cc76ead80c6c0ca28d1 (context), fps-employment-posting-sheet-pc124-fr/p-54741bc3473ecff206aaf3a2 (context), fps-employment-posting-sheet-pc124-fr/p-ce7cd897d75a9acef860a983 (cited), fps-employment-posting-sheet-pc124-fr/p-d6131614100eced0f8c37f81 (cited), fps-employment-posting-sheet-pc124-fr/p-603d29b491623098dd2334a8 (cited), fps-employment-posting-sheet-pc124-fr/p-deae41a2d0d4ff9a29aada56 (cited), fps-employment-posting-sheet-pc124-fr/p-4d789a9db4cc7ab79bd51a0e (context), fps-employment-posting-sheet-pc124-nl/p-efbf655ea85b73a369b7dbd2 (context), fps-employment-posting-sheet-pc124-nl/p-0865510d3a91bc31d6fbe19a (cited), fps-employment-posting-sheet-pc124-nl/p-131ff526bc2f37fdd94c22c3 (cited), pc124-cao-2011-10-13-conditions/p-260fefe7b37975f05dfcb867 (context), pc124-cao-2011-10-13-conditions/p-dbdbf67a4dc461a13f79b000 (cited), pc124-cao-2011-10-13-conditions/p-5e7c493c57440a8a6299238d (context), fps-employment-posting-sheet-pc124-nl/p-13a197a1644c7280389ed4e3 (cited), fps-employment-posting-sheet-pc124-nl/p-73664ef86c0f47714baa8148 (context), pc124-cao-2011-10-13-conditions/p-e52c3f4d3317dfed09b0e9f1 (cited), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (cited), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a781b8a8-0acb-4a8c-8d11-03890337b73b","kind":"financial","title":"PC 124 wage allowances for work at height or in tense circumstances (10% to 100%), only for the hours actually spent on that work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"These wage allowances are consequently only payable for the period during which the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Painting metal skeletons and pylons at a height of min of 15 meters: 10%"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Demolition work to unstable buildings: 25%"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"because of danger and work in the hot zones of nuclear power plants: 25%"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"allowance should never be inferior to 15%. In the absence of a local agreement on the interpretation"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Building of factory chimneys: 40%"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Repairs of factory chimneys: 50%"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"• Positioning, removing and maintaining tower roosters: 100%"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"The height is always calculated off the foundation plate."},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"o 80 meters and higher: 40%"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"o more than 15 meters in space: 25%"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"The wage allowances for erecting and dismantling of scaffolding at an altitude of over 15 meters in"},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"The indicated rates should be calculated on the basis of the arranged wage and need to be paid only"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ce7cd897d75a9acef860a983","quote":"En conséquence, ces suppléments de salaires sont uniquement dus pour le temps pendant lequel les"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d6131614100eced0f8c37f81","quote":"• Travaux de démolition des immeubles dont la stabilité est compromise : 25%"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"Les pourcentages indiqués doivent être calculés sur le salaire conventionnel et ne doivent être payés"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ce7cd897d75a9acef860a983","quote":"• Travail à la toupie : 15%"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Work on the top machine: 15%"},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-0865510d3a91bc31d6fbe19a","quote":"Het werk aan de topmachine: 15%"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Het werk aan de topmachine 15 Travail à la toupie 15"},{"id":"e23","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Working in galleries: at boring work until the completion of the provisional lighting and"},{"id":"e24","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Activities carried out with \"rock combers\" as from a height of 15 meters in space: 25%"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"This wage allowance is allocated to the blue collar workers who specialize in the construction of"},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"factory chimneys with exception of those workers who are employed on the ground."},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Repairs performed to the coating of spires and dome roofs: 50%"},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Renewal of roof coverings of spires and domes roofs, when the cornices are missing: 50%"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"This wage allowance is allocated to the blue collar workers who specialize in restoring factory"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"chimneys with the exception of those workers who are employed on the ground."},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d6131614100eced0f8c37f81","quote":"Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la construction de cheminées"},{"id":"e33","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-603d29b491623098dd2334a8","quote":"Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la réparation de cheminées"},{"id":"e34","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-131ff526bc2f37fdd94c22c3","quote":"fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn."},{"id":"e35","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-13a197a1644c7280389ed4e3","quote":"Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van"},{"id":"e36","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"dont la spécialité est la construction de cheminées"},{"id":"e37","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"dont la spécialité est la réparation de cheminées"},{"id":"e38","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"• Plastering work: working on cornices, on suspended ladders, suspended gangways,"},{"id":"e39","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"• For painters: work to cornices using hooked ladders, called \"cornice ladders\" whereby the"},{"id":"e40","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"cornices are at least 15 meters above the ground: 10%"},{"id":"e41","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"• Plumbers-zinc processors: working on cornices in space at an altitude of over 15 meters"},{"id":"e42","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"insofar the blue collar workers are working from suspended ladders, suspended gangways,"},{"id":"e43","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"Activities in the cornices are excluded."},{"id":"e44","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"• Métier de plafonnage: travail aux corniches, sur échelles, passerelles, ponts et échafaudages"},{"id":"e45","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"corniche se trouvant à minimum 15 mètres du sol : 10%"},{"id":"e46","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"• Plombiers-zingueurs seulement : travaux aux corniches au-dessus du vide et à plus de 15"},{"id":"e47","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Pour le métier de plafonnage seulement: travail aux"},{"id":"e48","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Pour les plombiers-zingueurs seulement: travaux aux"},{"id":"e49","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Building and restoring of spires: 25%"},{"id":"e50","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• New roof coverings of spires and dome roofs: 25%"},{"id":"e51","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"• Positioning, and repairing of roofing coverings on rolling windows: 100%"},{"id":"e52","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of"},{"id":"e53","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Working with continuously sliding formwork at a height of less than 25 meters: 10%"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e61","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e62","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25"},{"id":"e69","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-"},{"id":"e70","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50"},{"id":"e71","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,"},{"id":"e72","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50"},{"id":"e73","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"The allowance of 25% should be regarded as a maximum."},{"id":"e74","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,"},{"id":"e75","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de"},{"id":"e76","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in"},{"id":"e77","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten."}],"actor":{"text":"Employer of PC 124 manual workers performing the listed tasks.","evidenceIds":["e1","e16"]},"action":{"text":"Must pay a wage allowance, as a percentage of the agreed (conventional) wage, only to the workers doing the listed work and only for the hours spent on it.","evidenceIds":["e2","e15","e16","e18"]},"conditions":[{"text":"Listed tasks and rates (the allowance is due only for this work): repairing slate or tile roofs at 20 m or more when the cornices are missing, painting metal structures and pylons at 15 m or more, continuously sliding formwork below 25 m, sewer and other pipe work in narrow trenches at least 1.70 m deep, boring work in galleries until the provisional lighting and ventilation are complete and safety is ensured, operators of rock-rip machines in difficult circumstances (10%); spindle-moulder ('top machine') work (15%); new roof coverings of spires and domes, building and restoring spires, demolition of unstable buildings, work in operating petroleum refineries and nuclear hot zones, 'rock combers' from 15 m in space (25%); repairs to the coating of spires and domes and renewal of their roof coverings when the cornices are missing (50%); tower roosters and roof coverings on rolling windows (100%); cooling towers in monolithic concrete and structural work directly in space at altitude (10% at 25-40 m up to 40% at 80 m or more; for cooling towers the height is measured from the foundation plate); erecting and dismantling scaffolding more than 10 m in space (10%) or more than 15 m (25%).","evidenceIds":["e3","e4","e5","e6","e10","e11","e12","e13","e17","e19","e20","e21","e22","e23","e24","e25","e28","e29","e49","e50","e51","e52","e53","e63","e64","e65","e66","e67","e68","e69","e70","e71","e72"]},{"text":"Factory chimneys: building 40%, repairs 50%; these allowances go only to workers specialised in building or repairing factory chimneys, not to workers employed on the ground.","evidenceIds":["e8","e9","e26","e27","e30","e31","e32","e33","e34","e35","e36","e37"]},{"text":"Plastering trade only: work at gutters ('dakgoten'; French text and sheet: 'corniches', 'cornices') from suspended ladders, gangways, bridges or scaffolding (10%).","evidenceIds":["e38","e44","e47","e74"]},{"text":"Painters: work at gutters ('dakgoten'; French text and sheet: 'corniches', 'cornices') using hooked 'gutter ladders' ('dakgootladder'; sheet: 'cornice ladders'), the gutter being at least 15 m above the ground (10%).","evidenceIds":["e39","e40","e45","e75"]},{"text":"Plumbers-zinc workers only: work at gutters ('dakgoten'; French text and sheet: 'corniches', 'cornices') over the void at more than 15 m, only while working from suspended ladders, gangways, bridges or scaffolding (10%).","evidenceIds":["e41","e42","e46","e48","e76"]}],"exceptions":[{"text":"The refinery/nuclear allowance of 25% should be regarded as a maximum, as the parties request, and is never less than 15%; possible interpretations are examined jointly by the local worker and employer organisations, and failing a local agreement the normal conciliation proceedings apply at the request of the most diligent party.","evidenceIds":["e6","e7","e73"]},{"text":"The allowances for erecting and dismantling scaffolding more than 15 m in space and for gutter work from suspended equipment do not apply to work by roofers; work inside the gutters ('in de dakgoten'; French 'dans les corniches') is excluded.","evidenceIds":["e14","e43","e77"]}],"timing":[{"text":"The posting sheet places this list under the agreement of 12 June 2014 (123049/CO/124). The binding text confirms it: art. 8 of that agreement puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the agreement of 13 October 2011, whose art. 22 carried the same list before; art. 2 of the 2014 agreement has the same items, rates and conditions. The agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e54","e55","e56","e57","e58","e59","e60","e61","e62"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Special-work allowances CLA of 13 October 2011 (106851) and the later CLA of 12 June 2014 (123049) as summarised on the sheet (the sheet places a validity line \"1 July 2014\" at the end of the section).","EN \"Work on the top machine\" corresponds to FR \"Travail à la toupie\" (spindle moulder) and NL \"Het werk aan de topmachine\"; see the update of 10 December 2026. The list is summarised: read the full passages (EN p-ab2d696b6c32661e6a9302ee, p-a8658bb3b52b325ce5f9e703, p-3efeb48d26eea251dd724289, p-ba26a39cd2bad151751ca144; FR p-ce7cd897d75a9acef860a983, p-d6131614100eced0f8c37f81, p-deae41a2d0d4ff9a29aada56) before mapping any task.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","[Statements that agreement 123049/CO/124 is not archived or was not read are superseded by the LR5 improvement of 2026-12-11 (second); the rest stands.] Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-0865510d3a91bc31d6fbe19a) is now archived and was read. It says 'Het werk aan de topmachine: 15%', so the English 'top machine' renders the Dutch word literally and is not a separate machine; the bilingual deposited agreement of 13 October 2011 (pc124-cao-2011-10-13-conditions, passage p-dbdbf67a4dc461a13f79b000) pairs 'Het werk aan de topmachine 15' with 'Travail à la toupie 15', which settles that both mean work on the spindle moulder. The earlier wording 'a translation issue; the FR term is more precise' was replaced. The other items and percentages read the same in Dutch. Still open: the sheet places this list under the agreement of 12 June 2014 (123049), which was not read in this update.","[Statements that agreement 123049/CO/124 is not archived or was not read are superseded by the LR5 improvement of 2026-12-11 (second); the rest stands.] LR5 improvement 2026-12-11: the per-item eligibility conditions were restored after two independent reviews (package lp-f81bf31a3c3471a1617eaa29): the factory-chimney allowances go only to specialised workers, not to those on the ground; the former summary 'plastering, painting and plumbing at cornices on suspended equipment (10%)' misstated the painters' rule (hooked cornice ladders, cornice at least 15 m above ground) and the plumbers' rule (over 15 m, suspended equipment only), so each is now a separate condition; the omitted items (galleries, rock-rip machines, rock combers, spire and dome coatings and roof coverings) are added. The conditions are read from the sheet (EN, FR, NL) and the deposited CLA of 13 October 2011 (106851, pc124-cao-2011-10-13-conditions), which has the same items. The sheet places the list under the CLA of 12 June 2014 (123049), which is not archived: whether 123049 words these items and conditions the same is unknown. The rule on combining allowances (sheet art. 4: not within the same section, never above 50% of the normal wage) is not part of this record.","LR5 improvement 2026-12-11: (second) agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Gazette of 6 May 2015, second edition) are now archived and were read. Art. 2 of the agreement has every item, rate and condition recorded here, as the sheet summarises them, and art. 8 puts it in force on 1 July 2014 for an indefinite period, replacing chapter X of the 2011 agreement; a timing entry and legalValidity (from 1 July 2014, open-ended; schema 1.2.0) were added. Binding quotations were added only for the rows no other record quotes from the 2014 text (slate or tile roofs, metal structures and pylons, sliding formwork, new spire and dome coverings, spire and dome coating repairs and roof renewal); the binding 2014 wording of the other rows is quoted in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490 and lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09 and of the general rules (time only, conventional wage) in lk-ee114bef-2619-46df-b06d-c72364bead7c, and is not repeated. The refinery/nuclear exception said the 25% 'is a maximum'; the binding text only asks that it be regarded as a maximum ('Gevraagd wordt'), as the sheet says, and leaves interpretation to the local organisations, so the exception now says that. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): 'cornice' rendered two different Dutch terms. The binding Dutch text of art. 2 of agreement 123049/CO/124 says 'kroonlijsten' (cornices) for slate or tile roofs and spire and dome coverings 'wanneer er kroonlijsten ontbreken', but 'dakgoten' (gutters) for the plasterers', painters' and plumbers-zinc workers' rows and the exclusion 'Werken in de dakgoten zijn uitgesloten'; the French text and the sheet use 'corniche(s)' / 'cornices' for both. The three trade rows and the exclusion now say 'gutters', with binding quotations, as lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09 does; 'cornices' is kept only for 'kroonlijsten'.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): unresolved related instrument. The posting sheet (guidance, section 2.2.9, passages p-fa9b2c03d4f202f9baf36b5f, p-e2eec1abb943ba98d0b5dc51, p-978a8636a5bbd65fa3ba785a and p-c4d553fb5bbca9df40fa5cb1) lists a separate PC 124 agreement of 10 May 1990 (25432, amended by agreement 59961) granting an indexed hourly wage supplement for work within the confines of petrochemical installations in operation, recorded from the sheet in lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16. That agreement is not archived and was not read; whether it and the 25% refinery supplement recorded here can both be due for the same work is unknown.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e59","e54","e57","e61","e62"],"note":"Entry into force of agreement 123049/CO/124 (art. 8), the agreement the sheet summarises; the same list was art. 22 of the agreement of 13 October 2011 from 1 January 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period (art. 8); no amending or replacing agreement found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"The sheet summarises art. 2 of agreement 123049/CO/124, in force from 1 July 2014 and generally binding by the royal decree of 10 April 2015; the binding text was read and agrees with the record as corrected."}}
```

## lk-a82a0bfb-4ea3-432e-b293-e200488e98bd

- inputSha256: `5eb707150d5f46852162e32bffb40b153acb4799ce57cfa0d1b476b6968df0c0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-cebd4326e27a88f31b4785d2 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a82a0bfb-4ea3-432e-b293-e200488e98bd","kind":"financial","title":"PC 124 board and lodging allowance amounts and quarterly indexation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- huisvestingsvergoeding : 11,71 EUR;"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- kostvergoeding : 24,21 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen. De nieuwe bedragen van de vergoedingen zijn gelijk aan de basisbedragen vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- het aanvangsindexcijfer : 114,48."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- het nieuwe indexcijfer : het gemiddelde van de indexcijfers van de consumptieprijzen voor de eerste 2 maanden van het kwartaal voorgaand aan het kwartaal waarin de aanpassing gebeurt;"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"De vergoedingen geldig vanaf 1 januari 2011 bedragen :"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"De vergoedingen geldig vanaf 1 juli 2014 bedragen :"},{"id":"e10","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e11","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"″het aanvangsindexcijfer″ : 100,355."},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3a91be3ac39eb5894fabed00","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestings-"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3a91be3ac39eb5894fabed00","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-cebd4326e27a88f31b4785d2","quote":"Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar"},{"id":"e26","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers paying the per-working-day allowance instead of providing board and lodging (Art. 31-32).","evidenceIds":["e1","e2"]},"action":{"text":"Pay a lodging allowance and a board allowance per working day, indexed quarterly.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies where the worker is employed on a worksite so far from his home that he cannot return home daily, so that the employer must provide proper board and lodging, and the employer chooses to discharge that duty by paying the per-working-day allowances instead (2011 arts. 31-32; arts. 4-5 of agreement 123026/CO/124 from 1 July 2014).","evidenceIds":["e23","e24","e25","e26"]},{"text":"Until 30 June 2014: new amount = base amount (1 January 2011) x new index / starting index 114.48; the new index is the average consumer price index of the first two months of the preceding quarter.","evidenceIds":["e3","e4","e5"]},{"text":"Amounts are only adjusted when indexation changes them by at least 0.02 EUR (lodging) or 0.05 EUR (board).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Base amounts valid from 1 January 2011; adjusted at the start of each quarter. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e3","e8","e28","e27","e29","e21","e22"]},{"text":"Arts. 31-32 of the agreement of 13 October 2011 (chapter XVI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 5 of the 2014 agreement sets new base amounts valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e16","e17","e18","e19","e20","e21","e22"]}],"quantities":[{"text":"Until 30 June 2014: lodging allowance 11.71 EUR and board allowance 24.21 EUR per working day (1 January 2011 base).","evidenceIds":["e1","e2"]},{"text":"From 1 July 2014 (art. 5 of agreement 123026/CO/124, generally binding): lodging allowance 12.47 EUR and board allowance 26.11 EUR per working day as base amounts, adjusted at the start of each quarter to the consumer price index on starting index 100.355, with the same method (average index of the first two months of the preceding quarter) and the same 0.02 EUR (lodging) and 0.05 EUR (board) adjustment steps.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVI (arts. 31-32) and its 2011 amounts were replaced from 1 July 2014 by art. 5 of agreement 123026/CO/124 (see timing and the 2014 quantities).","The 2011 amounts are historical; the 2014 base amounts are indexed quarterly, so neither is a current rate. The indexed amounts for a given quarter were not computed from index figures here; the October 2026 amounts (EUR 16.95 and EUR 35.48) come only from the FPS Employment posting sheet (guidance).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","[Superseded by the LR5 improvement of 2026-12-11 (re-review): 'probably historical; do not use as the current rule' no longer holds, since the record now carries the current base amounts of art. 5 of agreement 123026/CO/124 from 1 July 2014 (see legalValidity and lifecycle); text kept for history.] Follow-up 2026-12-09: probably historical; do not use as the current rule. The FPS Employment posting sheet for PC 124 (guidance, EN and FR, latest modification 13/10/2026, passages p-c4d553fb5bbca9df40fa5cb1, p-39503ec3858501d21cafc093, p-c159ab0b42f9f54164fee580; FR p-ac99cfdccdfe9ea8d0499e3b, p-1eff2d88249700b155883a44) gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124), in force 1 July 2014 for an indefinite period, made binding, according to the sheet, by royal decree of 21 April 2015 (Gazette 8 May 2015). [Corrected 2026-12-10: the agreement and its binding decree are now archived; it replaced chapter XVI, and the decree is of 10 April 2015, Gazette 29 April 2015.] The current rule as the sheet gives it is lk-d942da52-c3f2-494c-b5a4-cb5241019c29 (guidance); for posted workers see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48. As summarised by the sheet, the 2014 agreement sets new base amounts from 1 July 2014 (EUR 12.47 lodging, EUR 26.11 board, starting index 100.355, indexed quarterly; EUR 16.95 and EUR 35.48 in October 2026), replacing the 2011 amounts and index 114.48.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Board and lodging is chapter 16 (arts. 31-32), not chapter 14 as the follow-up above says. Art. 5 of the 2014 agreement sets new base amounts from 1 July 2014 (EUR 12.47 lodging, EUR 26.11 board, starting index 100.355) with the same quarterly indexation and the same EUR 0.02 and EUR 0.05 steps, so the 2011 amounts and index recorded here are history from 1 July 2014; its binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, together with a quantities entry for the 2014 base amounts, index and steps quoted from the Gazette; the 2011 condition and amounts are now marked as applying until 30 June 2014. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: a condition now states the trigger of the underlying duty (worksite too far from home to return daily, 2011 art. 31 and 2014 art. 4) and that paying the allowances is the employer's option to discharge the board-and-lodging duty (2011 art. 32 and 2014 art. 5, 'kan zich ... kwijten'), with quotations from both texts.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): legalValidity and lifecycle added (schema 1.2.0). The rule recorded as current is art. 5 of agreement 123026/CO/124: in force from 1 July 2014 (art. 8), concluded for an indefinite period, generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), so from 1 July 2014 under art. 32 of the Act of 5 December 1968 (this reader's application); the 2011 amounts are history until 30 June 2014. The only later amendment of agreement 123026 seen in the archive (155211/CO/124 of 30 September 2019) adds chapter Vbis and does not change arts. 4-5; amendments after 2019 were not searched. The posting sheet's different decree and Gazette dates (21 April 2015, Gazette 8 May 2015) are recorded once as row 59 of the open-question register entry Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (documentation only); the binding text governs.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e9","e19","e16","e17","e21","e22","e28","e27","e29"],"note":"Entry into force of art. 5 of agreement 123026/CO/124 (art. 8), which sets the current base amounts; generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), effective from 1 July 2014 under art. 32 of the Act of 5 December 1968 (this reader's application). The 2011 amounts of arts. 31-32 of the agreement of 13 October 2011 applied from 1 January 2011 (for employers outside the signatory organisations from 11 October 2011, the royal decree of 20 September 2012 having been published on 11 October 2012) until 30 June 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"Agreement 123026/CO/124 is concluded for an indefinite period (art. 8). The only later amendment seen in the archive (155211/CO/124 of 30 September 2019) does not change arts. 4-5; amendments after 2019 were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Current rule: art. 5 of agreement 123026/CO/124 (base amounts EUR 12.47 and EUR 26.11 from 1 July 2014, starting index 100.355, indexed quarterly), generally binding by the royal decree of 10 April 2015; the 2011 amounts recorded alongside are history until 30 June 2014."}}
```

## lk-ab2fe062-e476-42d7-ac89-ef4c0911c429

- inputSha256: `3e64853253bc16fa98b36d77407fed78747fb6d81b0643fdb549625c2cab8cd4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-69788da4426985f03bda3db5 (context), pc124-training-employment-cao-2021-12-16/p-fdc691ca89255ea38349680e (cited), pc124-training-employment-cao-2021-12-16/p-83dcd907764ad6ed47fd13c6 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab2fe062-e476-42d7-ac89-ef4c0911c429","kind":"financial","title":"PC 124 training CAO 2021 art. 35 § 1 (historical, 2021-2022): Constructiv refunds the employer EUR 10 per hour of evening or Saturday training, evening training capped at 40 hours per worker per year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"zaterdagopleiding betrokken arbeider voldoet aan"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"arbeidsovereenkomst bedoeld in artikel 55, § 1 om"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"de werkgever een forfaitair bedrag van € 10 per"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"effectief gevolgd opleidingsuur terug."},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"deze terugbetaling beperkt tot 40 uur per"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"september en eindigt op 31 augustus van het"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Constructiv (sector fund), towards a PC 124 employer whose worker follows a vocational evening or Saturday training at the competent training centre.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Constructiv bears part of the training cost by refunding the employer a flat EUR 10 per training hour actually followed.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker meets the conditions for a premium under the separate collective agreement referred to in art. 55 § 1 (employment or training premiums).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For training organised in the evening the refund is limited to 40 hours per worker per year running from 1 September to 31 August.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Training year 1 September - 31 August; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e6","e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"EUR 10 per hour actually followed; evening training at most 40 hours per worker per year.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-fdc691ca89255ea38349680e is art. 35 § 1 (chapter 4 of Title III, evening or Saturday training).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours) [corrected LR5 2026-12-11; earlier text: could not be read].","The successor rule for 2023 onwards is existing proposition lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6 (art. 43 of the CAO of 26 June 2023, same amounts); this proposition records the 2021-2022 version only. Art. 35 § 2 (Constructiv's management committee lists the training centres that open the right to the refund) is procedural and not proposed.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the refund goes to the employer and depends on hours actually attended; attendance records per worker and per training year (September-August) would support a claim. Not verified how Constructiv processes claims.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e12, e13, e14): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-aeab4141-11d3-4367-9a17-29192da1327c

- inputSha256: `f99843c1024dc9b481cfa1bf57ed6ae2f9b753ddae5fe3aed52604f9f66d1c68`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c08c2d5735bed063f12ca113 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e62ec8f3e163a3bc368ec3d0 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-850a641e092b883b9cfee188 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-6eb79df602c7bac53e83d817 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9ded36e78378a8a556dcf46b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c4482b64f0342c888313801f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (cited), pc124-travel-cao-binding-2015-04-10/p-c25e6a35afa155fe950f00f5 (context), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas/p-be0b0d189a43f90eb4d943e2 (cited), pc124-cao-2016-02-11-travel-baremas/p-d83b6988f87a543f8cd39f1b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aeab4141-11d3-4367-9a17-29192da1327c","kind":"reference","title":"PC 124 mobility scales A and B annexed for 2011 and 2012","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"Barema A. Arbeiders die met de trein reizen"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"(geldig vanaf 1 februari 2011)"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"150 82,00 12,2700"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"Barema B. Arbeiders die zich met andere"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug)."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"(geldig vanaf 1 februari 2012)"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"150 82,00 13,0500"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-410d04a0d55473da687e6bcd","quote":"(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)"},{"id":"e10","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-be0b0d189a43f90eb4d943e2","quote":"(valable à partir du / geldig vanaf 01.02.2016)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers applying the Art. 30 travel-cost reimbursement and mobility allowance.","evidenceIds":["e1","e4"]},"action":{"text":"Annexes 1-4 set the weekly train-ticket reimbursement and daily mobility allowance (scale A) and the weekly reimbursement and daily passenger/driver mobility allowance (scale B) per kilometre band.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For scale B the actual total daily distance is the round-trip total (e.g. 10 km = 5 km out and 5 km back).","evidenceIds":["e5"]}],"timing":[{"text":"Annex 1-2 scales valid from 1 February 2011; Annex 3-4 scales valid from 1 February 2012.","evidenceIds":["e2","e6","e8"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement annexes new scales A and B valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e11","e12","e13","e14","e15","e16"]},{"text":"Scales valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124, deposited text).","evidenceIds":["e10"]}],"quantities":[{"text":"Example (scale A, 150 km): weekly train-ticket amount 82.00 EUR and daily mobility allowance 12.2700 EUR (2011) and 13.0500 EUR (2012), consistent with 0.0818 and 0.0870 EUR/km x 150.","evidenceIds":["e3","e7"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Table rows were extracted from HTML and column alignment was inferred; verify against the Belgisch Staatsblad image. Art. 37 (social peace clause until 31 December 2012) shares passage p-c08c2d5735bed063f12ca113 and was not proposed as it does not concern workforce management.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current scales are those issued under the PC 124 travel agreement of 30 September 2019; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a; the 2019 per-km base amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419 and the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. The 2014 scales (valid from 1 July 2014) and the 2016 scales (valid from 1 February 2016; pc124-cao-2016-02-11-travel-baremas, deposited text, binding decree not archived) are cited only to date the replacement; their rows were not compared with the 2011 and 2012 tables. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44

- inputSha256: `8dbb7babb87ecc446157904d16639fd95d896ddbbcecf25026273005c9d3aa50`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-nl/p-c3355ff245fb9072e9d36945 (context), fps-employment-posting-sheet-pc124-nl/p-5d9494253d6f689d89c7d723 (cited), fps-employment-posting-sheet-pc124-nl/p-36b75fa9459c564933688621 (context), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-cao-2014-06-12-worker-categories/p-ca6dbb4d9fe132dc1a568a3e (cited), pc124-cao-2014-06-12-worker-categories/p-56e50e519d099be439f396ce (cited), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 11): the tasks and functions of manual workers preparing and/or transporting ready-mixed concrete and in maintenance are paid at the level of the qualification listed against each of them (categories I to IV; maintenance entries 'at least' category III or IV), binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-5d9494253d6f689d89c7d723","quote":"stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"de la qualification figurant en regard de chacune d'el-"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie I: préposés au nettoyage des cours, lo-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"catégorie II: chargeurs, déchargeurs;"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie III: aide à la production, aide aux pom-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie IV: chauffeur camions-mixer et préposé"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"gaan automatisch over naar categorie IV;"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: chauffeur de bulldozer, grutier, do-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"b) ouvriers occupés à l'entretien:"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: mécanicien, mécanicien général;"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-3e7cdf1ddc1ea52ae0cf3913","quote":"c) motoristes bateliers: catégories IV (cf. avenant"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"aan het niveau dat tegenover hun kwalificatie staat:"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie III (te bepalen door de onderneming naar gelang"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie IV (te bepalen door de onderneming naar gelang"}],"actor":{"text":"Employer of PC 124 manual workers who prepare and/or transport ready-mixed concrete or carry out maintenance.","evidenceIds":["e1"]},"action":{"text":"Pays the tasks and functions of those workers at the level of the qualification listed against each of them in art. 11 of agreement 123570 (as published in the Gazette annex of the binding royal decree).","evidenceIds":["e1","e21","e2"]},"conditions":[{"text":"(a) Production and transport: category I cleaners of yards, premises, canteens, sanitary facilities, walkways or conveyor belts and garages; category II loaders and unloaders; category III production helper, pump helper, assistant laboratory technician and newcomers to the jobs of mixer-truck driver and pump operator; category IV mixer-truck driver and pump operator after one year of experience if the certificate was obtained (newcomers not enrolled in that training during their first year move to category IV automatically); category IV bulldozer driver, crane operator, batcher, dispatcher and qualified laboratory technician with a recognised certificate. Supervisory staff: see art. 13.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"(b) Maintenance: at least category III beginner mechanic and greaser; category IV mechanic and general mechanic; at least category IV bivalent mechanic, mechanic-electrician and diesel mechanic. For both 'at least' groups the exact category above the minimum is to be determined by the undertaking according to ability (the agreement: 'te bepalen door de onderneming naar gelang de bekwaamheid'). Supervisory staff: see art. 13.","evidenceIds":["e9","e10","e22","e23"]},{"text":"(c) Skipper-motorists: category IV (see the amendment on dredging works).","evidenceIds":["e11"]}],"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e12","e13"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014 (this reader's application of art. 32).","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Where the Dutch and French texts of the category I cleaning list differ ('transportbanden' against 'passerelles') both are given. The English posting sheet says only that the tasks are paid 'at the rate that suits their qualification'; the French and Dutch sheets and the agreement refer to the level listed against each task. The classification decides the minimum wage; disputes about classification are not addressed. The archived amendments of 2019, 2020 and 2022 do not change the art. 11 task list according to the earlier readers of this package.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1"],"note":"Atomic successor for the art. 11 task list (ready-mixed concrete and maintenance classification); the art. 11bis extension and the art. 12 competence rule became lk-e9100432-4505-45e0-8f68-dbe1270807b8 and lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-conditions-cao-2011-binding-2012-09-20-a p-90c779544b3dee3c80f784c6 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Art. 21. De ploegbazen
Onder ploegbaas wordt verstaan de arbeider die geholpen wordt door verschillende arbeiders en die toezicht houdt op de uit te voeren werken waarbij hij handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat tenminste 10 pct. hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met verschillende beroepsbekwaamheden dan mag het aan deze ploegbaas verschuldigde loon niet lager liggen dan het regelingsloon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd met 10 pct.
HOOFDSTUK X. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c3ef18a6eb5e9f1dd163031b (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Art. 22. Onverminderd de dwingende bepalingen van het Algemeen Reglement voor de Arbeidsbescherming, de codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten, die verplichtingen opleggen aan de arbeiders, is de werkgever verantwoordelijk voor de arbeidsveiligheid.
Hierbij wordt hij bijgestaan door de dienst voor bescherming en preventie op het werk en door de vakbondsafvaardiging, indien er één is.
De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties.
Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers steeds getroffen zijn om de uitvoering van het werk mogelijk te maken in omstandigheden die voldoende veiligheid en bescherming waarborgen.
Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :
Toe te kennen loonbijslag (pct.)
Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk gelegen op minimum 20 meters hoogte wanneer er kroonlijsten ontbreken . . . . . 10
Schilderen van metalen gebinten en pylonen op een minimum van 15 meters hoogte . . . . . 10
Werken met continu glijbekisting op minder dan 25 meters hoogte . . . . . 10
Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 m . . . . . 10
Werken in galerijen : doorboringswerken tot bij de voltooiing van de voorlopige verlichtings- en ventilatieinstallaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd . . . . . 10
Bedienaars van rots-ripmachines als het werk in moeilijke omstandigheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden) . . . . . 10
Het werk aan de topmachine . . . . . 15
Nieuwe bekledingen van torenspitsen en koepeldaken . . . . . 25
Bouwen en herstellen van torenspitsen . . . . . 25
Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25
Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen (onder "omheining van petroleumraffinaderijen" wordt verstaan : de plaats waar gevaar bestaat of waar speciale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warme zone van kerncentrales . . . . . 25
Gezien de installaties van de petroleumraffinaderijen en kemcentrales verschillen van streek tot streek, wordt overeengekomen dat de verschillende interpre- tatiemogelijkheden, die eventueel kunnen oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
Werken uitgevoerd door de "rotskammers" vanaf 15 meters hoogte in de ruimte . . . . . 25
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e534c30dabedefad43d0c96b (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Bouwen van fabrieksschoorstenen . . . . . 40
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels . . . . . 50
Vernieuwing van dakbedekkingen van torenspitsen en koepels, wanneer er kroonlijsten ontbreken . . . . . 50
Herstellingen van fabrieksschoorstenen . . . . . 50
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100
Plaatsen en herstellingen van dakbekledingen op rolend raam . . . . . 100
Bouwen van koeltorens in monolietbeton :
- werken op een hoogte van 25 tot 40 meters . . . . . 10
- werken op een hoogte van 40 tot 60 meters . . . . . 20
- werken op een hoogte van 60 tot 80 meters . . . . . 30
- werken op een hoogte van 80 meters en hoger . . . . . 40
De hoogte wordt altijd berekend van de funderingsplaat af.
In de hoogte uitgevoerde ruwbouvvwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :
- werken op een hoogte van 25 tot 40 meters . . . . . 10
- werken op een hoogte van 40 tot 60 meters . . . . . 20
- werken op een hoogte van 60 tot 80 meters . . . . . 30
- werken op een hoogte van 80 meters en hoger . . . . . 40
Het oprichten en het afbreken van steigers :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
- meer dan 10 meters in de ruimte . . . . . 10
- meer dan 15 meters in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich tenminste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meters hoog voorzover de arbeiders zich bevinden op hangladers, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cernent in de betonmolen . . . . . 12,5
Behandeling van los cement wanneer er geen spe- ciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen
Général pour la Protection du Travail, du Codex sur le bien-être au Reglement voor de Arbeidsbescherming, de codex over het welzijn op
travail et de la loi du 4 août 1996 sur le bien-être et ses arrêtés het werk en de welzijnswet van 4 augustus 1996 en haar uitvoerings-
d’exécution, qui imposent des obligations aux ouvriers, la responsabi- besluiten, die verplichtingen opleggen aan de arbeiders, is de werkge-
lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid.
En cela il est aidé par le service de prévention et de protection au Hierbij wordt hij bijgestaan door de dienst voor bescherming en
travail et, s’il y en a une, par la délégation syndicale. preventie op het werk en door de vakbondsafvaardiging, indien er
één is.
Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot
destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van
en cause. de betrokken prestaties.
En effet, toutes précautions et mesures appropriées doivent toujours Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers
être prises pour que le travail puisse s’effectuer dans les conditions de steeds getroffen zijn om de uitvoering van het werk mogelijk te maken
sécurité et de protection suffisante. in omstandigheden die voldoende veiligheid en bescherming waar-
borgen.
Il n’en reste pas moins qu’en raison des caractéristiques propres à Het blijft niettemin waar dat het, wegens de bijzondere omstandig-
l’exécution de certaines tâches, il soit justifié d’y attacher un supplé- heden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaar-
ment de salaire parce que les ouvriers ont à compter avec des digd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af
contraintes ou des émotions résultant de circonstances sortant de te rekenen hebben met spanningen of emoties verbonden aan buiten-
l’ordinaire. gewone omstandigheden.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd
pour le temps pendant lequel les ouvriers sont occupés à des travaux waarin de arbeiders bezig zijn met de hierna nader omschreven
tels qu’ils se trouvent détaillés ci-après : werken :
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-
en tuiles sur des toitures normales situées à un niveau minimum de daken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer
20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10
base .............................................................................................................. 10
Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van
mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10
Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10
hauteur .......................................................................................................... 10
Travaux d’égouts et autres canalisations exécutés en tranchées Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven
étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10
Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de
installations provisoires d’éclairage et de ventilation et que soit assurée voorlopige verlichtings- en ventilatieinstallaties en tot dat de veilig-
la sécurité conformément au Règlement général pour la Protection du heid, overeenkomstig het algemeen reglement voor de arbeidsbescher-
Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10
Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-
exécuté dans des conditions difficiles (talus rocheux et conditions digheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10
Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15
Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25
Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25
Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand
mise ............................................................................................................... 25 verkeren ....................................................................................................... 25
Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde
activité (on entend par ″enceinte des raffineries de pétrole″ le lieu où il petroleumraffinaderijen (onder ″omheining van petroleumraffinade-
y a danger et où des précautions spéciales sont imposées en raison de rijen″ wordt verstaan de plaats waar gevaar bestaat of waar speciale
ce danger) et travaux dans la zone chaud d’une centrale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de
nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25
Etant donné que les installations des raffineries de pétrole et des Gezien de installaties van de petroleumraffinaderijen en kerncentra-
centrales nucléaires sont différentes de région à région, il est convenu les verschillen van streek tot streek, wordt overeengekomen dat de
que les différentes possibilités d’interprétation susceptibles de surgir verschillende interpretatiemogelijkheden, die eventueel kunnen oprij-
entre les organisations locales de travailleurs et des employeurs zen tussen de plaatselijke werknemers- en werkgeversorganisaties,
devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van
considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag
cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk
accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-
normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in
de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25
Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die
travaillant au sol. op de grond tewerkgesteld zijn.
Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-
tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24701
Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,
lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50
Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van
au sol. hen die op de grond tewerkgesteld zijn.
Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100
Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend
raam ........................................................................................................... 100
Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af.
Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),
hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de
vide : ruimte bevindt :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:
- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10
- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25
Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,
échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10
Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de
crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot
minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10
Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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
Belgisch Staatsblad
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-678ef1314d89a07e1761b99f (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 6. Les frais liés à la sélection et à la surveillance médicale des Art. 6. De kosten die verbonden zijn aan de geneeskundige schifting
conducteurs de véhicules à moteur, tel qu’instauré par l’arrêté royal en het geneeskundig toezicht op de bestuurders van motorvoertuigen,
du 23 mars 1998 (Moniteur belge du 30 avril 1998), sont pris en charge ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch
par l’employeur. Le coût administratif est remboursé par le travailleur Staatsblad van 30 april 1998), worden gedragen door de werkgever. De
s’il quitte volontairement l’entreprise ou est licencié pour motif grave administratieve kost wordt terugbetaald door de werknemer, indien hij
dans l’année d’obtention du permis. de onderneming vrijwillig verlaat of ontslagen wordt omwille van
dringende reden binnen het jaar van het bekomen van het bewijs.
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2013 et cesse de produire ses effets le 31 décembre 2014. 1 januari 2013 en houdt op van kracht te zijn op 31 december 2014.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201112] [2015/201112]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014 conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à diverses condi- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tions de travail (1) diverse arbeidsvoorwaarden (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 6. En application des articles 4bis, 4ter et 4quater de la convention Art. 6. Met toepassing van de artikelen 4bis, 4ter en 4quater van
collective de travail n° 17, telle que modifiée par la convention collectieve arbeidsovereenkomst nr. 17, zoals gewijzigd door collectieve
collective de travail n° 17tricies du 19 décembre 2006, le droit au arbeidsovereenkomst nr. 17tricies van 19 december 2006, wordt het
complément d’entreprise accordé aux travailleurs licenciés dans le recht op de bedrijfstoeslag toegekend aan de werknemers die ontslagen
cadre de la présente convention collective de travail est maintenu à werden in het kader van deze collectieve arbeidsovereenkomst behou-
charge du dernier employeur, lorsque ces travailleurs reprennent le den ten laste van de vorige werkgever, wanneer deze werknemers het
travail comme salarié auprès d’un employeur autre que celui qui les a werk als loontrekkende hervatten bij een andere werkgever dan die
licenciés et n’appartenant pas à la même unité technique d’exploitation welke hen ontslagen heeft en die niet behoort tot dezelfde technische
que l’employeur qui les a licenciés. bedrijfseenheid als de werkgever die hen ontslagen heeft.
Le droit au complément d’entreprise accordé aux travailleurs licen- Het recht op de bedrijfstoeslag toegekend aan de werknemers die
ciés dans le cadre de la présente convention collective de travail est ontslagen zijn in het kader van deze collectieve arbeidsovereenkomst
également maintenu à charge du dernier employeur, en cas d’exercice wordt eveneens behouden ten laste van de vorige werkgever in geval
d’une activité indépendante à titre principal à condition que cette van uitoefening van een zelfstandige hoofdactiviteit, op voorwaarde
activité ne soit pas exercée pour le compte de l’employeur qui les a dat deze activiteit niet uitgeoefend wordt voor rekening van de
licenciés ou pour le compte d’un employeur appartenant à la même werkgever die hen ontslagen heeft of voor rekening van een werkgever
unité technique d’exploitation que l’employeur qui les a licenciés. die behoort tot dezelfde technische bedrijfseenheid als de werkgever
die hen ontslagen heeft.
Les travailleurs visés dans le présent article conservent le droit au De werknemers bedoeld in dit artikel behouden het recht op de
complément d’entreprise une fois qu’il a été mis fin à leur occupation bedrijfstoeslag zodra een einde werd gemaakt aan hun tewerkstelling
dans les liens d’un contrat de travail ou à l’exercice d’une activité in het kader van een arbeidsovereenkomst of van de uitoefening van
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc569a3834620489a02da508 (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten.
De vergoedingen geldig vanaf 1 januari 2011 bedragen :
- huisvestingsvergoeding : 11,71 EUR;
- kostvergoeding : 24,21 EUR.
Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen. De nieuwe bedragen van de vergoedingen zijn gelijk aan de basisbedragen vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 3de lid wordt verstaan onder :
- basisbedragen : de bedragen geldig op 1 januari 2011;
- het nieuwe indexcijfer : het gemiddelde van de indexcijfers van de consumptieprijzen voor de eerste 2 maanden van het kwartaal voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- het aanvangsindexcijfer : 114,48.
Het bedrag van die vergoedingen wordt evenwel slechts aangepast wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;
b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
HOOFDSTUK XVII. - Kosten verbonden aan medische schifting en tachograaf
```

### pc124-cao-2011-10-13-conditions p-d839e7c2edddee3bafef8f7d (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 17
cf
Ongezonde, hinderlijke of lastige werken Il. Travaux insalubres, incommodes ou pénibles
```

### pc124-cao-2011-10-13-conditions p-f11cc6629cceb4b3786db3c8 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 23. Zoals voor artikel 22 zijn de aangegeven Article 23. Comme pour l'article 22, c'est en raison
loonbijslagen wegens de bijzondere aard van deze de la nature spéciale de ce genre de prestations que
werken alleen maar verschuldigd voor de tijd waarin les suppléments de salaires indiqués ne sont dus
bedoelde werken worden uitgevoerd. que pour le temps pendant lequel les travaux en cau-
se sont réellement effectués.
A. Lijst der ongezonde werken A. Liste des travaux insalubres
Toe te kennen loonbijslag Supplément de salaire à accorder
Werken met de steekvlam met gas of met elektrische Travail au chalumeau à gaz ou à l'arc électrique sur
boogvlam op geschilderde, gegalvaniseerde of ver- métaux ayant été peint, galvanisés ou plombés ... 10
loodde metalen 10
Pistoolschilderwerken en verstuivingwerken 10 Travaux de peinture au pistolet et de vaporisa-
tion 10
Het werk met pistool in de stukadoorwerken 10 Travail au pistolet dans les travaux de plafon-
nage 10
Reinigen met zandstralen 10 Nettoyage au jet de sable 10
Werk uitgeoefend door arbeiders die met de spuit Travail effectué par les ouvriers affectés à l'épanda-
koolwaterstofhoudende producten (teer of bitumen) ge à la lance de produits hydrocarbonés (goudron ou
in de vorm van vloeistof en onder druk spreiden, of bitume) sous forme liquide et sous pression ou qui
die rechtstreeks in contact komen met die producten sont en contact direct avec ces produits 10
10
```

### pc124-cao-2011-10-13-conditions p-4edf397b2ed8c413f5ac613b (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Flet werken met een snijschijf ais tertminste 1 uur Travail à la disqueuse si le travail est fait de manière
lang ononderbroken wordt gewerkt 10 continue pendant au moins 1 heure d'affilée 10
Flet uitgieten van zakken cement in de beton- Vidage des sacs de ciment dans la béton-
molen 12,5 nière 12,5
Behandeling van los cernent wanneer er geen spe- Manipulation du ciment en vrac lorsqu'il n'y a pas
ciale installaties zijn en de arbeider ernstig bloot- d'installations spéciales et que l'ouvrier est sérieuse-
gesteld is aan stuivend cement 12,5 ment exposé aux poussières de ciment 12,5
Belangrijke schraapwerkzaamheden op stukadoors- Travaux importants de décapage de plafonnage ef-
werken door arbeiders stukadoors 12,5 fectués par des ouvriers plafonneurs 12,5
Impregneren van hout door bevochtiging met scha- Imprégnation des bois par trempage avec des pro-
delijke producten en/of bewerking van het aldus be- duits nocifs et/ou façonnage des bois ainsi traités 15
handelde hout 15
Deze loonbijslag is niet toepasselijk op de dakdek- Ce supplément de salaire n'est pas applicable aux
kers. ouvriers-couvreurs.
Herstelling van stookketels (vuurvaste stenen) 25 Réparation de chaudières (briques réfractaires) ... 25
Graven van putten en tunnels met de kaphamer .. 25 Travaux de creusage au marteau-pic de puits ou
tunnels 25
Werken in ingebruik zijnde tunnels 25 Travaux dans les tunnels en service 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 18
Werken bij de uitvoering waarvan de arbeider op ern- Travaux pour l'exécution desquels l'ouvrier est sé-
```

### pc124-cao-2011-10-13-conditions p-059ff60975efac927b35cc80 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
stige wijze blootgesteld is aan aanrakingen met in rieusement exposé au contact de matières organi-
ontbinding verkerende organische stoffen, aan de uit- ques en décomposition, à l'influence du feu, de l'eau,
werkselen van vuur, water, radioactieve bestralingen, des radiations radioactives, des marais de la boue,
moerassen, slijk, roet, gassen, bijtende stoffen, zu- des suies, des gaz, de matières corrosives, d'acides,
ren, stof in gesloten lokalen; werken voor ontstopping des poussières dans les locaux fermés; travaux de
van riolen in gebouwen 25 désobstruction d'égouts dans les bâtiments 25
Reinigen en herstellen van oude beerputten; reinigen Nettoyage et réparation d'anciennes fosses d'aisan-
en herstellen van nijverheidsovens, wanneer deze ce; nettoyage et réparation de fours industriels dans
schadelijke gassen uitwasemen; het buitenwerk met le cas où se dégageraient des émanations nocives;
het cementgum 50 travail au cement-gum à l'extérieur 50
Het teren van beerputten, het binnenwerk met het ce- Goudronnage de fosses d'aisance; travail au cernent-
mentgum 100 gum à l'intérieur 100
B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles
Toe te kennen loonbijslag Supplément de salaire à accorder
Werkzaamheden van arbeiders belast met werken Travaux des ouvriers chargés effectivement des tra-
van effectieve dakbedekking 4 vaux de couverture 4
Werk van de kalorifugeurs wanneer zij los glaswol Travail des ouvriers calorifugeurs employant l'ouate
gebruiken 5 de verre en vrac 5
Flet hanteren van de betonbreker, het mechanische Maniement du brise-béton, de la dame mécanique ou
heiblok of de pneumatische hamer 10 du marteau pneumatique 10
```

### pc124-cao-2011-10-13-conditions p-673ecefdd10aa02f08382ee5 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Bedienen van een pneumatische boorhamer of be- Maniement du marteau pneumatique perforateur ou
tonbreker van minstens 15 kilo 15 brise béton d'au moins 15 kilos 15
Bestratingwerken 10 Travaux de pavage 10
Uitblazen van bestratingsvoegen met samengeperste Soufflage des joints de pavage par air comprimé . 10
lucht 10
Aanleggen van wegenasfalt: voor de bestuurders van Travaux d'asphaltage des routes: pour les conduc-
de afwerkmachine, de aanstampers, de harkers en teurs de la finisseuse, les latteurs, les ratisseurs et
de walsbestuurders 10 les cylindreurs 10
Grondstabilisatiewerken met kalk met inbegrip van Travaux de stabilisation de sol à la chaux, y compris
de chauffeurs doorlopend tewerkgesteld op een der- les chauffeurs occupés en permanence sur ce genre
gelijke bouwplaats 25 de chantiers 25
Het werken met een thermische lans: Travail à la lance thermique:
- buiten 25 - à l'air libre 25
- binnen 50 - à l'intérieur 50
Werken in samengeperste lucht: Travail dans l'air comprimé:
Druk van: Pression de:
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 19
é
0 tot 1.250 g/cm2 50 0 à 1.250 g/cm2 50
1.251 tot 2.000 g/cm2 100 1.251 à 2.000 g/cm2 100
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
2.001 tot 2.500 g/cm2 200 2.001 à 2.500 g/cm2 200
2.501 tot 3.000 g/cm2 300 2.501 à 3.000 g/cm2 300
De volgende prestaties worden van de arbeiders ge- Les prestations réclamées des ouvriers sont les sui-
vraagd: vantes:
Druk van: Pression de:
0 tot 1.250 g/cm2: 3 ploegen van 8 uur 0 à 1.250 g/cm2: 3 équipes de 8 heures
1.251 tot 2.000 g/cm2: 4 ploegen van 6 uur 1.251 à 2.000 g/cm2: 4 équipes de 6 heures
2.001 tot 2.500 g/cm2: 6 ploegen van 4 uur 2.001 à 2.500 g/cm2: 6 équipes de 4 heures
2.501 tot 3.000 g/cm2: 8 ploegen van 3 uur 2.501 à 3.000 g/cm2: 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van bonen Pour les travaux où l'on se sert de bottes ou de cuis-
of dijlaarzen, moeten deze door de werkgever ver- sardes, celles-ci doivent être fournies par l'em-
schaft worden. ployeur.
Samenvoeging van de loonbijslagen voor bijzon- III. Cumul des suppléments de salaires pour travaux
dere werken spéciaux
```

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 24. In bepaalde gevallen kan men Article 24. Dans certains cas les suppléments de sa-
. de loonbij-
slagen bepaald bij de artikelen 22 en 23 samenvoe- laires prévus aux articles 22 et 23 peuvent être cu-
gen. mulés.
Het samenvoegen van de bijslagen is evenwel niet Toutefois, le cumul des suppléments n'est pas pos-
mogelijk voor de in eenzelfde artikel vermelde wer- sible entre les travaux énumérés dans un même arti-
ken. Bovendien mag de samenvoeging van de loon- cle. De plus, le cumul ne peut conduire à un supplé-
bijslagen niet leiden tot een totaal bedrag dat 50% ment de salaire total supérieur à 50% du salaire nor-
van het normale loon overschrijdt. mal.
Net ais bij de artikelen 22 en 23 zijn deze loonbijsla- Comme pour les articles 22 et 23, c'est en raison de
gen, wegens de bijzondere aard van deze werken, la nature spéciale de ce genre de prestations que
alleen maar verschuldigd voor de tijd waarin bedoel- ces suppléments de salaire sont uniquement dus
de werken inderdaad worden uitgevoerd. pour le temps pendant lequel les travaux en cause
sont réellement effectués.
Hoofdstuk 11 — Beschermingskleding Chapitre 11 — Vêtements de protection
```

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 25. De werkgevers zijn verplicht bescher- Article 25. Les employeurs sont tenus de fournir des
mingskledij tegen regen en koude ter beschikking te vêtements de protection contre la pluie et le froid aux
stellen van de arbeiders die aan dergelijk weer zijn ouvriers soumis à de semblables intempéries. Les
blootgesteld. De kledij moet de bescherming geven vêtements doivent offrir la protection telle que déter-
zoals bepaald in het ARAB, de codex over het welzijn minée dans le RGPT, le codex sur le bien-être au
op het werk en de welzijnswet van 4 augustus 1996 travail et la loi du 4 août 1996 sur le bien-être et ses
en haar uitvoeringsbesluiten. arrêtés d'exécution.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —20
d
Hoofdstuk 12— Arbeid in opeenvolgende Chapitre 12 — Travail en équipes successives
ploegen
```

### pc124-cao-2011-10-13-conditions p-bf37263c5a070647126622bd (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
d
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
De hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier
plaat at
In de hoogte uitgevoerde ruwbouvvvverken (toren- en Travaux de gros oeuvre (immeubles-tours et buil-
flatgebouwen), wanneer degene die deze werken uit- dings) effectués en hauteur, si celui qui les exécute
voert zich rechtstreeks in de ruimte bevindt: se trouve directement au-dessus du vide:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
Het oprichten en het afbreken van steigers: Le placement et l'enlèvement d'échafaudages:
- meer dan 10m in de ruimte 10 - au-dessus de 10 mètres de vide 10
- meer dan 15 m in de ruimte 25 - au-dessus de 15 mètres de vide 25
Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux
op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-
gen en hangsteigers 10 faudages suspendus 10
Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide
van de haakladders, "dakgootladder" genaamd waar- de l'échelle à crochet dite "échelle à corniche", la
```

### pc124-cao-2011-10-13-conditions p-857149795cfe569f168147c7 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du
grond bevindt 10 sol . 10
Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux
aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres
voorzover de arbeiders zich bevinden op hanglad- de hauteur pour autant que les ouvriers se trouvent
ders, hangende loopplanken, hangbruggen of hang- sur des échelles suspendues, des passerelles sus-
steigers 10 pendues, des ponts suspendus ou des échafaudages
suspendus 10
Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus.
De loonbijslagen voor het oprichten en het afbreken Les suppléments de salaires pour le placement et
van steigers nneer dan 15 m in de ruimte en voor l'enlèvement d'échafaudages au-dessus de 15 mè-
werken aan dakgoten op hangladders, hangende tres de vide et pour le travail aux corniches, sur
loopplanken, hangbruggen en hangsteigers zijn niet échelles, passerelles, ponts et échafaudages sus-
van toepassing voor de werken uitgevoerd door de pendus ne sont pas applicables aux travaux exé-
dakdekkers. cutés par des ouvriers couvreurs.
De aangeduide percentages moeten berekend wor- Les pourcentages indiqués doivent être calculés sur
den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés
taald te worden aan de arbeiders die werken op de qu'aux seuls ouvriers travaillant aux diverses hau-
verschillende aangeduide hoogten en voor de uren teurs citées et pour les heures consacrées à ces tra-
die aan deze werken besteed worden. vaux.
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
ciment ........................................................................................................ 12,5
24702 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-
ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5
Imprégnation des bois par trempage avec des produits nocifs et/ou Impregneren van hout door bevochtiging met schadelijke producten
façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15
Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers.
couvreurs.
Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25
Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25
Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25
Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze
au contact de matières organiques en décomposition, à l’influence du blootgesteld is aan aanrakingen met in ontbinding verkerende organi-
feu, de l’eau, des radiations radioactives, des marais, de la boue, des sche stoffen, aan de uitwerkselen van vuur, water, radioactieve
usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,
les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in
ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25
Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen
réparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;
émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-
rieur ............................................................................................................. 100 gum ............................................................................................................ 100
B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken
Supplément de salaires à accorder p.c. Toe te kennen loonbijslag pct.
Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve
ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4
Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5
vrac .................................................................................................................. 5
Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de
pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10
Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van
moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15
Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10
Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10
Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-
finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10
Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs
occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25
Travail à la lance thermique : Werken met een thermische lans :
- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (context by lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11)

```text
- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50
Travail dans l’air comprimé : Werken in samengeperste lucht :
Pression de : Druk van :
2
- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50
2
- 1 251 à 2 000 g/cm ........................................................................... 100 - 1 251 tot 2 000 g/cm2 ......................................................................... 100
- 2 001 à 2 500 g/cm2 ........................................................................... 200 - 2 001 tot 2 500 g/cm2 ......................................................................... 200
2
- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300
Les prestations réclamées des ouvriers sont les suivantes : De volgende prestaties worden van de arbeiders gevraagd :
Pression de : Druk van :
- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;
- 1 251 à 2 000 g/cm2 : 4 équipes de 6 heures; - 1 251 tot 2 000 g/cm2 : 4 ploegen van 6 uur;
2
- 2 001 à 2 500 g/cm : 6 équipes de 4 heures; - 2 001 tot 2 500 g/cm2 : 6 ploegen van 4 uur;
- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur.
Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,
doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden.
III. Cumul des suppléments de salaires pour travaux spéciaux III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98bis-binding-royal-decree p-0bf548b4b8466329d4433128 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 8 april 2011
Numac : 2011200818
2011200818
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98ter-binding-royal-decree p-ce91947b877ffddd96046846 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 12 mei 2015
Numac : 2015201872
2015201872
```

### nar-cao-98ter-binding-royal-decree p-ec5467d87fb32be996214afe (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98ter-binding-royal-decree p-7f5886f6994629f85ded33c7 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98ter-binding-royal-decree p-25ccd029996920cbad3327d9 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlagen
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 2 april 2015 onder het nummer 126264/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300;
Overwegende dat de sociale gesprekspartners zich overeenkomstig artikel 4 van de collectieve arbeidsovereenkomst nr. 98 ertoe verbinden om de twee jaar te evalueren of de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden inhoudelijk moet worden bijgewerkt;
Overwegende dat bij die evaluatie rekening moet worden gehouden met de nieuwe ecologische inzichten en beleidsontwikkelingen, maar ook met de nood aan stabiliteit van het stelsel van de ecocheques;
```

### nar-cao-98ter-binding-royal-decree p-586aeeb93fece27620909009 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98ter-binding-royal-decree p-341a923af0fd8cf608887150 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2015.
Zij is gesloten voor onbepaalde tijd. Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Lijst van producten en diensten die met ecocheques aangekocht kunnen worden
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24° van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Aankoop en plaatsing van de volgende producten met het Europese energielabel vanaf de klasse :
- A++ : * huishoudelijke afwasmachines;
* koelkasten, diepvriezers en combinaties daarvan;
* huishoudelijke wasmachines, droogtrommels en combinaties daarvan;
- A+ : televisies, ovens en afzuigkappen, ruimteverwarmingstoestellen en warmwatertoestellen;
- B : stofzuigers en elektrische lampen, verlichtingsarmaturen en ledverlichting;
C. Aankoop van producten die specifiek bestemd zijn voor de isolatie van woningen;
D. Bouw en renovatie van woningen met een energienorm die voldoet aan de Europese criteria voor bijna-energieneutrale gebouwen of passiefwoningen;
E. Aankoop van producten en diensten die zorgen voor energiebesparing in woningen, namelijk hoogrendementsketels, systemen voor warmteregeling en thermostatische kranen, hoogrendementsglas (U-waarde van maximum 0,8), energie-audits, audits via infraroodthermografie en luchtdichtheidstests;
F. Aankoop van apparaten die consumenten bewust maken van hun energieverbruik en apparaten die de energie registreren en meten;
G. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
```

### nar-cao-98ter-binding-royal-decree p-bfce02d3fb30f09c2d7c0c9d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
II. Hernieuwbare energie
A. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
B. Aankoop en plaatsing van producten voor huishoudelijk gebruik waarmee hernieuwbare energie kan worden opgewekt, namelijk fotovoltaïsche panelen, zonneboilers, zonnecollectoren, warmtepompen en windturbines, inclusief meters en omvormers om die producten aan het elektriciteitsnet te koppelen.
III. Waterbesparing en -beheer
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop;
E. Aankoop en plaatsing van grastegels (met honingraatstructuur) en waterdoorlatende tegels.
IV. Bevordering duurzame mobiliteit
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing van een lpg-installatie in personenwagens;
C. Vervoerbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Huur, aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren. Huur, aankoop en onderhoud van elektrische scooters;
E. Diensten voor de terbeschikkingstelling van - al dan niet elektrische - deelfietsen en -auto's zonder chauffeur;
F. Cursussen ecodriving;
G. Verplaatsingen met de autocar;
H. Aankoop en plaatsing van herlaadpalen om een elektrisch voertuig op te laden.
V. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
```

### nar-cao-98quater-binding-royal-decree p-c6874a2f1c7be700e57f7ae8 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 2 juni 2016
Numac : 2016201848
2016201848
```

### nar-cao-98quater-binding-royal-decree p-bdb071551c369ae0af1abc49 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 MEI 2016. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98quater-binding-royal-decree p-86f6fc0fa8b6b25f1ef7f817 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98quater-binding-royal-decree p-2c0f285dbe05bef0cf6ed745 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 13 mei 2016.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlagen
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, en nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300;
Overwegende dat de sociale gesprekspartners zich overeenkomstig artikel 4 van de collectieve arbeidsovereenkomst nr. 98 ertoe verbinden om de twee jaar te evalueren of de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden inhoudelijk moet worden bijgewerkt;
Overwegende dat bij die evaluatie rekening moet worden gehouden met de nieuwe ecologische inzichten en beleidsontwikkelingen, maar ook met de nood aan stabiliteit van het stelsel van de ecocheques;
```

### nar-cao-98quater-binding-royal-decree p-7e3341965c1cb118b008acf1 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98quater-binding-royal-decree p-926c821dae659c6152e6c31c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2016.
Zij is gesloten voor onbepaalde tijd. Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 mei 2016.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Lijst van producten en diensten die met ecocheques aangekocht kunnen worden.
I. Energiebesparing
A. Aankoop, plaatsing en herstelling van de volgende producten met het Europese energielabel vanaf de klasse :
- A++ : * huishoudelijke afwasmachines;
* koelkasten, diepvriezers en combinaties daarvan;
* huishoudelijke wasmachines, droogtrommels en combinaties daarvan;
- A+ : televisies, ovens en afzuigkappen, ruimteverwarmingstoestellen en warmwatertoestellen;
- B : stofzuigers en elektrische lampen, verlichtingsarmaturen en ledverlichting;
B. Aankoop en plaatsing van producten die specifiek bestemd zijn voor de isolatie van woningen;
C. Bouw en renovatie van woningen met een energienorm die voldoet aan de Europese criteria voor bijna-energieneutrale gebouwen of passiefwoningen;
D. Aankoop van diensten en aankoop, plaatsing, herstelling en onderhoud van producten die zorgen voor energiebesparing in woningen, namelijk hoogrendementsketels, systemen voor warmteregeling en thermostatische kranen, hoogrendementsglas (U-waarde van maximum 0,8), energie-audits, audits via infraroodthermografie en luchtdichtheidstests;
E. Aankoop, plaatsing, herstelling en onderhoud van apparaten die consumenten bewust maken van hun energieverbruik en apparaten die de energie registreren en meten;
F. Aankoop, plaatsing, herstelling en onderhoud van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwin-ning).
II. Hernieuwbare energie
```

### nar-cao-98quater-binding-royal-decree p-aa6783e725b8a85ec11c4a07 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
A. Aankoop, plaatsing, herstelling en onderhoud van elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
B. Aankoop en plaatsing van producten voor huishoudelijk gebruik waarmee hernieuwbare energie kan worden opgewekt, namelijk fotovoltaïsche panelen, zonneboilers, zonnecollectoren, warmtepompen en windturbines, inclusief meters en omvormers om die producten aan het elektriciteitsnet te koppelen.
III. Waterbesparing en -beheer
A. Aankoop en plaatsing van spaardouchekoppen;
B. Aankoop, plaatsing, herstelling en onderhoud van recuperatietanks voor regenwater;
C. Aankoop, plaatsing en herstelling van hulpstukken voor waterbesparing op kranen;
D. Aankoop, plaatsing en herstelling van spoelbakken voor toiletten met spaarknop;
E. Aankoop en plaatsing van grastegels (met honingraatstructuur) en waterdoorlatende tegels.
IV. Bevordering duurzame mobiliteit
A. Aankoop, plaatsing, herstelling en onderhoud van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Aankoop, plaatsing, herstelling en onderhoud van een LPG-installatie in personenwagens;
C. Aankoop van vervoerbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Huur, aankoop, herstelling en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, aankoop van fietsonderdelen en fietstoebehoren. Huur, aankoop, herstelling en onderhoud van elektrische scooters;
E. Diensten voor de terbeschikkingstelling van - al dan niet elektrische - deelfietsen en -auto's zonder chauffeur;
F. Cursussen ecodriving;
G. Verplaatsingen met de autocar;
H. Aankoop, plaatsing en herstelling van herlaadpalen om een elektrisch voertuig op te laden, met inbegrip van de aankoop van kabels die specifiek bestemd zijn voor aansluiting op die palen en van abonnementen die uitsluitend bestemd zijn voor aansluiting op die palen, met uitsluiting van de kosten van het elektrisch verbruik.
V. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Aankoop van compostvaten of compostbakken;
```

### nar-cao-98quinquies-binding-royal-decree p-c4f1df8286b13d458fc8cfa1 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 21 november 2017
Numac : 2017205666
2017205666
```

### nar-cao-98quinquies-binding-royal-decree p-5c6bfb61da4b6a32d7f1ee80 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
2 NOVEMBER 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98quinquies-binding-royal-decree p-6ba58bf9edc28d94a63e89c7 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98quinquies-binding-royal-decree p-099fa2cd2fb1d38ed95738e2 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Ciergnon, 2 november 2017.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300 en de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300;
Overwegende het advies nr. 2.029 van 24 maart 2017 en het advies nr. 2.033 van 23 mei 2017 van de Nationale Arbeidsraad;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98quinquies-binding-royal-decree p-4007d099463a71e141308a51 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98quinquies-binding-royal-decree p-78bd0146e62f2e5b7f60afc4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2017.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 2 december2017.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR VAN DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
Op 23 mei 2017 hebben de in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties een collectieve arbeidsovereenkomst gesloten tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
Die wijziging heeft meer bepaald tot doel de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden te verbeteren en te vereenvoudigen. Met de eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhandelingscycli.
De in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties hebben het dan ook noodzakelijk geacht de commentaar bij artikel 4 van de collectieve arbeidsovereenkomst nr. 98 te vervangen door de volgende commentaar :
"Commnetaar
De producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen.
Zo zullen de sociale gesprekspartners een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan de nieuwe ecologische inzichten en de beleidsontwikkelingen inzake ecologische innovatie.
Met het oog op verbetering van de lijst, zal die evaluatie om de twee jaar, in de even jaren, plaatsvinden. Met de eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhandelingscycli.
Die evaluatie kan gebeuren op basis van voorstellen van de bevoegde overheden en andere concrete aanpassingsvoorstellen die voldoen aan de door de Nationale Arbeidsraad vastgestelde criteria en die rechtstreeks aan de Nationale Arbeidsraad worden bezorgd uiterlijk op 30 juni van het jaar waarin de betreffende evaluatie plaatsvindt, meer bepaald op 30 juni van elk even jaar."
Gezien om te worden gevoegd bij het koninklijk besluit van 2 november 2017.
De Minister van Werk,
K. PEETERS
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98quinquies-binding-royal-decree p-d6e112d967411fc054a14f41 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2017/11/02/2017205666/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 21 november 2017
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-6-binding-royal-decree p-7329d59733de197a87da3b3b (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 10 september 2019
Numac : 2019203597
2019203597
```

### nar-cao-98-6-binding-royal-decree p-30b91749a4e601443abab079 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 AUGUSTUS 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-6-binding-royal-decree p-1ec87aac8db70a1702e6515d (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-6-binding-royal-decree p-1d78937227fd389374f7a8b5 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 augustus 2019.
FILIP
Van Koningswege :
De Minister van Werk,
W. BEKE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300 en de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.096 van 25 september 2018 en het advies nr. 2.136 van 16 juli 2019;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-6-binding-royal-decree p-3c817461f5d9f562cd611ce3 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-6-binding-royal-decree p-57fdc94e2ecd497d7a3640df (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2019.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 17 augustus 2019.
De Minister van Werk,
W. BEKE
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98-6-binding-royal-decree p-f1b03c69589d5da75389bed2 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2019/08/17/2019203597/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 10 september 2019
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-7-binding-royal-decree p-9b89e84d9261eef6c534f668 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 5 mei 2021
Numac : 2021040985
2021040985
```

### nar-cao-98-7-binding-royal-decree p-ee7ca24a0d5aee308b5ab8db (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 MAART 2021. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-7-binding-royal-decree p-3ec08ae0a8e341f42ace8295 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-7-binding-royal-decree p-4b580abee8b49c8279754b3d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 maart 2021.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300 en de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019 geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019 en het advies nr. 2.200 van 3 maart 2021;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de eco-cheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-7-binding-royal-decree p-3a4e374f69739b707e031544 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-7-binding-royal-decree p-00ba43d494087481825e7e35 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2021.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van28 maart 2021.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 28 maart 2021.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-7-binding-royal-decree p-8bfbfc214a0bd4724bfa31bf (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2021/03/28/2021040985/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 mei 2021
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-8-binding-royal-decree p-24a821084011ec46a41e6410 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 4 oktober 2021
Numac : 2021032799
2021032799
```

### nar-cao-98-8-binding-royal-decree p-7ba63ca8ba87eef5192a2642 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
16 SEPTEMBER 2021. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-8-binding-royal-decree p-8b851c0eba6efc98921ef842 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-8-binding-royal-decree p-5de1a33250e2ad29345bc8f3 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 16 september 2021.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300 en de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300 en de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021 en nr. 2.232 van 13 juli 2021;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-8-binding-royal-decree p-99b3db3348407e4c3656c3d6 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-8-binding-royal-decree p-3d19feb0d5ffac103379c165 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van 16 september 2021.
De Minister van Werk,
P.-Y. DERMAGNE
Bijlage aan de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 16 september 2021.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-8-binding-royal-decree p-2d412b7d5ee77f640d75d2b4 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2021/09/16/2021032799/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 4 oktober 2021
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-9-binding-royal-decree p-640c6611ae21b30ca9d0f347 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 5 mei 2022
Numac : 2022040424
2022040424
```

### nar-cao-98-9-binding-royal-decree p-f4dba7f3c4eb500407e70e26 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 MAART 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-9-binding-royal-decree p-38feeb012ece1c5ffd12c326 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-9-binding-royal-decree p-5b58962afe2f3c8648e38d42 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 mars 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98 ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019 geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021 geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300 en de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021 geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021 en nr. 2.260 van 21 december 2021;
```

### nar-cao-98-9-binding-royal-decree p-39801ae455d5a3d3e7970e7d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-9-binding-royal-decree p-2d95d8de8c154837fd79c9a9 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2022.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 maart 2022.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 15 maart 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-9-binding-royal-decree p-7db2e6487c1f6fe0fbea0f28 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2022/03/15/2022040424/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 mei 2022
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-10-binding-royal-decree p-a72c68c258597ffc3a325072 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 28 juni 2023
Numac : 2023041347
2023041347
```

### nar-cao-98-10-binding-royal-decree p-b3e7137ad4b7debb013d3a52 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 APRIL 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-10-binding-royal-decree p-387addab5ad0f1507e32e625 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-10-binding-royal-decree p-fce53c01e6a31e23dcf220e6 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 april 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betref-fende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300 en de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021 en nr. 2.302 van 28 juni 2022;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-10-binding-royal-decree p-418fdbf0a8c6a33da728fa84 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-10-binding-royal-decree p-d6c885cff4c687baf82e9301 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2023.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 april 2023.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98-10-binding-royal-decree p-848df57996a438754b2ac912 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2023/04/07/2023041347/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 juni 2023
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-11-binding-royal-decree p-1440328e1fe9e65e39d44fc0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 5 november 2025
Numac : 2025006046
2025006046
```

### nar-cao-98-11-binding-royal-decree p-b1498b677ceb930acab0a05f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 OKTOBER 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-11-binding-royal-decree p-79b8ae31c4163189bd011428 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-11-binding-royal-decree p-ece692ae53ccbed5feed3516 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 oktober 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98 ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300 en de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024 en nr. 2.452 van 15 juli 2025;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-11-binding-royal-decree p-4239d03e7b615ff4bed59c27 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. . De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-11-binding-royal-decree p-8fd3eef2de1663bf6c6a96c0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 15 juli 2025.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 oktober 2025.
De Minister van Werk,
D. CLARINVAL
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 23 oktober 2025.
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-11-binding-royal-decree p-26d0e5390e141a63ce3e1972 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/10/23/2025006046/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 november 2025
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-078bc36012699945ab3a048e (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Dossiernummer : 2026032203
Naar boven
Naar boven
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-c8c41ec594c56cff3fc5e8f4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Titel
2026002149
22 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 april 2026
Nummer: 2026002149
bladzijde: 19635
Dossiernummer: 2026-03-22/03
Inwerkingtreding : 1 juni 2026
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-f1edbaaf037d1fddbc033c6c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Inhoudstafel
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-cdd8aad6fcd5f27157c0497b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Tekst
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-1fa3e03fc7828621cdb9f92b (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-72626e88560c1320dd710dba (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage.
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300, de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300 en de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024, nr. 2.452 van 15 juli 2025 en nr. 2.479 van 24 februari 2026;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
Overwegende dat de lijst van de producten en diensten die met ecocheques aangekocht kunnen worden, exhaustief en limitatief is en transparant, duidelijk en makkelijk toepasbaar moet zijn;
Overwegende dat de stabiliteit van de lijst, die voortaan in principe om de twee jaar in de even jaren wordt geëvalueerd, moet worden gewaarborgd;
Overwegende dat de sociale gesprekspartners evenwel zijn overeengekomen dat toekomstige evaluaties van de lijst, als daar reden toe is, op kortere termijn kunnen worden opgestart;
Overwegende dat de sociale gesprekspartners zich er in het advies nr. 2.452 van 15 juli 2025 toe hebben verbonden de rubriek "Energievriendelijke elektro" van de lijst te herzien, op basis van de resultaten van een grondige analyse van de gegevens over de beschikbaarheid op de Belgische markt, per energieklasse, van elektrische apparaten met het Europese energielabel;
Overwegende dat bij die analyse rekening werd gehouden met zowel de EPREL-gegevens van de FOD Economie als met de resultaten van een grondig onderzoek door de Nationale Arbeidsraad naar zowel de beschikbaarheid in een aantal winkels (aantal modellen) als de prijzen van bepaalde elektrische apparaten, uitgesplitst per energieklasse;
Overwegende dat de sociale gesprekspartners de lijst bovendien evalueren rekening houdend met opvallende evoluties van bepaalde ecologische opvattingen, met name op het gebied van duurzame consumptie en productie;
Overwegende de evaluatiecriteria die door de sociale gesprekspartners zijn ontwikkeld in het advies nr. 1.928 van 24 maart 2015 en in hun daaropvolgende adviezen, waaronder het advies nr. 2.479 van 24 februari 2026, voor het al dan niet opnemen van labels in de lijst;
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-15d3e96dc609065281927e5f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-ba66c865b45a030a31288ab4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
(Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638)(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-3eb9b22483b791b64c14a430 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Handtekening
Gegeven te Brussel, 22 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-eco-cheques-coordinated p-e07471d84f5cdf2657b6e287 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
GECOÖRDINEERDE VERSIE
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE
ECOCHEQUES, GEWIJZIGD DOOR DE COLLECTIEVE ARBEIDSOVEREENKOMSTEN NR. 98 BIS
VAN 21 DECEMBER 2010, NR. 98 TER VAN 24 MAART 2015, NR. 98 QUATER VAN 26 JANUARI
2016, NR. 98 QUINQUIES VAN 23 MEI 2017, NR. 98/6 VAN 16 JULI 2019, NR. 98/7 VAN 3 MAART 2021,
NR. 98/8 VAN 13 JULI 2021, NR. 98/9 VAN 21 DECEMBER 2021, NR. 98/10 VAN 24 JANUARI 2023 EN
NR. 98/11 VAN 15 JULI 2025
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van
de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en onderne-
mingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van
de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor
werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zoge-
naamde ecocheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, de infor-
matieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen
ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers …
```

### nar-cao-98-eco-cheques-coordinated p-2e26fec89ff4f034a7919f3b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
op 20 februari 2009 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I - ONDERWERP EN TOEPASSINGSGEBIED
```

### nar-cao-98-eco-cheques-coordinated p-aca41d850a24ab74d1ce55da (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 7
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als
de bepalingen van het koninklijk besluit tot invoeging van een artikel 19 quater in het koninklijk besluit van 28
november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van
een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval
gelden voor de ecocheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amende-
mentsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan
in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op twintig februari tweeduizend en negen.
***
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van artikel 4.
***
Inwerkingtreding van de collectieve arbeidsovereenkomsten tot wijziging van de cao nr. 98 :
- cao nr. 98 bis : 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de
```

### nar-cao-98-eco-cheques-coordinated p-3e96ce6746c054e9321c8cf1 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
ecocheques die vanaf 1 januari 2011 worden afgegeven.
- cao nr. 98 ter: 1 juni 2015.
- cao nr. 98 quater: 1 maart 2016
- cao nr. 98 quinquies: 1 juni 2017
- cao nr. 98/6: 1 september 2019
- cao nr. 98/7: 1 maart 2021
- cao nr. 98/8 : 1 september 2021
- cao nr. 98/9 : 1 januari 2022
- cao nr. 98/10 : 1 maart 2023
- cao nr. 98/11 : 15 juli 2025
7 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 4).
cao 98/4. 15.07.2025
Bijlage: Lijst van de producten en diensten die met ecocheques aangekocht kunnen worden. In werking op 15 juli 2025 ©
ECOLOGISCHE PRODUCTEN & DIENSTEN
Duurzaam omgaan met energie en water Biologische producten
• Alle producten en diensten die er specifiek op gericht zijn om water en energie te besparen Biologische landbouw – Voedingsproducten
• Alle producten en diensten om woningen te isoleren (thermisch en akoestisch)
• Alle producten die uitsluitend werken op hernieuwbare energie of die hernieuwbare • Alle producten met het EU-logo voor biologische productie
energie kunnen opwekken
• Alle producten met het Biogarantie-label
```

### nar-cao-98-eco-cheques-coordinated p-87e08f1213616fdda2974ddf (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
• Alle producten gekocht in een Biogarantie-winkel
• Alle producten van de zee met het MSC-label
Energievriendelijke elektro
• Koelapparaten voor huishoudelijk gebruik
Cosmetica-, hygiëne- en verzorgings-, onderhoudsproducten
van klassen A, B, C of D
• Huishoudelijke vaatwassers van klassen
• Alle producten met het Ecogarantie-label
A, B of C
• Huishoudelijke wasmachines en huishoudelijke
• Alle producten met het COSMEBIO-label die over een “bio”-logo beschikken
was-droogcombinaties van klasse A
• Droogtrommels van klassen A of B
• Smartphones en slatecomputers (tablets)
van klasse A
• Elektronische beeldschermen, met inbegrip
Textielproducten
van televisies en schermen van klassen
A, B, C, D of E
• Alle textielproducten met het GOTS-label
```

### nar-cao-98-eco-cheques-coordinated p-639bf1442b17d71fe1f5834f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 6 bis
Wanneer voor de referteperiode waarvoor ecocheques worden toegekend, het totale bedrag van die ecocheques
minder dan 10 euro bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, ver-
hoogd met 50 %, toevoegen aan het loon.] 7
HOOFDSTUK VI - SLOTBEPALINGEN
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-2f838152824b158e1801f9cd (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 5. De werknemers kunnen met eco-cheques alleen de producten of diensten van ecologische aard aankopen die expliciet opgenomen zijn in de bij deze overeenkomst gevoegde lijst.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-7951e68d5925203bd4b7c35e (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van ecologische aard moet worden aangevuld. Ze verbinden zich ertoe om de twee jaar te evalueren of die lijst inhoudelijk moet worden bijgewerkt.
Commentaar : de producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen. Zo zullen de sociale partners ieder jaar nagaan of er ecologische diensten en producten aan de lijst moeten worden toegevoegd. Verder zullen zij om de twee jaar een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan nieuwe ecologische inzichten en beleidsontwikkelingen inzake ecologische innovatie.
Die evaluaties kunnen gebeuren onder meer op basis van voorstellen gedaan door de bevoegde overheden.
HOOFDSTUK IV. - Informatieverstrekking aan de werknemers
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-5195610e57855aa4aa3f4587 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 7. Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
HOOFDSTUK V. - Wijze van berekening van het aantal aan de werknemers toe te kennen eco-cheques
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-b89479c0846d006c68adc35c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-645a626208329011953d9970 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98bis-binding-royal-decree p-e3d9287a0b6471a1e66c35aa (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. In de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques wordt een artikel 5bis ingevoegd, luidende :
"Art. 5bis. Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven.".
```

### nar-cao-98bis-binding-royal-decree p-7a34097b7b3ca0860d51fd29 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd, luidende :
"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."
```

### nar-cao-98bis-binding-royal-decree p-c645a61b5706043d231463a8 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 3. In artikel 6, § 3, eerste alinea van dezelfde collectieve arbeidsovereenkomst worden de woorden "of vakantiegeld" opgeheven en wordt de zin verder aangevuld als volgt : "of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"
Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-dc6c9939733605f84981d786 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-bc2a5fac5f75e30364fa878c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden “als Art. 63. Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
dader, mededader of medeplichtige, in België of in het buitenland, tot coauteur ou complice, en Belgique ou à l’étranger, à une peine
een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit principale correctionnelle ou criminelle, même assortie d’un sursis,
een gevangenisstraf, een geldboete, een werkstraf, een elektronisch consistant en un emprisonnement, une amende, une peine de travail,
toezicht of een autonome probatie” vervangen door de woorden “als une surveillance électronique ou une probation autonome” sont
dader of deelnemer, in België of in het buitenland, tot een in remplacés par les mots “qu’auteur ou participant à une peine principale
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-b37ae64fa60f9d84ede1fa20 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij: Nous avons arrêté et arrêtons :
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-cdc8f33f4240d13ce158fdce (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 98/12 van n° 98/12 du 24 février 2026, reprise en annexe, conclue au sein du
24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging Conseil national du Travail, modifiant la convention collective de
van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betref- travail n° 98 du 20 février 2009 concernant les éco-chèques.
fende de ecocheques.
19636 BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-107d68eb2363a61a4aa2b5d0 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 22 maart 2026. Donné à Bruxelles, le 22 mars 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026 Convention collective de travail n° 98/12 du 24 février 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van Modification de la convention collective de travail n° 98 du
20 februari 2009 betreffende de ecocheques (Overeenkomst geregis- 20 février 2009 concernant les éco-chèques (Convention enregistrée le
treerd op 12 maart 2026 onder het nummer 198462/CO/300) 12 mars 2026 sous le numéro 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités; et les commissions paritaires;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering Vu l’arrêté royal du 28 novembre 1969 pris en exécution de la loi du
van de wet van 27 juni 1969 tot herziening van de besluitwet van 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-be91438f23c8d1fa263e288e (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van Article 1er. La liste des produits et services écologiques pouvant être
20 februari 2009 betreffende de ecocheques gevoegde lijst van de acquis avec des éco-chèques annexée à la convention collective de
ecologische producten en diensten die met ecocheques kunnen worden travail n° 98 du 20 février 2009 concernant les éco-chèques est
aangekocht, wordt vervangen door de bij deze collectieve arbeidsover- remplacée par la liste annexée à la présente convention collective de
eenkomst gevoegde lijst. travail.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-898ea5fba0968a5a2fc78028 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 2. La présente convention collective de travail entre en vigueur
1 juni 2026. le 1er juin 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest Elle est conclue pour une durée indéterminée. Elle pourra être révisée
gerede ondertekenende partij worden herzien of opgezegd, met ou dénoncée à la demande de la partie signataire le plus diligente,
inachtneming van een opzeggingstermijn van zes maanden. De orga- moyennant un préavis de six mois. L’organisation qui prend l’initiative
nisatie die het initiatief tot herziening of opzegging neemt, moet in een de la révision ou de la dénonciation doit indiquer, par lettre ordinaire
gewone brief aan de voorzitter van de Nationale Arbeidsraad de adressée au président du Conseil national du Travail, les motifs et
redenen ervan aangeven en amendementsvoorstellen indienen; de déposer des propositions d’amendements que les autres organisations
andere organisaties verbinden zich ertoe die binnen een maand na s’engagent à discuter au sein du Conseil national du Travail dans le
ontvangst ervan, in de Nationale Arbeidsraad te bespreken. délai d’un mois de leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 mars 2026.
22 maart 2026.
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
19638
Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-
tievearbeidsovereenkomstnr.98van20februari2009betreffendedeecocheques
  
           

```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-07bbd872c96faeae45bce516 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
  

"&))*+&,"!'-) .&/"0!1! "0+/"0
!!!!!  
            
        
         #(
(
 
      ! 
  !  
#!  !!!2 3(
"  !  
)"% 
#!  !!!!!!!!#+&3(

 
   !#$!!%!& 


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-1cd9d78bb596ab27043a2022 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
  


 
%(
  





 
 
 


 "
'


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-af60c37b19c5bd0ac48987bc (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text

+ 3 ' 
        
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Gezienomtewordengevoegdbijhetkoninklijkbesluitvan
DeMinistervanWerk,
D.CLARINVAL
19639
19640
Annexeàlac
conventioncollectivedetravailn°9
°98/12du24février2026,conclueauseinduConseilnationalduTravail,modifiantlaconvention
collectivedetravailn°98du20février2009concernantleséco-chèques
      
  
 

()*+!,-.$-$.)/,'.$0'**1,2!.
!""  #   $ ( # 
       
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-84d3114bca0d74baaf949805 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text


   
     
   
                     *+(

          " 
       "   
- $$ $$$#3 
               ,-&

  - $$ $$$4$$$5  $$$#$.'
 $$%$& '


     
 

  
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-abea7509a58d40820fed0cdc (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
      "    
  $
%    !    '# ( ")$ * ")$ *
      ")$ ( ")$
    !   '# ( #4
    !"   # 2$  ( # # 

&&
     !#
! '#" !   
   !      "
()    !"  3      %
! '     3  *  


 #
*  !+   !   #" !  
 %   
- , #  
          
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-7f0b94d174dcc178b1b2f4a3 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
     
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Vupourêtreannexeàl’arrêtéroyaldu
LeMinistredel’Emploi,
D.CLARINVAL
19641
```

### pc124-cao-2014-06-12-travel-costs p-190af72816ebb5acbf75e08b (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd ais de terugbetaling van de prijs lieu en même temps que le remboursement des frais
van de reiskosten, die op die wijze wordt aangevuld. de déplacement, celui-ci étant ainsi complété.
```

### pc124-cao-2014-06-12-travel-costs p-aafdf4872ab8939051bf44ca (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. Dit écrit à l'ouvrier. Ce détail doit être délivré
detail moet voor de eerste maal maandelijks mensuellement pour la première fois pour
afgegeven worden voor juli 2014. juillet 2014.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van deze appliqué par l'employeur conformément à l'article 3
cao, en het toegekende bedrag. Het wordt samen de la présente CCT et le montant octroyé. Le détail
met de loonfiche afgegeven. est délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale afvaardiging L'ouvrier individuellement ou la délégation syndicale
collectief kunnen de werkgever vrijstellen van deze collectivement peuvent dispenser l'employeur de
verplichting. Daar waar op het niveau van de cette obligation. Là où il existe des accords au
onderneming akkoorden bestaan (individueel of niveau de l'entreprise (individuellement ou
collectief), worden ze herbevestigd of wordt er een collectivement), ceux-ci sont reconfirmés ou un
nieuw akkoord gesloten tegen 30 september 2014. nouvel accord est conclu pour le 30 septembre
2014.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux dispositions
regelingen op ondernemingsniveau met betrekking existantes au niveau de l'entreprise et relatives au
```

### pc124-cao-2014-06-12-travel-costs p-34b15f19e5fb6ddd3504e932 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
tot de wijze en de modaliteiten van de berekening mode et modalités de calcul de la distance
van de werkelijk afgelegde afstand. réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Article 12.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2019-09-30-travel p-b0370f71ff5bf31e05189b19 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd als de terugbetaling van de lieu en même temps que le remboursement des
prijs van de reiskosten, die op die wijze wordt frais de déplacement, celui-ci étant ainsi complété.
aangevuld.
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de tra-
gevers van de ondernemingen die ressorteren onder vail s'applique aux employeurs des entreprises res-
het Paritair Comité voor het Bouwbedrijf en op de ar- sortissant à la Commission paritaire de la Construc-
beiders die zij tewerkstellen. tion et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les ouvrières
arbeidsters tewerkgesteld krachtens een arbeids- occupés en vertu d'un contrat de travail d'ouvrier, vi-
overeenkomst voor werklieden, bedoeld in artikel 2 sé à l'article 2 de la loi du 3 juillet 1978 relative aux
van de wet van 3 juli 1978 betreffende de contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
necessary chemical products and their subsequent application provided that the application
of these products requires a particular knowledge of chemical processes or techniques;
• Soil remediation works, which do not imply the use of specific chemical processes, including
ex situ and in situ cleaning, the storage and/or treatment of the removed and transported
earth;
• Treatment of inert and non-hazardous waste in plants especially used for the treatment of
waste resulting from construction works;
b) Enterprises whose activity is the manufacture and installation or the installation only of all
kinds of wooden objects and products meant to become immovable by their intended use.
Also fall within the scope of this joint committee: the enterprises (in other words, natural or legal
persons or individuals) which usually do not perform any activity in the construction sector but
occasionally carry out construction works for their own account, by appealing to construction workers
specially hired for that purpose, in order to sell the building, in full or in part. The competence of the
joint committee is restricted to the duration of the works and to the aforementioned workers.
This joint committee is not responsible for the seagoing personnel of enterprises performing activities
of dredging at sea.
JC 124 6
Latest modification: 13/10/2026
2 Remuneration
2.1 Wage scale (gross)
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 5. Belong to the category I A:
• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer
more than average ability;
• the blue collar workers who begin their working life and who have obtained a construction
diploma at the end of their full time education. After 6 months their wage amounts minimum
to that of the category II. Within a period of maximum 24 months from the recruitment, they
pass over to the category II A (same employer).The period of 24 months may be reduced by
the employer if the blue collar worker deserves so in his opinion.
JC 124 8
Latest modification: 13/10/2026
• The blue collar workers recruited after completion of an "individuele beroepsopleiding"
(vocational training - IBO via VDAB), a "formation professionnelle individuelle en entreprise"
(individual vocational training in companies - FPle via Bruxelles Formation) and a "Plan
Formation-Insertion" (PFI via FOREM) or an “Individuelle Berufsausbildung im Unternehmen”
(IBU via ADG).
After six months their wage amounts minimum to that of the category II. Within a maximum period of
24 months from recruitment, they shall move to category II A (same employer). At the discretion of the
employer, the period of 24 months can be reduced.
2.1.2.4 Category II
```

### fps-employment-posting-sheet-pc124-en p-3a6513328c3023e00887e720 (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 6. The category II includes blue collar workers who are not completely familiar with one of
professions listed in the Articles 8 and 9.
Also belong to this category: the blue collar workers who demonstrate a certain degree of ability in the
performance of their ordinary work.
Category II workers perform the following functions in particular:
• General construction work: Refractory bricklayer's assistant; bricklayer's assistant; miner's
assistant; plasterer's assistant; ordinary concreter; paving tamper; sandblaster; wrecker; sealer
behind the tamper (road works); gasworker; tarmacker; box leveler and preparer (road works);
ordinary concrete polisher; mastic asphalt preparer; concrete mixer operator; marble polisher;
rail installer; navvy;
• Working in compressed air: Bolt fixer; lead maker; cement projector;
• Demolition and/or removal of asbestos or materials containing asbestos: workers who use
specific protective gear and are exposed to asbestos.
Their salary is increased to at least that of category II A provided they have obtained the person's
certificate after a basic training of 32 hours and after 2 positive evaluations with the same employer (a
first evaluation 6 months after the training, a second 1 year after the training). After a positive
evaluation, they move to category III after 2 years. The evaluation must be carried out according to the
criteria for a positive evaluation defined in the standard evaluation form drawn up by Constructiv, the
welfare fund established for the construction sector.
New entrants who, within one year of employment, have not been enrolled in a training course to
```

### fps-employment-posting-sheet-pc124-en p-e2e1a4df97b6e1e79fd13dcd (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
obtain the relevant person's certificate, automatically move to category II A after one year.
- Various: carter; driver of stationary or mobile steam engines; operator of simple lifting equipment.
2.1.2.5 Category II A
```

### fps-employment-posting-sheet-pc124-en p-37a6eca33d8a2caebf6c1505 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those
workers who demonstrate in the opinion of the employer a more than average ability.
In the marble processing companies and in companies where white and blue stone is cut, the blue
collar workers referred to in Article 6 shall be considered as workers belonging to the category II A.
The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue
collar workers of the category II A.
2.1.2.6 Category III
```

### fps-employment-posting-sheet-pc124-fr p-0ab1757ed6127977b723a616 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 5. Appartiennent à la catégorie I A :
• les ouvriers visés à l'article 4 qui selon l'appréciation de l'employeur ont une aptitude
supérieure à la moyenne ;
• les ouvriers qui entament leur carrière professionnelle et qui ont décroché un diplôme
construction après avoir suivi l'enseignement à temps plein. Après 6 mois, leur salaire s'élève
à au moins celui de la catégorie II. Dans une période de maximum 24 mois à compter de
l'embauche, ils passent à la catégorie II A (même employeur). Cette période de 24 mois peut
être réduite à l'appréciation de l'employeur.
• les ouvriers engagés après avoir terminés un « individuele beroepsopleiding» (IBO via VDAB),
une « formation professionnelle individuelle en entreprise» (FPle via Bruxelles Formation) et
un« Plan Formation-Insertion» (PFI via le FOREM) et un "Individuelle Berufsausbilding im
Unternehmen" (IBU via le ADG).
Après 6 mois, leur salaire s'élève à au moins celui de la catégorie II. Dans une période de maximum 24
mois à compter de l'embauche, ils passent à la catégorie II A (même employeur). Cette période de 24
mois peut être réduite à l'appréciation de l'employeur.
2.1.2.4 Catégorie II
```

### fps-employment-posting-sheet-pc124-fr p-d463442ba358d170b7a9b928 (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 6. Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la connaissance complète
d'un des métiers énumérés aux articles 8 et 9.
Appartiennent également à la présente catégorie : les ouvriers qui, dans l'exécution de leur travail
coutumier, font preuve d'une certaine habileté.
Sont notamment exercées par des ouvriers de la catégorie II les fonctions suivantes:
• Travaux généraux de construction: aide-fumistes; aide-maçons; aide-mineurs; aide-
plafonneurs; bétonneurs ordinaires; dameurs de pavage; décapeurs au jet de sable;
démolisseurs; dresseurs de joints derrière la dameuse (travaux routiers); gaziers;
goudronneurs; niveleurs et préparateurs du coffre (travaux routiers); polisseurs de béton
ordinaires; préparateurs d'asphalte coulé; préposés à la conduite de la bétonnière; polisseurs
de marbre; poseurs de rails; terrassiers;
• Travaux dans l'air comprimé: fixeurs de boulons; mateurs de plomb; projecteurs de ciment;
• Démolition et/ou retrait d'amiante ou de matériaux contenant de l'amiante: les ouvriers qui
utilisent des moyens de protection spécifiques et qui sont exposés à l'amiante.
Les ouvriers qui utilisent des moyens de protection spécifiques et qui sont exposés à l'amiante. Leur
salaire est augmenté jusqu'au moins celui de la catégorie lIA pour autant qu'ils ont obtenu le certificat
de personne après une formation de base de 32heures et après 2 évaluations positives auprès du
même employeur (une première évaluation 6 mois après la formation, une deuxième 1 ans après la
formation). Après une évaluation positive ils passent après 2 ans en catégorie III. L'évaluation doit se
faire selon les critères pour arriver à une évaluation positive définis dans le formulaire standard
```

### fps-employment-posting-sheet-pc124-fr p-d97cf598863e8beab37bc425 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
d'évaluation élaboré par Constructiv, le fonds de sécurité d'existence institué pour le secteur de (a
construction.
Les nouveaux entrants qui dans l'année suivant l'engagement n'ont pas été inscrits à une formation
afin d'obtenir le certificat de personne visé, passent automatiquement après 1 ans dans la catégorie
IIA.
Divers: charretiers; chauffeurs de machines à vapeur fixes ou mobiles; préposés aux appareils simples
de levage.
CP 124 9
Dernière adaptation: 13/10/2026
2.1.2.5 Catégorie II A
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (cited by lk-69851fdc-ced9-456e-86f0-5c1685dc143d, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-5f9ca06baa38584ef901f81b (context by lk-69851fdc-ced9-456e-86f0-5c1685dc143d)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c2ddd8d42ba98806af9fdeb3 (cited by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein verplaatsten Pour les ouvriers qui se déplacent en train, le
is het bedrag van de terugbetaling van de reiskosten montant du remboursement des frais de déplace-
opgenomen in barema A. Dit barema bepaalt het ment est repris dans le barème A. Ce barème déter-
wekelijks verschuldigd bedrag per afstand in mine le montant hebdomadaire dû pour la distance
kilometer, zoals vermeld op de treinkaart of op de en kilomètres mentionnée sur la carte-train ou sur le
website van de NMBS. site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du remboursement
bedrag van de terugbetaling van de reiskosten opge- des frais de déplacement est repris dans le barème
nomen in barema B. Dit barema bepaalt het B. Ce barème détermine le montant hebdomadaire
wekelijks verschuldigd bedrag voor de werkelijke dû pour la distance totale réellement parcourue par
totale afstand die per dag wordt afgelegd. jour.
Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,
,
vervoer wordt het bedrag van de terugbetaling van le montant du remboursement des frais de déplace-
de reiskosten vermeld in de barema's A en B aange- ment mentionné dans les barèmes A et B est
past. De nieuwe barema's maken telkens het voor- adapté. Les nouveaux barèmes feront à chaque fois
werp uit van een document dat, na akkoord van de l'objet d'un document qui, après accord des parties
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (cited by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (context by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-training-employment-cao-2021-12-16 p-f7555311eead3e5e649055b8 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 46. De inhoud van het Article 46. Le contenu du programme de formation
opleidingsprogramma wordt opgesteld, op grond est établi, sur la base de l'évaluation visée à
van de evaluatie bedoeld bij artikel 45 van deze l'article 45 de cette convention, par l'employeur et
overeenkomst door de werkgever en de meester- Ie maître-mentor en collaboration avec
mentor in samenwerking met Constructiv. Het Constructiv. Le programme de formation est
opleidingsprogramma bestaat hoofdzakelijk uit uren composé principalement d'heures de formation
praktische opleiding en bijkomstig uit uren pratique et accessoirement d'heures de formation
aanvullende theoretische opleiding aangepast aan théorique complémentaire adaptée au métier.
het beroep.
```

### pc124-training-employment-cao-2021-12-16 p-64f907bdd47ac3d1511e3f3c (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 47. §1. Voor het deel van het Article 47. § 1er• Pour la partie du programme de
opleidingsprogramma dat betrekking heeft op de formation qui concerne la formation pratique, le
praktijkopleiding mag de meester-mentor bedoeld maître-mentor visé à l'article 39 peut assurer
bij artikel 39 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum
begeleiden. 3 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-50d0a4f8e20fcefb985feeac (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§2. Voor het deel van het opleidingsprogramma dat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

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
Belgisch Staatsblad
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-training-employment-cao-2021-12-16 p-6dcca5a52b8b7a832ca1366b (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Hoofdstuk 2. Aanmoedigingspremies voor Chapitre 2. Primes d'encouragement aux
alternerende jongeren jeunes en alternance
```

### pc124-training-employment-cao-2021-12-16 p-edc060ba716d6479065d7fd7 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article 1er de cette
onderneming bedoeld bij artikelivan deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 16 décembre
bepaald bij Hoofdstuk 5 van de cao van 16 2021 relative à l'insertion durable, réinsertion et
december 2021 over duurzame beroepsintegratie, formation professionnelle des groupes à risque.
herintegratie en opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 4
```

### pc124-training-employment-cao-2021-12-16 p-629c777fcf0d167ccf2d736c (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiv een aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-2ec382bb78d5af87b807cd43 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par Ie § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 16 définie par le Chapitre 5 de la CCT du 16 décembre
december 2021 wordt de aanmoedigingspremie 2021, la prime d'encouragement prévue par l'article
bedoeld bij artikel 11 van deze overeenkomst hem 11 de cette convention lui est octroyée par
door Constructiv toegekend. Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-e8ecb322b4eee6b04224865a (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § t=. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de jongere op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-d384a3d8257f36907a3ceb98 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 5
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-training-employment-cao-2021-12-16 p-ba088acb410d403240c0918b (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikelivan deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 16
16 december 2021 over de duurzame décembre 2021 relative à l'insertion durable,
beroepsintegratie, herintegratie en opleiding van réinsertion et formation professionnelle des
risicogroepen, dan wordt de aanmoedigingspremie groupes à risque, la prime d'encouragement prévue
bepaald bij artikel 11 van deze overeenkomst hem par l'article 11 de cette convention lui est octroyée
door Constructiv toegekend. par Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-c7256056988e0c8c23a7b7a4 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-training-employment-cao-2021-12-16 p-e091b962b8895edd79bb0faf (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 16 du Chapitre 5 de la CCT du 16 décembre 2021
december 2021 over de duurzame relative à l'insertion durable, réinsertion et
beroepsintegratie, herintegratie en opleiding van formation professionnelle des groupes à risque.
risicogroepen.
Artikel15. Het Beheerscomité bedoeld in artikel23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
```

### pc124-training-employment-cao-2021-12-16 p-63614f227be4331467de9740 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 6
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
TitellIl. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er• Dispositions générales
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-81de14b4343547a1d5163fa1 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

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
Belgisch Staatsblad
Inhoudstafel van 20 september 2022
Numac : 2022202102
2022202102
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-410a1f8e4460fff1ea4b5e0f (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MEI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-9d64f5e0a3db32280761db97 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-61e0d59ff182cf08b5e3cfd6 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3bfb6d98de4a02b9f4b16762 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-08870a8573391c08e7d0162f (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3980ded894b3c9a171f60f79 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 34. Deze overeenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van hoofdstuk V.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 mei 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-ec94a77eda6d240753b38b0c (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2022-09-20&lg_txt=n&numac_search=2022202102 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 september 2022
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### fps-employment-posting-sheet-pc124-en p-e5dea6e057fdb7de714848e5 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Latest modification: 13/10/2026
Joint Committee for construction (JC 124)
This information sheet lists the wages and other terms of employment as concluded by collective labour
agreement (CLA) in the joint committee and must therefore be paid at least as remuneration to workers
employed in Belgium according to the position performed, as the terms and conditions of employment
apply to them.
These wages and other provisions also apply to posted workers, when this CLA has been declared
binding by Royal Decree. The provisions of such a CLA come into force 10 days after publication of the
Royal Decree in the Belgian Official Gazette, with retroactive effect (up to a maximum of one year before
publication in the Belgian Official Gazette).
You can check whether the CLA has been declared binding and when (date of publication) by
consulting the CLA in the Belgian Official Gazette or by checking the relevant information on the
website of the FPS Employment Labour and Social Dialogue in the section CLA search ("CAO zoeken"
in Dutch or Recherche CCT in French )
With this wage data, this document meets the conditions for information in accordance with the
Directive (EU) 2020/1057 of the European Parliament and of the Council of 15 July 2020 laying down
specific rules with respect to Directive 96/71/EC and Directive 2014/67/EU for posting drivers in the
road transport sector and amending Directive 2006/22/EC as regards enforcement requirements and
Regulation (EU) No 1024/2012.
This sheet is regularly updated. Posted workers and their employers are advised to consult the sheets
```

### fps-employment-posting-sheet-pc124-en p-05aefb71ec58ed02c94b975c (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
regularly during the period of posting. The date of the last update is indicated in the top right-hand
corner.
The information given concerns complex matters. The FPS Employment, Labour and Social Dialogue
cannot be held responsible for any imperfections. Corrections, adaptations and suggestions are
always welcome at the following address: rct@emploi.belgique.be
More general information about posting can be found on our website section Posting
JC 124 1
Latest modification: 13/10/2026
Contents
1 Scope of application .............................................................................................................. 4
2 Remuneration ........................................................................................................................ 7
2.1 Wage scale (gross) ........................................................................................................................... 7
2.1.1 Adults ............................................................................................................................................. 7
2.1.2 Job classification .......................................................................................................................... 8
2.1.3 Assessment of professional competence ................................................................................. 11
2.1.4 Lower managerial staff ............................................................................................................... 11
2.1.5 Validity ......................................................................................................................................... 11
2.2 Bonuses/Allocations ...................................................................................................................... 11
2.2.1 Fidelity stamps ............................................................................................................................ 11
2.2.2 Seniority bonus ............................................................................................................................ 14
```

### fps-employment-posting-sheet-pc124-fr p-dd61114ab1988eb647552089 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Dernière adaptation: 13/10/2026
Commission paritaire de la construction (CP 124)
Dans cette fiche d'information, les salaires et autres conditions de travail sont mentionnés tels qu'ils
ont été fixés par une convention collective de travail (CCT) dans la commission paritaire et doivent
donc être payés au minimum aux travailleurs employés en Belgique, conformément à la fonction
exercée et aux conditions de travail qui leur sont applicables.
Ces salaires et autres dispositions s'appliquent également aux travailleurs détachés, lorsque cette
CCT a été déclarée rendue obligatoire par arrêté royal. Les dispositions d'une telle CCT entrent en
vigueur 10 jours après la publication de l'arrêté royal au Moniteur belge, avec effet rétroactif (jusqu'à
un maximum d'un an avant la publication au Moniteur belge).
Vous pouvez vérifier si la CCT a été déclarée rendue obligatoire et quand (date de publication) en
consultant la CCT au Moniteur belge ou en vérifiant les informations pertinentes sur le site internet du
SPF ETCS – rubrique Recherche CCT
Avec ces données salariales, ce document remplit les conditions d’information conformément à la
Directive (UE) 2020/1057 du Parlement européen et du Conseil du 15 juillet 2020 établissant des
règles spécifiques en ce qui concerne la directive 96/71/CE et la directive 2014/67/UE pour le
détachement de conducteurs dans le secteur du transport routier et modifiant la directive 2006/22/CE
quant aux exigences en matière de contrôle et le règlement (UE) no 1024/2012.
Cette fiche est régulièrement mise à jour. Il est recommandé aux travailleurs détachés et à leurs
employeurs de consulter régulièrement les fiches pendant la durée du détachement. La date de la
```

### fps-employment-posting-sheet-pc124-fr p-c1449039ae2819a1b117a7c8 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
dernière mise à jour est indiquée en haut à droite.
Les informations données concernent des matières complexes. Le SPF Emploi, Travail et
Concertation sociale ne peut pas être rendu responsable pour d'éventuelles imperfections. Toutes
corrections, adaptations et suggestions sont toujours les bienvenues à l'adresse suivante :
rct@emploi.belgique.be
Vous trouverez plus d’informations générales sur le détachement dans la section Detachement de
notre site Web
CP 124 1
Dernière adaptation: 13/10/2026
Table des matières
1 Champ de compétence .......................................................................................................... 4
2 Rémunération ........................................................................................................................ 7
2.1 Barème salarial (brut) ............................................................................................................ 7
2.1.1 Majeurs .......................................................................................................................................... 7
2.1.2 Classification des fonctions ......................................................................................................... 8
2.1.3 Appréciation du degré de qualification ...................................................................................... 11
2.1.4 Personnel subalterne de maîtrise .............................................................................................. 11
2.1.5 Durée de validité .......................................................................................................................... 11
2.2 Primes/Indemnités .............................................................................................................. 12
2.2.1 Timbres fidélité ........................................................................................................................... 12
```

### fps-employment-posting-sheet-pc124-fr p-42bfffb6c627a48ed5c92ca3 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
2.2.2 Prime d'ancienneté...................................................................................................................... 15
2.2.3 Travail en équipes successives.................................................................................................. 15
2.2.4 Prestations en dehors des limites journalières normales ........................................................ 16
2.2.5 Heures supplémentaires et travail du samedi ........................................................................... 16
2.2.6 Intempéries .................................................................................................................................. 17
2.2.7 Suppléments pour travaux spéciaux .......................................................................................... 18
2.2.8 Indemnités spécifiques dans les entreprises qui produisent et/ou fournissent du béton prêt
à l’emploi ............................................................................................................................................... 23
2.2.9 Supplément de salaire pour des travaux dans l'enceinte des entreprises pétrochimiques en
activité ................................................................................................................................................... 24
3 Remboursement des dépenses de Voyage, de Logement et de Nourriture .......................... 24
3.1 Nourriture et logement ........................................................................................................ 25
3.1.1 Logement et nourriture ............................................................................................................... 25
3.1.2 Durée de validité .......................................................................................................................... 25
3.2 Frais de déplacement .......................................................................................................... 26
4 Durée du travail ................................................................................................................... 28
4.1 Durée du travail ................................................................................................................... 28
4.2 10 Jours fériés légaux ......................................................................................................... 29
4.3 20 Jours de vacances légaux .............................................................................................. 29
4.4 Organisation du temps de travail ......................................................................................... 30
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2014-06-12-travel-costs p-75dc61cd48a8faeac3eb6436 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le
.
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social ou
zetel of de plaats van tewerkstelling dienen te le lieu de travail par leurs propres moyens sauf si
gebeuren op eigen kracht uitgezonderd indien de l'employeur met un véhicule à disposition pour ces
werkgever voor deze verplaatsingen een voertuig ter déplacements.
beschikking stelt.
```

### pc124-cao-2014-06-12-travel-costs p-1e3e1c4b4a839d5e46623338 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten berekend forme d'un remboursement des frais de déplace-
op basis van de tarieven van het spoorwegvervoer ment, calculé sur la base des tarifs des chemins de
wanneer de arbeider zich op eigen kracht verplaatst. fer, lorsque l'ouvrier se déplace par ses propres
Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de
die de arbeider eveneens geniet wanneer hij zich mobilité, dont l'ouvrier bénéficie également lorsqu'il
verplaatst met een voertuig dat de werkgever ter be- se déplace avec un véhicule mis à disposition par
schikking stelt. l'employeur.
De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une
een fietsvergoeding in plaats van een terugbetaling indemnité de déplacement à bicyclette au lieu d'un
van de reiskosten en de mobiliteitsvergoeding. remboursement des frais de déplacement et de
l'indemnité de mobilité.
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de arbeiders pour les déplacements, les travailleurs bénéficient
van een terugbetaling van de reiskosten zoals hierna du remboursement des frais de déplacement tel que
bepaald voor de eventuele verplaatsing tussen hun prévu ci-après pour leur déplacement éventuel entre
woonplaats en de opstapplaats en van de leur domicile et l'endroit de prise en charge, ainsi
mobiliteitsvergoeding over het ganse traject. Onder que de l'indemnité de mobilité pour la totalité du
opstapplaats wordt verstaan de op onder- trajet. L'endroit de prise en charge est l'endroit
```

### pc124-cao-2014-06-12-travel-costs p-6d16d0918e065840649fb6f5 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et
tot waar de arbeider gebruik maakt van het voertuig jusqu'où l'ouvrier peut utiliser le véhicule mis à
dat de werkgever ter beschikking stelt. disposition par l'employeur.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 1
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2014-06-12-travel-costs p-f48a2d0387d149e449c02f16 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 7. De patronale tussenkomst wordt, voor wat Article 7. L'intervention patronale est scindée pour
betreft zijn berekeningswijze, in twee delen gesplitst. sa comptabilisation en deux parties. La première
Het eerste deel betreft de normale verplaatsing tus- concerne le déplacement normal courant entre le
sen de woonplaats en de sociale zetel of de opstap- domicile et le siège social ou l'endroit de prise en
plaats. Het tweede deel betreft de ex-sedentaire ver- charge. La deuxième concerne le déplacement
plaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2021-12-16-risk-groups p-231dfe8a48c62a2a560c95d4 (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 12 van deze collectieve 12 de cette convention collective de travail ait été
arbeidsovereenkomst, afgesloten wordt tussen 1 conclu entre le 1er janvier 2021 et le 31 décembre
januari 2021 en 31 december 2022, geniet de 2022, l'employeur bénéficie d'une prime de
werkgever van een premie van € 1000,00 per jonge 1.000,00 € par jeune ouvrier répondant aux
arbeider die de voorwaarden bepaald door artikel conditions fixées par l'article 13 de cette convention
13 van deze collectieve arbeidsovereenkomst collective de travail.
vervult.
Deze premie wordt ten vroegste betaald in de loop Cette prime est payée, au plus tôt dans le courant
van de 7de maand volgend op het afsluiten van de du 7ème mois qui suit la conclusion du contrat visé à
overeenkomst bedoeld bij artikel 12 van deze l'article 12 de cette convention collective de travail,
collectieve arbeidsovereenkomst, binnen de dans les limites des disponibilités budgétaires de
grenzen van de beschikbare middelen van Constructiv.
Constructiv.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt de de Constructiv détermine les modalités de paiement
betalingsmodaliteiten van deze premie. de cette prime.
```

### pc124-cao-2021-12-16-risk-groups p-bce7ab4ee4b5f48ba717d3d0 (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 28. Na een jaar tewerkstelling in de regeling Article 28. Après un an d'occupation dans le cadre
van de bouwingroeibaan (BI B), kent Constructiv du régime de l'emploi-tremplin construction (ETC),
een premie van € 700 toe aan de jongere die een Constructiv octroie une prime de 700 € au jeune qui
door de gemeenschappen en gewesten a suivi et terminé avec succès un régime de
georganiseerde alternerende opleiding heeft formation en alternance organise par les
gevolgd en met succes heeft voltooid, die door het communautés et les régions qui a été reconnu par
in artikel 23 van de statuten van Constructiv le Comité de gestion prévu à l'article 23 des statuts
bedoelde Beheerscomité is erkend en die daarna de Constructiv et qui a ensuite été embauché dans
werd aangeworven door een onderneming bedoeld une entreprise visée à l'article 1er de cette
bij artikel1 van deze overeenkomst in het kader van convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB). d'emploi-tremplin construction (ETC).
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 8
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt, zo nodiq, de de Constructiv détermine, si nécessaire, les
aanvullende praktische modaliteiten voor de modalités pratiques complémentaires pour le
betaling van deze premie." paiement de cette prime
```

### pc124-cao-2021-12-16-risk-groups p-790fd65d65861e4d6c11b67f (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 29. De door artikelen 27 en 27bis bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de toutes les actions en faveur des groupes
doelgroepen bedoeld in de hoofdstukken 2 cibles visés aux chapitres 2 à 5 de cette
tot 5 van deze overeenkomst convention
```

### pc124-cao-2021-12-16-risk-groups p-6b681dc62ee6d4de741d1815 (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
```

### pc124-cao-2021-12-16-risk-groups p-cdfa9a81c3ca9ce69f90e45b (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 13 bedoelde jonge arbeiders die een betere temporaire des jeunes ouvriers visés à l'article 13
integratie van deze jongeren in de onderneming qui a pour objet de faciliter leur intégration dans
beoogt. l'entreprise.
Deze regeling is van toepassing op de bij artikel 1 Ce régime est applicable aux employeurs visés à
bedoelde werkgevers en op de jonge arbeiders die l'article 1er et aux jeunes ouvriers que ces
door deze werkgevers met een voltijdse employeurs engagent dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur in travail à temps plein conclu pour une durée
dienst worden genomen. De regeling is van indéterminée. Ce régime est d'application pour une
toepassing voor een periode van 18 maanden die période de 18 mois qui prend cours à la date de
aanvangt bij het begin van de uitvoering van de début d'exécution du contrat de travail.
arbeidsovereenkomst.
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 5
Artikel13. De jonge arbeider Article 13. Le jeune ouvrier
1°) is aan geen enkele leerplicht onderworpen, 1°) n'est plus soumis à aucune obligation scolaire;
2°) mag niet ouder zijn dan 26 jaar bij het sluiten van 2°) ne peut pas être âgé de plus de 26 ans au
de arbeidsovereenkomst. moment de la conclusion du contrat de travail.
3°) mag niet als arbeider tewerkgesteld zijn geweest 3°) ne peut pas avoir été occupé en qualité d'ouvrier
in een onderneming bedoeld in artikel t van deze dans une entreprise visée à l'article 1er de cette
overeenkomst gedurende een periode van meer convention pendant une période qui excède 12
dan 12 maanden. mois.
```

### pc124-cao-2021-12-16-risk-groups p-33516a311fb5fc5763025bcb (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-6fad9b5dc70a699a64b67a0b (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 29. De door artikelen 27 en 27bis bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald.
HOOFDSTUK VI. - Algemene steunmaatregel voor alle acties ten bate
van de doelgroepen bedoeld in de hoofdstukken II tot V van deze overeenkomst
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue
par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012 Montant au
1er janvier 2011 Montant à partir
du 1er janvier 2012
0 tot 59 km 0,0485 EUR 0,0516 EUR 0 à 59 km 0,0485 EUR 0,0516 EUR
60 tot 77 km 0,0529 EUR 0,0563 EUR 60 à 77 km 0,0529 EUR 0,0563 EUR
78 tot 103 km 0,0548 EUR 0,0583 EUR 78 à 103 km 0,0548 EUR 0,0583 EUR
104 tot 129 km 0,0567 EUR 0,0603 EUR 104 à 129 km 0,0567 EUR 0,0603 EUR
130 tot 155 km 0,0605 EUR 0,0644 EUR 130 à 155 km 0,0605 EUR 0,0644 EUR
156 tot 207 km 0,0641 EUR 0,0682 EUR 156 à 207 km 0,0641 EUR 0,0682 EUR
208 tot 259 km 0,0661 EUR 0,0703 EUR 208 à 259 km 0,0661 EUR 0,0703 EUR
260 km en meer 0,0680 EUR 0,0723 EUR 260 km et plus 0,0680 EUR 0,0723 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 3. Le montant des interventions de l’employeur est calculé sur Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt
la base du nombre réel de kilomètres parcourus. Le mode et les bepaald op basis van het aantal werkelijk afgelegde kilometers. De
modalités du calcul de la distance réellement parcourue sont fixés en wijze en de modaliteiten van de berekening van de werkelijk afgelegde
concertation au niveau de l’entreprise. En cas de déplacements en train, afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor
la distance réellement parcourue sera toujours égale au nombre de verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds
kilomètres mentionné sur la carte-train ou sur le site web de la SNCB het aantal kilometer vermeld op de treinkaart of op de website van de
(distance à consulter via le module ″Recherche billets et abonnements″ NMBS (afstand te raadplegen via de module ″zoek biljetten en
sous ″titres de transport″ sur www.belgianrail.be). abonnementen″ onder ″vervoersbewijzen″ op www.belgianrail.be).
Si le mode de calcul n’est pas fixé au niveau de l’entreprise ou en cas Indien de berekeningswijze niet is vastgelegd op ondernemingsni-
de contestation, le nombre de kilomètres à indemniser est alors veau of bij betwisting wordt het aantal te vergoeden kilometers bepaald
déterminé à l’aide du calculateur d’itinéraires Mappy, disponible sur met toepassing van de routeplanner Mappy beschikbaar op het internet
internet (http://www.mappy.be). (http://www.mappy.be).
```

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste
premier kilomètre. kilometer.
Pour les ouvriers qui se déplacent en train, le montant du rembour- Voor de arbeiders die zich met de trein verplaatsten is het bedrag van
sement des frais de déplacement est repris dans le barème A. Ce barème de terugbetaling van de reiskosten opgenomen in barema A. Dit
détermine le montant hebdomadaire dû pour la distance en kilomètres barema bepaalt het wekelijks verschuldigd bedrag per afstand in
mentionnée sur la carte-train ou sur le site web de la SNCB. kilometer, zoals vermeld op de treinkaart of op de website van de
NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant du remboursement des frais de déplacement est repris middel dan de trein verplaatsen is het bedrag van de terugbetaling van
dans le barème B. Ce barème détermine le montant hebdomadaire dû de reiskosten opgenomen in barema B. Dit barema bepaalt het
pour la distance totale réellement parcourue par jour. wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per
dag wordt afgelegd.
A chaque modification des tarifs des chemins de fer, le montant du Bij elke wijziging van de tarieven van het spoorwegvervoer wordt
remboursement des frais de déplacement mentionné dans les barèmes het bedrag van de terugbetaling van de reiskosten vermeld in de
A et B est adapté. Les nouveaux barèmes feront à chaque fois l’objet barema’s A en B aangepast. De nieuwe barema’s maken telkens het
d’un document qui, après accord des parties signataires de la présente voorwerp uit van een document dat, na akkoord van de onderteken-
convention, est déposé au Greffe de l’Administration des Relations ende partijen van deze overeenkomst, wordt neergelegd op de Griffie
collectives de travail du Service Public Fédéral Emploi, Travail et van de Administratie van de Collectieve Arbeidsbetrekkingen van de
Concertation sociale. Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Dans le cas où l’ouvrier utilise plusieurs moyens de transport (train, Ingeval de arbeider voor zijn verplaatsing gebruik maakt van
```

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-318f15c2c591bb2944aeaac9 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 9. De arbeiders en arbeidsters die in uitvoering van deze Art. 9. Les ouvriers et ouvrières qui perçoivent du chômage avec
collectieve arbeidsovereenkomst een bedrijfstoeslag ontvangen, moeten complément d’entreprise doivent être remplacés dans l’entreprise par
in de onderneming bij voorkeur vervangen worden door werknemers des travailleurs provenant de préférence des ″groupes à risque″ comme
uit de risicogroepen, zoals voorzien in de wet van 29 december 1990 prévu dans la loi du 29 décembre 1990 portant des dispositions sociales,
houdende sociale bepalingen, hoofdstuk XI : ″Bepalingen betreffende chapitre XI : ″Dispositions concernant l’accord interprofessionnel″.
het interprofessioneel akkoord″.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-95cd9b9b689649b799717308 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 10. De arbeid(st)ers kunnen in toepassing van artikel 22, § 3 van Art. 10. En application de l’article 22, § 3 de l’arrêté royal du
het koninklijk besluit tot regeling van het stelsel van werkloosheid met 3 mai 2007 fixant le régime de chômage avec complément d’entreprise,
bedrijfstoeslag van 3 mei 2007 op hun vraag vrijgesteld worden van de les ouvriers(ères) peuvent être dispensé(e)s à leur demande de
verplichting aangepast beschikbaar te zijn. l’obligation de disponibilité adaptée.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202345] [2020/202345]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 9 janvier 2020, conclue au sein de la
9 januari 2020, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b10caa8321cf65c9dc05d677 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-c6c651850356167400f464b5 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
57006 BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE
Buiten de gevallen, bedoeld in de voornoemde collectieve arbeids- Hormis les cas visés dans la convention collective de travail no 17
overeenkomst nr. 17, zoals in geval van het opnemen van een activiteit précitée, tels que la reprise d’une activité ou du travail pour le compte
bij of het werken voor rekening van de werkgever die de persoon in de l’employeur qui a licencié la personne en chômage avec complément
werkloosheid met bedrijfstoeslag heeft ontslagen, is er geen aanvul- d’entreprise, aucune indemnité complémentaire n’est due, sachant que
lende vergoeding verschuldigd, wetende dat deze als loon zou celle-ci serait considérée en tant que salaire et ne serait donc pas
beschouwd worden, gelet op artikel 124, § 6 van de wet van considérée comme un complément à une allocation sociale, vu l’article
27 december 2006 houdende diverse bepalingen (I), en dus niet zou 124, § 6 de la loi du 27 décembre 2006 portant des dispositions diverses
beschouwd worden als een aanvulling bij een sociale uitkering. (I).
Zowel de persoon in werkloosheid met bedrijfstoeslag als de Par conséquent, aussi bien la personne en chômage avec complément
werkgever zijn er derhalve toe gehouden dergelijke bijzondere gevallen d’entreprise que l’employeur sont tenus de signaler immédiatement de
van werkhervatting onmiddellijk te melden aan het ″Gemeenschappe- tels cas particuliers de reprise du travail au ″Fonds commun de
lijk Fonds van de textielverzorging″. Zij zijn tevens aansprakelijk voor l’entretien du textile″. Ils sont d’ailleurs responsables des conséquences
de gevolgen van enige nalatigheid op dit stuk. de toute négligence à ce sujet.
De persoon in werkloosheid met bedrijfstoeslag is ertoe gehouden La personne en chômage avec complément d’entreprise est tenue de
elke tussenkomende wijziging in zijn situatie onmiddellijk mee te delen communiquer immédiatement tout changement intervenu dans sa
aan het ″Gemeenschappelijk Fonds van de textielverzorging″. situation au ″Fonds commun de l’entretien du textile″.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f7faffa0818c72c16c5b05ed (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 januari 2020, du 9 janvier 2020, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-0178bdc94528152dbf02c0da (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 22 juni 2020. Donné à Bruxelles, le 22 juin 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE 57007
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 januari 2020 Convention collective de travail du 9 janvier 2020
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le
3 maart 2020 onder het nummer 157427/CO/124) 3 mars 2020 sous le numéro 157427/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-3ec6d27e945fa42b04d9c14e (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-2aaae3f22063c3e25ab8f03e (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-54423ad7d0d7bd67227941da (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b92962cd635dd71ede4cbcab (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 7. Het betalen van de mobiliteitsvergoeding gebeurt tezelfdertijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc6d5b648a364277e62c2b3a (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 8. Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding.
De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012.
Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven.
De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting.
Er wordt geen afbreuk gedaan aan de bestaande regelingen op ondernemingsniveau met betrekking tot de wijze en de modaliteiten van de berekening van de werklijk afgelegde afstand.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-27888d2c0a0489815e29e4f5 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
§ 9. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-travel-cao-binding-2015-04-10 p-fc7564fdbddba77a59f3f445 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 8. Le paiement de l’indemnité de mobilité a lieu en même Art. 8. Het betalen van de mobiliteitsvergoeding gebeurt tezelfder-
temps que le remboursement des frais de déplacement, celui-ci étant tijd als de terugbetaling van de prijs van de reiskosten, die op die wijze
ainsi complété. wordt aangevuld.
```

### pc124-travel-cao-binding-2015-04-10 p-da2947ab39f84a772225ea2c (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 9. La fiche de salaire comprend le montant de l’indemnité de Art. 9. Op de loonfiche staat het bedrag vermeld van de mobiliteits-
mobilité. vergoeding.
L’employeur est tenu de délivrer par mois un détail écrit à l’ouvrier. De werkgever is verplicht om per maand een schriftelijk detail af te
Ce détail doit être délivré mensuellement pour la première fois geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks
pour juillet 2014. afgegeven worden voor juli 2014.
Le détail comprend par jour le nombre réel de kilomètres parcourus Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers
selon le mode de calcul appliqué par l’employeur conformément à volgens de berekeningswijze die de werkgever toepast conform
l’article 3 de la présente convention collective de travail et le montant artikel 3 van deze collectieve arbeidsovereenkomst, en het toegekende
octroyé. Le détail est délivré en même temps que la fiche de salaire. bedrag. Het wordt samen met de loonfiche afgegeven.
L’ouvrier individuellement ou la délégation syndicale collectivement De arbeider individueel of de syndicale afvaardiging collectief
peuvent dispenser l’employeur de cette obligation. Là où il existe des kunnen de werkgever vrijstellen van deze verplichting. Daar waar op
accords au niveau de l’entreprise (individuellement ou collectivement), het niveau van de onderneming akkoorden bestaan (individueel of
ceux-ci sont reconfirmés ou un nouvel accord est conclu pour le collectief), worden ze herbevestigd of wordt er een nieuw akkoord
30 septembre 2014. gesloten tegen 30 september 2014.
Aucune modification n’est apportée aux dispositions existantes au Er wordt geen afbreuk gedaan aan de bestaande regelingen op
niveau de l’entreprise et relatives au mode et modalités de calcul de la ondernemingsniveau met betrekking tot de wijze en de modaliteiten
distance réellement parcourue. van de berekening van de werkelijk afgelegde afstand.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b51753c6cc02829dfb802ca4 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 8. Het betalen van de mobiliteitsvergoeding gebeurt tezelfdertijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-aa57b5f23eae2327da3cbbb4 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 9. Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding.
De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider.
Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform artikel 3 van deze collectieve arbeidsovereenkomst, en het toegekende bedrag. Het wordt samen met de loonfiche afgegeven.
De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting.
Er wordt geen afbreuk gedaan aan de bestaande regelingen op ondernemingsniveau met betrekking tot de wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2766dfe674011b9d151672db (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 10. De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaa1 43 000 kilometers of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het normaal loon, berekend conform het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
De "mobiliteitsdag" wordt in onderling akkoord met de werkgever opgenomen uiterlijk op 31 maart volgend op het jaar waarop de "mobiliteitsdag" betrekking heeft.
De werkgever is het normaal loon enkel verschuldigd indien de "mobiliteitsdag" effectief wordt opgenomen. Hij moet het loon voor die dag niet uitbetalen indien de arbeider de "mobiliteitsdag" niet opneemt of niet heeft kunnen opnemen ingevolge schorsing of beëindiging van de overeenkomst.
```

### pc124-cao-2014-06-12-worker-categories p-1b64a89200ca7adeb71294a9 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 7. Categorie II A Article 7. Catégorie II A
Tot de categorie II A behoren de arbeiders bedoeld in Appartiennent à la catégorie II A, les ouvriers visés à
```

### pc124-cao-2014-06-12-worker-categories p-29428bb129ef0b7681e39688 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 6 die naar het oordeel van de werkgever blijk l'article 6 qui selon l'appréciation de l'employeur ont
geven van een meer dan gemiddelde bekwaamheid. une aptitude supérieure à la moyenne.
In de ondernemingen van marmerbewerking en in de Dans les entreprises de marbrerie et de taille de pier-
ondernemingen waar witte en blauwe steen wordt re bleue et blanche, les ouvriers tels que visés à l'ar-
gehouwen, worden de arbeiders zoals bedoeld in ar- ticle 6 sont considérés comme des ouvriers de la ca-
tikel 6 beschouwd ais arbeiders van de categorie II A. tégorie Il A.
De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de
Vermogen van minder dan 18 ton worden beschouwd moins de 18 tonnes de charge utile sont considérés
ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A.
```

### pc124-cao-2014-06-12-worker-categories p-d88f10bd1a5b74549c3e4950 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 8. Categorie III Article 8. Catégorie III
Tot de categorie III behoren de arbeiders die hun vak Appartiennent à la catégorie III, les ouvriers qui pos-
grondig kennen, welke kennis slechts verworven sèdent la connaissance approfondie d'un métier qui
wordt dankzij een ernstige leertijd in de werkplaats, ne s'acquiert qu'à la faveur d'un apprentissage sé-
op de bouwplaats of in een vakschool, en dit vak se- rieux, soit à l'atelier ou sur un chantier, soit dans une
dert ten minste drie jaar met een normale vaardig- école professionnelle et exercent celui-ci depuis trois
heid en een normaal rendement uitoefenen. ans au moins avec une habileté et un rendement nor-
mal.
Dit driejarig tijdvak kan naar het oordeel van de Cette période de trois ans peut être réduite, selon
werkgever worden verminderd: l'appréciation de l'employeur:
- voor de arbeiders die in het bezit zijn van een - pour les ouvriers porteurs d'un diplôme de fin
einddiploma, uitgereikt door een vakschool; d'études d'une école professionnelle;
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —3
- voor de afbrekers en verwijderaars van asbest of - pour les ouvriers affectés à la démolition et au re-
van asbesthoudende materialen. trait de l'asbeste ou de matériaux contenant de
l'asbeste.
Voor zover aan bovenvermelde eisen is voldaan, Sont notamment exercés par des ouvriers de la caté-
worden onder meer volgende taken en beroepen gorie III, pour autant que soient remplies les condi-
door arbeiders van de categorie Hl uitgeoefend: tions formulées ci-dessus, les fonctions et métiers
suivants:
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-cao-2014-06-12-worker-categories p-2141938c9f7229aa9628aa59 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de
vakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-
opleiding hebben gevolgd): sionnelle de la Construction):
- asfaltgietmachines met doseerinrichting en silos; - asphalt-plants avec prédoseur et silos;
- drukwalsen op ballast banden, motorisch aange- - compacteurs sur pneus à ballaster, automoteurs
dreven of gesleept; ou à tracter;
- dieseldumpers; - dumpers diesel;
- emmergraafmachines op rupsbanden, diesel of - excavateurs à godets sur chenilles, diesel ou
elektrisch; électriques;
- portaalkranen; - grues-portique;
- torenkranen met een minimumcapaciteit van - grues-tour d'une capacité minimum de 50 ton-
50 ton/m; nes/mètre;
- wegenschaafmachines voor koolwaterstofverhar- - machines racleuses pour revêtement hydrocarbo-
dingen; né;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, - motor-scrapers diesel à 2 ou 3 essieux, autochar-
diesel of elektrisch; geurs, diesel-électriques;
- nivelleermachines met dieselmotor; - niveleuses automotrices diesel;
- lepelexcavatoren, grijpers of draglines, op rups- - pelles mécaniques, excavateurs à grappin ou
banden, elektrisch, diesel of dieselelektrisch; draglines, sur chenilles, électriques, diesel ou die-
sel-électrique;
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### fps-employment-posting-sheet-pc124-fr p-de44c6505a121e51502e2df0 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Article 5 est modifié par la CCT 155214 et par la CCT 157427
Art.6 3e alinéa 3e tiret est modifié par la CCT 172483
```

### unified-status-act-2013-12-26 p-68cf02870ed91a1991a423aa (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
r) saneringswerken;
s) afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten a) tot r).
(NOTA : bij arrest nr 116/2015 van 17-09-2015 (B.St. 13-11-2015,p. 68497), heeft het Grondwettelijk Hof dit artikel 70,§4 vernietigd en bediende inzake de opzegginstermijnen en de carenzdag en handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017)
Afdeling 2. - Begeleidende maatregelen
```

### unified-status-act-2013-12-26 p-2185028e0bced4241a3cb164 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen vóór 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen.
```

### unified-status-act-2013-12-26 p-cd367900023ca5b5fe4ebe1e (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 72. De bedingen ingevoegd krachtens artikel 60 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, die betrekking hebben op een arbeidsovereenkomst waarvan de uitvoering is aangevangen voor 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken ervan.
```

### unified-status-act-2013-12-26 p-654313e464857f4a8a2e7f26 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 27. In artikel 39 van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in § 1, eerste lid, worden de woorden "in artikel 38, § 3, van deze wet of" opgeheven;
2° paragraaf 2 wordt opgeheven.
```

### unified-status-act-2013-12-26 p-bd45ff9525870db90fe97418 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 28. Artikel 48 van dezelfde wet wordt opgeheven.
```

### unified-status-act-2013-12-26 p-310075acd72bd755dcf9c7f6 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 29. In artikel 50 van dezelfde wet, laatstelijk gewijzigd bij de wet van 27 december 2012, wordt het zevende lid opgeheven.
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-946f52437c3b8bf22358db00 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
.MbfcKLEGGINô-DÉPûl REGISTR-ENREGISTR.
2 7 -09- 2007 0 8 -IV
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 13 september 2007 CCT du 13 septembre 2007
Contracter! van bepaalde duur en Contrats à durée déterminée et
vervangingsovereenkomsten contrats de remplacement
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-ed895d3aa7c10f178f560e68 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises ressortissant à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction.
ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-93f3b199ebb686bcf71e5522 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 2. De anciënniteit van een arbeider die bij Article 2. L'ancienneté d'un ouvrier qui, à l'issue
eenzelfde werkgever, na afloop van een contract d'un contrat à durée déterminée ou d'un contrat de
van bepaalde duur of een vervangingsovereen- remplacement, est engagé chez le même
komst wordt aangeworven met een contract van employeur dans le cadre d'un contrat à durée
onbepaalde duur, wordt mee in rekening genomen indéterminée, est prise en considération pour la
voor de vaststelling van het loonbarema en van de fixation du barème salarial et du délai de préavis.
opzeggingstermijn.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-c0d8cfbdc1b366bdf15f091f (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 3. Er kan geen nieuwe proefperiode Article 3. Une nouvelle période d'essai ne peut
worden overeengekomen indien een arbeider na être convenue, si à l'issue de plusieurs contrats à
afloop van opeenvolgende contracten van durée déterminée ou de remplacement de 6 mois
bepaalde duur of vervangingsovereenkomsten van au moins, un ouvrier est engagé pour la même
telkens minstens 6 maanden, voor dezelfde functie fonction avec un contrat à durée indéterminée.
wordt aangeworven in een contract van
onbepaalde duur.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-bd9f5cb22e259ab03adecdc3 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 4. Deze collectieve arbeidsovereenkomst Article 4. La présente convention collective de
treedt in werking op 1 november 2007. travail entre en vigueur le 1 er novembre 2007.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
CAO 13/09/2007 CCT 13/09/2007
Contracten bepaalde duur contrats à durée déterminée
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-3fd745d2b4413e5fd7d7829b (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE 35501
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2202 [C − 2008/12572] F. 2008 — 2202 [C − 2008/12572]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, concernant les contrats à
betreffende de contracten van bepaalde duur en vervangingsover- durée déterminée et les contrats de remplacement (1)
eenkomsten (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-d63419f2cb3a498264218d84 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-2e175a955f8d08087c488039 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 13 september 2007, du 13 septembre 2007, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, concernant les contrats à
contracten van bepaalde duur en vervangingsovereenkomsten. durée déterminée et les contrats de remplacement.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-8fc179b92b0f2ce768c008cd (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 13 september 2007 Convention collective de travail du 13 septembre 2007
Contracten van bepaalde duur en vervangingsovereenkomsten Contrats à durée déterminée et contrats de remplacement
(Overeenkomst geregistreerd op 8 november 2007 (Convention enregistrée le 8 novembre 2007
onder het nummer 85650/CO/124) sous le numéro 85650/CO/124)
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-db978f72ddc1ffc78d53e1f1 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 3. Er kan geen nieuwe proefperiode worden overeengekomen Art. 3. Une nouvelle période d’essai ne peut être convenue, si à l’issue
indien een arbeider na afloop van opeenvolgende contracten van de plusieurs contrats à durée déterminée ou de remplacement de
bepaalde duur of vervangingsovereenkomsten van telkens minstens 6 mois au moins, un ouvrier est engagé pour la même fonction avec un
6 maanden, voor dezelfde functie wordt aangeworven in een contract contrat à durée indéterminée.
van onbepaalde duur.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-1ed05876ecd27c77b29ae978 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 november 2007. le 1er novembre 2007.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat Elle est conclue pour une durée indéterminée, étant entendu qu’elle
ze te allen tijde kan worden aangepast aan bepalingen van andere in het peut, en tout temps, être mise ne concordance avec les dispositions
Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover- d’autres conventions collectives de travail conclues au sein de la
eenkomsten. Commission paritaire de la construction.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-b1795aef548165053468b9ae (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het ressorteren Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Onder « arbeiders » wordt verstaan : de arbeiders en de arbeidsters. On entend par « ouvriers » : les ouvriers et les ouvrières.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-23a7bc427457fe23d6738c9b (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 2. De anciënniteit van een arbeider die bij eenzelfde werkgever, Art. 2. L’ancienneté d’un ouvrier qui, à l’issue d’un contrat à durée
na afloop van een contract van bepaalde duur of een vervangingsover- déterminée ou d’un contrat de remplacement, est engagé chez le même
eenkomst wordt aangeworven met een contract van onbepaalde duur, employeur dans le cadre d’un contrat à durée indéterminée, est prise en
wordt mee in rekening genomen voor de vaststelling van het loon- considération pour la fixation du barème salarial et du délai de préavis.
barema en van de opzeggingstermijn.
```

### fps-employment-posting-sheet-pc124-nl p-214dfc248a27a1d65d432142 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art 11bis is toegevoegd door CAO 172483
2.1.2.1 Toepassingsgebied
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comit� of paritair subcomit�.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-48db36317e5d7756c02bcdec (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anci�nniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anci�nniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci�nniteit met een maximum van ��n jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-39beb5ef41a41f434b5ce2b0 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### collective-agreements-act-1968 p-8b75a0431d13a6a55096730e (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 8. De Koning bepaalt, op eensluidend advies van het paritair comité, of de overeenkomsten gesloten in een bij artikel 37 bedoeld paritair subcomité, goedkeuring van het paritair comité behoeven.
Indien goedkeuring vereist is, beslist het paritair comité daarover binnen de maand die volgt op de datum waarop de overeenkomst aan het comité is toegestuurd, zoniet wordt zij geacht te zijn goedgekeurd.
```

### collective-agreements-act-1968 p-bc10252bc45e4d02fd929953 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 9. Nietig zijn de bepalingen van een overeenkomst die :
1. strijdig zijn met de dwingende bepalingen van wetten, besluiten en in België bindende internationale verdragen en verordeningen;
2. die regeling van de individuele geschillen aan scheidsrechters toevertrouwen.
```

### collective-agreements-act-1968 p-ddafc1f45f920c9184e1b48c (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 10. Nietig zijn :
1. de bepalingen van een overeenkomst gesloten in een paritair comité, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad;
2. de bepalingen van een overeenkomst gesloten in een paritair subcomité, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad of in het paritair comité waaronder het subcomité ressorteert;
3. de bepalingen van een overeenkomst gesloten buiten een paritair orgaan, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad of in een paritair comité of subcomité, waaronder de betrokken ondernemingen ressorteren.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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
Belgisch Staatsblad
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-e05501551ca4f67864fda369 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-training-employment-cao-2021-12-16 p-403ab7e8ec6d66c1fd6a6116 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-training-employment-cao-2021-12-16 p-d34e974b62911e2f818487f1 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 31. § 1. Onder voorbehoud van Article 31. § 1er. SOUS réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-training-employment-cao-2021-12-16 p-e6a9334d45901d53efca8c5e (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Een sectoraal stelsel van "terugbetaling- § 2. Un système sectoriel de "remboursement-
indeplaatsstelling" wordt in werking gesteld in het subrogation" est mis en œuvre dans le cadre de
kader van de toepassing van de bij paragraaf 1 l'application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog employeurs qui sont débiteurs envers Constructiv,
betalingen aan Constructiv verschuldigd zijn, met en ce compris le régime des timbres fidélité et
inbegrip van het stelsel van de getrouwheids- en intempéries, sont exclus de l'application de ce
weerverletzegels, worden uitgesloten uit de système sectoriel. Le Comité de gestion prévu à
toepassing van deze sectorale regeling. Het in l'article 23 des statuts de Constructiv autorise le
```

### pc124-training-employment-cao-2021-12-16 p-5bc5e6b25743bc292b0ecbbd (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
artikel 23 van de statuten van Constructiv bedoelde paiement de l'intervention sectorielle aux
Beheerscomité staat de betaling van de sectorale employeurs qui, devenus débiteurs envers
tussenkomst toe aan werkgevers die, nadat ze Constructiv, ont régularisé leur situation.
bedragen verschuldigd waren aan Constructiv, hun
situatie geregulariseerd hebben.
de formation
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 11
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar de minimumduur bereikt van de civile suivante atteint la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen redressement du 22 janvier 1985 contenant des
bestaat de sectorale tussenkomst uit een voorschot dispositions sociales, l'intervention sectorielle est
gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure
op voorwaarde dat de geldende reglementering de formation effectivement suivie pour autant que
volgens de vestigingseenheid waartoe de la réglementation applicable en fonction de l'unité
betrokken werknemers behoren, de onderneming d'établissement dont relèvent les travailleurs
toestaat om Constructiv aan te stellen om alle concernés autorise l'entreprise à mandater
administratieve en financiële opvolging van haar Constructiv pour assurer l'ensemble du suivi
```

### pc124-training-employment-cao-2021-12-16 p-41f65fa6c2ad6161b01f84e9 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
dossier uit te voeren. In dit geval wordt een administratif et financier de son dossier. Dans ce
sectoraal stelsel van "terugbetaling- cas, un système sectoriel de "remboursement-
indeplaatsstelling" in werking gesteld, in het kader subrogation" est mis en œuvre dans le cadre de
van de toepassing van de bij paragraaf 1 bepaalde l'application des régimes visés au § 1er. Cet
regelingen. Dit voorschot kan worden aangevuld acompte peut être complété par l'octroi d'un
door de toekenning van een bijkomend bedrag montant complémentaire dont les conditions ainsi
waarvan de voorwaarden en het bedrag worden que le montant sont déterminées au §4.
vastgesteld bij paragraaf 4.
```

### pc124-training-employment-cao-2021-12-16 p-436a6ee16f19fa20da5f3962 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une
tussenkomst van de bevoegde gewestelijke of intervention des autorités régionales ou
gemeenschapsoverheden in de loonkosten en voor communautaires compétentes dans le coût
zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une
wordt het bij paragraaf 3 bedoelde voorschot formation interne en entreprise, l'acompte visé au
aangevuld met een bijkomend bedrag dat §3 est complété par un montant complémentaire
overeenstemt met het verschil tussen de équivalent à la différence entre l'intervention des
tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce
het bedrag van € 15. Dit bijkomende bedrag wordt montant complémentaire est versé à l'entreprise
uitbetaald aan de onderneming bij de definitieve lors du décompte définitif qui intervient avant la fin
afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 30,
kwartaal dat volgt op de periode bedoeld bij artikel §2.
30, tweede paragraaf.
```

### pc124-training-employment-cao-2021-12-16 p-336b8199708dbdc48349beef (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling- § 5. En l'absence de possibilité d'appliquer ce
indeplaatsstelling" niet kan worden toegepast, système sectoriel de "remboursement-
stuurt de werkgever zijn aanvraag tot terugbetaling subrogation", l'employeur adresse sa demande de
naar de bevoegde gewestelijke administratie. In dit remboursement à l'administration régionale
geval zal geen enkele tussenkomst ten laste van compétente. Dans cette situation, aucune
Constructiv vallen. intervention ne sera à charge de Constructiv.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-c7754e5361b5532951a674f4 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Een sectoraal stelsel van "terugbetalingindeplaatsstelling" wordt in werking gesteld in het kader van de toepassing van de bij § 1 bepaalde regelingen. Werkgevers die nog betalingen aan Constructiv verschuldigd zijn, met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, worden uitgesloten uit de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-69f436bbe25aeecbf21c0c09 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof georganiseerd door afdeling 6 van hoofdstuk 4 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, bestaat de sectorale tussenkomst uit een voorschot gelijk aan 25,00 EUR per effectief gevolgd opleidingsuur op voorwaarde dat de geldende reglementering volgens de vestigingseenheid waartoe de betrokken werknemers behoren, de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren. In dit geval wordt een sectoraal stelsel van "terugbetaling-indeplaatsstelling" in werking gesteld, in het kader van de toepassing van de bij § 1 bepaalde regelingen. Dit voorschot kan worden aangevuld door de toekenning van een bijkomend bedrag waarvan de voorwaarden en het bedrag worden vastgesteld bij § 4.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-254316d5fdce564a1df26aae (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Als de opleiding aanleiding geeft tot een tussenkomst van de bevoegde gewestelijke of gemeenschapsoverheden in de loonkosten en voor zover het niet om een bedrijfsinterne opleiding gaat, wordt het bij § 3 bedoelde voorschot aangevuld met een bijkomend bedrag dat overeenstemt met het verschil tussen de tegemoetkoming van de gewestelijke overheden en het bedrag van 15,00 EUR. Dit bijkomende bedrag wordt uitbetaald aan de onderneming bij de definitieve afrekening die plaatsvindt vóór het einde van het kwartaal dat volgt op de periode bedoeld bij artikel 30, § 2.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-278a7df193c0d6addcdf4006 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 7. Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven om de volledige administratieve en financiële opvolging van haar dossier op zich te nemen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eef5322448fea8fdd656ffb0 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 32. § 1. Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt en dat onder het gezag van de volgende publieke en sectorale partners valt : VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie en FEMA.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-7ee4a4f90e19b2c537df2bdf (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Voor de opleidingsuren in de onderneming die in aanmerking kunnen komen voor een tussenkomst van de gewestelijke of gemeenschapsoverheden, is de sectorale regeling van "terugbetaling-indeplaatsstelling" bedoeld bij artikel 31, § 2 van deze overeenkomst ook van toepassing. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, met inbegrip van het stelsel van getrouwheids- en weerverletzegels, worden uitgesloten van de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a8fea41f2233beba1874d978 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Bij opleidingen die verstrekt worden door andere opleidingscentra dan die welke in § 1 worden bedoeld, kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald.
HOOFDSTUK III. - De regeling van de winteropleidingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-65527ee480f5a3420b856fc3 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 33. § 1. De werkgever die het initiatief neemt om een beroep te doen op de regeling van de winteropleidingen, waarvan de uitvoering wordt gecoördineerd door Constructiv, kan deze regeling toepassen zonder te moeten wachten tot de uitputting van het recht van de onderneming op de toepassing van de door hoofdstuk II van deze titel georganiseerde opleidingsregelingen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b677c4ed960a3a0b4e91557e (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling-indeplaatsstelling" niet kan worden toegepast, stuurt de werkgever zijn aanvraag tot terugbetaling naar de bevoegde gewestelijke administratie. In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-6b394aea195c429377933a3d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 6. Onverminderd de bepalingen van § 3 heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van "terugbetaling-indeplaatsstelling" zolang het sectorale stelsel van "terugbetaling-indeplaatsstelling" wordt toegestaan op grond van de reglementering die geldt in het gewest waar de vestigingseenheid van de onderneming is gevestigd.
```

### pc124-training-employment-cao-2021-12-16 p-ad1aa5a00544f4043f15c72d (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par Ie
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
,~, ~~.,~ , , .. ople.id.ingsrefleHnge.n
•.•hebbe.tl~de~arb.e.iders~.eelll~ ~ ~ ..~o.uvr.iers~n.'.otlt.."pas.dr.oi.Là~l:o.ctro..i~.es~pdme."",s
~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 19
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-training-employment-cao-2021-12-16 p-1545778ab61106865117c066 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. De bij artikels 30 en 31 van deze overeenkomst § 3. Les avantages visés aux articles 30 et 31 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1. Voortzetting van de inspanningen Section 1. Poursuite des efforts
```

### pc124-training-employment-cao-2021-12-16 p-bf0463d41abfed834c083a36 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 56. De inspanningen ten voordele van de Article 56. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
toepassing van de opeenvolgende conventions successives relatives à l'insertion
overeenkomsten over de duurzame durable, la réinsertion et la formation
beroepsintegratie, herintegratie en opleiding van professionnelle des groupes à risques, seront
risicogroepen, worden voortgezet gedurende de poursuivis durant la période d'application de cette
toepassingsperiode van deze overeenkomst. convention.
De in lid 1 bedoelde inspanningen hebben hoofdza- Les efforts vises à l'alinéa 1er portent
kelijk betrekking op de inschakeling van onge- principalement sur l'insertion des jeunes peu ou
schoolde of laaggeschoolde jongeren, op de oplei- non qualifiés, sur la formation des travailleurs peu
ding van laaggeschoolde arbeiders en op de qualifiés et sur le développement d'actions de
ontwikkeling van gezamenlijke initiatieven met het partenariat avec les réseaux d'enseignement.
onderwijs.
Een collectieve arbeidsovereenkomst over de Une convention collective de travail relative à l'in-
integratie, herintegratie en opleiding van risico- sertion, la réinsertion et la formation profession-
groepen omschrijft nader de inhoud van de in de nelle des groupes à risques précise le contenu des
vorige leden bedoelde inspanningen. efforts, visés aux alinéas précédents.
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### fps-employment-posting-sheet-pc124-en p-a8658bb3b52b325ce5f9e703 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Working inside the confines or to buildings of operating petroleum refineries (confines of
petroleum refineries = place where danger exists or where special precautions are imposed
because of danger and work in the hot zones of nuclear power plants: 25%
JC 124 18
Latest modification: 13/10/2026
Given the fact that the installations of the petroleum refineries and of nuclear power plants differ from
region to region, it is agreed upon that the various possible interpretations, that might possibly emerge
between the local blue collar workers and the employers organizations, shall be examined by them in
common consultation The allowance of 25% should be regarded as a maximum. In any case the
allowance should never be inferior to 15%. In the absence of a local agreement on the interpretation
the normal reconciliation proceedings shall be applied at the request of the most diligent party.
• Activities carried out with "rock combers" as from a height of 15 meters in space: 25%
• Building of factory chimneys: 40%
This wage allowance is allocated to the blue collar workers who specialize in the construction of
factory chimneys with exception of those workers who are employed on the ground.
• Repairs performed to the coating of spires and dome roofs: 50%
• Renewal of roof coverings of spires and domes roofs, when the cornices are missing: 50%
• Repairs of factory chimneys: 50%
This wage allowance is allocated to the blue collar workers who specialize in restoring factory
chimneys with the exception of those workers who are employed on the ground.
```

### fps-employment-posting-sheet-pc124-en p-3efeb48d26eea251dd724289 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Positioning, removing and maintaining tower roosters: 100%
• Positioning, and repairing of roofing coverings on rolling windows: 100%
• Building of cooling towers in monolithic concrete. Working at an altitude of
o 25 to 40 meters: 10%
o 40 to 60 meters: 20%
o 60 to 80 meters: 30%
o 80 meters and higher: 40%
The height is always calculated off the foundation plate.
• Structural building work carried out at an altitude (towers and apartment buildings), when the
person who performs these activities is located himself directly in space and is working at an
altitude of:
o 25 to 40 meters: 10%
o 40 to 60 meters: 20%
o 60 to 80 meters: 30%
o 80 meters and higher: 40%
• Erecting and dismantling of scaffolding:
o more than 10 meters in space: 10%
o more than 15 meters in space: 25%
• Plastering work: working on cornices, on suspended ladders, suspended gangways,
suspended bridges and suspended scaffolding: 10%
```

### fps-employment-posting-sheet-pc124-en p-ba26a39cd2bad151751ca144 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• For painters: work to cornices using hooked ladders, called "cornice ladders" whereby the
cornices are at least 15 meters above the ground: 10%
• Plumbers-zinc processors: working on cornices in space at an altitude of over 15 meters
insofar the blue collar workers are working from suspended ladders, suspended gangways,
suspended bridges or suspended scaffolding: 10%
JC 124 19
Latest modification: 13/10/2026
Activities in the cornices are excluded.
The wage allowances for erecting and dismantling of scaffolding at an altitude of over 15 meters in
space and activities to cornices on suspended ladders, suspended gangways, suspended bridges and
suspended scaffolding do not apply for the work performed by the roofers.
The indicated rates should be calculated on the basis of the arranged wage and need to be paid only
to the blue collar workers working on the different heights and for the hours spent on these activities.
2.2.7.5 Unhealthy, harmful or difficult activities
```

### fps-employment-posting-sheet-pc124-en p-26408cc76ead80c6c0ca28d1 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 3. As for Art.2, the indicated wage allowances are, due to the particular nature of these activities,
only payable for the time during which the activities referred to are performed.
A. List of the unhealthy activities
• Working with a gas blowtorch or with electric arc flame on painted, galvanized or lead-covered
metals: 10%
• Pistol painting work and atomisation activities: 10%
• Pistol work in the plasterer branch: 10%
• Cleaning with sandblasting: 10%
• Work executed by blue collar workers spreading with a syringe liquid pressurised hydrocarbon
containing products (tar or bitumen), or who are directly in contact with these products: 10%
• Working with a cutting disk for at least 1 hour uninterruptedly: 10%
• Pouring out bags of cement in the concrete mixer: 12,5%
• Operations with loose cement when there are no special installations and the worker is
seriously exposed to gushing cement: 12,5%
• Important scrape work on stucco by blue collar workers plasterers: 12,5%
• Impregnation of wood by moistening it with harmful products and / or processing of the thus
treated wood surfaces: 15%
• This wage allowance is not applicable to the roofers.
• Repairing of boilers (refractory stones): 25%
• Digging wells and tunnels with the pick hammer: 25%
```

### fps-employment-posting-sheet-pc124-fr p-54741bc3473ecff206aaf3a2 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 35. La présente convention collective de travail entre en vigueur le 1er janvier 2011 Elle est
conclue pour une durée indéterminée
CCT du 12 juin 2014 (123049) (A.R. 10/04/2015 – M.B. 06/05/2015)
2.2.7.4 Suppléments de salaire pour travaux spéciaux
I. Travaux pour l'exécution desquels les ouvriers sont exposés à éprouver des sentiments d'insécurité,
d'appréhension, d'inquiétude, en dépit des mesures de sécurité prises.
```

### fps-employment-posting-sheet-pc124-fr p-ce7cd897d75a9acef860a983 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Il n'en reste pas moins qu'en raison des caractéristiques propres à l'exécution de certaines
tâches, il soit justifié d'y attacher un supplément de salaire parce que les ouvriers ont à compter avec
des contraintes ou des émotions résultant de circonstances sortant de l'ordinaire.
En conséquence, ces suppléments de salaires sont uniquement dus pour le temps pendant lequel les
ouvriers sont occupés à des travaux tels qu'ils se trouvent détaillés ci-après :
• Réparation de couvertures en ardoises (naturelles ou artificielles) ou en tuiles sur des toitures
normales situées à un niveau minimum de 20 mètres au-dessus du sol, quand il n'y a pas de
corniche de base : 10%
• Peinture de charpentes métalliques et de pylônes à une hauteur de 15 mètres au minimum :
10%
• Travaux avec coffrage glissant continu à moins de 25 mètres de hauteur : 10%
• Travaux d'égouts et autres canalisations exécutés en tranchées étroites d'au moins 1,70
mètres de profond : 10%
• Travaux en galeries : travaux de percement jusqu'à l'achèvement des installations provisoires
d'éclairage et de ventilation et que soit assurée la sécurité conformément au Règlement
Général pour la Protection du Travail : 10%
• Préposés aux machines enripant des roches lorsque le travail doit être exécuté dans des
conditions difficiles (talus rocheux et conditions d'exécution dangereuses) : 10%
• Travail à la toupie : 15%
• Revêtements neufs de flèches de tours et dômes : : 25%
```

### fps-employment-posting-sheet-pc124-fr p-d6131614100eced0f8c37f81 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Construction et réparation de flèches de tours : 25%
• Travaux de démolition des immeubles dont la stabilité est compromise : 25%
• Travaux dans l'enceinte ou aux bâtiments des raffineries de pétrole en activité (on entend par
"enceinte des raffineries de pétrole" le lieu où il y a danger et où des précautions spéciales
sont imposées en raison de ce danger) et travaux dans la zone chaude d'une centrale
nucléaire : 25%
CP 124 19
Dernière adaptation: 13/10/2026
Etant donné que les installations des raffineries de pétrole et des centrales nucléaires sont différentes
de région à région, il est convenu que les différentes possibilités d'interprétation susceptibles de
surgir entre les organisations locales de travailleurs et des employeurs devront être examinées en
commun par celles-ci. Il est demandé de considérer ce supplément de 25% comme un maximum. En
aucun cas, le supplément ne pourra être inférieur à 15%. A défaut d'un accord d'interprétation sur le
plan local, la procédure de conciliation normale est instaurée à la demande de la partie la plus
diligente.
• Travaux effectués par les "peigneurs de rochers" à partir de 15 mètres de vide : 25%
• Construction de cheminées d'usine : 40%
Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la construction de cheminées
d'usine, à l'exclusion de ceux travaillant au sol.
• Réparations en recherche effectuées aux revêtements de flèches de tours et dômes : 50%
```

### fps-employment-posting-sheet-pc124-fr p-603d29b491623098dd2334a8 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Renouvellement des couvertures de flèches de tours et dômes, lorsqu'il n'y a pas de corniche
de base : 50%
• Réparations de cheminées d'usine : 50%
Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la réparation de cheminées
d'usine, à l'exclusion de ceux travaillant au sol.
• Pose, enlèvement et entretien de coqs d'église : 100%
• Pose et réparations de couvertures sur châssis à molettes : 100%
• Construction de réfrigérants en béton monolithe : travaux à hauteur de
o de 25 à 40 mètres 10%
o de 40 à 60 mètres 20%
o 60 à 80 mètres : 30%
o 80 mètres et plus : 40%
La hauteur est toujours calculée à partir du radier.
• Travaux de gros œuvre (immeubles-tours et buildings) effectués en hauteur, si celui qui les
exécute se trouve directement au-dessus du vide : travaux à hauteur de
o de 25 à 40 mètres : 10%
o de 40 à 60 mètres 20%
o de 60 à 80 mètres 30%
o de 80 mètres et plus : 40%
• Le placement et l'enlèvement d’échafaudages :
```

### fps-employment-posting-sheet-pc124-fr p-deae41a2d0d4ff9a29aada56 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
o au-dessus de 10 mètres de vide : 10%
o au-dessus de 15 mètres de vide : 25%
• Métier de plafonnage: travail aux corniches, sur échelles, passerelles, ponts et échafaudages
suspendus : 10%.
• Peintres : le travail aux corniches à l'aide de l'échelle à crochet dite "échelle à corniche", la dite
corniche se trouvant à minimum 15 mètres du sol : 10%
CP 124 20
Dernière adaptation: 13/10/2026
• Plombiers-zingueurs seulement : travaux aux corniches au-dessus du vide et à plus de 15
mètres de hauteur pour autant que les ouvriers se trouvent sur des échelles suspendues, des
passerelles suspendues, des ponts suspendus ou des échafaudages suspendus : 10%
Les travaux exécutés dans les corniches sont exclus.
Les suppléments de salaires pour le placement et l'enlèvement d'échafaudages au-dessus de 15
mètres de vide et pour le travail aux corniches, sur échelles, passerelles, ponts et échafaudages
suspendus ne sont pas applicables aux travaux exécutés par des ouvriers couvreurs.
Les pourcentages indiqués doivent être calculés sur le salaire conventionnel et ne doivent être payés
qu'aux seuls ouvriers travaillant aux diverses hauteurs citées et pour les heures consacrées à ces
travaux.
2.2.7.5 Travaux insalubres, incommodes ou pénibles
```

### fps-employment-posting-sheet-pc124-fr p-4d789a9db4cc7ab79bd51a0e (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 3. Comme pour l'article 2, c'est en raison de la nature spéciale de ce genre de prestations que les
suppléments de salaires indiqués ne sont dus que pour le temps pendant lequel les travaux en cause
sont réellement effectués.
A. Liste des travaux insalubres
• Travail au chalumeau à gaz ou à l'arc électrique sur métaux ayant été peint, galvanisés ou
plombés : 10%
• Travaux de peinture au pistolet et de vaporisation : 10%
• Travail au pistolet dans les travaux de plafonnage : 10%
• Nettoyage au jet de sable : 10%
• Travail effectué par les ouvriers affectés à l'épandage à la lance de produits hydrocarbonés
(goudron ou bitume) sous forme liquide et sous pression ou qui sont en contact direct avec
ces produits : 10%
• Travail à la disqueuse si le travail est fait de manière continue pendant au moins 1 heure
d'affilée : 10%
• Vidage des sacs de ciment dans la bétonnière : 12,5%
• Manipulation du ciment en vrac lorsqu'il n'y a pas d'installations spéciales et que l'ouvrier est
sérieusement exposé aux poussières de ciment : 12,5%
• Travaux importants de décapage de plafonnage effectués par des ouvriers plafonneurs :
12,5%
• Imprégnation des bois par trempage avec des produits nocifs et/ou façonnage des bois ainsi
```

### fps-employment-posting-sheet-pc124-nl p-efbf655ea85b73a369b7dbd2 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011. Zij wordt gesloten
voor een onbepaalde tijd
CAO van 12 juni 2014 (123049) (K.B. 10/04/2015 - B.S. 06/05/2015)
2.2.7.4 Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen
ondervinden, in weerwil van de getroffen veiligheidsmaatregelen
```

### fps-employment-posting-sheet-pc124-nl p-0865510d3a91bc31d6fbe19a (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken
moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de
arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone
omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de
hierna nader omschreven werken:
• Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk
gelegen op min. 20 meter hoogte wanneer er kroonlijsten ontbreken: 10%
• Schilderen van metalen gebinten en pylonen op een min. van 15 meter hoogte: 10%
• Werken met continu glijbekisting op minder dan 25 meter hoogte: 10%
• Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van
tenminste 1,70 meter: 10%
• Werken in galerijen: doorboringswerken tot bij de voltooiing van de voorlopige verlichtings- en
ventilatie-installaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de
arbeidsbescherming, is gewaarborgd: 10%
• Bedienaars van rots-ripmachines als het werk in moeilijke omstandigheden moet worden
uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden): 10%
• Het werk aan de topmachine: 15%
• Nieuwe bekledingen van torenspitsen en koepeldaken: 25%
• Bouwen en herstellen van torenspitsen: 25%
```

### fps-employment-posting-sheet-pc124-nl p-131ff526bc2f37fdd94c22c3 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Slopingswerken aan gebouwen die in wankele toestand verkeren :25%
• Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen
(omheining van petroleumraffinaderijen = plaats waar gevaar bestaat of waar speciale
voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warmtezone van
kerncentrales: 25%
PC 124 19
Laatste aanpassing: 13/10/2026
Gezien de installaties van de petroleumraffinaderijen en kerncentrales verschillen van streek tot
streek, wordt overeengekomen dat de verschillende interpretatiemogelijkheden, die eventueel kunnen
oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen
onderzocht. Gevraagd wordt de bijslag van 25% als een maximum te beschouwen. In ieder geval kan
deze bijslag nooit minder dan 15% bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk
wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
• Werken uitgevoerd door de "rotskammers" vanaf 15 meter hoogte in de ruimte: 25%
• Bouwen van fabrieksschoorstenen: 40%
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van
fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
• Herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels: 50%
• Vernieuwing van dakbedekkingen van torenspitsen en koepels, wanneer er kroonlijsten
ontbreken: 50%
```

### pc124-cao-2011-10-13-conditions p-260fefe7b37975f05dfcb867 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Het blijft niettemin waar dat het, wegens de bijzon- Il n'en reste pas moins qu'en raison des caractéris-
dere omstandigheden waarin bepaalde taken moeten tiques propres à l'exécution de certaines tâches, il
uitgevoerd worden, gerechtvaardigd is hiervoor een soit justifié d'y attacher un supplément de salaire par-
loonbijslag uit te keren aangezien de arbeiders af te ce que les ouvriers ont à compter avec des contrain-
rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-
den aan buitengewone omstandigheden. tant de l'ordinaire.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd En conséquence, ces suppléments de salaires sont
over de tijd waarin de arbeiders bezig zijn met de uniquement dus pour le temps pendant lequel les ou-
hierna nader omschreven werken: vriers sont occupés à des travaux tels qu'ils se trou-
vent détaillés ci-après:
Toe te kennen loonbijslag Supplément de salaire à accorder
Herstelling van leidaken (natuurlijke of kunstmatige) Réparation de couvertures en ardoises (naturelles ou
of pannendaken op normaal dakwerk gelegen op artificielles) ou en tuiles sur des toitures normales si-
minimum 20 m hoogte wanneer er kroonlijsten ont- tuées à un niveau minimum de 20 mètres au-dessus
breken 10 du sol, quand il n'y a pas de corniche de base 10
Schilderen van metalen gebinten en pylonen op een Peinture de charpentes métalliques et de pylônes à
minimum van 15 m hoogte 10 une hauteur de 15 mètres au minimum 10
Werken met continu glijbekisting op m'inder dan 25 m Travaux avec coffrage glissant continu à moins de 25
hoogte 10 mètres de hauteur 10
Rioleringswerken en andere leidingen uitgevoerd in Travaux d'égouts et autres canalisations exécutés en
```

### pc124-cao-2011-10-13-conditions p-dbdbf67a4dc461a13f79b000 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
nauwe sleuven met een diepte van ten minste 1,70 m tranchées étroites d'au moins 1,70 mètres de profon-
10 deur 10
Werken in galerijen: doorboringswerken tot bij de vol- Travaux en galeries: travaux de percement jusqu'à
tooiing van de voorlopige verlichtings- en ventilatie- l'achèvement des installations provisoires d'éclairage
installaties en tot dat de veiligheid, overeenkomstig et de ventilation et que soit assurée la sécurité con-
het algemeen reglement voor de arbeidsbescher- formément au Règlement Général pour la Protection
ming, is gewaarborgd 10 du Travail 10
Bedienaars van rots-ripmachines ais het werk in Préposés aux machines enripant des roches lorsque
moeilijke omstandigheden moet worden uitgevoerd le travail doit être exécuté dans des conditions diffi-
(rotsachtig talud en gevaarlijke werkomstandigheden) ciles (talus rocheux et conditions d'exécution dange-
10 reuses) 10
Het werk aan de topmachine 15 Travail à la toupie 15
Nieuwe bekledingen van torenspitsen en koepelda- Revêtements neufs de flèches de tours et dômes . 25
ken 25
Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25
Slopingswerken aan gebouwen die in wankele toe- Travaux de démolition des immeubles dont la stabi-
stand verkeren 25 lité est compromise 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 15
Werken in de omheining of aan gebouwen van in Travaux dans l'enceinte ou aux bâtiments des raffi-
werking zijnde petroleumraffinaderijen (onder "om- neries de pétrole en activité (on entend par "enceinte
```

### pc124-cao-2011-10-13-conditions p-5e7c493c57440a8a6299238d (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
heining van petroleumraffinaderijen" wordt verstaan des raffineries de pétrole" le lieu où il y a danger et
de plaats waar gevaar bestaat of waar speciale voor- où des précautions spéciales sont imposées en rai-
zorgsmaatregelen wegens gevaar opgelegd zijn), en son de ce danger) et travaux dans la zone chaude
werken in de warme zone van kerncentrales 25 d'une centrale nucléaire 25
Gezien de installaties van de petroleumraffinaderijen Etant donné que les installations des raffineries de
en kemcentrales verschillen van streek tot streek, pétrole et des centrales nucléaires sont différentes
wordt overeengekomen dat de verschillende interpre- de région à région, il est convenu que les différentes
tatiemogelijkheden, die eventueel kunnen opreen possibilités d'interprétation susceptibles de surgir en-
tussen de plaatselijke werknemers- en werkgeversor- tre les organisations locales de travailleurs et des
ganisaties, samen door dezen dienen onderzocht. employeurs devront être examinées en commun par
Gevraagd wordt de bijslag van 25% als een maxi- celles-ci Il est demandé de considérer ce supplé-
mum te beschouwen. ln ieder geval kan deze bijslag ment de 25% comme un maximum. En aucun cas, le
nooit minder dan 15% bedragen. Bij ontstentenis van supplément ne pourra être inférieur à 15%. A défaut
een plaatselijk interpretatievergelijk wordt de normale d'un accord d'interprétation sur le plan local, la procé-
verzoeningsprocedure ingesteld op verzoek van de dure de conciliation normale est instaurée à la de-
meest gerede partij. mande de la partie la plus diligente.
Werken uitgevoerd door de "rotskammers" vanaf 15 Travaux effectués par les "peigneurs de rochers" à
m hoogte in de ruimte 25 partir de 15 mètres de vide 25
Bouwen van fabrieksschoorstenen 40 Construction de cheminées d'usine 40
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
```

### fps-employment-posting-sheet-pc124-nl p-13a197a1644c7280389ed4e3 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Herstellingen van fabrieksschoorstenen: 50%
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van
fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
• Plaatsen, wegnemen en onderhouden van torenhanen: 100%
• Plaatsen en herstellingen van dakbekledingen op rollend raam: 100%
• Bouwen van koeltorens in monolietbeton: Werken op een hoogte van
o 25 tot 40 meter: 10%
o 40 tot 60 meter: 20%
o 60 tot 80 meter: 30%
o 80 meter en hoger: 40%
De hoogte wordt altijd berekend van de funderingsplaat af.
• In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen), wanneer degene die deze
werken uitvoert zich rechtstreeks in de ruimte bevindt: Werken op een hoogte van
o 25 tot 40 meter: 10%
o 40 tot 60 meter: 20%
o 60 tot 80 meter: 30%
o 80 meter en hoger: 40%
• Het oprichten en het afbreken van steigers:
o meer dan 10 meter in de ruimte :10%
o meer dan 15 meter in de ruimte : 25%
```

### fps-employment-posting-sheet-pc124-nl p-73664ef86c0f47714baa8148 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Stukadoorswerk: werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen
en hangsteigers: 10%
• Schilders: het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd
waarbij genoemde dakgoot zich tenminste 15 meter boven de grond bevindt: 10%
PC 124 20
Laatste aanpassing: 13/10/2026
• Loodgieters-zinkbewerkers: werken aan dakgoten in de ruimte en meer dan 15 meter hoog
voorzover de arbeiders zich bevinden op hangladders, hangende loopplanken, hangbruggen of
hangsteigers: 10%
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meter in de ruimte en
voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts
uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de
uren die aan deze werken besteed worden.
2.2.7.5 Ongezonde, hinderlijke of lastige werken
```

### pc124-cao-2011-10-13-conditions p-e52c3f4d3317dfed09b0e9f1 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
gespecialiseerd zijn in de bouw van fabrieksschoor- dont la spécialité est la construction de cheminées
stenen met uitzondering van hen die op de grond te- d'usine, à l'exclusion de ceux travaillant au soL
werkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekle- Réparations en recherche effectuées aux revête-
ding van torenspitsen en koepels 50 ments de flèches de tours et dômes 50
Vernieuwing van dakbedekkingen van torenspitsen Renouvellement des couvertures de flèches de tours
en koepels, wanneer er kroonlijsten ontbreken 50 et dômes, lorsqu'il n'y a pas de corniche de base . 50
Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
gespecialiseerd zijn in het herstellen van fabrieks- dont la spécialité est la réparation de cheminées
schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL
grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenha- Pose, enlèvement et entretien de coqs d'église .. 100
nen 100
Plaatsen en herstellingen van dakbekledingen op ro- Pose et réparations de couvertures sur châssis à mo-
lend raam 100 lettes 100
Bouwen van koeltorens in monolietbeton: Construction de réfrigérants en béton monolithe:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 16
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-cebd4326e27a88f31b4785d2 (cited by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 5. L’employeur peut se soustraire à l’obligation prévue à Art. 5. De werkgever kan zich door uitkering van een vergoeding
l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de voor kost en huisvesting per werkdag, van de verplichting voorzien bij
logement et d’une indemnité de nourriture. artikel 4 kwijten.
Le montant des indemnités valables à partir du 1er juillet 2014 s’élève De vergoedingen geldig vanaf 1 juli 2014 bedragen :
à:
- indemnité de logement : 12,47 EUR; - huisvestingsvergoeding : 12,47 EUR;
- indemnité de nourriture : 26,11 EUR. - kostvergoeding : 26,11 EUR.
Ces montants sont adaptés chaque trimestre à l’évolution de l’indice Deze bedragen worden bij het begin van elk kwartaal aangepast aan
des prix à la consommation. Les nouveaux montants des indemnités de evolutie van het indexcijfer der consumptieprijzen. De nieuwe
sont égaux aux montants de base, multipliés par le nouvel indice et bedragen van de vergoedingen zijn gelijk aan de basisbedragen
divisés par l’indice de départ. vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het
aanvangsindexcijfer.
Pour l’application de l’alinéa 3, il faut entendre par : Voor de toepassing van het 3de lid wordt verstaan onder :
- ″montants de base″ : les montants en vigueur au 1 juillet 2014;
er
- ″basisbedragen″ : de bedragen geldig op 1 juli 2014;
- ″le nouvel indice″ : la moyenne des indices des prix à la - ″het nieuwe indexcijfer″ : het gemiddelde van de indexcijfers van de
consommation des 2 premiers mois du trimestre qui précède le consumptieprijzen voor de eerste 2 maanden van het kwartaal
trimestre au cours duquel l’adaptation a lieu; voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- ″l’indice de départ″ : 100,355. - ″het aanvangsindexcijfer″ : 100,355.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (cited by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (context by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
bre 1963 (Moniteur belge du 21 septembre 1963). verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad
van 21 september 1963).
Le paiement de l’indemnité pour usure d’outils est subordonné à la De betaling van de vergoeding wegens slijtage aan gereedschap
possession de la totalité des outils indiqués dans la liste. wordt afhankelijk gesteld van het bezitten van alle in de lijst
opgenomen werktuigen.
L’absence occasionnelle de certains outils non nécessaires à l’exécu- Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodza-
tion du travail du jour, ne peut être un motif de non-paiement de kelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag
l’indemnité. geen reden betekenen om de vergoeding niet te betalen.
Les indemnités doivent être payées deux fois par an, soit respective- De vergoedingen moeten tweemaal per jaar worden uitgekeerd, dit
ment au 15 avril et au 15 octobre (lorsque l’ouvrier cesse d’appartenir wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de
à l’entreprise, il faut lui payer la somme due en même temps que le arbeider niet meer tot het bedrijf behoort, dient men hem het
décompte final de salaire). verschuldigde bedrag uit te betalen tegelijk met de eindloon-
afrekening).
B. Fourniture d’outils B. Verlening van gereedschap
Les entreprises de gros œuvre sont tenues de fournir la totalité des De ruwbouwondernemingen zijn verplicht aan de grondwerkers en
outils dont les ouvriers terrassiers et ferrailleurs ont besoin pour ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun
effectuer leur travail. werk nodig hebben.
CHAPITRE IV. — Logement et nourriture HOOFDSTUK IV. — Kost en huisvesting
```

### pc124-training-employment-cao-2021-12-16 p-69788da4426985f03bda3db5 (context by lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-training-employment-cao-2021-12-16 p-fdc691ca89255ea38349680e (cited by lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Artikel 35. § 1. Als de bij een avond- of Article 35. § 1er. Lorsque l'ouvrier concerné par
zaterdagopleiding betrokken arbeider voldoet aan une formation organisée le soir ou le samedi
de voorwaarden bepaald door de collectieve répond aux conditions prévues par la convention
arbeidsovereenkomst bedoeld in artikel 55, § 1 om collective de travail visée à l'article 55, § r= pour
recht te hebben op een premie, neemt Constructiv bénéficier d'une prime, Constructiv prend en
een deel van de kosten ten laste voor het charge une partie des coûts relatifs à l'organisation
organiseren van de beroepsopleiding in het de la formation professionnelle dans le centre de
bevoegde opleidingscentrum. Constructiv betaalt formation compétent. Constructiv rembourse à
de werkgever een forfaitair bedrag van € 10 per l'employeur un montant forfaitaire de 1D,DO € par
effectief gevolgd opleidingsuur terug. heure de formation effectivement suivie.
Als de opleiding 's avonds wordt georganiseerd, is Lorsque la formation est organisée le soir, ce
deze terugbetaling beperkt tot 40 uur per remboursement est limitée à 40 heures par
werknemer en per jaar. Het jaar begint op 1 travailleur et par année débutant le 1er septembre
september en eindigt op 31 augustus van het et se terminant le 31 août de l'année suivante.
volgende jaar.
```

### pc124-training-employment-cao-2021-12-16 p-83dcd907764ad6ed47fd13c6 (context by lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
§ 2. Het Beheerscomité bedoeld in artikel23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv stelt de van statuts de Constructiv établit la liste des centres de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 14
opleidingscentra die het recht op deze tussenkomst
openen.
Hoofdstuk 5. De regeling van de Chapitre 5. Le régime des formations
bedrijfsinterne opleidingen met een internes en entreprise avec un maitre-
meester-mentor mentor
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c08c2d5735bed063f12ca113 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2012, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteits- vergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e62ec8f3e163a3bc368ec3d0 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
5 11,20 0,4090
6 11,90 0,4908
7 12,60 0,5726
8 13,30 0,6544
9 14,10 0,7362
10 14,80 0,8180
11 15,50 0,8998
12 16,20 0,9816
13 16,90 1,0634
14 17,60 1,1452
15 18,30 1,2270
16 19,10 1,3088
17 19,80 1,3906
18 20,50 1,4724
19 21,20 1,5542
20 21,90 1,6360
21 22,60 1,7178
22 23,40 1,7996
23 24,10 1,8814
24 24,80 1,9632
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
125 71,00 10,2250
126 73,00 10,3068
127 73,00 10,3886
128 73,00 10,4704
129 73,00 10,5522
130 73,00 10,6340
131 75,00 10,7158
132 75,00 10,7976
133 75,00 10,8794
134 75,00 10,9612
135 75,00 11,0430
136 77,00 11,1248
137 77,00 11,2066
138 77,00 11,2884
139 77,00 11,3702
140 77,00 11,4520
141 80,00 11,5338
142 80,00 11,6156
143 80,00 11,6974
144 80,00 11,7792
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
145 80,00 11,8610
146 82,00 11,9428
147 82,00 12,0246
148 82,00 12,1064
149 82,00 12,1882
150 82,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 0,1237
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
8 0,9896
9 1,1133
10 11,20 0,4850 1,2370
11 11,55 0,5335 1,3607
12 11,90 0,5820 1,4844
13 12,25 0,6305 1,6081
14 12,60 0,6790 1,7318
15 12,95 0,7275 1,8555
16 13,30 0,7760 1,9792
17 14,05 0,8245 2,1029
18 14,80 0,8730 2,2266
19 15,15 0,9215 2,3503
20 15,50 0,9700 2,4740
21 15,85 1,0185 2,5977
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-850a641e092b883b9cfee188 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
322 102,00 21,8960 39,8314
323 102,00 21,9640 39,9551
324 102,00 22,0320 40,0788
325 102,00 22,1000 40,2025
326 102,00 22,1680 40,3262
327 102,00 22,2360 40,4499
328 102,00 22,3040 40,5736
329 102,00 22,3720 40,6973
330 102,00 22,4400 40,8210
331 102,00 22,5080 40,9447
332 102,00 22,5760 41,0684
333 102,00 22,6440 41,1921
334 102,00 22,7120 41,3158
335 102,00 22,7800 41,4395
336 102,00 22,8480 41,5632
337 102,00 22,9160 41,6869
338 102,00 22,9840 41,8106
339 102,00 23,0520 41,9343
340 102,00 23,1200 42,0580
341 102,00 23,1880 42,1817
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-6eb79df602c7bac53e83d817 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
342 102,00 23,2560 42,3054
343 102,00 23,3240 42,4291
344 102,00 23,3920 42,5528
345 102,00 23,4600 42,6765
346 102,00 23,5280 42,8002
347 102,00 23,5960 42,9239
348 102,00 23,6640 43,0476
349 102,00 23,7320 43,1713
350 102,00 23,8000 43,2950
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 3 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9ded36e78378a8a556dcf46b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
1 5,50
2 6,10
3 6,70
4 7,30
5 11,20 0,4350
6 11,90 0,5220
7 12,60 0,6090
8 13,30 0,6960
9 14,10 0,7830
10 14,80 0,8700
11 15,50 0,9570
12 16,20 1,0440
13 16,90 1,1310
14 17,60 1,2180
15 18,30 1,3050
16 19,10 1,3920
17 19,80 1,4790
18 20,50 1,5660
19 21,20 1,6530
20 21,90 1,7400
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c4482b64f0342c888313801f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
121 71,00 10,5270
122 71,00 10,6140
123 71,00 10,7010
124 71,00 10,7880
125 71,00 10,8750
126 73,00 10,9620
127 73,00 11,0490
128 73,00 11,1360
129 73,00 11,2230
130 73,00 11,3100
131 75,00 11,3970
132 75,00 11,4840
133 75,00 11,5710
134 75,00 11,6580
135 75,00 11,7450
136 77,00 11,8320
137 77,00 11,9190
138 77,00 12,0060
139 77,00 12,0930
140 77,00 12,1800
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
141 80,00 12,2670
142 80,00 12,3540
143 80,00 12,4410
144 80,00 12,5280
145 80,00 12,6150
146 82,00 12,7020
147 82,00 12,7890
148 82,00 12,8760
149 82,00 12,9630
150 82,00 13,0500
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 3,90 0,1316
2 7,80 0,2632
3 8,25 0,3948
4 8,70 0,5264
5 9,10 0,6580
6 9,50 0,7896
7 9,90 0,9212
8 10,30 1,0528
9 10,75 1,1844
10 11,20 0,5160 1,3160
11 11,55 0,5676 1,4476
12 11,90 0,6192 1,5792
13 12,25 0,6708 1,7108
14 12,60 0,7224 1,8424
15 12,95 0,7740 1,9740
16 13,30 0,8256 2,1056
17 14,05 0,8772 2,2372
18 14,80 0,9288 2,3688
```

### pc124-travel-cao-binding-2015-04-10 p-c25e6a35afa155fe950f00f5 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
19 22,20 1,6530 57 45,50 4,9590
20 23,00 1,7400 58 46,50 5,0460
21 23,70 1,8270 59 46,50 5,1330
22 24,50 1,9140 60 46,50 5,2200
23 25,00 2,0010 61 48,50 5,3070
```

### pc124-cao-2016-02-11-travel-baremas p-be0b0d189a43f90eb4d943e2 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
27 28,50 2,3490 65 49,20 5,6550
28 29,40 2,4360 66 51,30 5,7420
29 30,30 2,5230 67 51,30 5,8290
30 30,90 2,6100 68 51,30 5,9160
31 32,10 2,6970 69 51,30 6,0030
32 32,10 2,7840 70 51,30 6,0900
33 32,10 2,8710 71 53,70 6,1770
34 33,90 2,9580 72 53,70 6,2640
35 33,90 3,0450 73 53,70 6,3510
36 33,90 3,1320 74 53,70 6,4380
37 36,00 3,2190 75 53,70 6,5250
38 36,00 3,3060 . 76 55,80 6,6120
Afstand Bedrag Dagbedrag Afstand Bedrag Dagbedrag
in km per week in km erweek
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verolaatsinq vergoeding verplaatsin
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 3
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
```

### pc124-cao-2016-02-11-travel-baremas p-d83b6988f87a543f8cd39f1b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
77 55,80 6,6990 114 71,40 9,9180
78 55,80 6,7860 115 71,40 10,0050
79 55,80 6,8730 116 73,50 10,0920
80 55,80 6,9600 117 73,50 10,1790
81 57,90 7,0470 118 73,50 10,2660
82 57,90 7,1340 119 73,50 10,3530
83 57,90 7,2210 120 73,50 10,4400
84 57,90 7,3080 121 75,60 10,5270
85 57,90 7,3950 122 75,60 10,6140
86 60,30 7,4820 123 75,60 10,7010
87 60,30 7,5690 124 75,60 10,7880
88 60,30 7,6560 125 75,60 10,8750
89 60,30 7,7430 126 78,00 10,9620
90 60,30 7,8300 127 78,00 11,0490
91 62,40 7,9170 128 78,00 11,1360
92 62,40 8,0040 129 78,00 11,2230
```

### fps-employment-posting-sheet-pc124-nl p-c3355ff245fb9072e9d36945 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
gleiswerk";
e. in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties,
nijverheidsventilatie en -leidingen: al de monteerders - lassers;
PC 124 10
Laatste aanpassing: 13/10/2026
f. in de ondernemingen voor stukadoors-, cement- en voegwerk en in die waar ornemanisten en
stafwerkers tewerkgesteld zijn: de geschoolde arbeiders "stukadoorsafschrijvers van
lijstwerk" en "similistukadoors" genaamd. Onder "afschrijver van lijstwerk" wordt verstaan: de
arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren
en hiertoe al het nodige te doen;
g. in de ondernemingen voor afbraak en/of verwij¬dering van asbest of van asbesthoudende
materialen: de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### fps-employment-posting-sheet-pc124-nl p-5d9494253d6f689d89c7d723 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Graad van beroepsbekwaamheid van de arbeiders die zekere taken of functies eigen aan het
werk van stortklaar beton uitvoeren.
De taken en functies van de arbeiders die zich bezighouden met de bereiding of het vervoer van
stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie
staat.
```

### fps-employment-posting-sheet-pc124-nl p-36b75fa9459c564933688621 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11bis. De bepalingen over de indeling in categorieën wat betreft de arbeiders tewerkgesteld aan
de afbraak en/of verwijdering van asbest of van asbesthoudende materialen, zijn eveneens van
toepassing op de arbeiders actief in de verwerking en het afvoeren van zwak gebonden asbestafval.
2.1.3 Beoordeling van de beroepsbekwaamheid
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2014-06-12-worker-categories p-ca6dbb4d9fe132dc1a568a3e (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 11. Graad van beroepsbekvvaamheid van de Article 11. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vermer van stortklaar beton: du béton préparé:
- categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de - catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
dienaar, na 1 jaar ervaring in dit beroep op aux pompes, après 1 an d'expérience dans ce
```

### pc124-cao-2014-06-12-worker-categories p-56e50e519d099be439f396ce (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
voorwaarde dat het attest van betonmixer- métier, à condition d'avoir obtenu l'attestation de
chauffeur en/of pompbedienaar werd behaald. De chauffeur camion-mixer et/ou préposé aux
nieuwkomers die gedurende hun eerste jaar pompes. Les nouveaux entrants qui, au cours de
ervaring in deze functie niet werden ingeschreven leur première année d'expérience dans cette
in de opleiding om het bedoelde attest te halen, fonction, n'ont pas été inscrits à cette formation
gaan automatisch over naar categorie IV; afin d'obtenir l'attestation visée, passent
automatiquement dans la catégorie IV;
- categorie IV: chauffeur bulldozer, kraanmachinist, - catégorie IV: chauffeur de bulldozer, grutier, do-
doseerder, dispatcher, geschoolde laborant met seur, dispatcher, laborantin qualifié avec un certi-
een erkend certificaat in de basiskennis in de be- ficat reconnu en connaissance de base de la
tontechnologie; technologie du béton;
- leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir l'article 13.
Arbeiderscategorien - CAO - 12/06/2014- CCT - Catégories d'ouvriers -8
b) arbeiders voor het onderhoud: b) ouvriers occupés à l'entretien:
minstens categorie III (te bepalen door de onder- catégorie III: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): beginnend prise, selon les capacités): mécanicien débutant,
mecanicien, invetter; graisseur;
- categorie IV: mecanicien, algemeen mecanicien; - catégorie IV: mécanicien, mécanicien général;
minstens categorie IV (te bepalen door de onder- catégorie IV: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): bivalent prise, selon les capacités): mécanicien bivalent,
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

