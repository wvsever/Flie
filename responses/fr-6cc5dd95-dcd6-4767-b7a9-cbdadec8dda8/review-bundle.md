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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 752622393c7e8d013cf6aebdf30a762fe7cbedf1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 752622393c7e8d013cf6aebdf30a762fe7cbedf1"
 }
]
```

## lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750

- inputSha256: `feb9936c6b76c69c8fb9769d0632f35de394d2959e3b970cb62ec046d5eab6a6`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "e1fa55d2bd8714677174c1f92ff4b7179fdccca25637830b484921e3434c9f25"}`
- passages: wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (context), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","kind":"obligation","title":"Codex on well-being at work, art. VII.1-22: containment in industrial processes that use agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen"}],"actor":{"text":"The employer who runs the industrial process.","evidenceIds":["e1"]},"action":{"text":"Applies the principles on containment levels of art. VII.1-21, 1°, second paragraph, starting from the measures of annex VII.1-3.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The industrial process uses biological agents of group 2, 3 or 4.","evidenceIds":["e1"]},{"text":"On the basis of the risk assessment, the Minister may decide on suitable measures for this industrial use, on the advice of the bodies the Minister considers competent.","evidenceIds":["e4"]}],"limitations":["Whether the Minister has taken such a decision is UNKNOWN. Ministerial decisions were not found in the texts read.","The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only industrial processes (art. VII.1-22).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: industrial processes (art. VII.1-22)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e2"],"note":"Art. VII.1-22, 1°, applies the containment principles of art. VII.1-21, 1°."}]}
```

## lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09

- inputSha256: `a164b76ac7f9da042a5c7f87cf2719341ae9218f0fecc2689bed9861d45d44da`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-260fefe7b37975f05dfcb867 (cited), pc124-cao-2011-10-13-conditions/p-dbdbf67a4dc461a13f79b000 (cited), pc124-cao-2011-10-13-conditions/p-5e7c493c57440a8a6299238d (cited), pc124-cao-2011-10-13-conditions/p-e52c3f4d3317dfed09b0e9f1 (cited), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (cited), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (context), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (cited), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (context), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-board-lodging/p-cf93a8d426df4a629ab9b45f (context), pc124-cao-2014-06-12-board-lodging/p-698215664c3a50b2aa2e7747 (cited), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09","kind":"financial","title":"PC 124 special-works wage supplements (2011 agreement 106851, Art. 22-24, from 1 January 2011; same wording as arts. 2-4 of agreement 123049/CO/124 from 1 July 2014): tunnels, rock work, spires, chimney repairs, church cocks, cooling towers, gutters; not compensation for danger","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"ming, is gewaarborgd 10 du Travail 10"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Het werk aan de topmachine 15 Travail à la toupie 15"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-5e7c493c57440a8a6299238d","quote":"m hoogte in de ruimte 25 partir de 15 mètres de vide 25"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Pose, enlèvement et entretien de coqs d'église .. 100"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"lend raam 100 lettes 100"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux"},{"id":"e11","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus."},{"id":"e12","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés"},{"id":"e13","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"die aan deze werken besteed worden. vaux."},{"id":"e14","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e15","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-"},{"id":"e17","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il"},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-260fefe7b37975f05dfcb867","quote":"rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-"},{"id":"e19","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-"},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide"},{"id":"e21","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux"},{"id":"e23","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres"},{"id":"e24","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"2.2.7.4 Wage allowances for special work"},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e29","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e30","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO"},{"id":"e31","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-698215664c3a50b2aa2e7747","quote":"en vervangt de hoofdstukken 11, 14, 16 en 17 van de"},{"id":"e32","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e34","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"au sol. hen die op de grond tewerkgesteld zijn."},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"raam ........................................................................................................... 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten."},{"id":"e69","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e70","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e71","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e72","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL\ngrond tewerkgesteld zijn."},{"id":"e73","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20"},{"id":"e74","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30\n- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40\nDe hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier\nplaat"},{"id":"e75","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20\n- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30\n- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40\nLa hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af."},{"id":"e76","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;\n3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;\n4. alle werknemers van een gebonden werkgever."},{"id":"e77","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.\nDeze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"actor":{"text":"PC 124 blue-collar workers performing the special works listed in Art. 22 of the 2011 working-conditions agreement (art. 2 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e2"]},"action":{"text":"Under Art. 22 of the 2011 agreement and, from 1 July 2014, art. 2 of agreement 123049/CO/124 (same wording), are entitled, for the hours spent on those works, to a supplement calculated on the conventional wage, including: tunnel boring until provisional lighting, ventilation and safety are in place 10%; rock-ripping machines in difficult conditions 10%; spindle moulder (toupie) 15%; building and repairing spires 25%; 'rock combers' from 15 m above a void 25%; repairs of factory chimneys, for workers specialised in that work, 50%; placing, removing and maintaining church cocks 100%; roofs on rolling frames 100%; monolithic concrete cooling towers 10% (25 to 40 m), 20% (40 to 60 m), 30% (60 to 80 m) and 40% (80 m and higher), with the height always calculated from the foundation slab; and three separate 10% gutter rows: plasterers only, work at gutters on suspended ladders, walkways, bridges and scaffolds (no height stated); painters, work at gutters using the hook ladder called 'gutter ladder' where the gutter is at least 15 m above the ground; plumbers-zinc workers only, work at gutters above the void and more than 15 m high where the workers are on suspended ladders, walkways, bridges or scaffolds.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e13","e19","e20","e21","e22","e23","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e73","e74","e75"]},"conditions":[{"text":"Art. 22 states that the employer remains responsible for safety at work and that these supplements are not intended to compensate any danger in performing the work; they are paid because the workers face strain or emotions arising from out-of-the-ordinary circumstances. Art. 2 of agreement 123049/CO/124 keeps these sentences from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e16","e17","e18"]},{"text":"Paid only to workers working at the stated heights and only for the hours spent on those works. Same rule in art. 2 of agreement 123049/CO/124 from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e12","e13"]},{"text":"Supplements of Art. 22 and Art. 23 may be cumulated in some cases, but not between works listed in the same article, and the total may not exceed 50% of the normal wage (Art. 24). From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124 for the supplements of its arts. 2 and 3 (quoted, with the reading of 'same article', in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Work inside the gutters is excluded from the gutter supplements; the supplements for erecting and dismantling scaffolding more than 15 m above the void and for work on gutters from suspended ladders do not apply to work done by roofers. Both sentences are repeated in art. 2 of agreement 123049/CO/124 from 1 July 2014 (the roofer exclusion is quoted in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490).","evidenceIds":["e11","e68"]},{"text":"The 50% supplement for repairs of factory chimneys is not due to workers employed on the ground.","evidenceIds":["e72","e51","e52"]}],"timing":[{"text":"Art. 22-24 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its arts. 2 to 4 repeat the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. The FOD WASO posting sheet (guidance) attributes the same supplements and the 50% cap to that agreement. The other archived 12 June 2014 agreements replace, from 1 July 2014, chapters 2, 5, 6, 7 and 8 (wage scales), 3, 4 and 9 (worker categories), 11, 14, 16 and 17 (various working conditions) and 15 (travel costs) of the 2011 agreement; chapter 10 is replaced by agreement 123049. The 2011 wording became generally binding only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound the signatory organisations and their member employers from its entry into force, organisations and employers that acceded or became members later from that moment, and all workers of a bound employer (art. 19 of that Act). Clauses on individual employment relations also bind the other employers and workers of the joint committee from fifteen days after the notice of deposit is published, unless the individual contract departs from them in writing (art. 26); when that notice was published was not established.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e70","e69","e71","e76","e77"]}],"quantities":[{"text":"Percentages between 10% and 100% depending on the work; cumulation cap 50% of the normal wage.","evidenceIds":["e1","e2","e3","e6","e14"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose arts. 2-4 repeat it with the same wording (see timing and the LR5 improvement of 2026-12-11, third).","[Last sentence stale, corrected by the LR5 improvement of 2026-12-11 (re-review): the cumulation rule (2011 Art. 24; art. 4 of agreement 123049/CO/124) is recorded in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031; text kept for history.] Supplements for trenches, demolition of unstable buildings, refineries and nuclear hot zones, factory chimney construction, high-rise shell work and scaffolding are in existing proposition lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490 (2011 decree text) and are not repeated. The list is summarised: the source contains further rows (e.g. spire coverings, dome roofing) and exact row conditions must be read in the source before use. Art. 24 (p-7c4296cc60e5c5d07cb8d749) is outside the assigned packages and cited as context; it was not found in any existing proposition.","LR5 improvement 2026-12-11: title and actor no longer call these 'dangerous-work' supplements, since Art. 22 states that they do not compensate danger (purpose added as a condition); the merged gutter row split into the three Art. 22 rows (plasterers, painters, plumbers-zinc workers) with their own conditions.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency. The FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026) attributes the wage allowances for special work, including this list (its art. 2) and the 50% cumulation cap (its art. 4), to the 'CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)', which it says comes into effect on 1 July 2014 (passages p-f2ad57b0bf83df9a11db3621, p-ab2d696b6c32661e6a9302ee and p-d462fa77aca15a4ce58f3444). That agreement and its binding royal decree are not archived and were not read. Whether agreement 123049 replaced chapter 10 of the 2011 agreement from 1 July 2014, and with what wording, is therefore unknown, and so is whether the 2011 text stated here is the version in force. The sheet's English list shows the same rows read here (e.g. passage p-3efeb48d26eea251dd724289), but guidance does not establish the binding wording. Same limitation as companion lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The church-cock row now reads 'placing, removing and maintaining' as in the source (e6).","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11 (second): the title and the first condition rest on the 2011 wording of Art. 22, which says the supplements are not intended to compensate danger: 'De in dit artikel bedoelde loonbijslagen zijn dus niet' / 'bestemd tot compenseren van het gevaar dat even-' (e16, e17, passage p-fc77b9ad1279c86dde911ccf). The posting sheet's summary of agreement 123049 (Art. 2, passage p-ab2d696b6c32661e6a9302ee; guidance, not law) keeps only the justification 'since the blue collar workers are confronted to tensions or emotions' and does not reproduce that sentence. Whether the sentence is in the wording in force depends on the unread agreement 123049 (currency limitation above) and stays unknown; re-read its Art. 2 when it is archived.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency made explicit. Title, actor and action are now framed as the 2011 text; a timing entry, legalValidity (entry into force 1 January 2011 known, application until unknown), coverage of dependencies (UNKNOWN) and an unresolved reference to the missing agreement 123049/CO/124 and its binding royal decree record that the wording in force from 1 July 2014 is unknown. The sheet passages are now cited as evidence (guidance, not law). The replacement clauses of the four archived 12 June 2014 agreements (pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6, pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc, pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747, pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1) were checked: together they replace chapters 2-9, 11 and 14-17 of the 2011 agreement, not chapter 10; this is cited in the timing entry but does not settle currency. The source itself is still missing: the record must not be used as the current rate list, and Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (third): currency settled from the archived binding text. The royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Belgian Official Gazette of 6 May 2015, second edition, pp. 24699-24703) makes agreement 123049/CO/124 of 12 June 2014 generally binding and reproduces it; its art. 8 puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement. Its arts. 2-4 repeat Art. 22-24 of the 2011 agreement word for word apart from the article numbers and OCR (compared with the Gazette annex and the deposited text pc124-cao-2014-06-12-wage-supplements), including every row and condition recorded here and the sentence that the supplements do not compensate danger, so the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The 2014 rows recorded here were added as quotations; the 2014 wording of the general rules (time only, conventional wage, purpose) is quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c, that of the cumulation rule in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and that of the trench, demolition, refinery, chimney-building, shell-work, scaffolding and roofer rows in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, and they are not repeated here. legalValidity.applicationUntil is now OPEN_ENDED, coverage.dependencies records the check, and the unresolved reference to the missing agreement was removed because the source is archived. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application (publication 6 May 2015). No later amendment of agreement 123049 was found in the archive. The record is still research: Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e24","e70","e69","e71","e40","e41"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is arts. 2 to 4 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"coverage":{"dependencies":{"status":"PARTIAL","justification":"Agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (Gazette of 6 May 2015) were read: arts. 2-4 repeat Art. 22-24 and art. 8 replaces chapter X from 1 July 2014. Amendments of agreement 123049 outside the archive were not searched.","passageIds":["p-aad22f4b428cc007967513b0","p-29b88c4a09599f34b1290995","p-d7fb04535dfe3b853a1fb17b","p-6c0f9d22cc19a38477e939f5","p-0bdd4ed71d11f396d4bbc92d"]}},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as arts. 2 to 4 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-d159d78d-d242-44a5-999f-c713f03bc7b4

- inputSha256: `c034777d963d9e76c23d3504be0d7004f0b90fffa729d55629b689097d6f799e`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (cited), nar-cao-108-temporary-work-coordinated/p-f2eb84e3e94e1cd80644d0d0 (cited), nar-cao-108-temporary-work-coordinated/p-d492200b2426ca6cc882ecaa (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d159d78d-d242-44a5-999f-c713f03bc7b4","kind":"obligation","title":"National Labour Council agreement no. 108, art. 5: temporary work without an agency for a temporary increase in work needs the prior consent of the union delegation, or without one of the worker organisations in the joint committee; each request covers at most one calendar month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de\nvakbondsafvaardiging."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de\nbij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-\nrende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-\nben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de\nrepresentatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-\nderneming ressorteert."},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord\nbinnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-\nlijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-\nnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-\nloop van de termijn van zeven dagen."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"§ 3. Wanneer er geen vakbondsafvaardiging is, mag de werkgever, niettegenstaande de bepalingen van het eerste\nen het derde tot en met het vijfde lid van de vorige paragraaf, voorlopig een beroep doen op de tijdelijke ar-\nbeid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de\nrepresentatieve werknemersorganisaties waarvan sprake in het eerste lid van dezelfde paragraaf."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"Indien er in de loop van eenzelfde kalenderjaar meerdere aanvragen zijn, is deze bepaling enkel van toepas-\nsing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-\nnemers wordt gedaan."},{"id":"e8","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."}],"actor":{"text":"An employer who wants temporary work because of a temporary increase in work.","evidenceIds":["e1","e3"]},"action":{"text":"Obtains the prior consent of the union delegation, and states in the request the number of workers and the period of the temporary work.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Without a union delegation the employer asks the prior consent of the representative worker organisations in the joint committee of the undertaking.","evidenceIds":["e4"]},{"text":"If those organisations consent, or do not answer within seven days of the request, the employer may use temporary work, provided the designated official is informed.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without a union delegation the employer may provisionally use temporary work for at most fifteen days from the day of the request. With several requests in one calendar year this holds only for the first request for a technical business unit and a given category of workers.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The employer informs the designated official within three working days of receiving the consent of the union delegation.","evidenceIds":["e2"]},{"text":"Without a union delegation: within three working days of receiving the consent, or of the end of the seven days.","evidenceIds":["e5"]},{"text":"A request never covers more than one calendar month and can be renewed each time.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e8","e9"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","Not stated here: the fallback when no joint committee is competent or it does not function, the conciliation when the organisations disagree, the duty to stop the provisional work when consent is refused, and employment abroad (§ 4).","Temporary agency work for the same reason has its own rules in the agreement (for construction see lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e).","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the consent procedure for a temporary increase in work (art. 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the consent procedure for a temporary increase in work (art. 5)."}]}
```

## lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07

- inputSha256: `56984ccf352fe9bbcdba16e6e47612dfc74a31cb398e36585f418210035209c8`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "e1fa55d2bd8714677174c1f92ff4b7179fdccca25637830b484921e3434c9f25", "lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750": "feb9936c6b76c69c8fb9769d0632f35de394d2959e3b970cb62ec046d5eab6a6"}`
- passages: wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (cited), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07","kind":"threshold","title":"Codex on well-being at work, art. VII.1-23: at least containment level 3 where an agent cannot yet be definitively assessed and its intended use may cause a serious health risk","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f3e8ac18137d616e24b1270","quote":"Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."}],"actor":{"text":"The employer who carries out activities within arts. VII.1-21 and VII.1-22.","evidenceIds":["e1"]},"action":{"text":"Has these activities carried out only in workplaces with at least containment level 3.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"No definitive assessment of the biological agent has been possible yet.","evidenceIds":["e1"]},{"text":"There are also indications that the intended use can lead to a serious risk to the health of the workers. Both conditions must be met.","evidenceIds":["e1"]}],"quantities":[{"text":"At least containment level 3.","evidenceIds":["e1"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only agents without a definitive assessment (art. VII.1-23).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: agents without a definitive assessment (art. VII.1-23)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-21."},{"type":"DEPENDS_ON","target":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-22."}]}
```

