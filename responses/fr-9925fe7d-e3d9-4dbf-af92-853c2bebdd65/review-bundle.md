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
  "seconds": 22.6,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-0ffcc0dc-3590-432a-ba7c-a409b4974031

- inputSha256: `000227be7e88be616a2c2dbe78431dabab50754cff407066eb675c53d2d6e5cf`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-ba26a39cd2bad151751ca144 (context), fps-employment-posting-sheet-pc124-en/p-26408cc76ead80c6c0ca28d1 (cited), fps-employment-posting-sheet-pc124-en/p-83a96805d70870efa39b588b (cited), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (cited), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-fr/p-deae41a2d0d4ff9a29aada56 (context), fps-employment-posting-sheet-pc124-fr/p-4d789a9db4cc7ab79bd51a0e (cited), fps-employment-posting-sheet-pc124-fr/p-af1d38ee3476adf2f2d975c0 (cited), fps-employment-posting-sheet-pc124-fr/p-362dec85df35164842c49474 (context), fps-employment-posting-sheet-pc124-fr/p-cf20268c4056e2aee410f6e6 (cited), fps-employment-posting-sheet-pc124-fr/p-6648878b7afda4d1a5ef49ba (context), fps-employment-posting-sheet-pc124-nl/p-b5788a289d4fb633c7acb44b (context), fps-employment-posting-sheet-pc124-nl/p-cb40e55580f8dc3c7d7c1be3 (cited), fps-employment-posting-sheet-pc124-nl/p-c41695dea23aeea4ad0d6101 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1ff947e94d116ec1264d4bcc (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-940f9462d4d2f8cce4a7ee82 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0ffcc0dc-3590-432a-ba7c-a409b4974031","kind":"financial","title":"PC 124 wage allowances for unhealthy, harmful or difficult work (4% to 300%), only for the time the work is actually performed; combined allowances capped at 50% of normal wage, and items listed in the same article may not be combined (binding text: 2011 art. 24 and, from 1 July 2014, art. 4 of agreement 123049/CO/124; the posting sheet's 'same heading' is guidance)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"Art. 3. As for Art.2, the indicated wage allowances are, due to the particular nature of these activities,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Working with a cutting disk for at least 1 hour uninterruptedly: 10%"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Pouring out bags of cement in the concrete mixer: 12,5%"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• This wage allowance is not applicable to the roofers."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Digging wells and tunnels with the pick hammer: 25%"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Tarring of cesspools, inside work with cement gum: 100%"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Proceedings of blue collar workers entrusted with work of effective roofing: 4%"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Handling a concrete breaker, the mechanical pile driver or the pneumatic hammer: 10%"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged."},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Merging the allowances is however not possible for the activities mentioned in the same section."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4d789a9db4cc7ab79bd51a0e","quote":"• Travail à la disqueuse si le travail est fait de manière continue pendant au moins 1 heure"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-af1d38ee3476adf2f2d975c0","quote":"• Goudronnage de fosses d’aisance ; travail au cement-gum à l'intérieur : 100%"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4d789a9db4cc7ab79bd51a0e","quote":"sont réellement effectués."},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cf20268c4056e2aee410f6e6","quote":"Toutefois, le cumul des suppléments n'est pas possible entre les travaux énumérés dans un même"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Operating a pneumatic rotary hammer or concrete breaker of at least 15 kilos: 15%"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-580b3607063b82a16b0b9547","quote":"• Working with a thermal lance:"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-580b3607063b82a16b0b9547","quote":"o 2,501 to 3,000 g / cm ²: 300%"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-cb40e55580f8dc3c7d7c1be3","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in dezelfde rubriek vermelde"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-cb40e55580f8dc3c7d7c1be3","quote":"50% van het normale loon overschrijdt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3fe03841ddcede5f989af9e3","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3fe03841ddcede5f989af9e3","quote":"Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f2508cdd54ddf66605b8e6a5","quote":"Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.\nA. Lijst der ongezonde werken"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"B. Lijst der hinderlijke of lastige werken"},{"id":"e25","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct."},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"normal. van het normale loon overschrijdt."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd."},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"A. Liste des travaux insalubres A. Lijst der ongezonde werken"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25"},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"rieur ............................................................................................................. 100 gum ............................................................................................................ 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers."},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail à la lance thermique : Werken met een thermische lans :"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10"},{"id":"e69","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Travail dans l’air comprimé : Werken in samengeperste lucht :"},{"id":"e70","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50"},{"id":"e71","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300"}],"actor":{"text":"Employer of PC 124 manual workers performing listed unhealthy, harmful or difficult work.","evidenceIds":["e1"]},"action":{"text":"Must pay the listed percentage allowance only for the time during which the work is actually performed.","evidenceIds":["e1","e14","e42","e43"]},"conditions":[{"text":"Examples: gas or arc cutting on painted/galvanised metal, spray painting, sandblasting, hot bitumen spraying, cutting disk for at least 1 hour continuously (10%); emptying cement bags into the mixer, loose cement exposure, heavy stucco scraping (12.5%); wood impregnation (15%, not for roofers); boiler repair, pick-hammer well and tunnel digging, tunnels in operation, serious exposure to decomposing matter, fire, water, radiation, gases, acids or dust in closed rooms (25%); old cesspools, industrial ovens, outside cement-gum work (50%); tarring cesspools, inside cement-gum (100%); effective roofing (4%); loose glass wool insulation (5%); concrete breaker or pneumatic hammer (10%; 15% for 15 kg or more); paving, joint blowing, road asphalt (10%); lime soil stabilisation, thermal lance outside (25%), inside (50%); compressed-air work 50% to 300% by pressure, with required shift patterns. These rows are binding as art. 3 A (unhealthy works) and B (troublesome or arduous works) of agreement 123049/CO/124 (2011 Art. 23), quoted here from the Gazette annex for the items listed; the full binding rows are in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11 (list A), lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and lk-4126323b-c74e-4de9-aa44-f19ca53a404e (list B). The sheet's list is guidance.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e12","e13","e16","e17","e18","e47","e49","e50","e51","e52","e53","e54","e55","e56","e48","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71"]}],"timing":[{"text":"The posting sheet places these allowances under the agreement of 12 June 2014 (123049/CO/124), in force 1 July 2014 for an indefinite period. The binding text confirms it: art. 8 of that agreement puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the agreement of 13 October 2011 (royal decree of 20 September 2012), whose arts. 23-24 carried the same lists and cumulation rule before. The agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e26","e22","e27","e28","e29","e30","e31","e32","e33","e34","e35"]}],"quantities":[{"text":"Allowances may be combined in some cases, but the total may not exceed 50% of the normal wage. Which items may not be combined: the binding text says works listed in the same article. Art. 24 of the agreement of 13 October 2011 (made binding by royal decree of 20 September 2012), until 30 June 2014, and art. 4 of the agreement of 12 June 2014 (123049/CO/124, made binding by royal decree of 10 April 2015), from 1 July 2014, both read 'in eenzelfde artikel' (deposited French text 'dans un même article'). In both, one article holds the list of works causing feelings of insecurity (art. 22, now art. 2) and another holds both list A (unhealthy) and list B (troublesome or arduous) (art. 23, now art. 3), so under the binding text an item of list A cannot be combined with an item of list B, while an item of the first list can in some cases be combined with an item of list A or B. The posting sheet (guidance) renders the bar as EN 'same section' and NL 'in dezelfde rubriek' (same heading), FR 'même article'; read as 'same heading', an item of list A could be combined with one of list B. The binding instrument in force is the default (D-047877e9): 'same article'. The sheet's wording is guidance and does not change it.","evidenceIds":["e9","e10","e11","e15","e19","e20","e21","e22","e23","e24","e25","e36","e37","e38","e39","e40","e41","e44","e45","e46","e47","e48"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-cf20268c4056e2aee410f6e6.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Special-work allowances CLA of 13 October 2011 (106851) and the later CLA of 12 June 2014 (123049) as summarised on the sheet (the sheet places a validity line \"1 July 2014\" at the end of the section).","Language difference: EN \"same section\", FR \"même article\" for the bar on combining. Compressed-air and thermal-lance items are in EN passage p-83a96805d70870efa39b588b and the passage after it (context). The list is summarised; read the passages before mapping any task.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: the title said \"4% to 100%\", but the list on the sheet goes up to 300% (compressed-air work at 2,501 to 3,000 g/cm²; 200% at 2,001 to 2,500 g/cm²), so the title now reads \"4% to 300%\". The thermal-lance and compressed-air items in the examples had no cited quote; two quotes from EN passage p-580b3607063b82a16b0b9547 were added (e17, e18). How the 50% cap on combined allowances relates to single allowances above 50% is not stated on the sheet.","[Conclusion on the bar on combining withdrawn by the LR5 improvement of 2026-12-11; text kept for history.] Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-cb40e55580f8dc3c7d7c1be3) is now archived and was read. It settles the EN/FR difference on the bar on combining: the Dutch text says 'in dezelfde rubriek' (the same heading of the list), as the English 'same section' does; the French 'même article' is the looser rendering, since all items of a list fall under one article (art. 2 or art. 3). The 50% cap reads the same in Dutch. The Dutch list also has the same percentages, from 4% (roofing) to 300% (compressed air at 2,501 to 3,000 g/cm²). Still open: how the 50% cap relates to single allowances above 50%; the deposited agreement and its binding decree were not read in this update.","[Superseded by the LR5 improvement of 2026-12-11 (second): the binding text of agreement 123049/CO/124 is now archived and sets the default; text kept for history.] LR5 improvement 2026-12-11: the posting sheet is guidance and cannot settle the bar on combining. The archived binding text (agreement of 13 October 2011, art. 24, made binding by royal decree of 20 September 2012, passage p-3fe03841ddcede5f989af9e3; deposited bilingual text p-7c4296cc60e5c5d07cb8d749) reads 'in eenzelfde artikel' / 'dans un même article' in both languages, whereas the Dutch and English sheet say 'rubriek' / 'section'. The current agreement of 12 June 2014 (123049/CO/124) and its binding decree are not archived, so the current wording is unknown; both readings are kept and no default is set. If Flie's behaviour depends on this point, it belongs once in the open-question register (D-047877e9) with both readings; this improvement did not edit the register. The art. 23 lists A and B of the 2011 binding text, as read, show the same items and percentages as the sheet's art. 3; an item-by-item comparison of the whole list was not made.","[The statement that no open question is needed and that the registers were not edited is withdrawn by the LR5 improvement of 2026-12-11 (re-review): the difference is recorded as row 67 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d; the rest stands; text kept for history.] LR5 improvement 2026-12-11: (second) agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Gazette of 6 May 2015, second edition, pp. 24699-24703) are now archived and were read. The sheet's attribution and date are confirmed: art. 8 puts the agreement in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement; its art. 3 has lists A and B with the same items and percentages as the sheet's art. 3 (item-by-item comparison with the binding rows quoted in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and lk-4126323b-c74e-4de9-aa44-f19ca53a404e, which are not repeated here). Its art. 4 bars combining works 'in eenzelfde artikel' / 'dans un même article', like the 2011 art. 24, so the binding text in force now settles the question the earlier improvement left open: the default is 'same article' (lists A and B, both in art. 3, cannot be combined with each other). The Dutch and English sheet ('rubriek', 'section') differ from the binding text; that is guidance departing from the instrument, not a conflict between legal instruments, so no open question is needed for it under D-047877e9; the registers were not edited. Still open: the text caps only the combined total at 50% and does not address single allowances above 50% (for example compressed air or cement-gum work), which stand as listed. Title, timing and quantity were corrected and legalValidity added (schema 1.2.0). The effective date under art. 32 of the Act of 5 December 1968 is this reader's application.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): under D-047877e9-2593-41f5-8123-bc55b8264a28 the difference between the binding text ('in eenzelfde artikel' / 'dans un même article', 2011 Art. 24 and art. 4 of agreement 123049/CO/124) and the posting sheet ('in dezelfde rubriek', 'same section'; guidance) is recorded once as row 67 of the open-question register entry Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md), with both readings and their sources; default: the instrument in force, 'same article'; documentation only while Flie computes no wage supplements, company value if built. The example list in the condition now also quotes the binding rows of art. 3 A and B of agreement 123049/CO/124 from the Gazette annex.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e32","e27","e30","e34","e35"],"note":"Entry into force of agreement 123049/CO/124 (art. 8), the agreement the sheet summarises; the same lists and cumulation rule were in arts. 23-24 of the agreement of 13 October 2011 from 1 January 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period (art. 8); no amending or replacing agreement found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"The sheet summarises agreement 123049/CO/124, in force from 1 July 2014 and generally binding by the royal decree of 10 April 2015; the binding text was read and agrees with the record as corrected."}}
```

## lk-184a284d-0122-40b1-b4f1-5dfc6732683f

- inputSha256: `2de325920bcb072987238e208299cb4fe726197b175ff9e94457ace0424d6179`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (context), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-184a284d-0122-40b1-b4f1-5dfc6732683f","kind":"reference","title":"Royal decree of 6 September 2020 (Gazette 7 October 2020) declares generally binding the PC 124 travel-cost CAO of 30 September 2019 (156421/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e2","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e3","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e4","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"betreffende de tegemoetkoming in de reiskosten."},{"id":"e6","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e7","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The King (royal decree of 6 September 2020, on the request of the Joint Committee for the construction industry, PC 124).","evidenceIds":["e1","e3"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 30 September 2019 on the contribution to travel costs, reproduced as an annex to the decree.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Adopted under the Act of 5 December 1968 on collective agreements and joint committees, in particular its art. 28, at the request of the joint committee.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Decree dated 6 September 2020; published in the Belgian Official Gazette of 7 October 2020 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e7"]},{"text":"The annexed agreement (registered 16 January 2020, 156421/CO/124) replaces the travel-cost CAO of 12 June 2014; its arts. 1 and 10 take effect from 1 January 2019 (art. 12 §§ 2-3; its general entry into force, 1 December 2019, is in art. 12 § 1, recorded in existing proposition lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3).","evidenceIds":["e6","e8","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. Published on 7 October 2020, the decree gives the agreement general binding effect from its entry into force on 1 December 2019 (art. 12, § 1), less than one year before publication; arts. 1 and 10, which the agreement makes effective from 1 January 2019 (art. 12, § 3), bind generally only from 7 October 2019.","evidenceIds":["e7","e9","e10","e11","e12"]}],"limitations":["Research package rq-ee324df86c968725d52f71e877e291fd. Assigned passages cited here: p-2ea7b7bdf00ece43f5a51340 (title and preamble), p-a53255fc3d1bd0c39471a5c5 (art. 1), p-8f1e22026bff8b2811e48e85 (art. 2 and annex heading), p-f0ca026f5264d89acb617943 (annex art. 12 § 2) and p-5b840e083428d4c78d360f4c (annex art. 12 § 3); p-1e2cfa2094d9c720769c7c00 (page footer with the Gazette image link) is context.","The substantive annex articles in this package (arts. 2 § 1, 2 § 2, 3, 4, 5 § 1, 5 § 5, 9, 10, 12 § 4) state the same rules already recorded from the deposited CAO (source pc124-cao-2019-09-30-travel) in existing propositions lk-940116fc-c2fe-44fd-b947-c654e43af560 (art. 2), lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c (art. 3), lk-9747ec07-467f-4889-8ef5-66d5a5dcd787 (art. 4), lk-110377b1-8485-4e3d-a7bd-856be708a419 (art. 5 §§ 1-3), lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 (art. 5 §§ 5-6), lk-c065dfa8-d7d3-4033-aba4-daff86430744 (art. 9), lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e (art. 10, original text), lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3 (art. 12 §§ 1-3) and lk-4c0758e1-a6d5-407f-b86e-24cff272902b (art. 12 § 4); the Gazette annex wording was compared with those propositions and no difference in substance was found, so they are not duplicated.","Later amendments: the agreement was amended by the PC 124 CAOs of 26 June 2023 (181686/CO/124, generally binding by royal decree of 1 September 2024, archived as pc124-travel-cao-binding-2024-09-01) and 5 February 2026 (198496/CO/124; no binding royal decree archived). The 2019 table amounts and the 43,000 km mobility-day threshold were changed by those agreements.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 1 December 2019; arts. 1 and 10 from 7 October 2019) [corrected LR5 2026-12-11; earlier text: not verified from the Act's text].","The Gazette publication date is taken from the archived page footer; the decree text itself does not state it.","For Flie, this decree is the evidence that the 2019 travel-cost rules (mileage allowances, monthly kilometre detail, mobility day) bind every PC 124 employer, not only members of signatory organisations.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: a timing entry quoting art. 32 of the Act of 5 December 1968 (e11, e12) and art. 12, § 1 of the annexed agreement (e10) was added: the decree, published on 7 October 2020, binds the agreement generally from 1 December 2019; the retroactive effect of arts. 1 and 10 from 1 January 2019 binds generally only from 7 October 2019. The limitation saying the binding date was not verified from the Act was corrected and its double comma removed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-23236fa4-f425-4b38-80bf-a78114252b06

- inputSha256: `1bd1c2f46102026a238c5b60e9ed5034df7e157ce86c00cadc9ee9b505cfd4dd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (context), pc124-travel-cao-binding-2015-04-10/p-1cd0f8e16e414ccd4c827a74 (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23236fa4-f425-4b38-80bf-a78114252b06","kind":"obligation","title":"PC 124 employer contribution to commuting costs and mobility allowance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-638e29f8862107375ff24e08","quote":"De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"§ 2. De werkgever moet tussenkomen in de kosten die de arbeider"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers of workers commuting between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"Must contribute to commuting costs: reimbursement of travel costs based on rail tariffs when the worker travels by own means, plus a mobility allowance, which is also due when travelling in an employer-provided vehicle.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Workers travel by their own means unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"With an employer vehicle, travel-cost reimbursement covers home to pick-up point, and the mobility allowance covers the whole trajectory; the pick-up point is agreed at company level.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 2 of the 2014 agreement repeats the employer contribution (rail-tariff based reimbursement plus mobility allowance, also with an employer vehicle, and the pick-up point rule) and adds that a worker travelling by bicycle receives a bicycle allowance instead of both. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 2 of the PC 124 travel agreement of 30 September 2019 (pc124-cao-2019-09-30-travel): lk-940116fc-c2fe-44fd-b947-c654e43af560; the mobility allowance itself is in lk-110377b1-8485-4e3d-a7bd-856be708a419, the bicycle allowance that replaces both in lk-1983b488-67dc-458e-af80-61a4e74a59df. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 2 of the annexed text was quoted for the 2014 wording. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260

- inputSha256: `1d98f1988959c446ef05d7bc63bfcca57036325794a991c2151237aac804e91c`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260","kind":"threshold","title":"PC 124 commuting allowances: actual kilometres and 10 km exemption","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"met toepassing van de routeplanner Mappy beschikbaar op het internet"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"Vanaf 1 februari 2016 met toepassing van de"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"routeplanner Google Maps beschikbaar op het"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers paying commuting reimbursements and mobility allowances.","evidenceIds":["e1"]},"action":{"text":"Must calculate the contributions on actually travelled kilometres, with the method agreed at company level, or by the Mappy route planner when not agreed or disputed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For train journeys the distance is always the kilometres stated on the train ticket.","evidenceIds":["e7"]}],"exceptions":[{"text":"Until 30 June 2014: the employer is exempt where the actual total daily distance is under 10 km.","evidenceIds":["e3"]},{"text":"The exemption does not apply to travel-cost reimbursement for train journeys, nor where the employer organises no collective transport and asks the worker to travel with own means directly from home to the mobile site.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The last exception (own means directly to mobile site) applies from 1 January 2012.","evidenceIds":["e6"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement changes the 10 km rule: art. 3 keeps actual kilometres, the company-level method and the Mappy route planner on dispute, art. 4 makes the travel-cost reimbursement due from the first kilometre, and art. 5 keeps the 10 km minimum only for the mobility allowance (due for all kilometres once the actual daily distance is at least 10 km). That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e15","e16","e17","e18","e19","e20"]},{"text":"From 1 February 2016 the PC 124 agreement of 11 February 2016 (132620/CO/124, deposited text) replaces art. 3, second paragraph, of the 2014 agreement: on dispute or without a company-level method, kilometres are set with Mappy until 31 January 2016 and with Google Maps from 1 February 2016, taking the route actually travelled into account.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Actual total daily distance below 10 km.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rules are art. 3 of the PC 124 travel agreement of 30 September 2019 (actual kilometres, method agreed at company level, Google Maps instead of Mappy on dispute): lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c; and art. 5 § 1 (mobility allowance for all kilometres once the actual daily distance is at least 10 km): lk-110377b1-8485-4e3d-a7bd-856be708a419. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. This also corrects the reading of the 10 km exemption: from 1 July 2014 the travel-cost reimbursement is due from the first kilometre (art. 4) and only the mobility allowance keeps the 10 km minimum (art. 5); the exemption recorded here is now marked as applying until 30 June 2014. The limitation that Mappy might have been changed is settled: agreement 132620/CO/124 of 11 February 2016 (pc124-cao-2016-02-11-travel-baremas, deposited text; its binding decree is not archived) switched to Google Maps from 1 February 2016, as the 2019 agreement also has. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4126323b-c74e-4de9-aa44-f19ca53a404e

- inputSha256: `803c922e6293ac5d58ce5b1ad06aa3ebac329e5a4755f352d867fed4e4680fa0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4126323b-c74e-4de9-aa44-f19ca53a404e","kind":"financial","title":"PC 124 troublesome or arduous work supplements (list B: roofing, heavy drills, paving, lime stabilisation) and compressed-air shifts: 2011 art. 23 B, same wording as art. 3 B of agreement 123049/CO/124 from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bestratingwerken . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Werken in samengeperste lucht :"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve"},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Travail dans l’air comprimé : Werken in samengeperste lucht :"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur."},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden."},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e37","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f2508cdd54ddf66605b8e6a5","quote":"Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd."}],"actor":{"text":"PC 124 workers performing works on list B (troublesome or arduous works) of Art. 23 of the 2011 agreement (art. 3 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e1","e20"]},"action":{"text":"Are entitled to the listed percentage supplements; the employer must supply boots or thigh boots where such works require them.","evidenceIds":["e1","e9","e21","e32","e33"]},"conditions":[{"text":"Due only for the time during which the works are actually performed (2011 Art. 23, first paragraph; art. 3, first paragraph of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Effective roofing work: 4%; paving works: 10%; operating a pneumatic drill or concrete breaker of at least 15 kg: 15%; soil stabilisation with lime: 25%.","evidenceIds":["e1","e2","e3","e4","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Work in compressed air: supplements from 50% (0-1,250 g/cm2) upward with pressure.","evidenceIds":["e5","e6","e28","e29"]}],"timing":[{"text":"Compressed-air work is organised in shifts: 3 shifts of 8 hours at 0-1,250 g/cm2 up to 8 shifts of 3 hours at 2,501-3,000 g/cm2.","evidenceIds":["e7","e8","e30","e31"]},{"text":"Art. 23 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e35","e34","e36"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose art. 3 B repeats list B with the same rows, percentages, shifts and boots duty (see timing).","Only selected rows are recorded; the other list B rows (glass wool, breakers and pneumatic hammers, joint blowing, road asphalting, thermal lance) are in lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and list A (unhealthy works) in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The cumulation rule (Art. 24; art. 4 of agreement 123049 from 1 July 2014: not within the same article, total at most 50% of the normal wage) is in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","[Last sentence superseded by the LR5 improvement of 2026-12-11: chapter 10 was replaced from 1 July 2014 by agreement 123049/CO/124, now archived; text kept for history.] Second-reader check 2026-12-08: title corrected from \"unhealthy or arduous\" to \"troublesome or arduous (Art. 23, list B)\": every recorded row comes from list B (hinderlijke of lastige werken); list A (unhealthy works) is not recorded here. Art. 23 also says these supplements are due only for the time the works are performed. No replacement of chapter 10 was found in the archive.","LR5 improvement 2026-12-11: currency settled from the archived binding text. The royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 B repeats the rows recorded here (roofing 4%, pneumatic drill or breaker of at least 15 kg 15%, paving 10%, lime stabilisation 25%, compressed air 50% to 300% with 3 shifts of 8 hours up to 8 shifts of 3 hours) and the boots duty with the same wording. 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the rule that the list B supplements are due only for the time the works are actually performed is now a condition quoting 2011 Art. 23 and art. 3 of agreement 123049/CO/124; before, it was stated only in the partly superseded second-reader note.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e10","e35","e34","e36","e18","e19"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 B of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 B of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490

- inputSha256: `01948bbffa37d02884e9519b7795ab34fed0f0bfe2ab527a601c5043296f56f1`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c3ef18a6eb5e9f1dd163031b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e534c30dabedefad43d0c96b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490","kind":"financial","title":"PC 124 special-works supplement percentages (trenches, demolition, refineries and nuclear hot zones, factory chimneys, shell work at height, scaffolding): 2011 art. 22, same wording as art. 2 of agreement 123049/CO/124 from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 m . . . . . 10"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"Bouwen van fabrieksschoorstenen . . . . . 40"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"De hoogte wordt altijd berekend van de funderingsplaat af."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"In de hoogte uitgevoerde ruwbouvvwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"- werken op een hoogte van 80 meters en hoger . . . . . 40"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"- meer dan 10 meters in de ruimte . . . . . 10"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"- meer dan 15 meters in de ruimte . . . . . 25"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-e534c30dabedefad43d0c96b","quote":"Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn."},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e18","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e19","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"mise ............................................................................................................... 25 verkeren ....................................................................................................... 25"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk"},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij."},{"id":"e34","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"travaillant au sol. op de grond tewerkgesteld zijn."},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10"},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:"},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e46","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e47","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e48","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 workers performing works listed in the special-works table (Art. 22 of the 2011 agreement; art. 2 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e1"]},"action":{"text":"Are entitled to percentage wage supplements that depend on the type of work and height.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Sewer and other pipe works in narrow trenches at least 1.70 m deep: 10%.","evidenceIds":["e1","e24"]},{"text":"Demolition of buildings in unstable condition: 25%.","evidenceIds":["e2","e25","e26"]},{"text":"Building factory chimneys: 40%; this supplement goes only to workers specialised in building factory chimneys, not to those working on the ground.","evidenceIds":["e4","e14","e34","e35","e36"]},{"text":"Shell works at height (tower and apartment buildings) with the worker directly in open space: 10% from 25 m rising to 40% at 80 m and above; cooling-tower heights measured from the foundation slab.","evidenceIds":["e5","e6","e7","e37","e38","e39","e40"]},{"text":"Erecting and dismantling scaffolding: 10% above 10 m and 25% above 15 m in open space.","evidenceIds":["e8","e9","e41","e42","e43"]},{"text":"Works inside or on buildings of operating petroleum refineries and in the hot zone of nuclear plants: 25%, which the parties ask to be regarded as a maximum ('Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen'); in any case never less than 15%. Differences of interpretation are examined jointly by the local worker and employer organisations; failing a local agreement, the normal conciliation procedure is started at the request of the most diligent party.","evidenceIds":["e3","e12","e13","e27","e28","e29","e30","e31","e32","e33"]}],"exceptions":[{"text":"The scaffolding (>15 m) and suspended-ladder gutter supplements do not apply to works by roofers.","evidenceIds":["e10","e44","e45"]}],"timing":[{"text":"Art. 22 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 2 repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e11","e15","e16","e17","e18","e19","e20","e21","e22","e23","e47","e46","e48"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose arts. 2-4 repeat it with the same wording (see timing).","Only selected rows of the Art. 22 table are recorded; read the full table (blocks 213-253) before use. The other rows are in lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09 (2011 deposited text and the 2014 rows) and lk-a781b8a8-0acb-4a8c-8d11-03890337b73b (posting sheet; slate roofs, metal structures, sliding formwork and spire and dome coverings with the 2014 rows); the general rules of the article (time only, conventional wage, not compensation for danger) are in lk-ee114bef-2619-46df-b06d-c72364bead7c and the cumulation rule of art. 24 (art. 4 from 1 July 2014) in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: currency settled from the archived binding text. The royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Gazette of 6 May 2015, second edition, pp. 24699-24703) makes agreement 123049/CO/124 of 12 June 2014 generally binding and reproduces it; its art. 8 puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement. Art. 2 of that agreement repeats every row recorded here with the same percentage and condition (compared line by line with the Gazette annex and with the deposited text pc124-cao-2014-06-12-wage-supplements; only the article numbers and OCR differ). A timing entry, legalValidity (2011-01-01, open-ended) and the 2014 quotations were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application (publication 6 May 2015, so the one-year limit reaches back to 6 May 2014, before 1 July 2014). No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11: the refinery/nuclear condition now keeps the text's modality: the 25% is a maximum the parties ask to be respected ('Gevraagd wordt'), only the 15% floor is categorical, and the local-interpretation and conciliation mechanism is recorded; the chimney condition now cites the sentence restricting it to specialised workers not working on the ground; the title says 'special-works' instead of 'hazardous-work', since art. 22 says the supplements do not compensate danger.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): unresolved related instrument. The FPS Employment posting sheet for PC 124 (guidance, latest modification 13/10/2026, section 2.2.9, passages p-fa9b2c03d4f202f9baf36b5f, p-e2eec1abb943ba98d0b5dc51, p-978a8636a5bbd65fa3ba785a and p-c4d553fb5bbca9df40fa5cb1) lists a separate PC 124 agreement of 10 May 1990 (25432, amended by agreement 59961) granting an indexed hourly wage supplement for work within the confines of petrochemical installations in operation, recorded from the sheet in lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16. That agreement is not archived and was not read; whether it and the 25% refinery supplement recorded here can both be due for the same work is unknown.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e11","e47","e46","e48","e22","e23"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 2 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 2 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-7f4c1d20-2cb4-4051-acea-a329ebda6381

- inputSha256: `4793da31f799cdb2cb2d5904a0b6f66844b76aa92083095de3f1fe2df8a0f759`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-6dcca5a52b8b7a832ca1366b (context), pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (cited), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (context), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (cited), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (context), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (context), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (cited), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f4c1d20-2cb4-4051-acea-a329ebda6381","kind":"financial","title":"PC 124 training CAO 2021 arts. 11, 12 § 2 and 13 § 3 (historical, 2021-2022): EUR 700 encouragement premium from Constructiv to a young person hired on a construction growth-path contract (BIB) after a recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"Artikel 11. Een aanmoedigingspremie van € 700"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"met een minimale duur van ten minste één jaar"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"statuten van Constructiv overeenkomstig artikel"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bouwingroeibaanovereenkomst (BIB), zoals"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bepaald bij Hoofdstuk 5 van de cao van 16"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"de premie ten vroegste betaald aan het einde van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"het eerste kwartaal dat volgt op de aanwerving in"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"§ 2. Wanneer een jongere die met succes een"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"bedoeld bij artikel 11 van deze overeenkomst hem"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"§ 3. Wanneer een jongere met succes een"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"bepaald bij artikel 11 van deze overeenkomst hem"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"succes een alternerende opleiding heeft"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"Deze premies worden binnen de grenzen van de"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e21","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e26","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."}],"actor":{"text":"Young person who successfully completed an alternating training organised by the communities or regions, lasting at least one year and recognised by Constructiv's management committee under art. 2 § 3, and who is then hired by a PC 124 undertaking.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives from Constructiv an encouragement premium of EUR 700 when hired under a construction growth-path contract (bouwingroeibaanovereenkomst, BIB).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The BIB is the contract defined in chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups.","evidenceIds":["e4","e5"]},{"text":"The same premium is granted to a young person who successfully completed a two-year (art. 12 § 2) or three-year (art. 13 § 3) recognised alternating training and is hired under a BIB.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Constructiv's management committee determines, where needed, what 'successfully completed an alternating training' means and further payment modalities (art. 15).","evidenceIds":["e12"]}],"exceptions":[{"text":"Premiums are paid only within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Paid at the earliest at the end of the first quarter following the hiring under a BIB.","evidenceIds":["e6","e7"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e15"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e16","e17","e18","e19","e23","e24","e25"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e20","e21","e22","e26","e23","e24"]}],"quantities":[{"text":"EUR 700.","evidenceIds":["e1"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-edc060ba716d6479065d7fd7, p-2ec382bb78d5af87b807cd43, p-ba088acb410d403240c0918b and p-e091b962b8895edd79bb0faf; the index labels the last passage 'Art. 13', but it holds the end of art. 14 and art. 15).","The PC 124 CAO of 16 December 2021 on risk groups (169183/CO/124) that defines the BIB is now archived as pc124-cao-2021-12-16-risk-groups (deposited text; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search). Its arts. 12 and 13 define the BIB as an 18-month coaching scheme for a young worker hired full time on an open-ended contract, no longer in compulsory schooling, not older than 26 when the contract is concluded and not employed as a worker in a PC 124 undertaking for more than 12 months; art. 34 runs it from 1 January 2021 to 31 December 2022, chapter 5 contracts keeping their effect. Not built into this proposition's claims. Art. 75 keeps this CAO in effect for agreements concluded under Title II during its term.","The premium is paid by Constructiv to the young person, not by the employer; on the text there is no employer payroll item. For Flie at most a contract-type marker (BIB) is relevant.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e23, e24, e25): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The risk-groups timing entry now quotes art. 34 of that agreement (e26) and applies art. 32: in force 1 January 2021, generally binding from 20 September 2021 (Gazette of 20 September 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b

- inputSha256: `95dca6a8fe34f72dd7f4629ccd8ad4006e15b9cf7eb25a6d953390b704cdf39b`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (cited), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2021-12-16-risk-groups/p-231dfe8a48c62a2a560c95d4 (context), pc124-cao-2021-12-16-risk-groups/p-bce7ab4ee4b5f48ba717d3d0 (cited), pc124-cao-2021-12-16-risk-groups/p-790fd65d65861e4d6c11b67f (context), pc124-cao-2021-12-16-risk-groups/p-6b681dc62ee6d4de741d1815 (context), pc124-cao-2021-12-16-risk-groups/p-cdfa9a81c3ca9ce69f90e45b (cited), pc124-cao-2021-12-16-risk-groups/p-33516a311fb5fc5763025bcb (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-6fad9b5dc70a699a64b67a0b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b","kind":"reference","title":"PC 124 training CAO 2021 art. 14 (historical, 2021-2022): complementary premium after one year in a construction growth-path job (BIB) for a young person who received a premium under art. 13, governed by the risk-groups CAO of 16 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"Artikel 14. Na een jaar tewerkstelling in het kader"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"van de bouwingroeibaanregeling (BIB-regeling)"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"wordt ook een aanvullende premie toegekend aan"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"de jongere die een premie genoot overeenkomstig"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"artikel 13 van deze overeenkomst. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"bepalingen van Hoofdstuk 5 van de cao van 16"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"Artikel 28. Na een jaar tewerkstelling in de regeling"},{"id":"e9","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e10","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"gevolgd en met succes heeft voltooid, die door het"},{"id":"e11","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"2°) mag niet ouder zijn dan 26 jaar bij het sluiten van"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e17","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-a77e2baf103be1ce379f10a1","quote":"kent Constructiv een premie van 700 EUR toe aan de jongere"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."}],"actor":{"text":"Young person who received a premium under art. 13 (three-year alternating training).","evidenceIds":["e4","e5"]},"action":{"text":"Is also granted a complementary premium after one year of employment under the construction growth-path scheme (BIB).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The complementary premium itself is determined by chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups. Chapter 5 of that agreement (archived as pc124-cao-2021-12-16-risk-groups) provides in art. 28 that, after one year of employment in the BIB scheme, Constructiv grants EUR 700 to the young person who followed and successfully completed a recognised alternating training and was then hired on a BIB contract; under art. 13, 2°, the young BIB worker may not be older than 26 when the employment contract is concluded.","evidenceIds":["e6","e8","e9","e10","e11","e19"]}],"timing":[{"text":"After one year of employment in the BIB scheme; CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e1","e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e16","e17","e18","e23","e20","e21"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-c7256056988e0c8c23a7b7a4 and p-e091b962b8895edd79bb0faf (art. 14 continues on the latter, which the index labels 'Art. 13')).","The text limits the premium to young people who had a premium 'overeenkomstig artikel 13' (three-year training) and does not mention arts. 11 or 12; whether that is intended was not resolved. The amount and conditions are in chapter 5 of the risk-groups CAO of 16 December 2021 (169183/CO/124), now archived as pc124-cao-2021-12-16-risk-groups (deposited text, 1 January 2021 to 31 December 2022 under its art. 34, chapter 5 contracts keeping their effect; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search): EUR 700 after one year in the BIB scheme (art. 28), young workers at most 26 when the contract is concluded (art. 13). That art. 28 is the premium this art. 14 refers to is a reading of the two texts, not stated in either.","Paid within Constructiv's available resources (art. 15, same passage). No employer payroll item on the text.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","The Gazette annex of the risk-groups agreement (pc124-risk-groups-binding-royal-decree-2022-05-01) states the same EUR 700 premium after one year in the BIB scheme in art. 28.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The risk-groups timing entry now quotes art. 34 of that agreement (e23) and applies art. 32: in force 1 January 2021, generally binding from 20 September 2021 (Gazette of 20 September 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-94d596fb-056f-43bc-9cf3-7ff96b214452

- inputSha256: `58c045121543e223fb58d19d57bd8b572195fc538221f8dc946a17af7d342eec`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-b92962cd635dd71ede4cbcab (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc6d5b648a364277e62c2b3a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-travel-cao-binding-2015-04-10/p-fc7564fdbddba77a59f3f445 (context), pc124-travel-cao-binding-2015-04-10/p-da2947ab39f84a772225ea2c (cited), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-b51753c6cc02829dfb802ca4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-aa57b5f23eae2327da3cbbb4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2766dfe674011b9d151672db (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-94d596fb-056f-43bc-9cf3-7ff96b214452","kind":"obligation","title":"PC 124 written detail of daily kilometres and mobility allowance: quarterly under the 2011 text (historical, first quarter 2012 to 30 June 2014), monthly since July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting."},{"id":"e5","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te"},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"afgegeven worden voor juli 2014."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"collectief), worden ze herbevestigd of wordt er een nieuw akkoord"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"gesloten tegen 30 september 2014."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-aa57b5f23eae2327da3cbbb4","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (first quarter 2012 to 30 June 2014): had to state the mobility allowance on the pay slip and give each worker a quarterly written detail listing, per day, the actually travelled kilometres (by the employer's calculation method) and the amount granted. Since July 2014 the detail is monthly (see timing; current rule lk-c065dfa8-d7d3-4033-aba4-daff86430744).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The worker individually or the union delegation collectively can exempt the employer from the quarterly detail.","evidenceIds":["e4"]}],"timing":[{"text":"Until 30 June 2014: quarterly, delivered with the pay slip for the last month of the quarter; first for the first quarter of 2012.","evidenceIds":["e2","e3"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 9 of the 2014 agreement makes the written detail monthly, first for July 2014, delivered with the pay slip, with the same daily content and the same possibility of exemption by the worker or the union delegation; existing company-level agreements (individual or collective) had to be reconfirmed or replaced by a new agreement by 30 September 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2); its art. 9 keeps the monthly written detail. It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e16","e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Relevant to Flie's mileage and payroll export features but does not by itself define a file format; current form requirements not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The detail is now monthly, not quarterly: art. 9 of the PC 124 travel agreement of 30 September 2019, lk-c065dfa8-d7d3-4033-aba4-daff86430744 (the 2014-2019 monthly rule is lk-4cdca7b6-f3cc-464e-8882-cf817b56965f). Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 9 of the annexed text was quoted; the quarterly timing is now marked as applying until 30 June 2014. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: the title and action now mark the quarterly detail as the historical rule of the 2011 text (first quarter 2012 to 30 June 2014) and point to the monthly rule: 2014-2019 in lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, current (art. 9 of the agreement of 30 September 2019) in lk-c065dfa8-d7d3-4033-aba4-daff86430744. A timing entry quotes the end of the 2014 agreement on 30 November 2019 (art. 12, §§ 1-2, and art. 9 of 156421 in the Gazette annex of the royal decree of 6 September 2020), and the 2014 timing entry now records that existing company-level exemption agreements had to be reconfirmed or replaced by 30 September 2014 (art. 9 of 123377). The record is kept for history; it is not superseded because its successors state different rules.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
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

## lk-ab2fe062-e476-42d7-ac89-ef4c0911c429

- inputSha256: `3e64853253bc16fa98b36d77407fed78747fb6d81b0643fdb549625c2cab8cd4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-69788da4426985f03bda3db5 (context), pc124-training-employment-cao-2021-12-16/p-fdc691ca89255ea38349680e (cited), pc124-training-employment-cao-2021-12-16/p-83dcd907764ad6ed47fd13c6 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab2fe062-e476-42d7-ac89-ef4c0911c429","kind":"financial","title":"PC 124 training CAO 2021 art. 35 § 1 (historical, 2021-2022): Constructiv refunds the employer EUR 10 per hour of evening or Saturday training, evening training capped at 40 hours per worker per year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"zaterdagopleiding betrokken arbeider voldoet aan"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"arbeidsovereenkomst bedoeld in artikel 55, § 1 om"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"de werkgever een forfaitair bedrag van € 10 per"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"effectief gevolgd opleidingsuur terug."},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"deze terugbetaling beperkt tot 40 uur per"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"september en eindigt op 31 augustus van het"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Constructiv (sector fund), towards a PC 124 employer whose worker follows a vocational evening or Saturday training at the competent training centre.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Constructiv bears part of the training cost by refunding the employer a flat EUR 10 per training hour actually followed.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker meets the conditions for a premium under the separate collective agreement referred to in art. 55 § 1 (employment or training premiums).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For training organised in the evening the refund is limited to 40 hours per worker per year running from 1 September to 31 August.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Training year 1 September - 31 August; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e6","e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"EUR 10 per hour actually followed; evening training at most 40 hours per worker per year.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-fdc691ca89255ea38349680e is art. 35 § 1 (chapter 4 of Title III, evening or Saturday training).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours) [corrected LR5 2026-12-11; earlier text: could not be read].","The successor rule for 2023 onwards is existing proposition lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6 (art. 43 of the CAO of 26 June 2023, same amounts); this proposition records the 2021-2022 version only. Art. 35 § 2 (Constructiv's management committee lists the training centres that open the right to the refund) is procedural and not proposed.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the refund goes to the employer and depends on hours actually attended; attendance records per worker and per training year (September-August) would support a claim. Not verified how Constructiv processes claims.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e12, e13, e14): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d068f894-2ae0-4532-91e4-256a26f1762c

