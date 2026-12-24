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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at d2d65e55e720315407e5143e4e96fc523f460b19"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at d2d65e55e720315407e5143e4e96fc523f460b19"
 }
]
```

## lk-0ffcc0dc-3590-432a-ba7c-a409b4974031

- inputSha256: `e7cf4a5084e159f97a4099740b542d0e485e952c3387250b066b2972da0cf836`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-ba26a39cd2bad151751ca144 (context), fps-employment-posting-sheet-pc124-en/p-26408cc76ead80c6c0ca28d1 (cited), fps-employment-posting-sheet-pc124-en/p-83a96805d70870efa39b588b (cited), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (cited), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-fr/p-deae41a2d0d4ff9a29aada56 (context), fps-employment-posting-sheet-pc124-fr/p-4d789a9db4cc7ab79bd51a0e (cited), fps-employment-posting-sheet-pc124-fr/p-af1d38ee3476adf2f2d975c0 (cited), fps-employment-posting-sheet-pc124-fr/p-362dec85df35164842c49474 (context), fps-employment-posting-sheet-pc124-fr/p-cf20268c4056e2aee410f6e6 (cited), fps-employment-posting-sheet-pc124-fr/p-6648878b7afda4d1a5ef49ba (context), fps-employment-posting-sheet-pc124-nl/p-b5788a289d4fb633c7acb44b (context), fps-employment-posting-sheet-pc124-nl/p-cb40e55580f8dc3c7d7c1be3 (cited), fps-employment-posting-sheet-pc124-nl/p-c41695dea23aeea4ad0d6101 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1ff947e94d116ec1264d4bcc (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-940f9462d4d2f8cce4a7ee82 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0ffcc0dc-3590-432a-ba7c-a409b4974031","kind":"financial","title":"PC 124 wage allowances for unhealthy, harmful or difficult work (4% to 300%), only for the time the work is actually performed; combined allowances capped at 50% of normal wage, and items listed in the same article may not be combined (binding text: 2011 art. 24 and, from 1 July 2014, art. 4 of agreement 123049/CO/124; the posting sheet's 'same heading' is guidance)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"Art. 3. As for Art.2, the indicated wage allowances are, due to the particular nature of these activities,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Working with a cutting disk for at least 1 hour uninterruptedly: 10%"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Pouring out bags of cement in the concrete mixer: 12,5%"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• This wage allowance is not applicable to the roofers."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Digging wells and tunnels with the pick hammer: 25%"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Tarring of cesspools, inside work with cement gum: 100%"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Proceedings of blue collar workers entrusted with work of effective roofing: 4%"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Handling a concrete breaker, the mechanical pile driver or the pneumatic hammer: 10%"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged."},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Merging the allowances is however not possible for the activities mentioned in the same section."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4d789a9db4cc7ab79bd51a0e","quote":"• Travail à la disqueuse si le travail est fait de manière continue pendant au moins 1 heure"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-af1d38ee3476adf2f2d975c0","quote":"• Goudronnage de fosses d’aisance ; travail au cement-gum à l'intérieur : 100%"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4d789a9db4cc7ab79bd51a0e","quote":"sont réellement effectués."},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cf20268c4056e2aee410f6e6","quote":"Toutefois, le cumul des suppléments n'est pas possible entre les travaux énumérés dans un même"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Operating a pneumatic rotary hammer or concrete breaker of at least 15 kilos: 15%"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-580b3607063b82a16b0b9547","quote":"• Working with a thermal lance:"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-580b3607063b82a16b0b9547","quote":"o 2,501 to 3,000 g / cm ²: 300%"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-cb40e55580f8dc3c7d7c1be3","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in dezelfde rubriek vermelde"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-cb40e55580f8dc3c7d7c1be3","quote":"50% van het normale loon overschrijdt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3fe03841ddcede5f989af9e3","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3fe03841ddcede5f989af9e3","quote":"Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f2508cdd54ddf66605b8e6a5","quote":"Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.\nA. Lijst der ongezonde werken"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"B. Lijst der hinderlijke of lastige werken"},{"id":"e25","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct."},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"normal. van het normale loon overschrijdt."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd."},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"A. Liste des travaux insalubres A. Lijst der ongezonde werken"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25"},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"rieur ............................................................................................................. 100 gum ............................................................................................................ 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers."},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail à la lance thermique : Werken met een thermische lans :"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10"},{"id":"e69","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Travail dans l’air comprimé : Werken in samengeperste lucht :"},{"id":"e70","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50"},{"id":"e71","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300"},{"id":"e72","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs\noccupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25"},{"id":"e73","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-\nfinisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10"},{"id":"e74","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn\nspéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5"},{"id":"e75","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-\nouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5"},{"id":"e76","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen\nréparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;\némanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50"}],"actor":{"text":"Employer of PC 124 manual workers performing listed unhealthy, harmful or difficult work.","evidenceIds":["e1"]},"action":{"text":"Must pay the listed percentage allowance only for the time during which the work is actually performed.","evidenceIds":["e1","e14","e42","e43"]},"conditions":[{"text":"Examples: gas or arc cutting on painted/galvanised metal, spray painting, sandblasting, hot bitumen spraying, cutting disk for at least 1 hour continuously (10%); emptying cement bags into the mixer, handling loose cement without special installations with serious exposure to the dust, major plaster scraping by plasterers (12.5%); wood impregnation (15%, not for roofers); boiler repair, pick-hammer well and tunnel digging, tunnels in operation, serious exposure to decomposing matter, fire, water, radiation, gases, acids or dust in closed rooms (25%); cleaning and repairing old cesspools and industrial ovens that give off harmful gases, outside cement-gum work (50%); tarring cesspools, inside cement-gum (100%); effective roofing (4%); loose glass wool insulation (5%); concrete breaker or pneumatic hammer (10%; 15% for 15 kg or more); paving, joint blowing, and road asphalting for the finisher drivers, tampers, rakers and roller drivers (10%); soil stabilisation with lime, including drivers permanently employed on such a site (25%); thermal lance outside (25%), inside (50%); compressed-air work 50% to 300% by pressure, with required shift patterns. These rows are binding as art. 3 A (unhealthy works) and B (troublesome or arduous works) of agreement 123049/CO/124 (2011 Art. 23), quoted here from the Gazette annex for the items listed; the full binding rows are in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11 (list A), lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and lk-4126323b-c74e-4de9-aa44-f19ca53a404e (list B). The sheet's list is guidance.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e12","e13","e16","e17","e18","e47","e49","e50","e51","e52","e53","e54","e55","e56","e48","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71","e72","e73","e74","e75","e76"]}],"timing":[{"text":"The posting sheet places these allowances under the agreement of 12 June 2014 (123049/CO/124), in force 1 July 2014 for an indefinite period. The binding text confirms it: art. 8 of that agreement puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the agreement of 13 October 2011 (royal decree of 20 September 2012), whose arts. 23-24 carried the same lists and cumulation rule before. The agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e26","e22","e27","e28","e29","e30","e31","e32","e33","e34","e35"]}],"quantities":[{"text":"Allowances may be combined in some cases, but the total may not exceed 50% of the normal wage. Which items may not be combined: the binding text says works listed in the same article. Art. 24 of the agreement of 13 October 2011 (made binding by royal decree of 20 September 2012), until 30 June 2014, and art. 4 of the agreement of 12 June 2014 (123049/CO/124, made binding by royal decree of 10 April 2015), from 1 July 2014, both read 'in eenzelfde artikel' (deposited French text 'dans un même article'). In both, one article holds the list of works causing feelings of insecurity (art. 22, now art. 2) and another holds both list A (unhealthy) and list B (troublesome or arduous) (art. 23, now art. 3), so under the binding text an item of list A cannot be combined with an item of list B, while an item of the first list can in some cases be combined with an item of list A or B. The posting sheet (guidance) renders the bar as EN 'same section' and NL 'in dezelfde rubriek' (same heading), FR 'même article'; read as 'same heading', an item of list A could be combined with one of list B. The binding instrument in force is the default (D-047877e9): 'same article'. The sheet's wording is guidance and does not change it.","evidenceIds":["e9","e10","e11","e15","e19","e20","e21","e22","e23","e24","e25","e36","e37","e38","e39","e40","e41","e44","e45","e46","e47","e48"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-cf20268c4056e2aee410f6e6.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Special-work allowances CLA of 13 October 2011 (106851) and the later CLA of 12 June 2014 (123049) as summarised on the sheet (the sheet places a validity line \"1 July 2014\" at the end of the section).","Language difference: EN \"same section\", FR \"même article\" for the bar on combining. Compressed-air and thermal-lance items are in EN passage p-83a96805d70870efa39b588b and the passage after it (context). The list is summarised; read the passages before mapping any task.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The text caps only the combined total at 50% of the normal wage and does not address single allowances above 50% (for example compressed-air work or inside cement-gum work), which stand as listed.","The bar on combining: the binding text ('in eenzelfde artikel' / 'dans un même article', 2011 Art. 24 and art. 4 of agreement 123049/CO/124) differs from the Dutch and English posting sheet ('in dezelfde rubriek', 'same section'; guidance). The difference is recorded once, under D-047877e9-2593-41f5-8123-bc55b8264a28, as row 67 of the open-question register entry Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md), with both readings and their sources; default: the instrument in force, 'same article'; documentation only while Flie computes no wage supplements, company value if built.","The effective date of the generally binding force under art. 32 of the Act of 5 December 1968 is an application of that article, not a statement of the decree."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e32","e27","e30","e34","e35"],"note":"Entry into force of agreement 123049/CO/124 (art. 8), the agreement the sheet summarises; the same lists and cumulation rule were in arts. 23-24 of the agreement of 13 October 2011 from 1 January 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period (art. 8); no amending or replacing agreement found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"The sheet summarises agreement 123049/CO/124, in force from 1 July 2014 and generally binding by the royal decree of 10 April 2015; the binding text was read and agrees with the record as corrected."}}
```

## lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287

- inputSha256: `eb3272dd021ec22349dd607470363a29189688e11014cec8575eac4a41216d9a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (cited), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (cited), fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (context), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-7dc921eff98d1273d6002fc6 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4b47f5b037d39ffd79706ea4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4d730d0e1f06e8184c319173 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6b426d513abefead95579bc7 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (context), fps-employment-posting-sheet-pc124-fr/p-cf0392686f3f69cf4a84a08d (context), fps-employment-posting-sheet-pc124-fr/p-32a0d5a30f5087becd450d16 (cited), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-5fcc4da260a6cd6853dee24f (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-74bd948084b565bc505d5fc7 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-62b69b07b8d14c2f459bd7fd (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-acd2d8cfc34886f554f16d85 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-b86bbe7b0ce133f95547b41a (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-7992372b030b85a5940e165f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), cao-deposit-notice-2026-04-23/p-4bb5229775520e720cd4d5be (cited), cao-deposit-notice-2026-04-23/p-aba2670475c88fdb75e3ad84 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287","kind":"financial","title":"PC 124 ready-mixed concrete (agreement 80435, art. 11): meal allowance of EUR 6.00 when working time plus availability time exceeds 9 hours and EUR 3.25 more above 11 hours, from 1 April 2026 (agreement 199091); EUR 5.5 and 2.75 in the generally binding 2006 text","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- Ondernemingen die stortklaar beton produceren en/of leveren"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the"},{"id":"e4","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-4b47f5b037d39ffd79706ea4","quote":"Artikel 11. Een maaltijdvergoeding van Eur 5,5"},{"id":"e5","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-4b47f5b037d39ffd79706ea4","quote":"Een bijkomende maaltijdvergoeding van Eur 2,75"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 6,00 € est accordée lorsque le"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 3,25 € est accordée lorsque le"},{"id":"e8","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6780e0cfdd15b51e9c38671c","quote":"Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald"},{"id":"e9","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6780e0cfdd15b51e9c38671c","quote":"Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald,"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)"},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period"},{"id":"e16","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-74bd948084b565bc505d5fc7","quote":"in werking op 1 juli 2006."},{"id":"e17","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-acd2d8cfc34886f554f16d85","quote":"CAO van 22juni2006 CCT du 22 juin 2006"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"Artlkel 3. Vanaf 1 april 2026 worden de"},{"id":"e19","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"Artikel 4. Vanaf 1 april 2027 worden de"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"entre en vigueur le 1er avril 2026. Elle a une"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e33","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-4bb5229775520e720cd4d5be","quote":"Inhoudstafel van 23 april 2026"},{"id":"e34","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- wijziging van overeenkomst nummer 080435 van 22/06/2006"},{"id":"e35","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen"},{"id":"e36","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- registratienummer : 199091/CO/1240000."},{"id":"e37","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 6,50 € est accordée lorsque le"},{"id":"e38","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 3,75 € est accordée lorsque le"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in an undertaking producing and/or supplying ready-mixed concrete (joint committee 124).","evidenceIds":["e1","e2"]},"action":{"text":"Pays a meal allowance each time working time plus availability time, rest excluded, exceeds 9 hours, and an additional meal allowance when it exceeds 11 hours: EUR 6.00 and EUR 3.25 under art. 11 as replaced from 1 April 2026 by agreement 199091; EUR 5.5 and EUR 2.75 in the 2006 text, which is generally binding.","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Amended meal allowance (agreement 199091) for an employer not bound under art. 19 of the Act of 5 December 1968: it does not bind the employer towards a worker whose individual employment contract contains, in writing, a clause contrary to the agreement (art. 26). For that worker the generally binding art. 11 of agreement 80435 (EUR 5.5 and EUR 2.75) remains the minimum. Whether a given contract contains such a clause is a company fact.","evidenceIds":["e10","e11","e12","e8","e9"]},{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the allowance follows from the company agreement. The equivalence is judged on the whole agreement, not on the meal allowance alone; whether a company has such an agreement is a company fact. Agreement 80435 does not say how art. 16 works with the amounts raised by agreement 199091.","evidenceIds":["e39"]}],"timing":[{"text":"Agreement 80435 (dated 22 June 2006 in its own text) is in force from 1 July 2006 for an indefinite period. Agreement 199091 of 19 March 2026, in force from 1 April 2026, raises the two amounts of art. 11 by EUR 0.50 from 1 April 2026 (art. 3: EUR 6.00 and 3.25) and again from 1 April 2027 (art. 4: EUR 6.50 and 3.75). The sheet says binding force has been requested for 199091.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition), which dates the agreement 26 June 2006 and reproduces it as annex, with art. 11 at EUR 5.5 and EUR 2.75. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2006, more than a year before 3 July 2008, so it binds generally from 3 July 2007 at the earliest. The royal decree of 13 June 2010 that binds the amending agreement 96323 dates the same agreement 22 June 2006.","evidenceIds":["e21","e22","e23","e24","e25","e8","e9","e26","e27","e28"]},{"text":"Binding force of agreement 199091: no royal decree declaring it generally binding is archived (the posting sheet says binding force has been requested; FOD WASO showed no decree on 9 December 2026). Under art. 19 of the Act of 5 December 1968 it binds, from its entry into force on 1 April 2026, the signatory organisations, the employers that are members of them, and all workers of a bound employer. Under art. 26, its clauses on individual relations between employer and worker (the art. 11 meal allowance is read here as such a clause) also bind all other employers and workers within the joint committee's jurisdiction and the agreement's scope (undertakings producing and/or supplying ready-mixed concrete), unless the individual employment contract contains a contrary written clause; this applies fifteen days after the Gazette notice of art. 25. The notice listing agreement 199091 is in the Gazette of 23 April 2026, so this effect starts fifteen days after that publication (8 May 2026 on this reader's count). This supplementary effect is not general binding force: in the hierarchy of art. 51 such an agreement ranks after the written individual agreement. The 2027 amounts (EUR 6.50 and 3.75, art. 4) follow the same rules from 1 April 2027. A later binding royal decree could take effect up to one year before its publication (art. 32).","evidenceIds":["e13","e14","e20","e29","e30","e31","e10","e32","e33","e2","e34","e35","e36","e12","e11","e27","e28"]}],"quantities":[{"text":"Meal allowance: EUR 5.5 and 2.75 in the 2006 text; EUR 6.00 and 3.25 from 1 April 2026; EUR 6.50 and 3.75 from 1 April 2027.","evidenceIds":["e4","e5","e6","e7","e37","e38"]}],"limitations":["Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006' in both languages; the agreement itself and the 2026 amendment say 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It does not touch the subject of this proposition: it replaces arts. 3 and 4 of 80435 (start time and working time), inserts arts. 4bis and 4ter (compensatory rest) and adds § 5 to art. 7, from 1 October 2009. Arts. 10 and 11 are not changed by it, so the meal allowance stayed at EUR 5.5 and 2.75 under the archived texts until agreement 199091; no claim changed. Still open: as before, no binding royal decree for 199091; the binding royal decrees for 80435 and 96323 are not in the copies; other amendments between 2009 and 2026 were not searched for.","Split on 23 December 2026 from lk-c04b75c5-817c-4236-9627-4ad593b13db5; this record states only the meal allowance of art. 11.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-c04b75c5-817c-4236-9627-4ad593b13db5","evidenceIds":["e1"],"note":"Atomic successor: the meal allowance of art. 11."}]}
```

## lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d