## lk-e9100432-4505-45e0-8f68-dbe1270807b8

- inputSha256: `70adcb762d186a9860888fe4b1df8db5fe79f84fbfd015e47e941ca902ba32c5`
- dependencyDigests: `{"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25": "1c12f1ce8b7508423cadaa2a207a1ceb32b67fb374b978af0c8d8f744806abf3"}`
- passages: fps-employment-posting-sheet-pc124-en/p-1d5b285dd64e15ecd5b38c1c (context), fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (cited), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-5d3c72d6230f9f5f9e269a01 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-9275227a0b851ddee03343ee (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-30efff3526f54986a3bf4401 (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-6d62e17a1c752ed7f0b250e7 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9100432-4505-45e0-8f68-dbe1270807b8","kind":"definition","title":"PC 124 worker categories (agreement 123570, art. 11bis, added by agreement 172483): the provisions on the division into categories of workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials also apply to workers engaged in the processing and removal of weakly-bound asbestos waste, from 1 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"Art.11bis. The provisions concerning the division into categories for workers engaged in the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"engaged in the processing and removal of weakly-bound asbestos waste."},{"id":"e3","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"précitée est complété avec un article 11 bis rédigé"},{"id":"e4","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"verwerking en het afvoeren van zwak gebonden"},{"id":"e5","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-30efff3526f54986a3bf4401","quote":"1 december 2021. 1er décembre 2021."},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of PC 124 manual workers active in the processing and removal of weakly-bound asbestos waste.","evidenceIds":["e3","e4"]},"action":{"text":"Classifies those workers under the category provisions that apply to workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials (art. 11bis, added to chapter 2 of 123570 by art. 4 of agreement 172483 of 20 January 2022).","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The extension relies on the asbestos categorisation of agreement 123570 (see lk-69851fdc-ced9-456e-86f0-5c1685dc143d); that categorisation is not described here.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Art. 11bis applies from 1 December 2021, the date on which agreement 172483 enters into force (its art. 5).","evidenceIds":["e3","e5","e10"]},{"text":"Binding force: agreement 172483/CO/124 was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 172483 starts on 1 December 2021, more than a year before 22 December 2022, so art. 11bis binds generally from 22 December 2021 at the earliest.","evidenceIds":["e7","e8","e9","e10","e6","e11","e12"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Open point: the position of employers for 1 to 21 December 2021 is left open. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) also makes the individual clauses of an agreement concluded in a joint committee binding on other employers and workers within its scope, unless the individual contract contains a contrary written clause, from fifteen days after the publication referred to in art. 25; that publication date was not read. The asbestos categorisation that art. 11bis extends is the asbestos indent of art. 6 (category II) as replaced by art. 3 of agreement 172483; those rules are not described here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 11bis extension to weakly-bound asbestos waste; it has its own agreement, start date and binding decree."},{"type":"DEPENDS_ON","target":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","evidenceIds":["e3","e4"],"note":"Art. 11bis extends the asbestos categorisation of agreement 123570 (category II asbestos workers); that categorisation is the subject of the target proposition."}]}
```

## lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb

- inputSha256: `8e99a8b89ce90c30ab61d0a4126f9b79e09bc7ed66d6a5d5f0828181482b59d2`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-bbf3ecfa50fbea22b71ef998 (context), foreign-workers-act-1999-recopy-2026-12/p-1764289d15457280d71c2d61 (cited), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (cited), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb","kind":"definition","title":"Foreign Workers Act of 30 April 1999 arts. 2 and 3, for the regional variants still in force (not the Brussels-Capital Region since 1 October 2024): foreign national, third-country national, and assimilation of foreign nationals who work under another's authority without an employment contract","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen."}],"actor":{"text":"Employers and foreign workers within the Act's scope, where the Act still applies.","evidenceIds":["e3"]},"action":{"text":"\"Foreign nationals and workers\" are those without Belgian nationality; a \"third-country national\" is anyone who is not an EU citizen and does not enjoy EU free-movement rights; foreign nationals who work under another person's authority other than under an employment contract count as foreign workers, and those who employ them count as employers.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The Act is repealed for the Brussels-Capital Region from 1 October 2024 (ordinance of 1 February 2024, art. 25), so these definitions do not apply there from that date.","evidenceIds":["e6"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom only arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable. Arts. 2 and 3 are not on that list. The archived consolidation nevertheless still shows Flemish and German-speaking variants that were amended after that date. How far the federal repeal reaches is UNKNOWN from this text.","evidenceIds":["e7"]},{"text":"Performing artists are presumed to be engaged under an employment contract for white-collar workers, unless the contrary is proven (art. 3, last paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Repeal dates given by the publisher: 24 December 2018 (Act of 9 May 2018, with the exception for young au pairs) and 1 October 2024 (Brussels-Capital Region).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, arts. 2 and 3 (no Flemish variant shown for these articles).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The jurisdiction field stays BE because it cannot name several regions together. It does not mean that arts. 2 and 3 apply in the whole of Belgium: read it with the conditions. Whether arts. 2 and 3 apply in the Walloon Region, the Flemish Region and the German-speaking Community today was not confirmed in regional legislation, and neither the Act of 9 May 2018 nor the ordinance of 1 February 2024 was read for this record.","The German-speaking variant of art. 2 was not used.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (context by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750)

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

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (cited by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### pc124-cao-2011-10-13-conditions p-260fefe7b37975f05dfcb867 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-dbdbf67a4dc461a13f79b000 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-5e7c493c57440a8a6299238d (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-e52c3f4d3317dfed09b0e9f1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-bf37263c5a070647126622bd (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-857149795cfe569f168147c7 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-d839e7c2edddee3bafef8f7d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 17
cf
Ongezonde, hinderlijke of lastige werken Il. Travaux insalubres, incommodes ou pénibles
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-63d566f513e3286a09301489 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 21. De ploegbazen Article 21. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen vvordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger ligt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde loon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 10— Loonbijslagen voor Chapitre 10— Suppléments de salaire pour
bijzondere werken travaux spéciaux
I. Werken bij de uitvoering waarvan de arbeiders ge- I. Travaux pour l'exécution desquels les ouvriers sont
voelens van onzekerheid, vrees, onrust, kunnen on- exposés à éprouver des sentiments d'insécurité,
dervinden, in weerwil van de getroffen veiligheids- d'appréhension, d'inquiétude, en dépit des mesures
maatregelen. de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-fc77b9ad1279c86dde911ccf (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 22. Onverminderd de dwingende bepalingen Article 22. Sans préjudice des dispositions impéra-
van het Algemeen Reglement voor de Arbeidsbe- tives du Règlement Général pour la Protection du
scherming, de codex over het welzijn op het werk en Travail, du Codex sur le bien-être au travail et de la
de welzijnswet van 4 augustus 1996 en haar uitvoe- loi du 4 août 1996 sur le bien-être et ses arrêtés
ringsbesluiten, die verplichtingen opleggen aan de d'exécution, qui imposent des obligations aux ou-
arbeiders, is de werkgever verantwoordelijk voor de vriers, la responsabilité d'assurer la sécurité du tra-
arbeidsveiligheid. vail incombe à l'employeur.
Hierbij wordt hij bijgestaan door de dienst voor be- En cela il est aidé par le service de prévention et de
scherming en preventie op het werk en door de vak- protection au travail et, s'il y en a une, par la déléga-
bondsaivaardiging, indien er één is. tion syndicale.
De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-
bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il
tueel bestaat bij de uitvoering van de betrokken pres- y aurait à effectuer les prestations en cause.
tati es .
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 14
Aile voorzorgsmaatregelen en aangepaste maatrege- En effet, toutes précautions et mesures appropriées
len moeten immers steeds getroffen zijn om de uit- doivent toujours être prises pour que le travail puisse
voering van het werk mogelijk te maken in omstan- s'effectuer dans les conditions de sécurité et de pro-
digheden die voldoende veiligheid en bescherming tection suffisante.
waarborgen.
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### fps-employment-posting-sheet-pc124-en p-580b3607063b82a16b0b9547 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
building site: 25%
• Working with a thermal lance:
o outside: 25%
o inside: 50%
• Working in compressed air under a pressure of
o 0 to 1,250 g / cm ²: 50%
o 1,251 to 2,000 g / cm ²: 100%
o 2,001 to 2,500 g / cm ² 200%
o 2,501 to 3,000 g / cm ²: 300%
• The following performances are required from the blue collar workers under a pressure of
o 0 to 1,250 g / cm ²: 3 shifts of 8 hours
o 1,251 to 2,000 g / cm ²: 4 shifts of 6 hours
o 2,001 to 2,500 g / cm ²: 6 shifts of 4 hours
o 2,501 to 3,000 g / cm ²: 8 shifts of 3 hours.
2.2.7.6 Aggregation of the wage allowances for special works
```