- inputSha256: `92adc951e2637b79885efdcfa36d72e861a7567ddf335c3917403b804eb5222c`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-814e4223f3eeffab6eae5920 (context), pc124-training-employment-cao-2021-12-16/p-e6bca10949a10df821933ddb (cited), pc124-training-employment-cao-2021-12-16/p-905df2e6c119c52c9b1490e6 (cited), pc124-training-employment-cao-2021-12-16/p-da1f2123a8a9e715e76bf712 (context), pc124-training-employment-cao-2021-12-16/p-9ea9fd02413f94bd6d36f399 (cited), pc124-training-employment-cao-2021-12-16/p-399fb23ea6b7f9ca79c21a07 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d068f894-2ae0-4532-91e4-256a26f1762c","kind":"obligation","title":"PC 124 training CAO 2021 art. 6 §§ 1-2 (historical, 1 September 2021-31 December 2022): to use the sector training and employment schemes the employer completes the training table and returns it via the local employers' organisation to Constructiv's regional manager","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"werkgever de opleidingstabel gebruiken en"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Wordt met de opleidingstabel gelijkgesteld de eer-"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"ste aanvraag om gebruik te kunnen maken van één"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"spreid door de lokale werkgeversorganisaties."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"gevuld, moet ze terugsturen naar de lokale werkge-"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"overmaakt aan de bevoegde regiomanager van"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-9ea9fd02413f94bd6d36f399","quote":"pleegt de werkgever de syndicale afvaardiging over"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer that wants to use the training and employment schemes organised by the CAO of 16 December 2021.","evidenceIds":["e1"]},"action":{"text":"Must use and complete the training table (opleidingstabel).","evidenceIds":["e2"]},"conditions":[{"text":"The employer's first application to use one of the schemes is treated as the training table.","evidenceIds":["e3","e4"]},{"text":"The table is distributed by the local employers' organisations; once completed, the employer returns it to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e5","e6","e7"]},{"text":"Related separate duty, not a precondition for using or returning the training table (art. 6 § 4, context): where there is a union delegation, the employer consults it, by analogy with art. 8 of national CAO no. 9, on how the schemes in the training table are applied in the company.","evidenceIds":["e8"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e9"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6bca10949a10df821933ddb and p-905df2e6c119c52c9b1490e6, art. 6 §§ 1-2; art. 6 § 4 p-9ea9fd02413f94bd6d36f399 is context).","Art. 6 § 3 (context, not cited): the regional manager contacts the employer to put the schemes into operation and compiles a training dossier holding only the table and the documents needed.","For Flie: an administrative precondition for sector training support; no worker-facing rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 6, §§ 1, 2 and 4 [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-52e05ac6-9365-4576-908b-53c657fbc87d (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e14, e15, e16): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 6, §§ 1, 2 and 4. The art. 6, § 4 entry was reworded: consulting the union delegation is a separate duty triggered by the existence of a union delegation, not a precondition for completing and returning the training table; it stays filed under conditions only because the record has no other place for it.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc

- inputSha256: `954460ed6f69fabdeee6a21ed16ae163ecf98eeb4efa93c1d3ff09efb8c7b7d4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (context), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (cited), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (context), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (cited), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (cited), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a68d5f1da3c7c6d9c6998080 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9970c457d749caf1cde21394 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-91dfe164eb42e539457dcba7 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-18273e6b5f913087acec935f (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-2179d509b7516c1465eba1d2 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-330aec7694b59b72192fb91e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a7bab99b026ba7588647e0d1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-d5f623e0e6a30c7bc4ac8aaa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc","kind":"financial","title":"PC 124 training CAO 2021 arts. 12 § 1 and 13 §§ 1-2 (historical, 2021-2022): Constructiv premiums of EUR 400 and EUR 500 for young people progressing in two- or three-year recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"Artikel 12. § 1. Wanneer een door de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"twee jaar wordt georganiseerd, dan wordt door"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"Constructiv een aanmoedigingspremie van € 400"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"eerste jaar heeft voltooid, op voorwaarde dat hij aan"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"het einde van het eerste kwartaal van zijn tweede"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"de premie ten vroegste betaald de tweede maand"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"van het eerste opleidingsjaar."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"Beheerscomité is erkend, over een duurtijd van drie"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"een aanmoedigingspremie van € 400 toegekend"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"aan de jongere op voorwaarde dat hij aan het einde"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"van het tweede opleidingsjaar."},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"§ 2. Wanneer de jongere met succes zijn tweede"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"Constructiv een aanmoedigingspremie van € 500"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"aan het einde van het eerste kwartaal van zijn derde"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"de premie ten vroegste betaald eind december van"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Het 1ste lid van artikel 13, § 1 moet als volgt"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"zijn eerste opleidingsjaar heeft voltooid op"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e21","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e23","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-9970c457d749caf1cde21394","quote":"over een duurtijd van drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedigingspremie van 400 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is."},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-2179d509b7516c1465eba1d2","quote":"une prime d'encouragement de 400 EUR est octroyée par Constructiv au jeune qui a terminé avec succès sa première année pour autant qu'il soit toujours actif à la fin du premier trimestre de sa deuxième année de formation."},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-2179d509b7516c1465eba1d2","quote":"la prime est payée au plus tôt le deuxième mois du premier trimestre qui suit la deuxième année de formation."},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-91dfe164eb42e539457dcba7","quote":"op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-330aec7694b59b72192fb91e","quote":"pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Young person in an alternating training organised by the communities or regions and recognised by Constructiv's management committee under art. 2 § 3, lasting two or three years.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Receives from Constructiv EUR 400 after the first training year and, in a three-year training, EUR 500 after successfully completing the second training year.","evidenceIds":["e3","e9","e12","e13"]},"conditions":[{"text":"Two-year training (art. 12 § 1): the first year was successfully completed and the young person is still active at the end of the first quarter of the second training year.","evidenceIds":["e4","e5"]},{"text":"Three-year training (art. 13 § 1): the young person is still active at the end of the first quarter of the second training year; the French text, in the deposited agreement and in the French Gazette annex, also requires a successfully completed first year, which the Dutch text (deposited and Gazette) does not repeat (see limitations); the registry's erratum to the 2023 successor agreement adds that condition to the equivalent Dutch paragraph, matching the French.","evidenceIds":["e9","e10","e18","e19","e24","e26"]},{"text":"Three-year training, EUR 500 (art. 13 § 2): the second training year was successfully completed and the young person is still active at the end of the first quarter of the third training year.","evidenceIds":["e12","e14","e28","e29"]}],"exceptions":[{"text":"Paid within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e16"]}],"timing":[{"text":"EUR 400 in a two-year training: paid at the earliest in the second month of the first quarter after the end of the first training year.","evidenceIds":["e6","e7"]},{"text":"EUR 400 in a three-year training: paid at the earliest in the second month of the first quarter after the end of the second training year, as the text reads.","evidenceIds":["e11","e27"]},{"text":"EUR 500: paid at the earliest at the end of December of the third training year.","evidenceIds":["e15"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e17"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e20","e21","e22","e23","e25","e30","e31","e32"]}],"quantities":[{"text":"EUR 400 and EUR 500.","evidenceIds":["e3","e9","e13"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-629c777fcf0d167ccf2d736c, p-e8ecb322b4eee6b04224865a and p-d384a3d8257f36907a3ceb98; art. 15 (p-e091b962b8895edd79bb0faf, also assigned) for the budget limit).","Text differences: the Dutch art. 13 § 1 omits 'met succes zijn eerste jaar heeft voltooid' while the French column requires a successfully completed first year ('qui a terminé avec succès sa première année'); for the 2023 successor CAO the registry's erratum printed on page 1 of the archived copy (pc124-cao-2023-06-26-training-employment) corrects exactly this Dutch paragraph to '... die met succes zijn eerste opleidingsjaar heeft voltooid op voorwaarde dat ...' (proposition lk-2a6e913a, P1-039), so the French reading was kept for the successor. Whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only. Both columns of art. 13 § 1 set payment after the second training year ('suit la deuxième année'). In art. 13 § 2 a line is missing from the deposited PDF text layer in both columns (between 'aanmoedigingspremie van € 500' and 'aan het einde van het eerste kwartaal van zijn derde'); the Gazette annexes give the full wording, 'op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is' (Dutch, e28) and 'pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation' (French, e29), which confirms the reading.","The premiums are paid by Constructiv to the young person, not by the employer.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for arts. 13 and 41 only; it differs from the deposited French column editorially ('EUR' for '€', 'six' for '6').","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Gazette annexes (evidence e24 to e29): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 13, § 1 without the condition of a successfully completed first year, as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-2179d509b7516c1465eba1d2, read 9 December 2026) keeps the French reading 'au jeune qui a terminé avec succès sa première année', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. Art. 12, § 1 (two-year training) states the condition in the Dutch Gazette text too ('aan de jongere die met succes zijn eerste jaar heeft voltooid'). The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e30, e31, e32): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968, pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-fe18a541-36b3-48e0-8188-5f2ab590fd72

- inputSha256: `f3026089cc3f68669b15199d95b0ab0200361a74ac72ed8a08139b42f18e23d5`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe18a541-36b3-48e0-8188-5f2ab590fd72","kind":"financial","title":"PC 124 mobility allowance rates per kilometre (2011-2012)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"0 tot 59 km 0,0485 EUR 0,0516 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"260 km en meer 0,0680 EUR 0,0723 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"0 tot 59 km 0,0516 EUR"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"260 km en meer 0,0723 EUR"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1"]},"action":{"text":"Must pay the mobility allowance for all actually travelled kilometres once the 10 km minimum distance is reached.","evidenceIds":["e1"]},"conditions":[{"text":"Train: daily amount = rate x kilometres on the train ticket.","evidenceIds":["e2"]},{"text":"Other own means: daily amount = base rate (by actual total daily distance band) x total actually travelled kilometres.","evidenceIds":["e3","e4","e5"]},{"text":"A worker transporting staff outside working hours in an employer vehicle receives a corrected mobility allowance per actually travelled km from the first km; above 2 hours travel per trip there are two drivers.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 the 2011 amounts bound all PC 124 employers through the decree only from 11 October 2011 at the earliest. Before that date they bound the signatory organisations and their member employers (art. 19); their effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e22","e23","e17","e18","e24"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 5 of the 2014 agreement keeps the 10 km condition and the 2012 rates: 0.0870 EUR per km for train travel, 0.0516 EUR (0 to 59 km) to 0.0723 EUR (260 km and more) for other means, and 0.1316 EUR per km for a worker driving staff. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. From 1 July 2014 a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 (art. 6 of 123377/CO/124).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Train: 0.0818 EUR/km, 0.0870 EUR/km from 1 January 2012.","evidenceIds":["e2"]},{"text":"Other means: from 0.0485/0.0516 EUR/km (0-59 km) to 0.0680/0.0723 EUR/km (260 km and more), 2011/2012 amounts.","evidenceIds":["e4","e5"]},{"text":"Driver transporting staff: 0.1237 EUR/km, 0.1316 EUR/km from 1 January 2012.","evidenceIds":["e6"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 5 of the PC 124 travel agreement of 30 September 2019: 10 km condition and 2019 base amounts in lk-110377b1-8485-4e3d-a7bd-856be708a419, driver amounts in lk-4c0758e1-a6d5-407f-b86e-24cff272902b and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b; daily amounts in force from 1 February 2026 (union copy, secondary) in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-b8a1565d-56d8-401f-b010-ab69549d513a. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 5 of the annexed text was quoted: the 2012 rates recorded here continued unchanged from 1 July 2014 until the 2019 agreement. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: a timing entry now records that the 2011 text binds generally only from 11 October 2011 (art. 32 of the Act of 5 December 1968; Gazette of 11 October 2012), and the 2014 timing entry notes the bicycle allowance of art. 6 of 123377 that replaces the mobility allowance for cyclists from 1 July 2014. The two exceptions in art. 30, § 3, of the 2011 text (train travel; from 1 January 2012, travel from home to a mobile site with own means at the employer's request) are exceptions to the under-10-km exemption for the reimbursement of travel costs only ('Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten', p-150b85320014a83cf4898dfc); on the text they do not lift the 10 km minimum for the mobility allowance, so they are not recorded as exceptions here and are recorded in lk-8b66ad3e-e77a-4eea-9afc-831601c0d947.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-posting-sheet-pc124-en p-ba26a39cd2bad151751ca144 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-en p-26408cc76ead80c6c0ca28d1 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-en p-83a96805d70870efa39b588b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• Working in tunnels that are already in operation: 25%
• Activities during the execution of which the worker risks serious exposure to the effects of
decomposing organic substances, of fire, of water, of radioactive irradiations, of swamps, of
mire, of soot, of gases, of caustics, of acids, of dust in closed premises ; of work for
unblocking sewers in buildings: 25%
• Cleaning and restoring of ancient cesspools; cleaning and repairing of industrial ovens, when
these exhale harmful gases; outside work with cement gum: 50%
• Tarring of cesspools, inside work with cement gum: 100%
B. List of harmful or difficult activities
• Proceedings of blue collar workers entrusted with work of effective roofing: 4%
• Work on the insulators when loose glass wool is used: 5%
• Handling a concrete breaker, the mechanical pile driver or the pneumatic hammer: 10%
JC 124 20
Latest modification: 13/10/2026
• Operating a pneumatic rotary hammer or concrete breaker of at least 15 kilos: 15%
• Paving work: 10%
• Blowing of paving joints with compressed air: 10%
• Applying roads asphalt: for the operators of the asphalt paver, the tampers, the rakes and the
roller operators: 10%
• Soil stabilization activities with lime, including the drivers continuously employed on such a
```

### fps-employment-posting-sheet-pc124-en p-580b3607063b82a16b0b9547 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-en p-d462fa77aca15a4ce58f3444 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### fps-employment-posting-sheet-pc124-fr p-deae41a2d0d4ff9a29aada56 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-fr p-4d789a9db4cc7ab79bd51a0e (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-fr p-af1d38ee3476adf2f2d975c0 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
traités : 15%
Ce supplément de salaire n'est pas applicable aux ouvriers-couvreurs.
• Réparation de chaudières (briques réfractaires : 25%
• Travaux de creusage au marteau-pic de puits ou tunnels : 25%
• Travaux dans les tunnels en service : 25%
• Travaux pour l'exécution desquels l'ouvrier est sérieusement exposé au contact de matières
organiques en décomposition, à l'influence du feu, de l'eau, des radiations radioactives, des
marais de la boue, des suies, des gaz, de matières corrosives, d'acides, des poussières dans
les locaux fermés ; travaux de désobstruction d'égouts dans les bâtiments : : 25%
CP 124 21
Dernière adaptation: 13/10/2026
• Nettoyage et réparation d'anciennes fosses d’aisance ; nettoyage et réparation de fours
industriels dans le cas où se dégageraient des émanations nocives ; travail au cement-gum à
l'extérieur : 50%
• Goudronnage de fosses d’aisance ; travail au cement-gum à l'intérieur : 100%
B. Liste des travaux incommodes ou pénibles
• Travaux des ouvriers chargés effectivement des travaux de couverture : 4%
• Travail des ouvriers calorifugeurs employant l'ouate de verre en vrac : 5%
• Maniement du brise-béton, de la dame mécanique ou du marteau pneumatique : 10%
• Maniement du marteau pneumatique perforateur ou brise béton d'au moins 15 kilos : 15%
```

### fps-employment-posting-sheet-pc124-fr p-362dec85df35164842c49474 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• Travaux de pavage : 10%
• Soufflage des joints de pavage par air comprimé : : 10%
• Travaux d'asphaltage des routes : pour les conducteurs de la finisseuse, les latteurs, les
ratisseurs et les cylindreurs : 10%
• Travaux de stabilisation de sol à la chaux, y compris les chauffeurs occupés en permanence
sur ce genre de chantiers : 25%
• Travail à la lance thermique :
o à l'air libre : 25%
o à l'intérieur : 50%
• Travail dans l'air comprimé. Pression de :
o 0 à 1.250 g/cm² : 50%
o 1.251 à 2.000 g/cm² : 100%
o 2.001 à 2.500 g/cm² 200%
o 2.501 à 3.000 g/cm² : 300%
• Les prestations réclamées des ouvriers sont les suivantes :
o 0 à 1.250 g/ cm² : 3 équipes de 8 heures
o 1.251 à 2.000 g/ cm² : 4 équipes de 6 heures
o 2.001 à 2.500 g/ cm² : 6 équipes de 4 heures
o 2.501 à 3.000 g/ cm² : 8 équipes de 3 heures
2.2.7.6 Cumul des suppléments de salaires pour travaux spéciaux
```

### fps-employment-posting-sheet-pc124-fr p-cf20268c4056e2aee410f6e6 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux articles 2 et 3 peuvent être cumulés.
Toutefois, le cumul des suppléments n'est pas possible entre les travaux énumérés dans un même
article. De plus, le cumul ne peut conduire à un supplément de salaire total supérieur à 50% du salaire
normal.
Comme pour les articles 2 et 3, c'est en raison de la nature spéciale de ce genre de prestations que
ces suppléments de salaire sont uniquement dus pour le temps pendant lequel les travaux en cause
sont réellement effectués.
CP 124 22
Dernière adaptation: 13/10/2026
2.2.7.7 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-6648878b7afda4d1a5ef49ba (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
2.2.8 Indemnités spécifiques dans les entreprises qui produisent et/ou fournissent
du béton prêt à l’emploi
CCT du 26 juin 2006 (80435) (A.R. 18/05/2008 - M.B. 03/07/2008)
modifiée par la CCT du 8 octobre 2009 (96323) (A.R. 13/06/2010 - M.B. 20/08/2010)
2.2.8.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-nl p-b5788a289d4fb633c7acb44b (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld
op een dergelijke bouwplaats: 25%
• Het werken met een thermische lans:
o buiten: 25%
o binnen: 50%
• Werken in samengeperste lucht: Druk van
o 0 tot 1.250 g/cm²: 50%
o 1.251 tot 2.000 g/cm²: 100%
o 2.001 tot 2.500 g/cm² 200%:
o 2.501 tot 3.000 g/cm²: 300%
• De volgende prestaties worden van de arbeiders gevraagd. Druk van :
o 0 tot 1.250 g/cm²: 3 ploegen van 8 uren
o 1.251 tot 2.000 g/cm²: 4 ploegen van 6 uren
o 2.001 tot 2.500 g/cm²: 6 ploegen van 4 uren
o 2.501 tot 3.000 g/cm²: 8 ploegen van 3 uren.
2.2.7.6 Samenvoeging van de loonbijslagen voor bijzondere werken
```

### fps-employment-posting-sheet-pc124-nl p-cb40e55580f8dc3c7d7c1be3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 2 en 3 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in dezelfde rubriek vermelde
werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaalbedrag dat
50% van het normale loon overschrijdt.
Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken,
alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
2.2.7.7 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-c41695dea23aeea4ad0d6101 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014. Zij wordt gesloten voor
een onbepaalde tijd.
2.2.8 Specifieke vergoedingen in ondernemingen die stortklaar beton produceren
en/of leveren
CAO van 26 juni 2006 (80435) (K.B. 18/05/2008 - B.S. 03/07/2008)
PC 124 22
Laatste aanpassing: 13/10/2026
gewijzigd door de CAO van 8 oktober 2009 (96323) (K.B. 13/06/2010 - B.S. 20/08/2010)
2.2.8.1 Toepassingsgebied
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5a5776d92f1fffe336215e5b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden.
Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3fe03841ddcede5f989af9e3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1ff947e94d116ec1264d4bcc (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-882fa18d3cbeb63fe9f2c651 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
B. Lijst der hinderlijke of lastige werken
Toe te kennen loonbijslag (pct.)
Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4
Werk van de kalorifugeurs wanneer zij los glasvvol gebruiken . . . . . 5
Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10
Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15
Bestratingwerken . . . . . 10
Uitblazen van bestratingsvoegen met samengeperste lucht . . . . . 10
Aanleggen van wegenasfalt : voor de bestuurders van de afwerkmachine, de aanstampers, de harkers en de walsbestuurders . . . . . 10
Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25
Het werken met een thermische lans :
- buiten . . . . . 25
- binnen . . . . . 50
Werken in samengeperste lucht :
Druk van :
0 tot 1.250 g/cm2 . . . . . 50
1.251 tot 2.000 g/cm2 . . . . . 100
2.001 tot 2.500 g/cm2 . . . . . 200
2.501 tot 3.000 g/cm2 . . . . . 300
De volgende prestaties worden van de arbeiders gevraagd :
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de
articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen.
Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de
travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-
conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct.
normal. van het normale loon overschrijdt.
Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de
ce genre de prestations que ces suppléments de salaire sont uniquement bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd
dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd.
effectués.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24703
CHAPITRE III. — Travail en équipes successives HOOFDSTUK III. — Arbeid in opeenvolgende ploegen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-940f9462d4d2f8cce4a7ee82 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 5. Pour le calcul de la rémunération pour travail en équipes, Art. 5. Bij het berekenen van de vergoeding voor ploegwerk, wordt
il est uniquement tenu compte de la période de vingt-quatre heures au enkel rekening gehouden met het tijdstip van het etmaal waarop de
cours de laquelle le travail est effectué. werken worden uitgevoerd.
Sans tenir compte ni de la dénomination des différentes équipes ni de Ongeacht de benaming van de verschillende ploegen en ongeacht het
l’heure à laquelle le travail est entamé ou terminé, les heures de uur waarop het werk wordt aangevat of beëindigd, worden de
prestation entre : uurprestaties tussen :
- 6 et 14 heures sont payées à raison de 110 p.c. du salaire; - 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 et 22 heures sont payées à raison de 110 p.c. du salaire; - 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 et 6 heures sont payées à raison de 125 p.c. du salaire. - 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-afe74e8e30f4004fb79b57a3 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marnnerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-638e29f8862107375ff24e08 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-travel-cao-binding-2015-04-10 p-1cd0f8e16e414ccd4c827a74 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen
leur domicile et le siège social ou le lieu de travail par leurs propres hun woonplaats en de sociale zetel of de plaats van tewerkstelling
moyens sauf si l’employeur met un véhicule à disposition pour ces dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever
déplacements. voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-binding-2015-04-10 p-2c36695fa71be414be30c851 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. L’employeur est tenu d’intervenir dans les frais supportés par § 2. De werkgever moet tussenkomen in de kosten die de arbeider
l’ouvrier. Cette intervention prend la forme d’un remboursement des daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de
frais de déplacement, calculé sur la base des tarifs des chemins de fer, reiskosten berekend op basis van de tarieven van het spoorwegvervoer
lorsque l’ouvrier se déplace par ses propres moyens. Elle est complétée wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt
par une indemnité de mobilité, dont l’ouvrier bénéficie également aangevuld met een mobiliteitsvergoeding die de arbeider eveneens
lorsqu’il se déplace avec un véhicule mis à disposition par l’employeur. geniet wanneer hij zich verplaatst met een voertuig dat de werkgever
ter beschikking stelt.
Le travailleur qui se déplace à vélo reçoit une indemnité de De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-
déplacement à bicyclette au lieu d’un remboursement des frais de ding in plaats van een terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité. mobiliteitsvergoeding.
Lorsque l’employeur met un véhicule à disposition pour les dépla- Wanneer de werkgever voor de verplaatsingen een voertuig ter
cements, les travailleurs bénéficient du remboursement des frais de beschikking stelt, genieten de arbeiders van een terugbetaling van de
déplacement tel que prévu ci-après pour leur déplacement éventuel reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen
entre leur domicile et l’endroit de prise en charge, ainsi que de hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding
l’indemnité de mobilité pour la totalité du trajet. L’endroit de ″prise en over het ganse traject. Onder ″opstapplaats″ wordt verstaan : de op
charge″ est : l’endroit convenu au niveau de l’entreprise à partir duquel ondernemingsniveau afgesproken plaats van waaruit en tot waar de
et jusqu’où l’ouvrier peut utiliser le véhicule mis à disposition par arbeider gebruik maakt van het voertuig dat de werkgever ter
l’employeur. beschikking stelt.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24713
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e, lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490)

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

### pc124-training-employment-cao-2021-12-16 p-6dcca5a52b8b7a832ca1366b (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Hoofdstuk 2. Aanmoedigingspremies voor Chapitre 2. Primes d'encouragement aux
alternerende jongeren jeunes en alternance
```

### pc124-training-employment-cao-2021-12-16 p-edc060ba716d6479065d7fd7 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-629c777fcf0d167ccf2d736c (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-2ec382bb78d5af87b807cd43 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-e8ecb322b4eee6b04224865a (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-d384a3d8257f36907a3ceb98 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-ba088acb410d403240c0918b (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-c7256056988e0c8c23a7b7a4 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-training-employment-cao-2021-12-16 p-e091b962b8895edd79bb0faf (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-63614f227be4331467de9740 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-27888d2c0a0489815e29e4f5 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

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

### pc124-training-employment-cao-2021-12-16 p-814e4223f3eeffab6eae5920 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 5. De plaatselijke representatieve Article 5. Les organisations représentatives des
werkgeversorganisaties krijgen een prioritaire rol employeurs au plan local ont un rôle prioritaire
toebedeeld bij de promotie van de opleidingscultuur dans la promotion de la culture de formation dans
in de ondernemingen bedoeld in artikel 1 en in de les entreprises visées à l'article 1er et dans la
bij deze overeenkomst bepaalde opleidings- en te- promotion des régimes de formation et d'emploi
werkstellingsregelingen. déterminés par cette convention.
```

### pc124-training-employment-cao-2021-12-16 p-e6bca10949a10df821933ddb (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux
verschillende opleidings- en tewerkstellingsre- différents régimes de formation et d'emploi
gelingen die door de bepalingen van deze organisés par les dispositions de cette convention
collectieve arbeidsovereenkomst worden collective de travail, l'employeur visé à l'article 1er
georganiseerd, moet de in artikel 1 bedoelde est tenu d'utiliser et de compléter le tableau de
werkgever de opleidingstabel gebruiken en formation.
invullen.
Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première
ste aanvraag om gebruik te kunnen maken van één demande d'accès à l'un des régimes de formation
van de opleidingsstelsels geregeld door deze over- et d'emploi organisés par les dispositions de cette
eenkomst ingediend door een werkgever bedoeld convention introduite par un employeur visé à
in artikel 1. l'article 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 2
```

### pc124-training-employment-cao-2021-12-16 p-905df2e6c119c52c9b1490e6 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 2. Deze opleidingstabel bedoeld in § 1, wordt ver- § 2. Le tableau de formation visé au § 1er est
spreid door de lokale werkgeversorganisaties. De diffusé par les organisations patronales locales.
werkgever bedoeld in artikel 1 die de tabel heeft in- Lorsqu'il a été complété par l'employeur visé à
gevuld, moet ze terugsturen naar de lokale werkge- l'article 1er, ce tableau doit être renvoyé à une
versorganisatie, die de opleidingstabel vervolgens organisation patronale locale. Celle-ci transmet le
overmaakt aan de bevoegde regiomanager van tableau de formation ensuite au manager régional
Constructiv. de Constructiv compétent.
```

### pc124-training-employment-cao-2021-12-16 p-da1f2123a8a9e715e76bf712 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 3. De regiomanager van Constructiv neemt § 3. Le manager régional de Constructiv prend
contact op met de werkgever om de contact avec l'employeur afin de mettre en œuvre
opleidingsregelingen aangeduid op de au niveau de l'entreprise les régimes de formation
opleidingstabel bedoeld in § 1 op het niveau van de désignés dans tableau de formation visé au § 1er
onderneming in werking te stellen en om het et de constituer le dossier de formation pour
opleidingsdossier voor de onderneming samen te l'entreprise.
stellen.
Het opleidingsdossier bevat enkel de opleidingsta- Le dossier de formation contient uniquement le
bei bedoeld in § 1 en een kopie van de documenten tableau de formation visé au § 1er et la copie des
nodig voor het in werking stellen van de regelingen documents requis par la mise en œuvre des
aangeduid op de opleidingstabel. régimes visés par le tableau de formation.
```

### pc124-training-employment-cao-2021-12-16 p-9ea9fd02413f94bd6d36f399 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 4. Naar analogie van artikel 8 van de collectieve § 4. Par analogie à l'article 8 de la convention
arbeidsovereenkomst nr. 9 van 9 maart 1972, raad- collective de travail n° 9 du 9 mars 1972,
pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur
de toepassingsmodaliteiten in de onderneming van les modalités d'application dans l'entreprise des
de verschillende opleidingsregelingen aangeduid différents régimes de formation désignés dans le
op de opleidingstabel bedoeld in § 1. tableau de formation.
Titel II. Opleiding en tewerkstelling van Titre II. Formation et emploi
jongeren desjeunes
Hoofdstu k 1. Sectoraal referentiekader Chapitre 1. Cadre de référence sectoriel
```

### pc124-training-employment-cao-2021-12-16 p-399fb23ea6b7f9ca79c21a07 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 7. Het Beheerscomité bedoeld in artikel 23 Article 7. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv legt het sectoraal des statuts de Constructiv définit le cadre de
referentiekader vast waarin de acties van de référence sectoriel dans lequel les actions des
regionale oriëntatiegroepen bedoeld in Titel V, groupes d'orientation régionaux visés au Titre V,
Hoofdstuk 2 van deze overeenkomst zullen worden Chapitre 2 de cette convention vont s'inscrire pour
ondergebracht om hun strategie te bepalen définir leur stratégie vis-à-vis des jeunes qui suivent
tegenover de jongeren die een alternerende une formation en alternance organisée par les
opleiding volgen georganiseerd door de communautés et les régions et reconnue sur la
gemeenschappen en gewesten en erkend op basis base de l'article 2, § 3 de cette convention.
van artikel 2, § 3 van deze overeenkomst.
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a68d5f1da3c7c6d9c6998080 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer een jongere die met succes een alternerende opleiding heeft voltooid, die voldoet aan de voorwaarden bepaald bij § 1 van dit artikel, wordt aangeworven in een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeidsovereenkomst van 16 december 2021 wordt de aanmoedigingspremie bedoeld bij artikel 11 van deze overeenkomst hem door Constructiv toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald aan het einde van het eerste kwartaal dat volgt op de aanwerving in het kader van een BIB.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-9970c457d749caf1cde21394 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 13. § 1. Wanneer een door de gemeenschappen en gewesten georganiseerde alternerende opleiding die door het in artikel 23 van de statuten van Constructiv overeenkomstig artikel 2, § 3 van deze overeenkomst bedoelde beheerscomité is erkend, over een duurtijd van drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedigingspremie van 400 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald de tweede maand van het eerste trimester dat aansluit op het einde van het tweede opleidingsjaar.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-91dfe164eb42e539457dcba7 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer de jongere met succes zijn tweede opleidingsjaar heeft voltooid, dan wordt door Constructiv een aanmoedigingspremie van 500 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald eind december van het derde opleidingsjaar.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0bf86f4b71cd13b9acd83447 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Article 1er. Sont rendues obligatoires :
a) la convention collective de travail du 16 décembre 2021, reprise en annexe 1ère, conclue au sein de la Commission paritaire de la construction, relative à l'organisation des régimes de formation et d'emploi;
b) la convention collective de travail du 12 mai 2022, reprise en annexe 2, conclue au sein de la Commission paritaire de la construction, modifiant la convention collective de travail du 16 décembre 2021 relative à l'organisation des régimes de formation et d'emploi.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-5a0fc4c9de80002889a0f837 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 7 octobre 2022.
PHILIPPE
Par le Roi :
Le Ministre du Travail,
P.-Y. DERMAGNE
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe 1ère
Commission paritaire de la construction
Convention collective de travail du 16 décembre 2021
Organisation des régimes de formation et d'emploi (Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)
TITRE Ier. - Dispositions générales
CHAPITRE Ier. - Champ d'application, références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-f382171b5dd06a4d658b1a6d (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Article 1er. Cette convention est applicable aux employeurs et aux ouvriers des entreprises qui ressortissent à la Commission paritaire de la construction.
Par « ouvriers », on entend : les ouvriers et ouvrières.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-18273e6b5f913087acec935f (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Lorsqu'un jeune ayant terminé avec succès une formation en alternance répondant aux conditions prévues par le § 1er de cet article est embauché dans une entreprise visée à l'article 1er de cette convention dans le cadre d'une convention d'emploi-tremplin construction (ETC), telle que définie par le chapitre V de la convention collective de travail du 16 décembre 2021, la prime d'encouragement prévue par l'article 11 de cette convention lui est octroyée par Constructiv.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du premier trimestre suivant l'engagement dans le cadre d'un ETC.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-2179d509b7516c1465eba1d2 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 13. § 1er. Lorsqu'une formation en alternance organisée par les communautés et les régions et reconnue par le comité de gestion prévu à l'article 23 des statuts de Constructiv conformément à l'article 2, § 3 de cette convention se déroule sur une durée de 3 ans, une prime d'encouragement de 400 EUR est octroyée par Constructiv au jeune qui a terminé avec succès sa première année pour autant qu'il soit toujours actif à la fin du premier trimestre de sa deuxième année de formation.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt le deuxième mois du premier trimestre qui suit la deuxième année de formation.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-330aec7694b59b72192fb91e (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Lorsque le jeune a terminé avec succès sa deuxième année de formation, une prime d'encouragement de 500 EUR est octroyée par Constructiv au jeune pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du mois de décembre de la troisième année de formation.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a7bab99b026ba7588647e0d1 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Wanneer een jongere met succes een alternerende opleiding heeft voltooid, die voldoet aan de voorwaarden bedoeld bij paragraaf 1 van dit artikel, wordt aangeworven in een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeidsovereenkomst van 16 december 2021 over de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen, dan wordt de aanmoedigingspremie bepaald bij artikel 11 van deze overeenkomst hem door Constructiv toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald aan het einde van het eerste kwartaal dat volgt op de aanwerving in het kader van een BIB.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-d5f623e0e6a30c7bc4ac8aaa (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Lorsqu'un jeune ayant terminé avec succès une formation en alternance répondant aux conditions prévues par le paragraphe 1er de cet article est embauché dans une entreprise visée à l'article 1er de cette convention dans le cadre d'une convention d'emploi-tremplin construction (ETC), telle que définie par le chapitre V de la convention collective de travail du 16 décembre 2021 relative à l'insertion durable, la réinsertion et la formation professionnelle des groupes à risque, la prime d'encouragement prévue par l'article 11 de cette convention lui est octroyée par Constructiv.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du premier trimestre suivant l'engagement dans le cadre d'un ETC.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-84ef1c28f35ee93a2936a3f2 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding "passagier".
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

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