- inputSha256: `59c1bf783ba563bfa5e5d7dcf54940a290346cb617e8701804b243e441023709`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-f9508bd872983076ffe83187 (context), night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (cited), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d","kind":"definition","title":"Royal decree of 16 April 1998 art. 1: definition of a work regime with night performances (20:00-06:00) and its two exclusions","actor":{"text":"Employer organising a work regime (arbeidsregeling) for its workers, read together with the Act of 17 February 1997 on night work which this royal decree implements.","evidenceIds":["e4","e6"]},"action":{"text":"A work regime counts as a \"work regime with night performances\" when it includes performances between 20:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of the night-work legislation this decree implements (Act of 17 February 1997; consultation under the Labour Act and the night-work Act).","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Excluded: regimes in which only workers are employed who perform exclusively between 06:00 and 24:00.","evidenceIds":["e1","e2"]},{"text":"Excluded: regimes in which only workers are employed who usually start work from 05:00.","evidenceIds":["e1","e3"]}],"timing":[{"text":"The decree takes effect on 9 April 1998 (art. 4; Justel metadata gives entry into force 9 April 1998); the preamble states the night-work Act enters into force on 8 April 1998.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; reading of the archived Justel consolidated text of the royal decree of 16 April 1998 (generally binding royal decree, NUMAC 1998012225), text updated to 1 June 2026. Evidence e7 (art. 4) is a context passage outside the assigned package.","The exclusions are worded as \"only\" such workers are employed: a regime mixing excluded and non-excluded workers is not excluded on this reading. This interpretation, and how the definition interacts with arts. 35, 36 and 38 of the Labour Act of 16 March 1971 and with sector or company agreements, were not verified. Since 1 June 2026 arts. 35 to 37 of that Act contain no general prohibition of night work: art. 35 defines night work (lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01), art. 36 governs schedules with work between 20:00 and 06:00 that are not a regime with night performances (lk-aca334ac-29b9-4559-a386-dd809d26d3bd), art. 37 is repealed (labour-act-1971, p-a588de5e5dd15054a87adbce; labour-act-2026-05-18, arts. 12 to 15 and 27), and art. 38 governs the introduction of a regime with night performances. The prohibition for young workers in art. 34bis remains (lk-55411989-0e5f-4cd9-870e-9de7f75af592).","Current applicability beyond the archived consolidated text was not verified. No executable rule; Flie must not classify a schedule as night work for legal purposes on this proposition alone. Empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"- werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties"},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-b13f3efea3312362de601f3b","quote":"Art. 4. Dit besluit heeft uitwerking op 9 april 1998."},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 5, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-17591583-30b3-45b8-9824-bdbf0c74d172

- inputSha256: `c93095968580fccc63401016166d1c7c1932970749a3d26f647c506f2778c22b`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (context), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17591583-30b3-45b8-9824-bdbf0c74d172","kind":"obligation","title":"Agency-work CAO of 4 December 2014, art. 3 (PC 124, binding): the user ensures the agency worker can show an attest of a safety training of at least 16 hours, unless the worker has an end-of-apprenticeship attest, 5 years' construction experience in the last 15 years (for the statutory basic safety training on temporary or mobile sites the presumption needs 5 in the last 10), or proof of an earlier construction safety training","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar"},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Belgisch Staatsblad\nInhoudstafel van 24 november 2015"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve\narbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het\nvolgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de\nbasisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven."},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"User undertaking in the construction sector (PC 124) that uses an agency worker.","evidenceIds":["e3","e4"]},"action":{"text":"The user sees to it that the agency worker can show an attest (veiligheidspas) of a safety training of at least 16 hours; the programme is set and the attest issued by Constructiv.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"The CAO applies to employers of the undertakings under joint committee 124 and the workers they employ.","evidenceIds":["e3"]}],"exceptions":[{"text":"The attest is not required for agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship.","evidenceIds":["e6"]},{"text":"The attest is not required for agency workers with at least 5 years' experience in the construction sector in the last 15 years. This is an exemption from the attest of this agreement only. For work on a temporary or mobile site the royal decree of 25 January 2001 has required a basic safety training since 15 April 2023, and its presumption for experience covers only at least five years on such sites in the last ten years (art. 50bis, § 2), not five in fifteen. A collective agreement may exempt further workers only if they can show that they acquired the knowledge and skills in another way (art. 50quinquies).","evidenceIds":["e7","e14","e15","e16","e17"]},{"text":"The attest is not required for agency workers who can prove an earlier construction safety training (\"veiligheidsopleiding bouw\").","evidenceIds":["e8"]}],"timing":[{"text":"The CAO took effect on 1 October 2014 for an indefinite period and was made generally binding by the royal decree of 26 October 2015.","evidenceIds":["e10","e9"]}],"limitations":["Binding source: art. 3 of the CAO of 4 December 2014 (registered 125614/CO/124), annexed to the royal decree of 26 October 2015 (Gazette of 24 November 2015); the FAQ of 2 June 2026 (guidance) points to the same CAO. Whether later PC 124 agreements amended art. 3 was not checked. The royal decree makes the CAO generally binding from 24 November 2014 at the earliest: it reaches back at most one year before its publication (art. 32 of the Act of 5 December 1968).","The PC 124 agreement of 12 May 2022 on basic safety training treats a worker who meets the conditions of art. 3 of this agreement as trained (art. 6; lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de). Whether five years' experience in the last fifteen, without more, also meets art. 50quinquies of the royal decree of 25 January 2001 is not settled by the texts read. The statutory training duty is recorded in lk-79448326-cb1b-4a88-9693-aeafd60330cd.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e4","e6"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11","e12","e13"],"note":"Start date that art. 17 of the CAO sets for itself. The royal decree of 26 October 2015 makes the CAO generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2f33f0a0-e7cb-49ff-8169-52aef548c277

- inputSha256: `25623d9e8de575f7d4bab92bf8d59f8719c92be27e59f05f0ea07fd17d24e0b4`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (context), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (cited), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (cited), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (cited), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), labour-act-2026-05-18/p-a47df46bb34311e45e98aa51 (context), labour-act-2026-05-18/p-bd70385da941a05e63650178 (cited), labour-act-2026-05-18/p-43240e3432cbc9d42acc975e (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f33f0a0-e7cb-49ff-8169-52aef548c277","kind":"obligation","title":"Royal decree of 16 April 1998 art. 2: mandatory topics of the consultation on introducing night-work regimes","actor":{"text":"Employer holding the consultation of workers' representatives or of the staff required by art. 38 of the Labour Act of 16 March 1971 and art. 9 of the Act of 17 February 1997 on night work.","evidenceIds":["e7","e8"]},"action":{"text":"The consultation must cover: compliance with national CAO no. 46 of 23 March 1990 (accompanying measures for shift work and other work with night performances); the necessary safety measures; childcare options; equal pay for men and women; and the number of workers concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the consultation under art. 38 Labour Act / art. 9 night-work Act is required (introduction of a regime with night performances).","evidenceIds":["e7","e8","e11","e12","e13"]},{"text":"The consultation takes place in the works council or, without one, with the union delegation; without either, with the staff (art. 38, § 3, third paragraph, of the Labour Act).","evidenceIds":["e22"]}],"timing":[{"text":"Before the procedure to introduce the regime starts: the employer consults first (art. 38, § 3, first paragraph, of the Labour Act).","evidenceIds":["e11","e12"]},{"text":"Report: since 1 June 2026 the texts read here no longer require a report to the joint committee on the consultation under art. 38, § 3, of the Labour Act. Arts. 16, 2°, and 17 of the Act of 18 May 2026 repealed the fourth paragraph of that § 3 and art. 3, § 1, of this decree. Art. 3, § 2, of the decree remains and concerns only the consultation under art. 9, § 4, of the Act of 17 February 1997: that report goes by registered post to the chair of the joint committee within seven days after the consultations.","evidenceIds":["e18","e19","e20","e9","e10","e21"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; archived Justel consolidated text (to 1 June 2026) of the royal decree of 16 April 1998, a generally binding royal decree. Art. 3 § 1 is shown as \"[1 ...]1\" (repealed by art. 17 of the Act of 18 May 2026 from 1 June 2026); art. 3 § 2 stands unchanged in the text updated to that date. The wording of the repealed art. 3, § 1, and of art. 38, § 3, fourth paragraph, is not archived.","The quotes stop before the section sign, which the extractor renders as U+FFFD (\"� 3\"); the referenced paragraphs are art. 38, § 3 Labour Act and art. 9, § 4 night-work Act per the full text.","The Act of 17 February 1997 on night work is not archived as a separate text, so which cases art. 9, § 4, of that Act covers was not verified. Art. 38, § 3, of the Labour Act, in the text updated to 1 June 2026 (labour-act-1971), still requires the consultation before the procedures of §§ 1 and 2 (in their wording from 1 June 2026) and lets the King set the minimum topics. Flie only records schedules; it does not run the consultation. No executable rule; empty collections do not imply absence.","A schedule with work between 20:00 and 06:00 that is not a regime with night performances follows art. 36 of the Labour Act (lk-aca334ac-29b9-4559-a386-dd809d26d3bd); the definition of such a regime is recorded in lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"moet over de volgende onderwerpen gaan :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de nodige veiligheidsmaatregelen;"},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de mogelijkheden inzake kinderopvang;"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- het aantal betrokken werknemers."},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38,"},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;"},{"id":"e9","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"Het verslag van de raadplegingen, bedoeld in artikel 9,"},{"id":"e10","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comit"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Alvorens de procedures te beginnen bepaald in de"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan."},{"id":"e14","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e16","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-b13f3efea3312362de601f3b","quote":"Dit besluit heeft uitwerking op 9 april 1998."},{"id":"e17","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"In artikel 38 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e18","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"2° in paragraaf 3 wordt het vierde lid opgeheven;"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-43240e3432cbc9d42acc975e","quote":"In artikel 3 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid wordt paragraaf 1 opgeheven."},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e21","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"Het verslag van de raadplegingen, bedoeld in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid, wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comité waaronder de onderneming ressorteert."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e14","e16","e17"],"note":"Art. 4 of the royal decree gives it effect from 9 April 1998. Justel shows no later amendment of art. 2, which holds the list of topics. Art. 38 of the Labour Act was replaced by the Act of 17 February 1997. The Act of 18 May 2026 replaced its §§ 1 and 2 from 1 June 2026, but left the quoted words of § 3 unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3642b7cf-be2f-4b7a-af7c-c09294afad29

- inputSha256: `dc389f53dd0679c7ab1851f33032a7b70e22b8a7647dd1053dab3414c7222285`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-898952e792fb026a51b9d2c7 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e73b13cfd96eeeb6f8c4bba6 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-57200b9ccafdb4d5dc6ab68c (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e4ddcc05045f1f43fe4ef40f (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-b6db89496f98da9b83db858d (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (context), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3642b7cf-be2f-4b7a-af7c-c09294afad29","kind":"deadline","title":"PC 124 stamp contributions: paid quarterly by the last day of the month after the quarter; 10% surcharge and late interest (flexi-job workers excluded by a sector agreement from 1 July 2026 to 30 June 2027, binding effect partly open, see exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"Artikel 7. De in de artikelen 2 en 3 bedoelde Article 7. Les cotisations visées aux articles 2 et 3"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"plus tard le dernier jour du mois qui suit le"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"exclusivement par versement ou virement au crédit"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"in de loop van de 3e maand van elk kwartaal aan de chaque trimestre aux employeurs visés à"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e73b13cfd96eeeb6f8c4bba6","quote":"inningsorganisme geldt ais betalingsdatum. perception."},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-57200b9ccafdb4d5dc6ab68c","quote":"l'employeur d'une majoration de cotisation de 10%"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-57200b9ccafdb4d5dc6ab68c","quote":"verwijlintrest is verschuldigd vanaf het verstrijken des cotisations."},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"Artikel 9. De erkende sociale secretariaten van Article 9. Les secrétariats sociaux agréés des"},{"id":"e9","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"werkgevers beschikken over een termijn van 20 employeurs disposent d'un délai de 20 jours"},{"id":"e10","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"werkdagen vanaf het verstrijken van de in artikel 7, ouvrables à partir de l'expiration du délai fixé à"},{"id":"e11","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-e4ddcc05045f1f43fe4ef40f","quote":"die zij binnen die termijn van hun aangeslotenen ont reçus de leurs affiliés dans ce délai."},{"id":"e12","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"tewerkstellingen van personen met een s'applique pas aux occupations des personnes"},{"id":"e13","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"avec un contrat d'occupation d'étudiants, visé au"},{"id":"e14","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e16","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e17","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e18","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e19","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur"},{"id":"e20","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e21","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e22","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e23","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"},{"id":"e24","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e25","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e26","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e27","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e28","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e29","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e30","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers and temporary work agencies owing fidelity and bad-weather stamp contributions.","evidenceIds":["e1"]},"action":{"text":"Must pay the contributions quarterly to the collection body by the last day of the month following the quarter, only by deposit or transfer to its account using the transfer form it sends during the third month of each quarter; the payment date is the date of crediting to the collection body's account.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Late payment gives rise to a 10% contribution surcharge and late-payment interest at the social security rate from the end of the payment period until payment.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Approved social secretariats of employers have 20 working days from the expiry of the Art. 7 period to pass on to the collection body the contributions they received from their affiliated employers within that period (Art. 9); for contributions paid in time through such a secretariat the date credited to the collection body may therefore fall after the Art. 7 deadline. Art. 9 does not state how this affects the Art. 8 surcharge; not determined here.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Art. 1 § 1: the agreement does not apply to persons employed under a student employment contract (Title VII of the Act of 3 July 1978), so no contributions under Art. 7 are owed for that employment.","evidenceIds":["e12","e13"]},{"text":"From 1 January 2019 (Art. 1 § 2 as replaced by the PC 124 agreement of 14 February 2019): the provisions on payment of contributions and on the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium.","evidenceIds":["e14","e15","e16","e21"]},{"text":"From 1 January 2019 (same paragraph): the provisions on payment of contributions and on the issue and valuation of fidelity stamps do not apply to a foreign employer established in an EU Member State, and the workers it employs temporarily in Belgium, where those workers already receive for their period of work in Belgium benefits comparable to fidelity stamps; under Art. 1 § 3 the collection body's finding that the provisions do not apply holds only subject to the Social Law Inspection not finding that no comparable premium is paid.","evidenceIds":["e14","e17","e18","e19","e20","e21"]},{"text":"Flexi-job workers, from 1 July 2026 to 30 June 2027: for workers employed by a PC 124 undertaking under a flexi-job contract the sectoral subsistence-security contributions, including those for fidelity and bad-weather stamps, are not due, so under that agreement nothing is payable for them under Art. 7, and these workers are excluded from all sectoral subsistence-security benefits (arts. 6 and 8 of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, which replaces the agreement of 16 July 2026, whose art. 6 had the same clause). No royal decree making that agreement generally binding is archived: it binds the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968); whether it also binds other PC 124 employers is an open question (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, row 9; see lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab). The RSZ table for the first quarter of 2027 (instruction, not law) says, without distinction between employers, that the flat-rate and percentage subsistence-security contributions are not collected for flexi-job workers; it does not name the stamp contributions, which the body of Art. 6 of the stamps agreement collects.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31"]}],"timing":[{"text":"Last day of the month following each quarter; payment date = date credited.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Late surcharge 10% of the amount due, plus interest.","evidenceIds":["e6"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","Art. 8 (p-57200b9ccafdb4d5dc6ab68c) is outside the assigned passages and cited as context. Art. 6 (p-898952e792fb026a51b9d2c7) charges the non-profit association Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK) / Office patronal d'organisation et de contrôle des régimes de sécurité d'existence (OPOC) with collection on behalf of the Fund; current collection practice and payment channels may differ; not verified.","LR5 improvement 2026-12-11: Art. 9 (p-e4ddcc05045f1f43fe4ef40f), the 20-working-day period for approved social secretariats, added as an exception, so that the crediting-date rule is read together with the secretariat period; its effect on the Art. 8 surcharge is left unknown.","LR5 improvement 2026-12-11: the student-contract exclusion of Art. 1 § 1 (p-4559eda960173cb7f0cdb102) and the foreign-employer exclusions of Art. 1 § 2 as replaced from 1 January 2019 by Art. 2 of the PC 124 agreement of 14 February 2019, with the Art. 1 § 3 Inspection reservation, added as exceptions, with the same evidence as companion records lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab and lk-125c40eb-b386-405a-9584-104d13e65065. Before 1 January 2019 the original Art. 1 § 2 (p-206e94735a37712e7e019199, p-7c2331d36f16420c62f5465e) excluded from the payment provisions an EU-established foreign employer whose workers already received benefits equivalent to both bad-weather and fidelity stamps; that earlier version is not quoted here.","LR5 improvement 2026-12-11: the stale note that the collection body of Art. 6 was not re-read replaced by its identity as named in Art. 6.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e22","e23"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 7, Art. 8, Art. 9, Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5

- inputSha256: `fddf152a142deaf3fef95bda128d8e807678a537b44be1662eb41274531b829b`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0edf69d42f51f0d2803f1d5b (cited), labour-act-1971/p-0e1bab590e7724cb8fa67aa9 (cited), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (context), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-9ff48c2827cfa21a54d20e86 (context), labour-act-1971/p-a456173ae86363327de67984 (cited), labour-act-1971/p-5b67f18852dfb00ca8b013dd (context), light-work-royal-decree-2026-04-19/p-2d6ec40896ad684d9c2fb554 (context), light-work-royal-decree-2026-04-19/p-adf9046920cdebdadacfcb51 (cited), light-work-royal-decree-2026-04-19/p-2706d92c379540d2ee9fe751 (context), light-work-royal-decree-2026-04-19/p-e68b83f1692f13b3a3828098 (context), light-work-royal-decree-2026-04-19/p-8a097108aae40bdc02e324af (cited), light-work-royal-decree-2026-04-19/p-4670029369e6c06c148fac5d (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5","kind":"prohibition","title":"Child labour is prohibited: no work by children under 15 or still in full-time compulsory schooling; exception for light work by 15-year-olds since 9 January 2026 (art. 7.15)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0edf69d42f51f0d2803f1d5b","quote":"\" kinderen \" : minderjarigen beneden 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a456173ae86363327de67984","quote":"In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a456173ae86363327de67984","quote":"(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>"},{"id":"e7","sourceId":"light-work-royal-decree-2026-04-19","passageId":"p-adf9046920cdebdadacfcb51","quote":"Onder lichte arbeid in de zin van artikel 7.15 van de arbeidswet van 16 maart 1971 moet worden verstaan: niet-industriële arbeid van lichte aard."},{"id":"e8","sourceId":"light-work-royal-decree-2026-04-19","passageId":"p-8a097108aae40bdc02e324af","quote":"Inwerkingtreding : 14 mei 2026"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."}],"actor":{"text":"Anyone who has a child work (employers included).","evidenceIds":["e1"]},"action":{"text":"Except in the cases under exceptions, must not have children work or perform any activity outside their education or training, and in any case no activity that may harm the child's development or endanger its integrity or well-being.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Children' are minors under 15 or still subject to full-time compulsory schooling (art. 6). Minor workers aged 15 or over who are no longer subject to full-time compulsory schooling are 'young workers' (art. 2), not children.","evidenceIds":["e3","e9"]}],"exceptions":[{"text":"Light work: minors aged 15 who are still subject to full-time compulsory schooling may do light work, by derogation from art. 7.1, point 1 (art. 7.15, in force since 9 January 2026), within strict limits on hours, rest, and night, Sunday and holiday work. The royal decree of 19 April 2026, in force since 14 May 2026, defines light work as listed non-industrial work of a light nature; construction site work is not on its list. The conditions are recorded in lk-719ccdda-fc9b-43f4-aa45-481e4d84f753 and lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Individual derogations from the ban for artistic, media and modelling activities (art. 7.2 ff.) are possible and are covered by separate propositions.","The rules for young workers are in arts. 8 to 10 and the following articles of the Labour Act and in royal decrees; they are not stated here.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-02-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 7.1, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6

- inputSha256: `322cc3ad86c64ad1cce61452e54cf7ee2c80aea892d70a4772e2bf8920323884`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (cited), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), nar-cao-108-temporary-work-coordinated/p-d4d92bb925ae3108b47eac70 (context), nar-cao-108-temporary-work-coordinated/p-dd7cabfff44bb31ce61c24eb (cited), nar-cao-108-temporary-work-coordinated/p-07745834d80db2585e6e447c (cited), nar-cao-108-temporary-work-coordinated/p-83e7bb4183404f362af8d978 (cited), nar-cao-108-temporary-work-coordinated/p-6059781f1cb375367acfefac (cited), nar-cao-108-temporary-work-coordinated/p-c4b58434123cc17c7bab6788 (context), nar-cao-108-temporary-work-coordinated/p-f9fa110eac293f01ec202c67 (cited), nar-cao-108-temporary-work-coordinated/p-5a58a8742ae155237802955a (cited), nar-cao-108-temporary-work-coordinated/p-6ae1f716bd9aa05acdf6ffac (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6","kind":"definition","title":"National Labour Council agreement no. 108, art. 6: list of works that count as exceptional work when they are outside the employer's ordinary activities, limited to three months, or, for short specialised assignments done by agency workers, to six months, extendable to twelve in total (art. 13); not a permitted reason for agency work in construction (PC 124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:\n1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-\nlons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-\nties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;\n2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die\neen beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;\n3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;\n4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-\nsche representatieve werknemersorganisaties vooraf toelating hebben verleend;\n5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een\nbijzondere beroepsbekwaamheid vereisen;\n6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;\n7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-\nven dagen per kalenderjaar."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-\ntenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair\ncomité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert."},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep\nte hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-\ngever gevestigd is."},{"id":"e6","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-dd7cabfff44bb31ce61c24eb","quote":"Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het\nuitzonderlijk werk wordt verricht door uitzendkrachten."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de\nduur verlengd worden zonder een totale duur van 12 maanden te overschrijden."},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In geval van verlenging moet de procedure opnieuw worden gevolgd."},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°\ntoegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-\nging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid."},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-83e7bb4183404f362af8d978","quote":"De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-\nkrachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-\ndracht:\n- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen\nintegreren in de arbeidsmarkt;\n- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die\ngetroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-\ntreffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni\n2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een\nnieuwe arbeidsovereenkomst of dienstbetrekking."},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f9fa110eac293f01ec202c67","quote":"§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden."},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-5a58a8742ae155237802955a","quote":"De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6059781f1cb375367acfefac","quote":"De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de\nvakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde\nprocedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :\n- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;\n- bij tijdelijke vermeerdering van het werkvolume;\n- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"In geval van on-\nenigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair\ncomité."},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-\nroep op uitzendarbeid."}],"actor":{"text":"An employer who has exceptional work done as temporary work.","evidenceIds":["e1"]},"action":{"text":"Treats as exceptional work only the listed works, as far as they are outside the employer's ordinary activities: preparing, running and completing fairs, congresses, exhibitions and similar events; unloading lorries; secretarial work for business people who stay in Belgium temporarily; work for embassies, consulates and international bodies; short specialised assignments that require particular professional skill; works referred to in art. 26 of the Labour Act of 16 March 1971; and stocktaking and balance sheets. Two further kinds of work count only when agency workers do them (art. 14, see exceptions).","evidenceIds":["e1","e12"]},"conditions":[{"text":"Unloading lorries requires the prior agreement of the union delegation; work for embassies, consulates and international bodies requires prior permission of the representative worker organisations.","evidenceIds":["e1"]},{"text":"Short specialised assignments (§ 1, 5°): the employer first calls on the director of the subregional employment service and asks the prior consent of the union delegation or, without one, of the representative worker organisations in the joint committee; if the union delegation disagrees internally, the competent joint committee can give the consent. When agency workers do the work, the user counts as the employer for the first two steps, and where there is no union delegation the procedure of the Social Fund for agency workers (art. 17) replaces the consent of the organisations (art. 13).","evidenceIds":["e5","e4","e17","e18","e11"]}],"exceptions":[{"text":"Construction (Joint Committee 124): agency work is allowed only to replace an unfit permanent worker, for a temporary increase in the volume of work and to fill a vacancy with a view to permanent hiring (art. 3 of the agreement of 4 December 2014, generally binding; lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5). Exceptional work is not one of these cases, so a construction undertaking cannot rely on that agreement to use agency workers for it, and the longer durations of arts. 13 and 16 are of no use to it.","evidenceIds":["e16"]},{"text":"Only when agency workers do the work within an assignment that is clearly defined by content, qualification and duration, two more kinds of work count as exceptional work (arts. 12 and 14): work in training projects that ease entry into the labour market, and work in guidance projects that help workers hit by a collective dismissal or a closure to find a new job through an agency. They last at most six months, extendable by a second period of six months (art. 16), after prior agreement with the union delegation or, without one, the procedure of art. 17 (art. 15).","evidenceIds":["e8","e12","e13","e14","e15"]}],"timing":[{"text":"The works may not exceed three months (art. 6, § 2). For short specialised assignments (§ 1, 5°) done by agency workers the duration is six months instead and can be extended, with the procedure followed again, to at most twelve months in total (art. 13).","evidenceIds":["e2","e9","e10"]},{"text":"Short specialised assignments: the employer notifies the designated official at least 24 hours beforehand.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Stocktaking and balance sheets: at most seven days per calendar year.","evidenceIds":["e1"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The first list item is summarised; the quotation gives all its examples.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only exceptional work (art. 6, with the derogations of arts. 12 to 16 for agency workers).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: exceptional work (art. 6)."}]}
```

## lk-9b544207-a699-4a65-aef1-e76b97525ff7

- inputSha256: `87eaa9a2fd1ddd7d066b8133f291f61b8be42a963ac8e0aea0449a94c4631aab`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-cf0392686f3f69cf4a84a08d (context), fps-employment-posting-sheet-pc124-fr/p-32a0d5a30f5087becd450d16 (cited), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (context), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (cited), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-144d8c996ebbe9f4c1eb2ab5 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-df281f6ba77501ca2b2c453b (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-7dc921eff98d1273d6002fc6 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4b47f5b037d39ffd79706ea4 (context), fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-5fcc4da260a6cd6853dee24f (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-74bd948084b565bc505d5fc7 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-62b69b07b8d14c2f459bd7fd (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-acd2d8cfc34886f554f16d85 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-b86bbe7b0ce133f95547b41a (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b544207-a699-4a65-aef1-e76b97525ff7","kind":"financial","title":"PC 124 ready-mixed concrete (agreement 80435, art. 10): wage supplement of 10% of the scale hourly wage before 7 a.m. and after 7 p.m., or 25% after 10 p.m. and before 6 a.m., not cumulative","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work"},{"id":"e3","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke"},{"id":"e4","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Een loontoeslag van 25 pct. wordt toegekend voor de prestaties"},{"id":"e5","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Artikel 10. Een loontoeslag van 10 % berekend op"},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Een loontoeslag van 25 % wordt toegekend voor"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le"},{"id":"e8","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-74bd948084b565bc505d5fc7","quote":"in werking op 1 juli 2006."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-acd2d8cfc34886f554f16d85","quote":"CAO van 22juni2006 CCT du 22 juin 2006"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in an undertaking producing and/or supplying ready-mixed concrete (joint committee 124).","evidenceIds":["e1","e2"]},"action":{"text":"Pays a supplement of 10% of the scale hourly wage for work before 7 a.m. and after 7 p.m., and of 25% for work after 10 p.m. and before 6 a.m.","evidenceIds":["e3","e4","e5","e6","e1","e7","e2"]},"conditions":[{"text":"The 25% supplement cannot be combined with the 10% supplement.","evidenceIds":["e8"]}],"exceptions":[{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the wage supplements follow from the company agreement. The equivalence is judged on the whole agreement, not on the wage supplements alone; whether a company has such an agreement is a company fact.","evidenceIds":["e20"]}],"timing":[{"text":"Agreement 80435 (dated 22 June 2006 in its own text) is in force from 1 July 2006 for an indefinite period.","evidenceIds":["e9","e10","e11"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition), which dates the agreement 26 June 2006 and reproduces it as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2006, more than a year before 3 July 2008, so it binds generally from 3 July 2007 at the earliest. The royal decree of 13 June 2010 that binds the amending agreement 96323 dates the same agreement 22 June 2006.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]}],"quantities":[{"text":"10% of the scale hourly wage before 7 a.m. and after 7 p.m.; 25% after 10 p.m. and before 6 a.m.","evidenceIds":["e3","e4"]}],"limitations":["Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006' in both languages; the agreement itself and the 2026 amendment say 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The text gives the 10% rate 'berekend op het baremieke uurloon' and does not repeat that basis for the 25% rate; that the 25% is calculated on the same basis is a reading. Agreement 199091 of 19 March 2026 changes only the meal allowance of art. 11.","Split on 23 December 2026 from lk-c04b75c5-817c-4236-9627-4ad593b13db5; this record states only the wage supplements of art. 10.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-c04b75c5-817c-4236-9627-4ad593b13db5","evidenceIds":["e3"],"note":"Atomic successor: the wage supplements of art. 10."}]}
```

## lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7

- inputSha256: `c7e605f72d3423d4dd94259245d85f5966cc646e498fda6606ad229015977e21`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-749285490916bb6982d3e34d (cited), labour-act-1971/p-6a2b66894f96f54910a726e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7","kind":"prohibition","title":"Labour Act art. 45/1 (from 28 April 2024): no dismissal for two months after medical notice of fertility treatment or assisted reproduction, except for unrelated reasons; otherwise an indemnity of six months' gross pay on top of the termination indemnities","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"geen handeling verrichten die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking, vanaf het ogenblik dat hij daarvan via een medisch attest in kennis wordt gesteld, tot het verstrijken van een termijn van twee maanden."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Behalve om redenen die geen verband houden met de afwezigheid van de werknemer of de werkneemster om een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Het bestaan van dergelijke redenen moet door de werkgever worden bewezen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Zo de werkneemster of de werknemer daarom verzoekt, stelt de werkgever haar of hem daarvan schriftelijk in kennis."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Indien de tot staving van het ontslag ingeroepen reden niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen die aan de werkneemster of de werknemer zijn verschuldigd in geval van verbreking van de arbeidsovereenkomst."}],"actor":{"text":"Employer of an employee following fertility treatment or medically assisted reproduction who has notified it by medical certificate.","evidenceIds":["e1","e2"]},"action":{"text":"May not act to unilaterally end the employment from that notice until two months have passed, except for reasons unrelated to the absence for the treatment, which the employer must prove and, at the employee's request, state in writing.","evidenceIds":["e1","e2","e3","e7"]},"timing":[{"text":"Two months from notice by medical certificate; in force 28 April 2024.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Lump-sum indemnity of six months' gross pay when the reason given for the dismissal is not one unrelated to the absence for the treatment, or when no reason is given, in addition to the indemnities due for termination of the employment contract.","evidenceIds":["e4","e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Health information; Flie should not record the reason for such absences.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-28","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 45/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c2556e80-ae06-4775-a81e-ff9336f64cff

- inputSha256: `6d642dba87ec35242d6a4f25337edb8b04729e2e2b15bc64f3b5c4196e0da502`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (cited), nar-cao-108-temporary-work-coordinated/p-697e132e7c3bb0be7991295f (cited), nar-cao-108-temporary-work-coordinated/p-b99aed30b8f780e8b9797567 (context), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-108-temporary-work-coordinated/p-a6f2b79b98802f35ed2504c8 (cited), nar-cao-108-temporary-work-coordinated/p-c588ff0035509590c9845079 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2556e80-ae06-4775-a81e-ff9336f64cff","kind":"deadline","title":"National Labour Council agreement no. 108, art. 3: maximum duration of temporary work without an agency to replace a worker whose contract has ended: three months after dismissal with notice, six months after dismissal for urgent cause, otherwise three months, extendable by at most three","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met\neen opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij\nde beëindiging van de overeenkomst."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-fe61edf3c28bb0671d044d90","quote":"§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om\ndringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-\neindiging van de overeenkomst."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-697e132e7c3bb0be7991295f","quote":"§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door\nontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-\nperkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen\nmet een totale duur van maximaal drie maanden zijn echter mogelijk."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a6f2b79b98802f35ed2504c8","quote":"wanneer deze vervanging gebeurt door middel van uitzendarbeid"},{"id":"e5","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-\ngen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :\n- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;\n- bij tijdelijke vermeerdering van het werkvolume;\n- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."}],"actor":{"text":"An employer who temporarily replaces a worker whose employment contract has ended.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Limits the replacement to the maximum duration for the way in which the contract ended.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Replacement through temporary agency work has its own durations in chapter III of the agreement (art. 7), which this record does not state. That section cannot be applied to agency work for undertakings under Joint Committee 124 (construction) (art. 7, § 4): in construction agency workers may not replace a worker whose contract has ended on that basis; the only permitted cases of agency work there are recorded in lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5.","evidenceIds":["e4","e7","e8"]}],"timing":[{"text":"Dismissal with notice: at most three months from the end of the contract.","evidenceIds":["e1"]},{"text":"Dismissal for urgent cause: at most six months from the end of the contract.","evidenceIds":["e2"]},{"text":"Any other end of the contract: at most three months from the end of the contract; extensions of at most three months in total are possible.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e5","e6"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The consent and notification procedure of art. 4 is not stated here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the maximum duration for replacing a worker whose contract has ended (art. 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the maximum duration for replacing a worker whose contract has ended (art. 3)."}]}
```

## lk-ead865ae-4144-42bb-9548-0e029e1a46fd

- inputSha256: `8ed43acdf9de9450c1932f9c5790e5ddac948b6912e34b8a0be40b1f7583c6b7`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-61292c06fad2226bc6f4697f (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-4e098df50599688f92a6bead (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-812fe9f7a409deebd81e398c (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0e36fd19f5dd32cc86834555 (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0d48b25fa138422896be386c (context), rva-infoblad-e29-construction-bad-weather/p-2ffb5255801e443eb5c5b9d8 (context), rva-infoblad-e29-construction-bad-weather/p-abafb40a2209717c34271210 (cited), rva-infoblad-e29-construction-bad-weather/p-4fdcdf90640109a55df1fce4 (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ead865ae-4144-42bb-9548-0e029e1a46fd","kind":"obligation","title":"PC 124 agency worker: 16-hour safety certificate; the C 3.2 A paper control card that the agreement of 2014 also names has been replaced by an electronic card since 1 January 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-a207500da48dcebe32b0579d","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e11","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e12","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-812fe9f7a409deebd81e398c","quote":"In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:"},{"id":"e13","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-0e36fd19f5dd32cc86834555","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-abafb40a2209717c34271210","quote":"Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren."},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve\narbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het\nvolgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de\nbasisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven."},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"The user undertaking (PC 124) employing an agency worker.","evidenceIds":["e1"]},"action":{"text":"Must ensure the agency worker can show a certificate (safety passport) proving safety training of at least 16 hours; the agreement of 2014 also says that the agency worker holds a C 3.2 A unemployment document issued by fbz-fse Constructiv in the agency's name and completed with the worker's name and address, but that clause dates from the paper control card (see conditions).","evidenceIds":["e1","e3"]},"conditions":[{"text":"C 3.2 A document: since 1 January 2025 a temporarily unemployed worker claiming benefits must meet the control-card duties through an electronic application (royal decree of 9 July 2024), and the rules on the paper card in the ministerial decree of 26 November 1991 were repealed from that date. A transition for paper cards ended on 30 June 2025, or 31 December 2025 at the latest. RVA guidance (not law) says that workers may no longer use the paper card C3.2A and employers may no longer hand it out. The clause of the agreement therefore cannot be met with a newly issued paper card in the ordinary case; see lk-883daa5c-0f92-4225-83fb-106cb0ba43e2 and lk-d5c114f0-b082-438b-b34c-d15747e36503.","evidenceIds":["e3","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"The certificate is not required for agency workers who already hold a certificate issued or recognised by navb-cnac Constructiv at the end of their apprenticeship, who have at least 5 years' construction experience in the last 15 years, or who can prove earlier construction safety training. This is an exemption from the certificate of this agreement only. For work on a temporary or mobile site the royal decree of 25 January 2001 has required a basic safety training since 15 April 2023, and its presumption for experience covers only at least five years on such sites in the last ten years (art. 50bis, § 2), not five in fifteen. A collective agreement may exempt further workers only if they can show that they acquired the knowledge and skills in another way (art. 50quinquies).","evidenceIds":["e2","e15","e16","e17","e18"]}],"quantities":[{"text":"Safety training of at least 16 hours; experience exemption under this agreement at least 5 years within the last 15 years (statutory presumption for the basic safety training on temporary or mobile sites: at least 5 years within the last 10).","evidenceIds":["e1","e2","e15","e16"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The current Constructiv safety-passport programme was not verified. No amendment of the C 3.2 A clause was found in the archive, and whether Constructiv issues another document to construction agencies in its place was not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The PC 124 agreement of 12 May 2022 on basic safety training treats a worker who meets the conditions of art. 3 of this agreement as trained (art. 6; lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de). Whether five years' experience in the last fifteen, without more, also meets art. 50quinquies of the royal decree of 25 January 2001 is not settled by the texts read. The statutory training duty is recorded in lk-79448326-cb1b-4a88-9693-aeafd60330cd."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c

- inputSha256: `882c7ff4a1ed335c747495a1502091b8a686df5bb7f7a29febefefd50f91f840`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73c63ccbbc4ca3b9710e677c (cited), fps-employment-posting-sheet-pc124-en/p-41b446d05349fe404d59b5d4 (cited), fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e5aea19b5570f74d9e619730 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e9314f53589aeb32f3931dde (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-fba98551d6ff4b4a6abe13e4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-510eeb102fe6545ae73a5de3 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-8e621a5018fba82c21b5d594 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-541d74391833e1f1e27a5fac (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e82fb505221191bf9f81339f (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-2daf2afadd7924b219a2c77c (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-bd9b4d8616997908cff4aecb (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-4d92c63a1e92b15b9297791e (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-687f69158c9553dc25e22d3b (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-6c32c084910966b48b099de7 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-676c6abd1bf6909b1f5b5326 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-cf6bacf9d2b81d5c8cbabc7a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c","kind":"obligation","title":"PC 124 ready-mixed concrete: start between 6 and 9 a.m.; worker entitled to a full 8-hour day, possibly on other plant tasks at the normal function's wage, save shorter days of at least 6 hours under the art. 4bis § 4 regime","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"such a case, the wages of their normal function are guaranteed."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73c63ccbbc4ca3b9710e677c","quote":"Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-927f346d78496cc2a107dc6d","quote":"§ 3. The working hours are spread over the first five days of the week."},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"telle que fixée par le règlement de travail soit"},{"id":"e7","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"zoals vastgesteld in het arbeidsreglement wordt"},{"id":"e8","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"arbeidsdag kan worden vastgesteld tussen 6 uur"},{"id":"e9","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"de leur fonction normale est garanti."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-541d74391833e1f1e27a5fac","quote":"cinq premiers jours de la semaine."},{"id":"e12","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"Artikel 3. De artikelen 3 en 4 van de voormelde"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"fixée par le règlement de travail soit respectée."},{"id":"e14","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-4d92c63a1e92b15b9297791e","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-687f69158c9553dc25e22d3b","quote":"cinq premiers jours de la semaine."},{"id":"e16","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-cf6bacf9d2b81d5c8cbabc7a","quote":"treedt in werking op 1 oktober 2009. Zij heeft"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover-"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e33","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e34","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"§ 4. Boven een pot van 24 uren die onder de vorm van volledige"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"uurrelingen van kortere duur dan in de artikel 3, § 2 van deze"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e42","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e43","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e44","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e45","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in a company producing and/or supplying ready-mixed concrete.","evidenceIds":["e1","e31","e32"]},"action":{"text":"Must give the worker a full working day of 8 hours regardless of starting time, save where the shorter-schedule regime of art. 4bis § 4 has been introduced (see exceptions); to fill the day the worker may be deployed on other tasks inherent to the concrete plant, with the wage of the normal function guaranteed.","evidenceIds":["e1","e2","e3","e9","e10","e14"]},"conditions":[{"text":"Normal start between 6 a.m. and 9 a.m. at the latest; the start may change individually and from day to day provided the notification procedure laid down in the work rules is respected (art. 3 § 1, Dutch and French, in the 2006 text and unchanged in the text replaced by agreement 96323; the English sheet wrongly says 'laid down in the Labour Act'); hours spread over the first five days of the week (art. 3 § 3 as replaced).","evidenceIds":["e4","e5","e8","e6","e7","e11","e13","e15"]}],"exceptions":[{"text":"Art. 4bis § 4 of agreement 80435, inserted by art. 3 of agreement 96323 (generally binding from 1 October 2009): above a pot of 24 hours to be recovered as full days, the 40-hour weekly average of art. 4 § 2 may be kept by schedules shorter than the duration prescribed in art. 3 § 2; the daily working time may then not be less than 6 hours, the working day may not be interrupted and negative balances are forbidden. Under art. 7 § 5, added by art. 5 of agreement 96323, this regime may be introduced only with the agreement of the union delegation or, where there is none, of the workers, that agreement being submitted through an employers' organisation to the joint committee for approval. Without that agreement, or within the first 24 hours of the pot, the full 8-hour day of art. 3 § 2 applies. The regime itself is stated in lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d.","evidenceIds":["e27","e36","e37","e38","e39","e40","e41","e42","e43","e44"]},{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the starting time and the length of the working day follow from the company agreement. The equivalence is judged on the whole agreement, not on these points alone; whether a company has such an agreement is a company fact. Agreement 96323, which replaced arts. 3 and 4 from 1 October 2009, does not say how art. 16 works with the replaced articles.","evidenceIds":["e45"]}],"timing":[{"text":"Arts. 3 and 4 of agreement 80435 read as replaced by agreement 96323 of 8 October 2009, in force from 1 October 2009.","evidenceIds":["e12","e16"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition) and the amending agreement 96323/CO/124 by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); both reproduce the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 80435 starts on 1 July 2006 and so binds generally from 3 July 2007 at the earliest; 96323 starts on 1 October 2009, less than a year before 20 August 2010, so the replaced arts. 3 and 4 bind generally from 1 October 2009.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"No later amendment of arts. 3 and 4 is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e33","e34","e35"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-73c63ccbbc4ca3b9710e677c, p-927f346d78496cc2a107dc6d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006'; the agreement itself says 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-73c63ccbbc4ca3b9710e677c and p-927f346d78496cc2a107dc6d are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Change 2026-12-08: no claim changed at that time. The French sheet version of art. 3, § 1 (FR p-38d80d16c3feaacb9148a9bd) makes the daily individual change of starting time conditional on 'la procédure de notification telle que fixée par le règlement de travail' (the notification procedure in the work rules), where the English sheet says 'laid down in the Labour Act'. § 2 and § 3 read the same (French: the worker 'se voit garantir' a full day of eight hours).","Text update 2026-12-08: checked against the deposited text of agreement 80435/CO/124 (pc124-cao-2006-06-22-ready-mixed-work-regimes). Art. 3 § 1 says in Dutch ('zoals vastgesteld in het arbeidsreglement') and in French that the notification procedure is the one in the work rules; the condition was corrected and the English sheet's 'Labour Act' is recorded as a sheet error. § 2 (full day of eight hours, other plant tasks, wage of the normal function) and § 3 (first five days of the week, printed after art. 4 § 2 in the 2006 text) are confirmed. Still open: the agreement does not describe the notification procedure, which each company's work rules must contain; for the amending agreement 96323 of 8 October 2009 see the second text update; the 2026 amendment 199091 changes art. 11 only; the royal decree of 18 May 2008 binding 80435 is not in the copy.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It replaces arts. 3 and 4 of 80435 from 1 October 2009. The replaced art. 3 keeps the same wording on the points claimed here: start between 6 and 9 a.m., notification procedure in the work rules, full day of eight hours with other plant tasks at the wage of the normal function (§ 2), and the first five days of the week, now placed as art. 3 § 3 as on the sheet. The claims are unchanged in substance; agreement quotes and a timing entry were added. Not described here: the replaced art. 4 and the new arts. 4bis and 4ter (10-hour day, 11 hours of rest, yearly average of 40 hours, compensatory rest). Still open: the binding royal decrees for 80435 and 96323 are not in the copies; other amendments of arts. 3 and 4 after 2009 were not searched for.","Update 2026-12-09: the royal decrees of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18) and 13 June 2010 (pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13) are now archived and were read. They settle the point left open on 8 December ('the binding royal decrees for 80435 and 96323 are not in the copies'): both agreements are generally binding, 80435 from 3 July 2007 at the earliest and the replaced arts. 3 and 4 from 1 October 2009. The Gazette annexes read as the deposited texts on the points claimed here (6 to 9 a.m.; notification procedure 'zoals vastgesteld in het arbeidsreglement'; full day of eight hours with other plant tasks at the wage of the normal function; first five days of the week as art. 3 § 3 in the 2009 text). The effective dates are this reader's application of art. 32 to the dates in the decrees, to be confirmed. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. Still open: amendments of arts. 3 and 4 after 2009 were not searched for; the notification procedure itself is left to each company's work rules.","LR5 improvement 2026-12-11: the actor now cites art. 1 of agreement 80435 in the Gazette annex of the royal decree of 18 May 2008, not only the posting sheet. The open point 'amendments of arts. 3 and 4 after 2009 were not searched for' (text updates of 8 and 9 December) is closed as far as the archive goes: the 2026 amending agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only (timing entry). That agreement is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","LR5 improvement 2026-12-15: the record stated the full 8-hour day of art. 3 § 2 without its derogation. Art. 4bis § 4 (inserted by agreement 96323) allows, above a 24-hour pot recovered as full days, schedules shorter than the art. 3 § 2 duration with a minimum of 6 uninterrupted hours a day and no negative balance, subject to the agreement required by art. 7 § 5 (added by art. 5 of 96323). This exception was added from the Gazette annex of the royal decree of 13 June 2010 (Dutch quotes; the French column reads the same), and the title and action now name it. Whether a given company has introduced that regime with the required agreement and joint-committee approval is a company fact, unknown here. A negative scenario: a worker starting at 9 a.m. in a company without the art. 4bis § 4 regime who is sent home after 6 hours is outside the exception, so the full 8-hour day applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-f412646f-964f-4f50-bfb7-511af6a0f6c9

- inputSha256: `7b63514f31b903609f43c3a18a1d4588a510e0324b9812a8fea4bb50adf8b799`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b0ad2db6e5d8a0cebf925fca (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (cited), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f412646f-964f-4f50-bfb7-511af6a0f6c9","kind":"obligation","title":"Employee duties: careful work at agreed time and place, follow instructions, confidentiality, safety, return tools","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;"}],"actor":{"text":"The employee.","evidenceIds":["e1"]},"action":{"text":"Must work carefully, honestly and accurately at the agreed time, place and manner; follow the employer's instructions; during and after the contract, refrain from unlawfully acquiring, using or disclosing trade secrets, from disclosing secrets on personal or confidential matters learned at work, and from unfair competition or taking part in it; avoid harm to own and others' safety; return tools and unused materials in good condition.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: 'on time and at the agreed place' underlies attendance records, but this article gives no recording obligation.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d

- inputSha256: `22cd70d48451d2c4a7dabf8fb336c69361fe131adf16d42f3b0cd72830d948ab`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (cited), fps-employment-posting-sheet-pc124-en/p-d8d80f6cf587bdce99268966 (context), fps-employment-posting-sheet-pc124-en/p-662cacc9c5b5b38d3436fcdb (cited), fps-employment-posting-sheet-pc124-en/p-826a3ddff4badd39074a973e (cited), fps-employment-posting-sheet-pc124-en/p-b0e705ea26b68bb4922309fc (context), fps-employment-posting-sheet-pc124-fr/p-ad89dc7cf6123530493c5567 (context), fps-employment-posting-sheet-pc124-fr/p-51bf59dda4d2799b79e95c31 (cited), fps-employment-posting-sheet-pc124-fr/p-82bec81c5947adebbe0506d3 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (cited), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5ce04b79083f3ce32b9bb53 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-66010546c6e6480ad1d6cd0b (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-32af23e4046d664e29b8d8b3 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-4d5c8eba83559f29ccd78abc (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-af79276fca6ec5c6abe54c5a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6a5a2f9f8b0ea80540768c2e (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e20d759a4ea58abe5f765a46 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-bfed1ca2fe44426c717d0937 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-78732f57abcfe695be19e42f (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d5e1d28f638854e61cbfb27a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-28031d8c22c31a45f70a32f1 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a42767c09b4b557c1de0f678 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a1516090cb1ffaaf7fba0390 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-be2b5e70fb41320fd14fb64a (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-1146530bd3a73ce732273b7b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa353895127b5b22263e92bc (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-3c7f0fccacf6a5071dfa11bb (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d","kind":"threshold","title":"PC 124 ready-mixed concrete: up to 10 hours a day, average 40 hours a week over 1 April to 31 March, kept as a rule by rest days; above a 24-hour pot, also by shorter days of at least 6 uninterrupted hours with the agreement of art. 7 § 5; no negative balance; schedules introduced after the information procedure of arts. 7 and 8","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"As far as the conditions laid down by art.4bis are respected, the working week is observed by granting"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"hours. The working day cannot be interrupted. A negative balance shall not be tolerated."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"est interdit d'avoir des soldes négatifs."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-67c76f2de85f22a2a95fbd7d","quote":"Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-662cacc9c5b5b38d3436fcdb","quote":"§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"arbeidsduur vastgesteld worden op 10 uren per dag."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5ce04b79083f3ce32b9bb53","quote":"gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"§ 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde"},{"id":"e30","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"§ 2. De compensatie gebeurt naar rato van één rustdag per 8"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-502f72b2177cc902cc147674","quote":"de interne limiet van 65 uren, bedoeld in artikel 26bis van de"},{"id":"e33","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"is de rusttijd tussen twee prestaties ten minste 11 uren."},{"id":"e34","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"§ 2. De werkgever overhandigt aan de syndicale afvaardiging de"},{"id":"e35","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"diging tekenen een ontvangstbewijs en overhandigen dit aan de"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne-"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"king van een bericht in de lokalen van de onderneming met de tekst"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin-"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"komst. Een kopie van het ontvangstbewijs wordt bij deze informatie"},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"worden aangeplakt in de onderneming en maken integrerend deel uit"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"van het arbeidsreglement vanaf de verzending aan de voorzitter van"},{"id":"e42","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e43","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e44","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e47","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-3b9debf016b10b94e07b14fe","quote":"regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de"},{"id":"e48","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-d5e1d28f638854e61cbfb27a","quote":"§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt."},{"id":"e49","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e50","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de"},{"id":"e51","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"toepassing van de beschikbaarheidstrijd zoals vastgesteld door het"},{"id":"e52","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a1516090cb1ffaaf7fba0390","quote":"De regel, zoals vastgesteld in de 1e alinea, doet geen afbreuk aan de"},{"id":"e53","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a1516090cb1ffaaf7fba0390","quote":"toepassing van de beschikbaarheidtijd."},{"id":"e54","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren."},{"id":"e55","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd."},{"id":"e56","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e57","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e58","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-aa353895127b5b22263e92bc","quote":"Inwerkingtreding : 14 augustus 2009"},{"id":"e59","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het"},{"id":"e60","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat"},{"id":"e61","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-97ba58746f2ae32abe6948fd","quote":"een volledige arbeidsdag van acht arbeidsuren."},{"id":"e62","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e63","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"Zij moet aan de arbeiders worden toegekend tijdens de ononderbro-"},{"id":"e64","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"— één of meerdere dagen slecht weer voorkomen die, indien er geen"},{"id":"e65","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"— zich een periode van gebrek aan werk aandient die, indien er geen"},{"id":"e66","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e27","e28"]},"action":{"text":"May set working time at 10 hours per day, provided the average weekly working time over 1 April to 31 March does not exceed 40 hours, kept by paid full rest days and/or shorter schedules.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Normal start between 6:00 and at most 9:00; it may change individually and from day to day if the notice procedure of the work rules is respected (art. 3 § 1). Whatever the start, the worker is entitled to a full working day of eight hours (§ 2), except under the shorter schedules of art. 4bis § 4. Work is spread over the first five days of the week (§ 3). See lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c.","evidenceIds":["e59","e60","e61","e62","e4"]},{"text":"As a rule the 40-hour average is kept by granting rest days (art. 4bis § 1), at one rest day per 8 additional hours worked, to be granted within the 12-month period as soon as there are one or more bad-weather days, or a period of lack of work, that would otherwise have justified temporary unemployment (§ 2); the compensatory rest must fall on a day the worker would normally have worked. Rest must also be granted in full days when the internal limit of art. 26bis of the Labour Act of 16 March 1971 is reached (65 hours in the text of the 2009 agreement; art. 26bis, § 1bis of the Act itself has set 143 hours since 1 February 2017, and whether the 65 hours of the agreement still trigger the rest is not settled), or when the days of §§ 1 and 2 do not suffice before the end of the 12-month period (§ 3).","evidenceIds":["e29","e30","e31","e32","e45","e46","e63","e64","e65"]},{"text":"Art. 4ter says that art. 4bis leaves untouched the internal limit of 130 hours set by art. 3 of the agreement of 29 September 2005 (77062/CO/124). That agreement was repealed from 1 January 2014 by art. 14 § 3 of agreement 123050/CO/124 of 12 June 2014, so the 130-hour limit no longer rests on it; the Labour Act now sets 143 hours (art. 26bis, § 1bis).","evidenceIds":["e47","e48","e49","e45"]},{"text":"Beyond a pot of 24 hours recovered as full days, shorter schedules are allowed with a minimum of 6 hours a day, without interruption, and no negative balance.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"The shorter-schedule regime of art. 4bis § 4 may be introduced only with the agreement of the union delegation or, where there is none, of the workers; that agreement is submitted through an employers' organisation to the joint committee for approval (art. 7 § 5 of agreement 80435 as completed by agreement 96323).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Where the starting time is changed under art. 3 § 1, the rest between two shifts is at least 11 hours (art. 4 § 1, third paragraph, as replaced).","evidenceIds":["e33"]},{"text":"Introduction of the new schedules (art. 7 of agreement 80435): the employer hands the agreement's text to the union delegation and informs its members beforehand, who sign a receipt (§ 2); without a union delegation, the workers are informed beforehand by posting a notice with the agreement's text in the company premises, and they sign a receipt, which may be a list of names and signatures (§ 3); after that prior information the company informs the chair of the joint committee, attaching a copy of the receipt (§ 4). The schedules are posted and form part of the work rules from the sending of that information to the chair (art. 8).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41"]}],"exceptions":[{"text":"Availability time: the 10-hour day (art. 4 § 1, second paragraph) and the overtime thresholds of 10 hours a day and 1,752 hours (art. 5, second paragraph) leave the rules on availability time unaffected. Under the royal decree of 12 July 2009 (in force 14 August 2009, implementing art. 19, third paragraph, 2° of the Labour Act), foreseen availability time of drivers and of non-driving loading and unloading staff in ready-mixed concrete undertakings, such as a driver's waiting time when loading or unloading or because of driving bans, is not working time, up to one hour a day and five hours a week.","evidenceIds":["e50","e51","e52","e53","e54","e55","e56","e57","e58"]},{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the working-time arrangement follows from the company agreement. The equivalence is judged on the whole agreement, not on the working-time rules alone; whether a company has such an agreement is a company fact. Agreement 96323, which replaced arts. 3 and 4 from 1 October 2009, does not say how art. 16 works with the replaced articles. Art. 4bis was inserted by the same agreement.","evidenceIds":["e66"]}],"timing":[{"text":"The rules summarised here are art. 4 of agreement 80435/CO/124 as replaced, and art. 4bis as inserted, by art. 3 of agreement 96323/CO/124 of 8 October 2009, in force from 1 October 2009. Agreement 96323 was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); agreement 80435 by the royal decree of 18 May 2008. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 October 2009 is less than a year before 20 August 2010, so the replaced art. 4 and the new art. 4bis bind generally from 1 October 2009.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"No later amendment of arts. 4 and 4bis is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e42","e43","e44"]}],"quantities":[{"text":"Overtime allowance due above 10 hours a day or 1,752 hours in the reference period; for availability time, see the exceptions.","evidenceIds":["e8","e52","e53"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-662cacc9c5b5b38d3436fcdb, p-67c76f2de85f22a2a95fbd7d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA of 26 June 2006 (80435), amended by CLA of 8 October 2009 (96323), as summarised on the sheet; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-b0e705ea26b68bb4922309fc and p-67c76f2de85f22a2a95fbd7d (art. 4ter, art. 5) are context; the sheet still gives art. 4ter with the inner limit of 130 hours under the CLA of 29 September 2005 (77062/CO/124), which was repealed from 1 January 2014 (see the conditions).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 13 June 2010 binding agreement 96323 is now archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 (Gazette of 20 August 2010, annex in Dutch and French), with the royal decree of 18 May 2008 binding 80435 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18). They settle what the sheet only asserted: art. 4 § 1 (10 hours a day), art. 4 § 2 (weekly average of 40 hours over 1 April to 31 March, kept by paid full rest days and/or shorter schedules, subject to art. 4bis) and art. 4bis § 4 (above a pot of 24 hours recovered in full days, shorter schedules of at least 6 hours a day, without interruption, no negative balance) read as summarised here and are generally binding from 1 October 2009. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. Also in the annex, and stated in the conditions: art. 4 § 1 keeps 11 hours of rest between two shifts when the start time is changed under art. 3 § 1; art. 4bis §§ 1 to 3 make rest days the rule (one rest day per 8 additional hours, to be granted on bad-weather days or in periods of lack of work, and in full days when the internal limit, 65 hours in that text, is reached); under the new art. 7 § 5 the art. 4bis § 4 regime needs the agreement of the union delegation or, without one, of the workers with approval by the joint committee. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. The overtime thresholds are art. 5 of 80435 in the 2008 Gazette annex (supplement due when working time exceeds 10 hours a day or 1,752 hours over the period of art. 4 § 2), which 96323 does not change.","LR5 improvement 2026-12-11: the title now states rest days as the rule (art. 4bis § 1) and shorter days only above the 24-hour pot with the art. 7 § 5 agreement; conditions were added for art. 4bis §§ 1 to 3 (rest days, full days at the internal limit, 65 hours in the 2009 text), the 11-hour rest of art. 4 § 1 and the introduction procedure of arts. 7 §§ 2-4 and 8 (Gazette annex of 2008, which 96323 completes only with § 5); the actor now cites art. 1 of 80435. Amendments after 2009, as far as the archive goes: agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only; it is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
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

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5a5776d92f1fffe336215e5b (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden.
Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3fe03841ddcede5f989af9e3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-882fa18d3cbeb63fe9f2c651 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ead865ae-4144-42bb-9548-0e029e1a46fd, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ead865ae-4144-42bb-9548-0e029e1a46fd, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ead865ae-4144-42bb-9548-0e029e1a46fd, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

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

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### fps-employment-posting-sheet-pc124-en p-fa9b2c03d4f202f9baf36b5f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the
availability time exceeds 9 hours, rest periods not included.
An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the
availability time exceeds 11 hours.
2.2.8.5 Final dispositions
Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period
JC 124 22
Latest modification: 13/10/2026
2.2.9 Supplement for work within the confines of petrochemical companies in
operation
CLA of 10 May 1990 (25432) (R.D.04/12/1990 – B.OG.29/01/1991)
amended by the CLA of 25 October 2001 (59961) (R.D.22/03/2006 - B.O.G.25/04/2006)
```

### fps-employment-posting-sheet-pc124-en p-e2eec1abb943ba98d0b5dc51 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 2. Is amended by CLA 59961
indexed wage supplement 0.8060 EUR ( 10/ 2026)
2.2.9.1 Working conditions
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### cao-deposit-notice-2026-04-23 p-304f2149250b39257009546a (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199093/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vorming van de syndicale mandatarissen
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199094/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Arbeidsduur en arbeidsregelingen
- wijziging van overeenkomst nummer 094391 van 15/06/2009
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199095/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vervoer tussen woonplaats en werkplaats
- wijziging van overeenkomst nummer 186595 van 13/02/2024
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199096/CO/3330000.
PARITAIR COMITE VOOR DE BEDIENDEN VAN HET KLEDING- EN CONFECTIEBEDRIJF
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-7dc921eff98d1273d6002fc6 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 10. Een loontoeslag van 10 % berekend op Article 10. Un supplément de salaire égal à 10 %
het baremieke uurloon wordt toegekend voor de du taux horaire barémique est accordé pour les
arbeidsprestaties verricht voor 7 uur 's morgens en prestations effectuées avant 7 heures le matin et
na 19 uur's avonds. après 19 heures le soir.
Een loontoeslag van 25 % wordt toegekend voor Un supplément de salaire égal à 25 % est accordé
de prestaties verricht na 22 uur 's avonds en voor pour les prestations effectuées après 22 heures le
6 uur 's morgens. Deze toeslag is niet soir et avant 6 heures le matin. Ce supplément ne
cumuleerbaar met de loonstoeslag zoals voorzien peut être cumulé avec le supplément de salaire
in de vorige lid. visé à l'alinéa précédant.
Hoofdstuk 6 - Maaltijdvergoeding Chapitre 6 - Indemnité de repas
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4b47f5b037d39ffd79706ea4 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 11. Een maaltijdvergoeding van Eur 5,5 Article 11. Une indemnité de repas d'un montant
wordt uitbetaald telkens de arbeidstijd de Eur 5,5 est accordée lorsque le temps de travail
gecumuleerd met de beschikbaarheidtijd de 9 uur cumulé au temps de disponibilité dépasse 9
overschrijdt, rusttijden niet inbegrepen. heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van Eur 2,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd gecumuleerd montant de Eur 2,75 est accordée lorsque le temps
met de beschikbaarheidtijd de 11 uren overschrijdt. de travail cumulé au temps de disponibilité
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
dépasse 11 heures par jour.
Hoofdstuk 7 - Maatregelen inzake Chapitre 7 - Mesures en matière de
opleiding en veiligheid formation et sécurité
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4d730d0e1f06e8184c319173 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Artikel 12. In het Fonds voor Vakopleiding wordt in Article 12. Un groupe de travail est institué au sein
de schoot van de sectie "algemene aanneming" du Fonds de Formation professionnelle de la
een werkgroep opgericht. Construction au sein de la section "entreprise
générale".
Deze werkgroep, waarvan de samenstelling en de
Ce groupe de travail, dont la composition et les
werkingsmodaliteiten vastgesteld worden door de
modalités de fonctionnement sont définies par le
Raad van Bestuur van het Fonds voor
Conseil d'administration du Fonds de Formation
vakopleiding, heeft in het bijzonder volgende
professionnelle de la Construction, a notamment
opdrachten:
pour tâches :
opstelling van een opleidingsprogramma;
l'établissement d'un programme de formation ;
opstelling van een specifieke
l'établissement d'une formation spécifique à la
veiligheidsopleiding (NAVB);
sécurité (avec le concours du CNAC) ;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-cccc1acf11550cebf4167fb7 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke Art. 10. Un supplément de salaire égal à 10 p.c. du taux horaire
uurloon wordt toegekend voor de arbeidsprestaties verricht voor 7 uur barémique est accordé pour les prestations effectuées avant 7 heures le
’s morgens en na 19 uur ’s avonds. matin et après 19 heures le soir.
Een loontoeslag van 25 pct. wordt toegekend voor de prestaties Un supplément de salaire égal à 25 p.c. est accordé pour les
verricht na 22 uur ’s avonds en voor 6 uur ’s morgens. Deze toeslag is prestations effectuées après 22 heures le soir et avant 6 heures le matin.
niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l’alinéa précédant.
HOOFDSTUK VI. — Maaltijdvergoeding CHAPITRE VI. — Indemnité de repas
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6780e0cfdd15b51e9c38671c (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald Art. 11. Une indemnité de repas d’un montant de 5,5 EUR est
telkens de arbeidstijd gecumuleerd met de beschikbaarheidstijd de 9 accordée lorsque le temps de travail cumulé au temps de disponibilité
uur overschrijdt, rusttijden niet inbegrepen. dépasse 9 heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald, Une indemnité complémentaire de repas d’un montant de 2,75 EUR
indien de arbeidstijd gecumuleerd met de beschikbaarheidtijd de est accordée lorsque le temps de travail cumulé au temps de
11 uren overschrijdt. disponibilité dépasse 11 heures par jour.
HOOFDSTUK VII. — Maatregelen inzake opleiding en veiligheid CHAPITRE VII. — Mesures en matière de formation et sécurité
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6b426d513abefead95579bc7 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 12. In het ″Fonds voor vakopleiding″ wordt in de schoot van de Art. 12. Un groupe de travail est institué au sein du ″Fonds de
sectie ″algemene aanneming″ een werkgroep opgericht. formation professionnelle de la construction″ au sein de la section
″entreprise générale″.
Deze werkgroep, waarvan de samenstelling en de werkingsmodali- Ce groupe de travail, dont la composition et les modalités de
teiten vastgesteld worden door de raad van bestuur van het ″Fonds fonctionnement sont définies par le conseil d’administration du ″Fonds
voor vakopleiding″, heeft in het bijzonder volgende opdrachten : de formation professionnelle de la construction″, a notamment pour
tâches :
- opstelling van een opleidingsprogramma; - l’établissement d’un programme de formation;
- opstelling van een specifieke veiligheidsopleiding (NAVB); - l’établissement d’une formation spécifique à la sécurité (avec le
concours du CNAC);
- instelling van een bekwaamheidsattest. - l’instauration d’une attestation de compétence.
BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE 35499
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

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

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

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

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-fr p-cf0392686f3f69cf4a84a08d (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 5. Le supplément de salaire pour heures supplémentaires est dû lorsque le temps de travail
dépasse soit 10 heures par jour soit 1 752 heures sur la période définie à l'article 4, § 2.
2.2.8.3 Supplément de salaire
```

### fps-employment-posting-sheet-pc124-fr p-32a0d5a30f5087becd450d16 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les
prestations effectuées avant 7 heures le matin et après 19 heures le soir.
Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le
soir et avant 6 heures le matin. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l'alinéa précédent.
2.2.8.4 Indemnité de repas
Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)
```

### fps-employment-posting-sheet-pc124-fr p-35fa68168764e509ddb298c8 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. Une indemnité de repas d'un montant de 6,00 EUR est accordée lorsque le temps de travail
cumulé au temps de disponibilité dépasse 9 heures par jour, non compris les temps de repos.
Une indemnité complémentaire de repas d'un montant de 3,25 EUR est accordée lorsque le temps de
travail cumulé au temps de disponibilité dépasse 11 heures par jour
2.2.8.4.1 Dispositions finales
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-5fcc4da260a6cd6853dee24f (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 16. Bestaande akkoorden gesloten op net Article 16. Les accords d'entreprise existants qui
niveau van de ondernemingen die globaal ten comportent au moins globalement des dispositions
minste gelijkwaardige bepalingen bevatten als équivalentes à celles de la présente convention
deze geregeld door deze overeenkomst, worden collective de travail ne sont pas modifiés par la
door deze overeenkomst niet gewijzigd. De présente convention. La durée de validité de ces
geldigheidsduur van deze overeenkomsten kan accords d'entreprise peut être prolongée pendant
verlengd worden tijdens de geldigheidsduur zoals la période de validité définie à l'article 17.
bepaald in artikel 17.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-74bd948084b565bc505d5fc7 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 17. Deze collectieve arbeidsovereenkomst Article 17. La présente convention est conclue
wordt gesloten voor een onbepaalde tijd. Zij treedt pour une durée indéterminée. Elle entre en vigueur
in werking op 1 juli 2006. Zij kan worden opgezegd le 1 e r juillet 2006. Elle peut être dénoncée par
door één der partijen met een opzegtermijn van chacune des parties moyennant un préavis de six
zes maanden betekend bij een ter post mois notifié par lettre recommandée à la poste
aangetekende brief gericht aan de Voorzitter van adressée au Président de la Commission paritaire
het Paritair Comité voor het Bouwbedrijf. de la construction.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-62b69b07b8d14c2f459bd7fd (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 18. Het Paritair comité voor het bouwbedrijf Article. 18. La Commission paritaire de la
zal de toepassing van deze collectieve construction effectuera une évaluation de
arbeidsovereenkomst evalueren op aanvraag van l'application de cette convention collective de
de meeste gerede partij. travail à la demande de la partie la plus diligente.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-acd2d8cfc34886f554f16d85 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22juni2006 CCT du 22 juin 2006
uitwerking van nieuwe mise en œuvre de nouveaux
arbeidsregelingen voor bepaalde régimes de travail dans certaines
ondernemingen die ressorteren entreprises ressortissant à la
onder het paritair comité voor het commission paritaire de la
bouwbedrijf construction
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-b86bbe7b0ce133f95547b41a (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, Article 1 e r . La présente convention collective de
is van toepassing op: travail est applicable :
1° de arbeiders en arbeidsters tewerkgesteld door 1° aux ouvriers et ouvrières occupés dans les
de ondernemingen die stortklaar béton produceren entreprises qui produisent et/ou fournissent du
en/of leveren; béton prêt à l'emploi;
2° de werkgevers die de arbeiders en arbeidsters 2° aux employeurs qui occupent des ouvriers et
bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-7992372b030b85a5940e165f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Artikel 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une
dezelfde geldigheidsduur en dezelfde durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve identiques à la convention collective de travail
arbeidsovereenl<omst die zij wijzigt. qu'elle modifie.
ln afwijl<ing op het vorige lid treedt artil<el4 van Par dérogation à l'alinéa précédent, l'article 4
deze collectieve arbeidsovereenl<omst in de cette convention collective de travail entre
werl<ing op 1 april2027. en vigueur le 1er avril 2027.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 CCT - Nouveaux régimes de travail centrales à béton - 2
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-3642b7cf-be2f-4b7a-af7c-c09294afad29, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### cao-deposit-notice-2026-04-23 p-4bb5229775520e720cd4d5be (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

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
Inhoudstafel van 23 april 2026
Numac : 2026201144
2026201144
```

### cao-deposit-notice-2026-04-23 p-aba2670475c88fdb75e3ad84 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR COMITE VOOR DE TEXTIELVERZORGING
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 02/03/2026 en geregistreerd op 19/03/2026.
- onderwerp : Akkoord van sociale vrede 2025-2026
- verlenging van overeenkomst nummer 193068 van 12/03/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198672/CO/1100000.
PARITAIR COMITE VOOR DE BANKEN
Collectieve arbeidsovereenkomst gesloten op 02/02/2026, neergelegd op 11/02/2026 en geregistreerd op 19/03/2026.
- onderwerp : cao voor de periode 2025-2026
- wijziging van overeenkomst nummer 028280 van 21/06/1991
- wijziging van overeenkomst nummer 144655 van 05/02/2018
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198673/CO/3100000.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 21/01/2026, neergelegd op 04/02/2026 en geregistreerd op 19/03/2026.
- toepassingsgebied :
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e0cfae2024fe9528ccc4df48 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 15. De collectieve arbeidsovereenkomst nr. 53 van 23 februari 1993 Art. 15. La convention collective de travail n° 53 du 23 février 1993
betreffende de tijdelijke werkloosheid van de Nationale Arbeidsraad is relative au chômage temporaire du Conseil national du travail est
onverminderd van toepassing. intégralement d’application.
HOOFDSTUK IX. — Slotbepalingen CHAPITRE IX. — Dispositions finales
```

### night-work-royal-decree-1998-04-16 p-f9508bd872983076ffe83187 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d)

```text
Tekst
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### night-work-royal-decree-1998-04-16 p-66a0821b79e6d5ac220c1e84 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Artikel 1. Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :
- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;
- werknemers die gewoonlijk beginnen te werken vanaf 5 uur.
HOOFDSTUK II. - Raadpleging van de werknemersvertegenwoordigers of van het personeel.
```

### night-work-royal-decree-1998-04-16 p-988c2690eb3002f5dc92a6ca (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38, § 3 van de arbeidswet van 16 maart 1971 en in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid moet over de volgende onderwerpen gaan :
- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;
- de nodige veiligheidsmaatregelen;
- de mogelijkheden inzake kinderopvang;
- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;
- het aantal betrokken werknemers.
```

### night-work-royal-decree-1998-04-16 p-13b88be30af551a8bca9f190 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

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
Dossiernummer : 1998041631
Naar boven
Naar boven
```

### night-work-royal-decree-1998-04-16 p-964bc07c133d2d6e3a366f69 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Titel
1998012225
16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid(NOTA : Raadpleging van vroegere versies vanaf 24-04-1998 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 24 april 1998
Nummer: 1998012225
bladzijde: 12651
Dossiernummer: 1998-04-16/31
Inwerkingtreding : 9 april 1998
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### night-work-royal-decree-1998-04-16 p-24d8e2e68e4f92c2cf31922c (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Inhoudstafel
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### night-work-royal-decree-1998-04-16 p-6b898e781db5cdaf0c3d6f18 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 5. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 16 april 1998.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### night-work-royal-decree-1998-04-16 p-714fd648e4145be2a77ab20b (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op artikel 38, § 3 en § 4, gewijzigd bij de wet van 17 februari 1997;
Gelet op de wet van 17 februari 1997 betreffende de nachtarbeid inzonderheid op artikel 9, § 4;
Gelet op het advies van de Nationale Arbeidsraad;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### night-work-royal-decree-1998-04-16 p-ae493a31d7f9a47cdba10281 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :3
```

### night-work-royal-decree-1998-04-16 p-36f808fff4d0282098e993f0 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 3.§ 1.[1 ...]1
§ 2. Het verslag van de raadplegingen, bedoeld in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid, wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comité waaronder de onderneming ressorteert.
----------
(1)<W 2026-05-18/10, art. 17, 002; Inwerkingtreding : 01-06-2026>
HOOFDSTUK III. - Slotbepalingen.
```

### night-work-royal-decree-1998-04-16 p-b13f3efea3312362de601f3b (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 4. Dit besluit heeft uitwerking op 9 april 1998.
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
arbeidsovereenkomst voor uitzendarbeid.
Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf
een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de
basisveiligheidsopleiding beschreven in de regelgeving over tijdelijke of mobiele bouwplaatsen heeft
gevolgd.
Pagina 4 van 10
Versie 2/6/2026
Wanneer een aannemer die valt onder het ressort van het paritair comité voor het bouwbedrijf een
beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur
gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014
tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het Bouwbedrijf,
algemeen verbindend verklaard bij koninklijk besluit van 26 oktober 2015 (B.S. 24 november 2015).
INHOUD, VORM, ORGANISATIE EN OGENBLIK VAN DE OPLEIDING
Wanneer moet de opleiding gevolgd worden? En hoe kan men deze termijn respecteren voor
stagiairs en personen met contracten van korte duur, zoals jobstudenten?
De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats
en uiterlijk binnen een maand na het begin van die tewerkstelling. Indien de leerling-stagiair of
jobstudent tijdens zijn schoolse opleiding een opleiding genoten heeft die aantoonbaar voldoet aan
de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of
jobstudent vrijgesteld van het volgen van de basisveiligheidsopleiding. Uiteraard moet hij wel nog
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-2026-05-18 p-a47df46bb34311e45e98aa51 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 15. Artikel 37 van dezelfde wet, vervangen bij de wet van 17 februari 1997, wordt opgeheven.
```

### labour-act-2026-05-18 p-bd70385da941a05e63650178 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 16. In artikel 38 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de paragrafen 1 en 2 worden vervangen als volgt:
"Art. 38. § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.";
2° in paragraaf 3 wordt het vierde lid opgeheven;
3° in paragraaf 5 worden de woorden "bepalingen van de § § 1 en 2, of van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen" vervangen door de woorden "bepalingen van de paragrafen 1 en 2".
Onderafdeling 2. - Wijziging van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid
```

### labour-act-2026-05-18 p-43240e3432cbc9d42acc975e (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 17. In artikel 3 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid wordt paragraaf 1 opgeheven.
Onderafdeling 3. - Wijzigingen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-898952e792fb026a51b9d2c7 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 6. Conform artikel 20 van zijn statuten, Article 6. Conformément à l'article 20 de ses
belast het Fonds voor Bestaanszekerheid van de statuts, le Fonds de sécurité d'existence des
Werklieden uit het Bouwbedrijf de vereniging ouvriers de la construction charge l'association
zonder winstbejag "Patronale Dienst voor sans but lucratif "Office patronal d'organisation et
Organisatie en Kontrole van de Bestaans- de contrôle des régimes de sécurité d'existence"
zekerheidsstelsels" (afgekort P.D.O.K.) waarvan (en abrégé OPOC), prévu par l'article 23 des
sprake in artikel 23 van bovengenoemde statuten, statuts précités, des opérations de perception et de
met de inning en invordering van de bij de artikelen recouvrement des cotisations visées aux articles 2
2 en 3 beoogde bijdragen. et 3.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e73b13cfd96eeeb6f8c4bba6 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 7. De in de artikelen 2 en 3 bedoelde Article 7. Les cotisations visées aux articles 2 et 3
bijdragen moeten driemaandelijks en uiterlijk op de doivent être versées trimestriellement à
laatste dag van de maand die volgt op het kwartaal l'organisme de perception prévu par l'article 6 au
worden gestort bij het in artikel 6 bedoelde plus tard le dernier jour du mois qui suit le
inningsorganisme. trimestre.
De betaling van de bijdragen mag uitsluitend ge- Le paiement des cotisations doit être effectué
schieden via storting of overschrijving op het credit exclusivement par versement ou virement au crédit
van de financiêle rekening van het inningsorganis- du compte financier de l'organisme de perception,
me, waarbij gebruik moet worden gemaakt van het en utilisant le bulletin de virement que l'organisme
overschrijvingsformulier dat het inningsorganisme de perception envoie dans le courant du 3e mois
in de loop van de 3e maand van elk kwartaal aan de chaque trimestre aux employeurs visés à
de in artikel 1 bedoelde werkgevers toestuurt. De l'article 1'. La date du paiement est celle de
datum van inschrijving op de rekening van het l'inscription au compte de l'organisme de
inningsorganisme geldt ais betalingsdatum. perception.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-57200b9ccafdb4d5dc6ab68c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 8. De bijdragen die niet werden betaald Article 8. Les cotisations non payées dans le délai
binnen de door artikel 7 vastgestelde termijn geven fixé par l'article 7 donnent lieu au paiement par
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 4
aanleiding tot de betaling door de werkgever van l'employeur d'une majoration de cotisation de 10%
een bijdrageverhoging met 10 % van het verschul- du montant dû et d'un intérêt de retard dont le taux
digde bedrag en een verwijlintrest waarvan het est celui prévu pour les cotisations de sécurité
percentage overeenstemt met wat is bepaald voor sociale en application de la loi du 27 juin 1969
de sociale zekerheidsbijdragen in toepassing van révisant l'arrêté-loi du 28 décembre 1944,
de wet van 27 juni 1969 houdende herziening van concernant la sécurité sociale des travailleurs.
de besluitwet van 28 december 1944 betreffende L'intérêt de retard est dû à partir de l'expiration du
de maatschappelijke zekerheid der arbeiders. De délai fixé par l'article 7, jusqu'au jour du paiement
verwijlintrest is verschuldigd vanaf het verstrijken des cotisations.
van de door artikel 7 vastgestelde termijn, tot op de
dag waarop de bijdragen werden betaald.
De bijdrageverhogingen en de verwijlintresten Les majorations de cotisation et les intérêts de
worden door het in artikel 6 bedoelde inningsorga- retard sont perçus pour le compte du Fonds de
nisme geïnd voor rekening van het Fonds voor sécurité d'existence des ouvriers de la construction
Bestaanszekerheid van de Werklieden uit het par l'organisme de perception visé à l'article 6.
Bouwbedrijf.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e4ddcc05045f1f43fe4ef40f (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 9. De erkende sociale secretariaten van Article 9. Les secrétariats sociaux agréés des
werkgevers beschikken over een termijn van 20 employeurs disposent d'un délai de 20 jours
werkdagen vanaf het verstrijken van de in artikel 7, ouvrables à partir de l'expiration du délai fixé à
bedoelde termijn om aan het in artikel 6 bedoelde l'article 7, pour faire parvenir à l'organisme de
inningsorganisme de bijdragen te laten geworden perception visé à l'article 6, les cotisations qu'ils
die zij binnen die termijn van hun aangeslotenen ont reçus de leurs affiliés dans ce délai.
hebben bekomen.
Hoofdstuk 4 — Administratieve bepalingen Chapitre 4— Dispositions d'ordre
administratif
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-b6db89496f98da9b83db858d (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Article 10. L'organisme de perception visé à
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-87219bd53a58b6fc85c2ecfa (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereen- Article 1 er. § 1 e. La présente convention collective
komst is van toepassing op de werkgevers en de de travail s'applique aux employeurs et ouvriers
arbeiders van de ondernemingen die onder de des entreprises relevant de la compétence de la
bevoegdheid van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Deze overeenkomst is eveneens van toepassing La présente convention s'applique également aux
op de uitzendkrachten tewerkgesteld bij een intérimaires occupés chez une entreprise visée à
onderneming bedoeld in het le lid, en op het l'alinéa l&, et aux agences d'intérim qui les mettent
uitzendkantoor dat hen ter beschikking stelt. à disposition.
In overeenstemming met de bepaling van artikel 12 Conformément à la disposition de l'article 12 de la
van de wet van 24 juli 1987 betreffende de tijdelijke loi du 24 juillet 1987 sur le travail temporaire, le
arbeid, de uitzendarbeid en het ter beschikking travail intérimaire et la mise de travailleurs à la
stellen van werknemers ten behoeve van disposition d'utilisateurs, cette convention
gebruikers, is deze overeenkomst eveneens van s'applique également aux intérimaires occupés
toepassing op de uitzendkrachten tewerkgesteld bij chez une entreprise visée à l'alinéa 1, et aux
een onderneming bedoeld in het le lid, en op het agences d'intérim qui les mettent à disposition.
uitzendkantoor dat hen ter beschikking stelt.
Deze CAO is niet van toepassing op de La présente convention collective de travail ne
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-4559eda960173cb7f0cdb102 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
tewerkstellingen van personen met een s'applique pas aux occupations des personnes
arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au
Titel VII van de wet van 3 juli 1978 betreffende de Titre VII de la loi du 3 juillet 1978 relative aux
arbeidsovereenkomsten. contrats de travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-206e94735a37712e7e019199 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
§ 2. In overeenstemming met artikel 5 van de wet § 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
961711EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in Belgié werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
Getrouwheids en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 1
-
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
Belgié gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1er. La présente CCT est applicable aux
werkgevers en de arbeiders van de employeurs et aux ouvriers des entreprises qui
ondernemingen die behoren tot het Paritair Comité ressortissent à la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
Deze cao heeft tot doel de cao van 12 september La présente CCT a pour but de modifier la CCT du
2013 betreffende de toekenning van 12 septembre 2013 relative à l'octroi des timbres
getrouwheidszegels en weerverletzegels fidélité et des timbres intempéries (numéro
(registratienummer: 117345/CO/124000) te d'enregistrement: 117345/CO/124000) afin de
wijzigen ten einde te bepalen dat buitenlandse déterminer que des employeurs étrangers satisfont
werkgevers door het verrichten van de Limosa- automatiquement à leur obligation de s'inscrire à
aangifte automatisch voldoen aan hun I'OPOC en faisant la déclaration Limosa.
inschrijvingsplicht bij POOK.
Hoofdstuk 2 ~ Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 3. Artikelivan de voormelde cao van 12 Article 3. L'article 1er de la CCT précitée du 12
september 2013 wordt aangevuld met een § 3 die septembre 2013, est complété avec un § 3 rédigé
als volgt luidt: comme suit:
"Een buitenlandse werkgever is gehouden zich in "Un employeur étranger est tenu de s'inscrire
te schrijven bij het in artikel 6 bedoelde auprès de l'organisme de perception visé à l'article
inningsorganisme. 6.
Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation
aan voormelde verplichting door het verrichten van précitée par le biais de la déclaration Limosa, en
de Limosa-aangifte, in toepassing van Hoofdstuk 8 application du Chapitre 8 du Titre IV de la Loi-
van Titel IV van de Programmawet (I) van 27 programme (I) du 27 décembre 2006, dans
december 2006, waarin "bouw" is aangeduid als laquelle il indique que la "construction" est la
aard van de diensten verricht in het kader van de nature des services effectués dans le cadre du
detachering in België en de vraag beantwoord is of détachement en Belgique et dans laquelle il
aan de arbeider een premie betaald wordt die répond également à la question de savoir si une
vergelijkbaar is met het in deze cao bedoelde prime comparable à l'avantage du timbre fidélité
voordeel van de getrouwheidszegel. visé par la présente CCT est versée à l'ouvrier.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 2
Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime
vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
```

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
niet vergelijkbaar is overeenkomstig het non conformément à l'alinéa précédent, et
voorgaande lid, en deelt zijn bevindingen mee aan communique ses constatations à l'employeur
de buitenlandse werkgever. In voorkomend geval étranger. Le cas échéant, l'employeur étranger
bezorgt de buitenlandse werkgever aan het fournit des informations nécessaires
voormelde inningsorganisme, op verzoek van deze complémentaires à l'organisme de perception
laatste, de nodige bijkomende inlichtingen. susmentionné, à la demande de ce dernier.
De bevinding van het voormelde inningsorganisme La constatation de l'organisme de perception
dat de bepalingen van deze overeenkomst over de susmentionné que les dispositions de la présente
betaling van de bijdragen en de uitgifte en de convention concernant le paiement des cotisations
valorisatie van de getrouwheidszegels niet van et l'émission et la valorisation des timbres fidélité
toepassing zijn op een buitenlandse werkgever, ne s'appliquent pas à un employeur étranger, vaut
geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat die buitenlandse werkgever lesquelles cet employeur étranger ne verse malgré
toch geen vergelijkbare premie betaalt." tout pas de prime comparable."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 25. De Patronale Dienst voor Organisatie Article 25. Dans les conditions prévues à l'article
en Kontrole van de Bestaanszekerheidsstelsels, 23 des statuts du Fonds de sécurité d'existence
vereniging zonder winstbejag, is onder de bij artikel des ouvriers de la construction, l'Office patronal
23 van de statuten van het Fonds voor d'organisation et de contrôle des régimes de
Bestaanszekerheid van de Werklieden uit het sécurité d'existence, association sans but lucratif,
Bouwbedrijf gestelde voorwaarden, belast met de est chargé de l'organisation administrative,
administratieve, boekhoudkundige en financiôle comptable et financière des opérations résultant de
organisatie van de verrichtingen welke voortvloeien l'application de la présente convention collective
uit de toepassing van deze collectieve de travail.
arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde Il se fait notamment remettre par les organismes
betalingsinstellingen, de nodige rechtvaardigings- de paiement visés à l'article 21 les états justificatifs
staten met het oog op de toekenning van de nécessaires en vue de leur faire attribuer les
bedragen die deze instellingen nodig hebben om sommes dont ces organismes ont besoin pour faire
hun verplichtingen na te komen. face à leurs obligations.
Hoofdstuk 8 — Geldigheidsduur Chapitre 8 — Durée de validité
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 24. Deze collectieve arbeidsovereenkomst Article 24. La présente convention collective de
treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les
bepalingen over het opmaken en verzenden van nouvelles dispositions concernant l'élaboration et
de documenten van de zegels zijn van toepassing l'envoi des documents des timbres s'appliquent à
voor elke uitgifte van zegels vanaf die datum, ook toutes les émissions de timbres à partir de cette
met betrekking tot voorbije dienstjaren. date, y compris celles relatives aux exercices
précédents.
Deze overeenkomst vervangt de collectieve La présente convention remplace la convention
arbeidsovereenkomst van 13 september 2007 collective de travail du 13 septembre 2007 relative
betreffende de toekenning van getrouwheidszegels à l'octroi des timbres fidélité et intempéries
en weerverletzegels (registratienummer: (numéro d'enregistrement: 87528/C0/1240000).
87528/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 9
cI
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
423 | Audiovisuele sector | Secteur audiovisuel | F.V./F.F. | 0.14000000000000001
430 | Dentaaltechniek | Technique dentaire | 0.5 | 0.5
Notariaat | Notaires | F.V. / F.F. | 2.48
434 - 435 | +
Sectoraal aanvullend pensioen | Pension sectorielle complémentaire | - | 6.5
530 | Makelarij en verzekeringsagentschappen | Entreprises de courtage et agences d'assurances | 0.62 | 0.62
561 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.2 | 0.2
Vlaamse Gemeenschap - commerciële werkgevers | Communauté flamande - employeurs commerciaux | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
562 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.1 | 0.1
Vlaamse Gemeenschap | Communauté flamande | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
597 | Ondernemingen voor buurtwerken of -diensten | Services ou travaux de proximité | 6.99 | 6.99
632 | Vlaamse huisvestingsmaatschappijen | Sociétés de logement social agréées de la Région Flamande | 0.16 | 0.16
662 | Podiumkunsten Franse Gemeenschap | Arts scéniques Communauté française | 0.1 | 0.1
NIEUW DIT KWARTAAL | TERUG | NOUVEAU CE TRIMESTRE | RETOUR
VOLGENDE | SUIVANT
FORFAITAIRE BIJDRAGE – BOUW | COTISATION FORFAITAIRE – CONSTRUCTION
WERKGEVERSCATEGORIEËN 024-026-044-054 | CATÉGORIE EMPLOYEURS 024-026-044-054
Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in. | La commission paritaire du secteur de la construction (CP 124) instaure une nouvelle cotisation forfaitaire réduite à partir du premier trimestre 2027.
```

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29; excerpt; retrieve the complete passage with source.passages)

```text
[... 2254 characters before]
1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-3642b7cf-be2f-4b7a-af7c-c09294afad29)

```text
Vanaf 1 juli 2026 is het systeem van flexi-jobs uitgebreid naar de gehele private en publieke sector, rekening houdend met de regels voor de toegang tot beschermde beroepen (Wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs BS 2 juli 2026). | À partir du premier juillet 2026, le système des flexi-jobs sera étendu à l'ensemble des secteurs privé et public, en tenant compte des règles pour l'accès aux professions protégées (loi du 28 juin 2026 portant dispositions diverses concernant les flexi-jobs MB 2 juillet 2026).
De RSZ zal op vraag van de sector papier- en kartonbewerking (PC 136 en PC 222) vanaf het eerste kwartaal 2027 de bestaanszekerheidsbijdrage innen voor de flexi werknemers. | À la demande du secteur de la transformation du papier et du carton (CP 136 et CP 222), l'ONSS percevra, à partir du premier trimestre 2027, la cotisation de sécurité d'existence pour les travailleurs flexi.
Op de DmfA zal voor het werknemerskengetal 050 (arbeiders) de bestaanszekerheidsbijdrage onder bijdragecode “820” en voor het werknemerskengetal 450 (bedienden) de bestaanszekerheidsbijdrage onder de bijdragecode “830” verschuldigd zijn. | Dans le DmfA, la cotisation de sécurité d'existence sera due sous le code de cotisation « 820 » pour le code de travailleur 050 (ouvriers) et sous le code de cotisation « 830 » pour le code de travailleur 450 (employés).
De bijdrage voor de flexi werknemers zal berekend worden op alle brutolonen aan 100% aangegeven onder de looncodes 22 en 23. | La cotisation pour les travailleurs flexi sera calculée sur tous les salaires brut déclarés à 100% sous les codes de rémunération 22 et 23.
GEWIJZIGDE BIJDRAGEN | TERUG | COTISATIONS MODIFIEES | RETOUR
Met onderstaande tabel worden enkel de werkgeverscategorieën weergegeven waarvoor wijzigingen optreden. Onder de werkgeverscategorie bevindt zich een cijfer dat aangeeft of de bijdragen van toepassing zijn op handarbeiders (1), bedienden (2) of beiden (3). | Le tableau ci-dessous reprend uniquement les catégories d'employeurs pour lesquelles des modifications ont été apportées. Sous la catégorie employeur se trouve un chiffre qui indique si les cotisations sont d'application pour: les ouvriers (1), les employés (2) ou les deux (3).
S.F. = Sociaal Fonds van het Aanvullend Nationaal Paritair Comité voor de bedienden (PC 200) | F.S. = Fonds Social de la Commission paritaire nationale auxilliaire pour les employés (CP 200)
S.F. 201 = Sociaal Fonds voor de Zelfstandige Kleinhandel (PC 201) | F.S. 201 = Fonds Social pour le Commerce de détail indépendant (CP 201)
F.V. ARB. = Fonds voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (PC 100) | F.F. OUV = Fonds pour la formation des ouvriers dans la commission paritaire auxilliaire des ouvriers (CP 100)
Werkgeverscategorie | 024 | Catégorie employeur | 024
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
F.V. | F.F.
vierde kwartaal 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444 | 4° trimestre 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444
eerste kwartaal 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444 | 1° trimestre 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444
Werkgeverscategorie | 026 | Catégorie employeur | 026
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
```

### labour-act-1971 p-0edf69d42f51f0d2803f1d5b (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 6. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder :
" kinderen " : minderjarigen beneden 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht.
Onderafdeling 2. - Verbod van kinderarbeid.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.2. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :
1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :
a) toneel, opera, operette, ballet of circus;
b) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;
1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;
1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;
1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen.
2. De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-9ff48c2827cfa21a54d20e86 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.14. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Buiten het loon in geld of de in geld waardeerbare voordelen bedoeld bij artikel 7.12, mogen naar aanleiding van het uitvoeren van een werkzaamheid door het kind, enkel de gebruikelijke geschenken worden gegeven, mits deze aan de leeftijd, de ontwikkeling en de vorming van het kind zijn aangepast.
Onderafdeling 5. [1 Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
```

### labour-act-1971 p-a456173ae86363327de67984 (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.15. [1 In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
Afdeling 2. _ Verbod om bepaalde arbeid te verrichten.
```

### labour-act-1971 p-5b67f18852dfb00ca8b013dd (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 8.[1 De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen.]1
De Koning kan het verrichten van ondergrondse arbeid die niet in de mijnen, graverijen en groeven wordt verricht, aan jeugdige werknemers verbieden, of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>
```

### light-work-royal-decree-2026-04-19 p-2d6ec40896ad684d9c2fb554 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Tekst
```

### light-work-royal-decree-2026-04-19 p-adf9046920cdebdadacfcb51 (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Artikel 1. § 1. Onder lichte arbeid in de zin van artikel 7.15 van de arbeidswet van 16 maart 1971 moet worden verstaan: niet-industriële arbeid van lichte aard. Hiermee worden de volgende werkzaamheden bedoeld die geen specifieke scholing vergen en die niet worden verricht met of aan mechanische arbeidsmiddelen:
- Hulp aan onthaal en aangestelde in een vestiaire;
- Vakkenvuller;
- Verkoopsassistent in kleinhandelszaken;
- Logistieke activiteiten, zijnde: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten;
- Lichte schoonmaaktaken, zijnde taken die een lage fysieke belasting met zich meebrengen, weinig kracht vereisen en van korte duur zijn waaronder afstoffen, afwassen, stofzuigen of dweilen van kleine ruimtes, prullenbak legen, ramen wassen op handhoogte, sanitair licht reinigen;
- Lichte organisatorische activiteiten in de zorgsector, zijnde: bedelen en afruimen van maaltijden en dranken.
§ 2. De in paragraaf 1 vermelde activiteiten mogen geen afbreuk doen aan de veiligheid, gezondheid of ontwikkeling van de personen bedoeld in artikel 7.15 van de arbeidswet van 16 maart 1971. Daarnaast mogen deze activiteiten hun regelmatig schoolbezoek, hun deelname aan door de bevoegde overheid goedgekeurde programma's voor beroepskeuzevoorlichting of beroepsopleiding, noch hun mogelijkheden om ten volle te profiteren van het verstrekte onderwijs, niet belemmeren.
```

### light-work-royal-decree-2026-04-19 p-2706d92c379540d2ee9fe751 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 16 maart 1971, Belgisch Staatsblad van 30 maart 1971.
```

### light-work-royal-decree-2026-04-19 p-e68b83f1692f13b3a3828098 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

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
Dossiernummer : 2026041903
Naar boven
Naar boven
```

### light-work-royal-decree-2026-04-19 p-8a097108aae40bdc02e324af (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Titel
2026201020
19 APRIL 2026. - Koninklijk besluit tot bepaling van het begrip lichte arbeid als bedoeld in artikel 7.15 van de arbeidswet van 16 maart 1971
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 4 mei 2026
Nummer: 2026201020
bladzijde: 24432
Dossiernummer: 2026-04-19/03
Inwerkingtreding : 14 mei 2026
```

### light-work-royal-decree-2026-04-19 p-4670029369e6c06c148fac5d (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Inhoudstafel
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-3b2c17a1290a3d0ee05aac78 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 7
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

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

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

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

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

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

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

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

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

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

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### nar-cao-108-temporary-work-coordinated p-d4d92bb925ae3108b47eac70 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
artikel 4 bedoelde ambtenaar mee te delen;
- dat paragraaf 4 een bijkomende verplichting oplegt aan het Fonds voor bestaanszekerheid voor de
uitzendkrachten: wanneer de tijdelijke vermeerdering van werk betrekking heeft op een onderneming zonder
vakbondsafvaardiging, die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf, moet de
mededeling, ontvangen van het uitzendbureau actief in het bouwbedrijf, aan het Provinciaal Bouwplatform
van de sector worden toegestuurd.
De aandacht wordt erop gevestigd dat het paritair comité voor het bouwbedrijf negen maanden na de
inwerkingtreding van de voornoemde sectorale overeenkomst de invoering van de uitzendarbeid in de sector
heeft willen evalueren.
Afdeling III - Uitvoering van een uitzonderlijk werk
```

### nar-cao-108-temporary-work-coordinated p-dd7cabfff44bb31ce61c24eb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 12
Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het
uitzonderlijk werk wordt verricht door uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-07745834d80db2585e6e447c (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 13
In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°
toegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-
ging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid.
In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de
duur verlengd worden zonder een totale duur van 12 maanden te overschrijden.
In geval van verlenging moet de procedure opnieuw worden gevolgd.
cao 108/10. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-83e7bb4183404f362af8d978 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 14
De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-
krachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-
dracht:
- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen
integreren in de arbeidsmarkt;
- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die
getroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-
treffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni
2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een
nieuwe arbeidsovereenkomst of dienstbetrekking.
```

### nar-cao-108-temporary-work-coordinated p-6059781f1cb375367acfefac (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 15
De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de
vakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde
procedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-c4b58434123cc17c7bab6788 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 16
```

### nar-cao-108-temporary-work-coordinated p-f9fa110eac293f01ec202c67 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden.
```

### nar-cao-108-temporary-work-coordinated p-5a58a8742ae155237802955a (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd mits de in
```

### nar-cao-108-temporary-work-coordinated p-6ae1f716bd9aa05acdf6ffac (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
artikel 15 bedoelde procedure wordt nageleefd.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-144d8c996ebbe9f4c1eb2ab5 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 9. De werkgever moet, elke maand, een prestatiestaat aan elke Art. 9. L’employeur est, chaque mois, tenu de délivrer un état des
werknemer afleveren die, voor elke dag van deze maand en in totaal prestations à chaque travailleur reprenant, pour chaque jour de ce mois
voor alle dagen van deze maand, de volgende elementen bevat : et au total pour l’ensemble des jours de ce mois, les éléments suivants :
- het aantal effectieve gepresteerde uren; - le nombre d’heures effectivement prestées;
- het aantal uren beschikbaarheidstijd; - le nombre d’heures de disponibilité;
- het aantal uren die recht geven op een toeslag; - le nombre d’heures donnant droit à sursalaire;
- het aantal uren in te halen. - le nombre d’heures à récupérer.
HOOFDSTUK V. — Loontoeslag CHAPITRE V. — Supplément de salaire
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-df281f6ba77501ca2b2c453b (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 9. De werkgever moet, elke maand, een Article 9. L'employeur est, chaque mois, tenu de
prestatiestaat aan elke werknemer afleveren die, délivrer un état des prestations à chaque travailleur
voor elke dag van deze maand en in totaal voor reprenant, pour chaque jour de ce mois et au total
aile dagen van deze maand, de volgende pour l'ensemble des jours de ce mois, les éléments
elementen bevat: suivants:
het aantal effectieve gepresteerde uren; le nombre d'heures effectivement prestées;
het aantal uren beschikbaarheidtijd; le nombre d'heures de disponibilité;
het aantal uren die recht geven op een toeslag; le nombre d'heures donnant droit à sursalaire;
het aantal uren in te halen. le nombre d'heures à récupérer.
Hoofdstuk 5 - Loontoeslag Chapitre 5 - Supplément de salaire
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-749285490916bb6982d3e34d (cited by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 45/1. [1 Behalve om redenen die geen verband houden met de afwezigheid van de werknemer of de werkneemster om een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting als bepaald in artikel 2 van de wet van 6 juli 2007 betreffende de medisch begeleide voortplanting en de bestemming van de overtallige embryo's en de gameten te volgen, mag de werkgever bij wie de werkneemster of de werknemer die een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting volgt in dienst is, geen handeling verrichten die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking, vanaf het ogenblik dat hij daarvan via een medisch attest in kennis wordt gesteld, tot het verstrijken van een termijn van twee maanden.
Het bestaan van dergelijke redenen moet door de werkgever worden bewezen. Zo de werkneemster of de werknemer daarom verzoekt, stelt de werkgever haar of hem daarvan schriftelijk in kennis.
Indien de tot staving van het ontslag ingeroepen reden niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen die aan de werkneemster of de werknemer zijn verschuldigd in geval van verbreking van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>
HOOFDSTUK V. - Algemene bepalingen.
Afdeling 1. - Schorsing van de toepassing van de wet.
```

### labour-act-1971 p-6a2b66894f96f54910a726e9 (context by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 46. De Koning kan de toepassing van de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, alsmede van artikel 37, geheel of gedeeltelijk schorsen:
1° in geval van oorlog of bij gebeurtenissen die een gevaar opleveren voor 's lands veiligheid;
2° om economische redenen van nationale aard, op eensluidend advies van de Nationale Arbeidsraad.
Afdeling 2. - Advies.
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-697e132e7c3bb0be7991295f (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-
perkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen
met een totale duur van maximaal drie maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-b99aed30b8f780e8b9797567 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 4
```

### nar-cao-108-temporary-work-coordinated p-a6f2b79b98802f35ed2504c8 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag
met een opzeggingstermijn en wanneer deze vervanging gebeurt door middel van uitzendarbeid, is de
duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de beëindiging van de
overeenkomst. Verlenging met een duur van zes maanden is mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-c588ff0035509590c9845079 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden en wanneer deze vervanging gebeurt door middel van uitzendarbeid, is de duur van de
vervanging beperkt tot een periode van zes maanden, die ingaat bij de beëindiging van de overeenkomst.
Verlenging met een duur van zes maanden is mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 8
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-61292c06fad2226bc6f4697f (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Artikel 1. In artikel 71 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, gewijzigd bij de koninklijk besluiten van 3 mei 1999, 6 februari 2003, 5 maart 2006, 31 mei 2009, 1 juli 2014 en 12 juli 2016, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.";
2° in het derde lid, dat het vierde lid wordt, wordt tussen de woorden "vermelde" en "verplichtingen" het woord "toepasselijke" ingevoegd;
3° het vijfde lid wordt opgeheven;
4° in het zesde lid worden de woorden "derde en vierde" telkens vervangen door de woorden "vierde en vijfde".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-4e098df50599688f92a6bead (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Tekst
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-812fe9f7a409deebd81e398c (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Artikel 1. In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:
1° artikel 83, gewijzigd bij het ministerieel besluit van 4 januari 2005;
2° artikel 84, gewijzigd bij de ministeriële besluiten van 6 februari 2003 en van 4 januari 2005;
3° artikel 85, gewijzigd bij het ministerieel besluit van 4 januari 2005;
4° artikel 86;
5° artikel 86bis, ingevoegd bij het ministerieel besluit van 3 mei 1999 en gewijzigd bij het ministerieel besluit van 12 juli 2016.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0e36fd19f5dd32cc86834555 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2025.
In afwijking van het eerste lid, blijven de artikelen 83 tot 86bis van voormeld ministerieel besluit van 26 november 1991, zoals van toepassing voor de inwerkingtreding van onderhavig besluit, van toepassing indien, in toepassing van de artikelen 6 of 7, § § 2 of 3, van het koninklijk besluit van 9 juli 2024 tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen, artikel 137 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing voor de inwerkingtreding van voormeld koninklijk besluit 9 juli 2024, van toepassing blijft.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0d48b25fa138422896be386c (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Handtekening
Brussel, 9 juli 2024.
De Minister van Werk,
P-Y. DERMAGNE
```

### rva-infoblad-e29-construction-bad-weather p-2ffb5255801e443eb5c5b9d8 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Onjuiste mededeling
Als u zich vergist hebt en onterecht een mededeling van de eerste effectieve werkloosheidsdag hebt verstuurd, dan moet u de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren.
Stelt u de werknemers later in de maand effectief tijdelijk werkloos, dan moet u een nieuwe mededeling van de eerste effectieve werkloosheidsdag aan de RVA versturen.
```

### rva-infoblad-e29-construction-bad-weather p-abafb40a2209717c34271210 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Controlekaart tijdelijke werkloosheid
Principe
Sinds 01.01.2025 zijn werknemers verplicht de controlekaart tijdelijke werkloosheid (eC3.2) elektronisch in te vullen.
Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren.
Ook wanneer er geen sprake is van tijdelijke werkloosheid, moeten de werknemers maandelijks de elektronische controlekaart eC3.2 invullen volgens de instructies in de legende.
Ze moeten onder andere, voor ze beginnen te werken, aangeven welke arbeidsprestaties ze leveren voor zichzelf of voor een derde. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven.
Op het einde van de maand moeten de werknemers de controlekaart eC3.2 indienen bij hun uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV) en de verzending ervan bevestigen.
Lees voor meer informatie over de elektronische controlekaart tijdelijke werkloosheid eC3.2 het infoblad T71 ('De elektronische controlekaart eC3.2').
```

### rva-infoblad-e29-construction-bad-weather p-4fdcdf90640109a55df1fce4 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
ASR 2 (aangifte vaststellen recht tijdelijke werkloosheid)
```

### fps-employment-posting-sheet-pc124-en p-73c63ccbbc4ca3b9710e677c (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and
maximum 9 a.m.. The starting time may change daily and individually provided that the notification
procedure laid down in the Labour Act is respected.
```

### fps-employment-posting-sheet-pc124-en p-41b446d05349fe404d59b5d4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working
day of 8 working hours.
In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks
or assignments than those they normally carry out, inherent to the operation of the concrete mills. In
such a case, the wages of their normal function are guaranteed.
```

### fps-employment-posting-sheet-pc124-en p-927f346d78496cc2a107dc6d (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. The working hours are spread over the first five days of the week.
```

### fps-employment-posting-sheet-pc124-en p-e88ca8b9108ecb41a68007ab (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per
day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of
the following year may not exceed 40 hours.
As far as the conditions laid down by art.4bis are respected, the working week is observed by granting
paid full rest days and / or by entering schedules with a duration that is shorter than the weekly
working time set out in paragraph 1 of this section.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e5aea19b5570f74d9e619730 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. La présente convention collective de
heeft tôt doel nieuwe arbeidsregelingen in te travail a pour objet la mise en œuvre de nouveaux
voeren in de ondernemingen bedoeld in artikel 1. régimes de travail dans les entreprises visées à
l'article 1 e r .
Zij is gesloten in uitvoering van de bepalingen van
Elle est conclue en exécution des dispositions de
de wet van 17 maart 1987 en de collectieve
la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987
collective de travail n° 42 du 2 juin 1987 relatives à
betreffende de invoering van nieuwe
l'instauration de nouveaux régimes de travail dans
arbeidsregelingen in de ondernemingen
les entreprises.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du
travail
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e9314f53589aeb32f3931dde (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. §1 Het normale aanvangsuur van de Article 3. § 1 e r . L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur journée de travail peut être fixée entre 6 et 9
en maximum 9 uur 's morgens. Het aanvangsuur heures du matin au plus tard. L'heure de début
kan individueel en dagelijks wijzigen op peut être modifiée individuellement et de jour en
voorwaarde dat de procédure van verwittiging jour, à la condition que la procédure de notification
zoals vastgesteld in het arbeidsreglement wordt telle que fixée par le règlement de travail soit
gerespecteerd. respectée.
NEERLEGGING-DÉPÔT REGISTR.-ENREGISTR.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
1 9 -07- 2006
1 1 -07- 2006
NR.
Nc
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-fba98551d6ff4b4a6abe13e4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van l'ouvrier se voit garantir une journée complète de
acht arbeidsuren. huit heures de travail.
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval effectuent habituellement. Dans ce cas, le salaire
is het loon van hun normale functie gewaarborgd. de leur fonction normale est garanti.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-510eeb102fe6545ae73a5de3 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 e r . En exécution des dispositions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-8e621a5018fba82c21b5d594 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur § 2. La durée hebdomadaire moyenne du travail,
berekend op jaarbasis gaande van 1 april tôt 31 calculée sur une période d'un an débutant le 1 e r
maart van het daaropvolgend jaar kan de 40 uren avril et se terminant le 31 mars de l'année
ni et overschrijden. suivante, ne peut excéder 40 heures.
De inhaalrust wordt toegekend in voile dagen. Le repos compensatoire est attribué sous forme de
journées complètes.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-541d74391833e1f1e27a5fac (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e82fb505221191bf9f81339f (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. De toeslag voor overuren is verschuldigd Article 5. Le supplément de salaire pour heures
wanneer de arbeidstijd ofwel 10 uren per dag ofwel supplémentaires est dû lorsque le temps de travail
1752 uren tijdens de période zoals vastgesteld in dépasse soit 10 heures par jour soit 1752 heures
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-2daf2afadd7924b219a2c77c (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de CAO van 22 juni 2006 tôt uitwerking pour objet de modifier la CCT du 22 juin 2006
van nieuwe arbeidsregelingen in de ondernemingen relative à la mise en œuvre de nouveaux régimes de
bedoeld in artikel 1 te wijzigen. travail dans les entreprises visées à l'article 1 er .
Zij is gesloten in uitvoering van de bepalingen van Elle est conclue en exécution des dispositions de la
de wet van 17 maart 1987 en de collectieve arbeids- loi du 17 mars 1987 et de la convention collective de
overeenkomst nr. 42 van 2 juni 1987 betreffende de travail n° 42 du 2 juin 1987 relatives à l'instauration
invoering van nieuwe arbeidsregelingen in de de nouveaux régimes de travail dans les entreprises.
ondernemingen.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du travail
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-bd9b4d8616997908cff4aecb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. De artikelen 3 en 4 van de voormelde Article 3. Les articles 3 et 4 de la CCT du 22 juin
CAO van 22 juni 2006 worden vervangen door de 2006 précitée sont remplacés par les dispositions
volgende bepalingen: suivantes:
"Artikel 3. § 1. Het normale aanvangsuur van de "Article 3. § 1er. L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur en journée de travail peut être fixée entre 6 et 9 heures
maximum 9 uur 's morgens. Het aanvangsuur kan du matin au plus tard. L'heure de début peut être
individueel en dagelijks wijzigen op voorwaarde dat modifiée individuellement et de jour en jour, à la
de procédure van verwittiging zoals vastgesteld in condition que la procédure de notification telle que
het arbeidsreglement wordt gerespecteerd. fixée par le règlement de travail soit respectée.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-4d92c63a1e92b15b9297791e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van acht l'ouvrier se voit garantir une journée complète de
arbeidsuren. huit heures de travail.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 1
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval is effectuent habituellement. Dans ce cas, le salaire de
het loon van hun normale functie gewaarborgd. leur fonction normale est garanti.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-687f69158c9553dc25e22d3b (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-6c32c084910966b48b099de7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 er . En exécution des dispositions visées
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-676c6abd1bf6909b1f5b5326 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. Artikel 7 van de voormelde CAO van 22 Article 4. L'article 7 de la CCT du 22 juin 2006
juni 2006 wordt aangevuld met volgende bepaling: précitée est complété par la disposition suivante:
"§ 5. De door paragraaf 4 van artikel 4bis bepaalde "§ 5. Le régime de travail visé au paragraphe 4 de
arbeidsregeling kan in de in artikel 1 bedoelde l'article 4bis peut être instauré dans les entreprises
ondernemingen worden ingevoerd mits akkoord van visées à l'article 1 er moyennant l'accord de la
de syndicale afvaardiging. délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan A défaut de délégation syndicale, ce régime peut
deze arbeidsregeling mits akkoord van de werk- être instauré moyennant l'accord des travailleurs.
nemers worden ingevoerd. Dit akkoord wordt via een Cet accord est soumis par une organisation
werkgeversorganisatie aan het Paritair Comité ter patronale à la Commission paritaire pour
goedkeuring voorgelegd. approbation.
De organisaties die deze collectieve arbeidsovereen- Les organisations signataires de cette convention
komst hebben ondertekend, verbinden zich uitdruk- collective de travail s'engagent expressément à ne
kelijk niet te onderhandelen over bijkomende voor- pas négocier d'avantages supplémentaires lors de
delen bij de invoering van deze arbeidsregeling." l'introduction de ce régime de travail. "
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 3
Hoofdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-cf6bacf9d2b81d5c8cbabc7a (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. Cette convention entre en vigueur le 1 er
treedt in werking op 1 oktober 2009. Zij heeft octobre 2009. Elle a une durée identique et des
dezelfde geldigheidsduur en dezelfde opzeggings- modalités de préavis identiques à la convention
modaliteiten als de collectieve arbeidsovereenkomst collective de travail qu'elle modifie,
die zij wijzigt.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 4
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5c57316e61ae87e00f7eaf6 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. Artikel 7 van de voormelde collectieve arbeidsovereenkomst Art. 5. L’article 7 de la convention collective de travail du 22 juin 2006
van 22 juni 2006 wordt aangevuld met volgende bepaling : précitée est complété par la dispositions suivante :
″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling ″ § 5. Le régime de travail visé au paragraphe 4 de l’article 4bis peut
kan in de in artikel 1 bedoelde ondernemingen worden ingevoerd mits être instauré dans les entreprises visées à l’article 1er moyennant
akkoord van de syndicale afvaardiging. l’accord de la délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre- A défaut de délégation syndicale, ce régime peut être instauré
geling mits akkoord van de werknemers worden ingevoerd. Dit moyennant l’accord des travailleurs. Cet accord est soumis par une
akkoord wordt via een werkgeversorganisatie aan het paritair comité organisation patronale à la commission paritaire pour approbation.
ter goedkeuring voorgelegd.
De organisaties die deze collectieve arbeidsovereenkomst hebben Les organisations signataires de cette convention collective de travail
ondertekend, verbinden zich uitdrukkelijk niet te onderhandelen over s’engagent expressément à ne pas négocier d’avantages supplémentai-
bijkomende voordelen bij de invoering van deze arbeidsregeling.″. res lors de l’introduction de ce régime de travail.″.
HOOFDSTUK III. — Slotbepalingen CHAPITRE III. — Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5acc2e6829642847142b06f8 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le
1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde 1er octobre 2009. Elle a une durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij identiques à la convention collective de travail qu’elle modifie.
wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2010.
13 juni 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2884 [2010/203216] F. 2010 — 2884 [2010/203216]
15 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 15 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 6 okto- collective de travail du 6 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor de maatschappijen Commission paritaire pour les sociétés de prêts hypothécaires,
voor hypothecaire leningen, sparen en kapitalisatie, tot wijziging d’épargne et de capitalisation, modifiant la convention collective de
van de collectieve arbeidsovereenkomst van 19 september 2001 tot travail du 19 septembre 2001 déterminant l’intervention de
vaststelling van de tussenkomst van de werkgever in de vervoers- l’employeur dans les frais de transport des travailleurs (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-9ff901e9d70df7ccfee1d7a4 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
kosten van de werknemers (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-1871a46469b2d5845039bf58 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour objet de
collectieve arbeidsovereenkomst van 22 juni 2006 tot uitwerking van modifier la convention collective de travail du 22 juin 2006 relative à la
nieuwe arbeidsregelingen in de ondernemingen bedoeld in artikel 1 te mise en œuvre de nouveaux régimes de travail dans les entreprises
wijzigen. visées à l’article 1er.
Zij is gesloten in uitvoering van de bepalingen van de wet van Elle est conclue en exécution des dispositions de la loi du 17 mars 1987
17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van et de la convention collective de travail no 42 du 2 juin 1987 relatives à
2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in l’instauration de nouveaux régimes de travail dans les entreprises.
de ondernemingen.
BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE 54223
HOOFDSTUK II. — Organisatie en arbeidsduur CHAPITRE II. — Organisation et durée du travail
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-e912e9fa29063c71aaeaa0eb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover- Art. 3. Les articles 3 et 4 de la convention collective de travail du
eenkomst van 22 juni 2006 worden vervangen door de volgende 22 juin 2006 précitée sont remplacés par les dispositions suivantes :
bepalingen :
″Art. 3. § 1. Het normale aanvangsuur van de arbeidsdag kan worden ″Art. 3. § 1er. L’heure normale de début de la journée de travail peut
vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het être fixée entre 6 et 9 heures du matin au plus tard. L’heure de début
aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat peut être modifiée individuellement et de jour en jour, à la condition
de procedure van verwittiging zoals vastgesteld in het arbeidsregle- que la procédure de notification telle que fixée par le règlement de
ment wordt gerespecteerd. travail soit respectée.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-97ba58746f2ae32abe6948fd (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de arbeider recht op § 2. Quelle que soit l’heure de début des activités, l’ouvrier se voit
een volledige arbeidsdag van acht arbeidsuren. garantir une journée complète de huit heures de travail.
Teneinde een dagtaak van acht uren te kunnen waarborgen, kunnen Afin de garantir la journée complète de huit heures de travail, les
de arbeiders ingezet worden om andere taken of opdrachten inherent ouvriers peuvent être affectés à d’autres tâches ou missions inhérentes
aan de exploitatie van de betoncentrales uit te voeren dan deze die zij à l’exploitation des centrales à béton que celles qu’ils effectuent
normaal uitoefenen. In dergelijk geval is het loon van hun normale habituellement. Dans ce cas, le salaire de leur fonction normale est
functie gewaarborgd. garanti.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-7f3cfc57f909cb76c372e81e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. In uitvoering van de bepalingen van artikel 2, kan de Art. 4. § 1er. En exécution des dispositions visées à l’article 2, la
arbeidsduur vastgesteld worden op 10 uren per dag. durée du travail par jour peut être fixée à 10 heures.
De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er ne porte pas préjudice au temps de
toepassing van de beschikbaarheidstrijd zoals vastgesteld door het disponibilité tel que défini par l’arrêté royal portant exécution de
koninklijk besluit ter uitvoering van artikel 19, lid 3, 2o van de l’article 19, alinéa 3, 2o de la loi sur le travail du 16 mars 1971 dans les
arbeidswet van 16 maart 1971 in de ondernemingen bedoeld in artikel entreprises visées à l’article 1er de cette convention collective de travail.
1 van deze collectieve arbeidsovereenkomst.
Wanneer een beroep gedaan wordt op de bepaling van artikel 3, § 1, Lorsqu’il est fait application de l’article 3, § 1er, l’intervalle de repos
is de rusttijd tussen twee prestaties ten minste 11 uren. entre deux présentations est de minimum 11 heures.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-502f72b2177cc902cc147674 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De rust moet ook in volledige dagen op andere ogenblikken dan § 3. Le repos doit aussi être octroyé sous forme de journées complètes
bedoeld in paragraaf 2 worden toegekend wanneer : à d’autres moments que ceux visés au paragraphe 2 dans les cas où :
— de interne limiet van 65 uren, bedoeld in artikel 26bis van de — la limite interne de 65 heures visée à l’article 26bis de la loi sur le
arbeidswet van 16 maart 1971, werd bereikt; travail du 16 mars 1971 est atteinte;
— de dagen of periodes die in paragrafen 1 en 2 worden bepaald, — les journées ou périodes déterminées par les paragraphes 1er et 2
onvoldoende zijn om het saldo van bijkomende uren weg te werken sont insuffisantes pour résorber le solde d’heures complémentaires
vóór het einde van de ononderbroken periode van 12 maanden, avant la fin de la période ininterrompue de 12 mois visée à
bedoeld in artikel 4, § 2. l’article 4, § 2.
54224 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-207049a491c4d0ee30d27243 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Boven een pot van 24 uren die onder de vorm van volledige § 4. Au-delà d’un pot de 24 heures à récupérer sous forme de journées
dagen moeten gerecupereerd worden, kan de in artikel 4, § 2 complètes, le respect de la durée hebdomadaire fixée à l’article 4, § 2
vastgestelde wekelijkse duur worden nageleefd door het invoeren van peut être réalisé par l’introduction d’horaires d’une durée inférieure à
uurrelingen van kortere duur dan in de artikel 3, § 2 van deze la durée fixée à l’article 3, § 2 de cette convention. Dans ce cas, la durée
overeenkomst voorgeschreven duur. In dat geval mag de minimale minimale de travail par jour ne peut être inférieure à 6 heures. La
dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet journée de travail ne peut pas être entrecoupée. Il est interdit d’avoir
onderbroken worden. Het is verboden om negatieve saldi te hebben. des soldes négatifs.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-3b9debf016b10b94e07b14fe (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Artikel 4bis doet geen afbreuk aan de toepassing van de Art. 4ter. L’article 4bis ne porte pas préjudice à l’application de la
regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de règle de la limite interne des 130 heures, déterminée par l’article 3 de la
collectieve arbeidsovereenkomst van 29 september 2005 ter uitvoering convention collective de travail du 29 septembre 2005 portant exécution
van artikel 26bis van de arbeidswet van 16 maart 1971.″. de l’article 26bis de la loi sur le travail du 16 mars 1971.″.
```

### employment-contracts-act-1978 p-b0ad2db6e5d8a0cebf925fca (context by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 16. Werkgever en werknemer zijn elkander eerbied en achting verschuldigd.
Gedurende de uitvoering van de overeenkomst moeten zij de welvoeglijkheid en de goede zeden in acht nemen en doen in acht nemen.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (cited by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (context by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### fps-employment-posting-sheet-pc124-en p-d8d80f6cf587bdce99268966 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. As a rule, the weekly working hours set by art. 4, §2, are observed by granting rest days.
```

### fps-employment-posting-sheet-pc124-en p-662cacc9c5b5b38d3436fcdb (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in
```

### fps-employment-posting-sheet-pc124-en p-826a3ddff4badd39074a973e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
art. 4 § 2, may be observed by entering schedules of shorter duration than the duration prescribed in
the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6
hours. The working day cannot be interrupted. A negative balance shall not be tolerated.
```

### fps-employment-posting-sheet-pc124-en p-b0e705ea26b68bb4922309fc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Art.4bis does not affect the application of the rule of the inner limit of 130 hours established
by art. 3 of the CLA of 29 September 2005 implementing art.26bis of the Labour Act of 16 March
1971.
```

### fps-employment-posting-sheet-pc124-fr p-ad89dc7cf6123530493c5567 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à l'article 4, § 2 est réalisé par
l'octroi de jours de repos.
```

### fps-employment-posting-sheet-pc124-fr p-51bf59dda4d2799b79e95c31 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Au-delà d'un pot de 24 heures à récupérer sous forme de journées complètes, le respect de la
durée hebdomadaire fixée à l'article 4, § 2 peut être réalisé par l'introduction d'horaires d'une durée
inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de
travail par jour ne peut être inférieure à 6 heures. La journée de travail ne peut pas être entrecoupée. Il
est interdit d'avoir des soldes négatifs.
```

### fps-employment-posting-sheet-pc124-fr p-82bec81c5947adebbe0506d3 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. L'article 4bis ne porte pas préjudice à l'application de la règle de la limite interne des 130
heures, déterminée par l'article 3 de la CCT du 29 septembre 2005 portant exécution de l'article 26bis
de la loi sur le travail du 16 mars 1971."
CP 124 23
Dernière adaptation: 13/10/2026
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5ce04b79083f3ce32b9bb53 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur berekend op jaarbasis § 2. La durée hebdomadaire moyenne du travail, calculée sur une
gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40 période d’un an débutant le 1er avril et se terminant le 31 mars de
uren niet overschrijden. l’année suivante, ne peut excéder 40 heures.
Voor zover de door artikel 4bis vastgelegde voorwaarden worden Pour autant que les conditions fixées par l’article 4bis soient
gerespecteerd, geschiedt het naleven van de wekelijkse arbeidsduur respectées, le respect de la durée hebdomadaire s’opère par l’octroi de
door de toekenning van betaalde volledige rustdagen en/of door het jours complets de repos rémunérés et/ou par l’introduction d’horaires
invoeren van uurregelingen met een duur die korter is dan de in alinea de travail d’une durée inférieure à la durée hebdomadaire fixée à
1 van deze paragraaf vastgestelde wekelijkse duur. l’alinéa 1er de ce paragraphe.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-66010546c6e6480ad1d6cd0b (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à
wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd. l’article 4, § 2 est réalisé par l’octroi de jours de repos. Ce repos
De inhaalrust moet samenvallen met een dag waarop de arbeider compensatoire doit coïncider avec un jour durant lequel l’ouvrier aurait
normaal zou hebben gewerkt indien deze arbeider geen inhaalrust had normalement travaillé si cet ouvrier n’avait pas bénéficié du repos
genomen. compensatoire.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-32af23e4046d664e29b8d8b3 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De compensatie gebeurt naar rato van één rustdag per 8 § 2. La compensation s’opère à raison d’un jour de repos par tranche
gepresteerde bijkomende uren. de 8 heures complémentaires prestées.
Zij moet aan de arbeiders worden toegekend tijdens de ononderbro- Elle doit être octroyée aux ouvriers durant la période ininterrompue
ken periode van 12 maanden, bedoeld in artikel 4, § 2 zodra : de 12 mois visée à l’article 4, § 2 dès que survient :
— één of meerdere dagen slecht weer voorkomen die, indien er geen — une ou plusieurs journées d’intempéries qui, à défaut de repos,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- auraient justifié la mise en chômage temporaire de ces ouvriers;
ders zouden gerechtvaardigd hebben;
— zich een periode van gebrek aan werk aandient die, indien er geen — une période de manque de travail pour causes économiques qui,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- à défaut de repos, aurait justifié la mise en chômage temporaire de ces
ders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-4d5c8eba83559f29ccd78abc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 7. § 1. Deze collectieve arbeidsovereenkomst heeft een directe Art. 7. § 1er. La présente convention collective de travail a un effet
uitwerking in de ondernemingen bedoeld in artikel 1. direct dans les entreprises visées à l’article 1er.
35498 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-af79276fca6ec5c6abe54c5a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De werkgever overhandigt aan de syndicale afvaardiging de § 2. Lorsqu’il y a une délégation syndicale dans l’entreprise,
tekst van deze collectieve arbeidsovereenkomst en informeert vooraf- l’employeur remet le texte de la présente convention collective de
gaandelijk de leden van de syndicale afvaardiging over de invoering travail et informe les membres de la délégation syndicale préalablement
van de nieuwe arbeidsuurroosters. De leden van de syndicale afvaar- à l’introduction des nouveaux horaires de travail. Les membres de la
diging tekenen een ontvangstbewijs en overhandigen dit aan de délégation syndicale signent un accusé de réception et le remettent à
werkgever. l’employeur.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6a5a2f9f8b0ea80540768c2e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne- § 3. Lorsqu’il n’y a pas de délégation syndicale dans l’entreprise,
ming, informeert de werkgever de arbeiders. Deze informatie gaat de l’employeur procède à une information de ses travailleurs. Cette
invoering van de nieuwe arbeidsuurroosters vooraf, via een aanplak- information a lieu préalablement à l’introduction des nouveaux
king van een bericht in de lokalen van de onderneming met de tekst horaires de travail par affichage d’un avis et du texte de la présente
van deze collectieve arbeidsovereenkomst. De arbeiders van de onder- convention collective de travail dans les locaux de l’entreprise. Les
neming tekenen een ontvangstbewijs. Dit ontvangstbewijs kan de vorm travailleurs de l’entreprise signent un accusé de réception. Cet accusé
aannemen van een lijst met de naam van de arbeider, gevolgd door zijn de réception peut prendre la forme d’une liste reprenant le nom du
handtekening. travailleur et sa signature.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e20d759a4ea58abe5f765a46 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin- § 4. Au terme de la période d’information préalable, les entreprises
gen bedoeld in artikel 1 de voorzitter van het Paritair Comité voor het visées à l’article 1er informent par courrier le président de la Commis-
bouwbedrijf over de toepassing van deze collectieve arbeidsovereen- sion paritaire de la construction de l’application de la présente
komst. Een kopie van het ontvangstbewijs wordt bij deze informatie convention collective de travail dans l’entreprise. Une copie de l’accusé
gevoegd. de réception est jointe en annexe au courrier.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-bfed1ca2fe44426c717d0937 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 8. De arbeidsuurroosters opgesteld overeenkomstig de bepalin- Art. 8. Les horaires de travail établis en application des dispositions
gen van hoofdstuk II van deze collectieve arbeidsovereenkomst, du chapitre II de la présente convention collective de travail sont
worden aangeplakt in de onderneming en maken integrerend deel uit affichés dans l’entreprise et font partie intégrante du règlement de
van het arbeidsreglement vanaf de verzending aan de voorzitter van travail dès l’envoi du courrier visé à l’article 7, § 4, au président de la
het Paritair Comité voor het bouwbedrijf van de informatie bedoeld in Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-78732f57abcfe695be19e42f (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 7, § 4.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-d5e1d28f638854e61cbfb27a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage 1 aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
Paritair Comité voor het bouwbedrijf
Toetredingsakte van . . . . . (1) van de onderneming . . . . .
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, ter attentie van
De voorzitter van het Paritair Comité voor het bouwbedrijf
Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. Identificatie van de werkgever
Naam en voornaam of handelsnaam : . . . . .
. . . . .
Woonplaats of maatschappelijke zetel : Straat . . . . .
. . . . . . . . . . n° . . . . .
Postcode : . . . . . Gemeente : . . . . . . . . . .
Telefoon : . . . . .
Identiteit van de werkgever(2) : . . . . .
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-28031d8c22c31a45f70a32f1 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Functie : . . . . .
Inschrijvingsnummer bij de R.S.Z. : . . . . .
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni van het jaar voorafgaand aan het jaar van toetreding : . . . . .
2. Tenuitvoerlegging van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 (verhoging van de interne grens)
In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerlegging van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 (verhoging van het quotum overuren)
In uitvoering van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk) of van artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis, van dezelfde wet, wordt op maximaal 143 uur per jaar gebracht.
4. Geldigheidsduur van de toetredingsakte(3)
Deze toetredingsakte is geldig
O( voor onbepaalde duur. De akte kan worden opgezegd per aangetekend van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een bepaalde duur van 2 jaar. De akte wordt stilzwijgend verlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vóór het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging. In dit geval is een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart 1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het beperkt comité van het Paritair Comité voor het bouwbedrijf. De akte treedt in werking op
5. Verklaringen van de werkgever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en dat de procedure van raadpleging van de arbeiders van de onderneming werd toegepast overeenkomstig de bepalingen van artikel 7 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, bij het arbeidsreglement te voegen.
6. Bijlagen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd bij toepassing van artikel 8 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ik verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a42767c09b4b557c1de0f678 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a1516090cb1ffaaf7fba0390 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. De toeslag voor overuren is verschuldigd wanneer de Art. 5. Le supplément de salaire pour heures supplémentaires est
arbeidstijd ofwel 10 uren per dag ofwel 1 752 uren tijdens de periode dû lorsque le temps de travail dépasse soit 10 heures par jour soit
zoals vastgesteld in artikel 4, § 2, overschrijdt. 1 752 heures sur la période définie à l’article 4, § 2.
De regel, zoals vastgesteld in de 1e alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er du présent paragraphe ne porte pas
toepassing van de beschikbaarheidtijd. préjudice au temps de disponibilité.
HOOFDSTUK III. — Toepassingsmodaliteiten CHAPITRE III. — Modalités d’application
er
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-be2b5e70fb41320fd14fb64a (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. § 1. Bij schorsing van de uitvoering van de arbeidsovereen- Art. 6. § 1 . En cas de suspension de l’exécution du contrat de travail
komst wegens werkonbekwaamheid, is het gewaarborgd loon gelijk pour cause d’incapacité de travail, la rémunération garantie due à
aan één vijfde van de bezoldiging met betrekking tot de gemiddelde charge de l’employeur est égale à un cinquième de la rémunération
arbeidsduur zoals bepaald in artikel 4, § 2. afférente à la durée moyenne de travail visé à l’article 4, § 2.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-1146530bd3a73ce732273b7b (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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
Dossiernummer : 2009071216
Naar boven
Naar boven
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa353895127b5b22263e92bc (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Titel
2009202306
12 JULI 2009. - Koninklijk besluit betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 augustus 2009
Nummer: 2009202306
bladzijde: 54282
Dossiernummer: 2009-07-12/16
Inwerkingtreding : 14 augustus 2009
Deze tekst wijzigt de volgende tekst:
2008013103
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-3c7f0fccacf6a5071dfa11bb (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Inhoudstafel
```