### fps-employment-posting-sheet-pc124-en p-d462fa77aca15a4ce58f3444 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged.
Merging the allowances is however not possible for the activities mentioned in the same section.
Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the
normal wage.
Just as it is the case for the Articles 2 and 3, given the particular nature of these activities, these wage
allowances are only due for the time during which the activities referred are actually performed.
2.2.7.7 Validity
This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.8 Specific allowances in companies that produce and / or supply ready-mixed
concrete
CLA of 26 June 2006 (80435) (R.D.18/05/2008 - B.O.G.03/07/2008)
amended by the CLA of 8 October 2009 (96323) (R.D.13/06/2010 - B.O.G.20/08/2010)
2.2.8.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-cao-2014-06-12-board-lodging p-cf93a8d426df4a629ab9b45f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 7. De werkgever neemt de kosten op zich die Article 7. L'employeur prend à sa charge les frais
verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Durée de validité
```

### pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 8. Deze CAO treedt in werking op 1 juli 2014 Article 8. La présente CCT entre en vigueur le
en vervangt de hoofdstukken 11, 14, 16 en 17 van de 1er juillet 2014 et remplace les chapitres 11, 14, 16
CAO van 13 oktober 2011 betreffende de et 17 de la CCT du 13 octobre 2011 relative aux
arbeidsvoorwaarden (registratienummer: 106851/C0/ conditions de travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Diverse arbeidsvoorwaarden - CAO - 12/06/2014 - CCT - Conditions de travail diverses - 4
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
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
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-f2eb84e3e94e1cd80644d0d0 (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 3. Wanneer er geen vakbondsafvaardiging is, mag de werkgever, niettegenstaande de bepalingen van het eerste
en het derde tot en met het vijfde lid van de vorige paragraaf, voorlopig een beroep doen op de tijdelijke ar-
beid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de
representatieve werknemersorganisaties waarvan sprake in het eerste lid van dezelfde paragraaf.
Indien er in de loop van eenzelfde kalenderjaar meerdere aanvragen zijn, is deze bepaling enkel van toepas-
sing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-
nemers wordt gedaan.
Ingeval de werkgever met toepassing van dit artikel geen beroep mag doen op tijdelijke arbeid, moet hij de-
ze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het be-
drag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd geno-
men.
```

### nar-cao-108-temporary-work-coordinated p-d492200b2426ca6cc882ecaa (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 4. In geval van tewerkstelling in het buitenland dient dezelfde procedure te worden gevolgd als voor de te-
werkstelling in het binnenland, met uitzondering evenwel van de in § 1, tweede lid bedoelde termijn van één
maand, die overschreden mag worden.
Gedurende de periode van tewerkstelling in het buitenland is de tijdelijke werknemer onderworpen aan het
algemeen stelsel van de sociale zekerheid of aan het stelsel van de overzeese sociale zekerheid.
Afdeling IV - Uitvoering van een uitzonderlijk werk
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
nachtarbeid hebben verricht of tewerkgesteld zijn in het
bouwbedrijf en arbeidsongeschikt zijn
107 28.03.2013 Cao betreffende het kliksysteem voor het behoud van de 10.04.2013 Algemeen verbindend verklaard bij KB van 7
aanvullende vergoeding in het kader van bepaalde stelsels van november 2013 (BS van 21 november 2013)
werkloosheid met bedrijfstoeslag
108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26
januari 2014 (BS van 10 februari 2014)
108/2 24.07.2018 Cao tot aanpassing van de cao nr. 108 van 16 juli 2013 betreffende 07.11.2018 Algemeen verbindend verklaard bij KB van 20
de tijdelijke arbeid en de uitzendarbeid januari 2019 (BS van 4 februari 2019)
108/3 29.11.2022 Cao tot wijziging van de cao nr. 108 van 16 juli 2013 betreffende 22.12.2022 Algemeen verbindend verklaard bij KB van 15
de tijdelijke arbeid en de uitzendarbeid januari 2023 (BS van 27 maart 2023)
109 12.02.2014 Cao betreffende de motivering van het ontslag 18.02.2014 Algemeen verbindend verklaard bij KB van 9
maart 2014 (BS van 20 maart 2014)
110 12.02.2014 Cao betreffende de techniek voor de omrekening van het "gezond- 18.02.2014 Algemeen verbindend verklaard bij KB van 9
heidsindexcijfer" (basis 2004 = 100) naar het "gezondheidsindex- maart 2014 (BS van 20 maart 2014)
cijfer" (basis 2013 = 100) in de collectieve arbeidsovereenkomsten
51.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
111 27.04.2015 Cao tot vaststelling, voor 2015 en 2016, van de voorwaarden voor 19.05.2015 Algemeen verbindend verklaard bij KB van 19
```

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
de toekenning van een bedrijfstoeslag in het kader van het stelsel juni 2015 (BS van 15 juli 2015)
van werkloosheid met bedrijfstoeslag voor sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en arbeids-
ongeschikt zijn
112 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015 en 19.05.2015 Algemeen verbindend verklaard bij KB van 19
2016, van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en
arbeidsongeschikt zijn
113 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015-2016, 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers in een zwaar beroep die worden ontslagen
114 27.04.2015 Cao tot vaststelling van de voorwaarden voor de toekenning van 19.05.2015 Algemeen verbindend verklaard bij KB van 19
een bedrijfstoeslag in het kader van de werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### wellbeing-at-work-code-2017 p-b6c52ac87b1b2fb09b9e1124 (context by lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-24. Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats. Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden.
HOOFDSTUK VI. - Bijzondere bepalingen betreffende het gebruik van scherpe medische instrumenten in de ziekenhuis- en gezondheidszorgsector
Afdeling 1.-. Toepassingsgebied
```

### fps-employment-posting-sheet-pc124-en p-1d5b285dd64e15ecd5b38c1c (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
and welders;
e) in the enterprises engaged in plastering, cementing and jointing work and those employing
ornementists and staff workers: the skilled blue collar workers known as “plasterers-copyists
of mouldings "and " simili- plasterers". Under "copyist of mouldings" are to be understood the
blue collar workers having the necessary competence to copy the mouldings themselves and
to execute them and to do all that is needed to do so.
f) the enterprises for demolition and / or removal of asbestos or asbestos-containing materials:
the blue collar workers capable of preparing the workshop all by themselves.
```

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-5d3c72d6230f9f5f9e269a01 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
sector van het bouwbedrijf secteur de (a construction.
De nieuwkomers die binnen het jaar na Les nouveaux entrants qui dans l'année suivant
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers-1
aanwerving niet werden ingeschreven in een l'engagement n'ont pas été inscrits à une formation
opleiding om het bedoelde persoonscertificaat te afin d'obtenir le certifcat de personne visé, passent
halen, gaan na 1 jaar automatisch over naar automatiquement après 1 ans dans la catégorie "
ceieqotte tl A" A»
Commentaar: Commentaire:
In uitvoering van het sectoraal akkoord 2021-2022 En exécution de l'accord sectoriel 2021-2022, les
geven de ondertekende sociale partners de partenaires sociaux signataires chargent
opdracht aan Constructiv een standaard Constructiv avec l'élaboration d'un formulaire
evaluatieformulier op te maken, te bekrachtigen standard d'évaluation, à valider par le groupe de
door de werkgroep asbest tegen uiterlijk 31 maart travail amiante pour le 31 mars 2022 au plus tard.
2022.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-9275227a0b851ddee03343ee (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 4. Hoofdstuk 2 van de voormelde cao van Article 4. Le chapitre 2 de la CCT du 12 juin 2014
12 juni 2014 wordt aangevuld met een artikel 11bis précitée est complété avec un article 11 bis rédigé
luidende als volgt: comme suit:
"Artikel 11bis. De bepalingen over de indeling in "Article 11bis. Les dispostions concernant la
categorieën wat betreft de arbeiders tewerkgesteld répartition en catégories en ce qui concerne les
aan de afbraak en/of verwijderdering van asbest of ouvriers occupés à la démolition et/ou retrait
van asbesthoudende materialen, zijn eveneens d'amiante ou de matériaux contenant de l'amiante,
van toepassing op de arbeiders actief in de sont également d'application aux ouvriers actifs
verwerking en het afvoeren van zwak gebonden dans le traitement et le retrait des déchets
asbestafval. ss d'amiante faiblement lié. »
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2022-01-20-worker-categories-amendment p-30efff3526f54986a3bf4401 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 5. Deze cao treedt in werking op Article 5. Cette CCT entre en vigueur le
1 december 2021. 1er décembre 2021.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
juni 2014 betreffende de arbeiderscategorieën die précitée du 12 juin 2014 relative aux catégories
zij wijzigt. d'ouvriers.qu'elle modifie.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-6d62e17a1c752ed7f0b250e7 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 6. De arbeiders bedoeld in artikel 3 van Article 6. Les ouvriers visés à t'article 3 de la
deze cao die in dienst zijn op de datum van présente CCT qui sont en service à la date de
inwerkingtreding van deze cao, en die het l'entrée en vigueur de cette CCT, et qui n'ont
bedoelde persoonscertificaat nog niet behaald encore obtenu le certificat de personne visé,
hebben, dienen vóór 1 april 2023 ingeschreven te doivent être inscrits avant le 1er avril 2023 dans
worden in een opleiding om dit persoonscertificaat une formation afin d'obtenir ce certificat de
te halen, zoniet gaan zij op dat ogenblik personne, sinon ils passent automatiquement à ce
automatisch over naar categorie II A. moment à la catégorie II A.
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers - 2
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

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

### foreign-workers-act-1999-recopy-2026-12 p-bbf3ecfa50fbea22b71ef998 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK II. - Definities en toepassingsgebied.
```

### foreign-workers-act-1999-recopy-2026-12 p-1764289d15457280d71c2d61 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 2.Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° de minister : de minister van Tewerkstelling en Arbeid;
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
Art. 2_DUITSTALIGE_GEMEENSCHAP.
Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° [2 ...]2
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van [2 artikel 20, lid 1, van het Verdrag betreffende de werking van de Europese Unie]2, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
(2)<DDG 2016-04-25/10, art. 42,1°,2°, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 4. § 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
Art. 4_VLAAMS_GEWEST.
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>
Art. 4_DUITSTALIGE_GEMEENSCHAP.
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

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
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

