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
  "seconds": 15.2,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-6b343ada-a1a7-4358-a523-7771fcde12ce

- inputSha256: `68398d661513bdfadb5b621a8e2452593e7f3800a71b50f8d4d053336b107930`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (cited), fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b343ada-a1a7-4358-a523-7771fcde12ce","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): job students are workers and must follow the training (in PC 124, students employed on Saturday within 5 working days); a school VCA training or a curriculum meeting the objectives can exempt them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst."},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Zij moeten dus de basisveiligheidsopleiding volgen."},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"en uiterlijk binnen een maand na het begin van die tewerkstelling."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f4083470bc92a996ea21bec1","quote":"steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"},{"id":"e11","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e12","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf"},{"id":"e13","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e14","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-2041d9f2eef38fbfa6259bbb","quote":"Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Contractors who employ job students on a temporary or mobile site.","evidenceIds":["e1","e2"]},"action":{"text":"Job students are workers because they have an employment contract, so they must follow the basic safety training.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A job student doing work in line with their professional training can be exempted if they successfully followed a VCA training at school; the FAQ's timing answer also exempts a job student whose school training demonstrably meets the objectives of the basic safety training.","evidenceIds":["e3","e4"]},{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"In principle before starting work on the site and at the latest within one month after starting (shorter in PC 124 for students employed on Saturday, see the next entry); an exempted job student must still receive the site-specific risk information.","evidenceIds":["e5","e6","e7","e11"]},{"text":"Law, PC 124 only: students employed on Saturday under art. 53bis of the agreement of 22 December 2005 must follow the basic safety training within 5 working days as determined by the student's work schedule, without prejudice to the royal decree of 7 April 2023 (art. 8bis of the agreement of 12 May 2022, inserted by art. 7 of the agreement of 26 June 2023, 181723/CO/124; see lk-fafd84eb-d939-435e-84af-d1551e2fb517). The article does not say from which event the five days run. That agreement is in force from 1 July 2023 and was made generally binding by the royal decree of 25 December 2023 (Gazette of 23 January 2024). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the shorter term is generally binding from 1 July 2023.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ says specific rules on the employment of young people also apply; they were not read.","The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e13","e17"],"note":"Start of the latest rule in the record: the five-working-day term for students on Saturday in PC 124, agreement of 26 June 2023, in force 1 July 2023 (made generally binding by the royal decree of 25 December 2023, published 23 January 2024). The general training duty explained by the FAQ is older (art. 50bis of the royal decree of 25 January 2001, 15 April 2023). The FAQ's own first date is not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-069f8763-be82-40b5-8204-c5abfae8db9d

- inputSha256: `d95fa160308e8ac06cd7d8ab88ad94002e0621ec29593ec242bf0db4a05ff27b`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-745e480109323b9b33e6180e (context), fps-employment-posting-sheet-pc124-en/p-04da8b3d83423cf8d15a45d4 (cited), fps-employment-posting-sheet-pc124-en/p-47c957955013400e8f33dcfa (cited), fps-employment-posting-sheet-pc124-en/p-2b16c88961bad4436d0d111c (context), fps-employment-posting-sheet-pc124-fr/p-cd0be7256cbbc5a42d1534df (context), fps-employment-posting-sheet-pc124-fr/p-b1a28a8a2ad714e296ad38d7 (cited), fps-employment-posting-sheet-pc124-fr/p-dff8a330b9fe75ac23da43ba (cited), fps-employment-posting-sheet-pc124-fr/p-cbc2ebb03757a58b682b095e (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), fps-employment-posting-sheet-pc124-en/p-714fdb1e8832d7c4d0ae4e2b (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (cited), fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-competent-joint-committee/p-603f3df9b99b811819cd1217 (context), fps-employment-competent-joint-committee/p-7b5bc1932485fe1fd20a3786 (cited), fps-employment-competent-joint-committee/p-49c844a90909f0221fae7276 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-069f8763-be82-40b5-8204-c5abfae8db9d","kind":"definition","title":"PC 124 scope (royal decree of 4 March 1975, art. 1, and posting sheet summary): manual workers of construction enterprises and of the enterprise categories in point a) (regular builders, equipment hire, building-materials wholesale, construction-waste treatment, soil/stability consultancies, sea and river investigation, real estate), the assimilated works list, point b) wooden joinery manufacture and installation, and occasional builders; exclusions for third-party logistics enterprises, seagoing dredging staff and listed carve-outs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"Article 1. The joint committee is responsible for the workers whose occupation is mostly of a manual"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"a) Enterprises whose normal purpose is to execute construction, alteration, completion, upkeep,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"• Enterprises whose normal purpose is to hire equipment to the aforementioned enterprises;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"• Enterprises whose normal purpose is the wholesale trade of new or recycled building"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"The joint committee is not responsible for the enterprises classified in the same category as"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"• Enterprises whose normal purpose is to treat, store, sort and transform the waste, other debris"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"• Consultancy offices for soil analysis and stability studies."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b1a28a8a2ad714e296ad38d7","quote":"Article 1er compétente pour les travailleurs dont l'occupation est de caractère principalement manuel"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b1a28a8a2ad714e296ad38d7","quote":"La commission paritaire n'est pas compétente pour les entreprises assimilées aux entreprises qui"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dff8a330b9fe75ac23da43ba","quote":"• les bureaux d'étude pour l'analyse du sol et les études de stabilité."},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :"},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :"},{"id":"e14","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;"},{"id":"e15","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;"},{"id":"e16","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair"},{"id":"e17","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen in onroerende goederen)."},{"id":"e18","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair"},{"id":"e19","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>"},{"id":"e20","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair"},{"id":"e21","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen;"},{"id":"e22","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten"},{"id":"e23","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de studiebureaus voor grondonderzoek en stabiliteitsstudies;"},{"id":"e24","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :"},{"id":"e25","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- baggerwerken;"},{"id":"e26","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;"},{"id":"e27","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;"},{"id":"e28","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;"},{"id":"e29","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken"},{"id":"e30","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- dakbedekkingen;\n- timmerwerk, met uitzondering van het monteren van metalen gebinten;"},{"id":"e31","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- schilderen, stofferen en behangen;"},{"id":"e32","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;\n- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;"},{"id":"e33","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- oprichten van steigers;"},{"id":"e34","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair"},{"id":"e35","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- het plaatsen van afsluitingen;\n- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair"},{"id":"e36","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- bodemsaneringswerken, waarvoor geen specifieke chemische proc"},{"id":"e37","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e38","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen."},{"id":"e39","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.)"},{"id":"e40","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1"},{"id":"e41","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e42","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"b) Enterprises whose activity is the manufacture and installation or the installation only of all\nkinds of wooden objects and products meant to become immovable by their intended use."},{"id":"e43","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"This joint committee is not responsible for the seagoing personnel of enterprises performing activities\nof dredging at sea."},{"id":"e44","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"The following activities are classified among the works carried out by these enterprises or assimilated\nto such works:"},{"id":"e45","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig"},{"id":"e46","sourceId":"fps-employment-competent-joint-committee","passageId":"p-7b5bc1932485fe1fd20a3786","quote":"sommige koninklijke besluiten tot vaststelling van de bevoegdheid van de paritaire comités wijken af van het principe dat de bijzaak de hoofdzaak volgt en preciseren dat een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124)"}],"actor":{"text":"Joint committee 124 (construction).","evidenceIds":["e1","e8","e11","e12"]},"action":{"text":"Is competent for workers whose occupation is mainly manual, and their employers, in: a) enterprises whose normal activity is the construction, alteration, completion, upkeep, repair or demolition of constructions ('bouwwerken', wider than buildings); enterprises and individuals who regularly erect buildings for their own account or for sale; enterprises hiring equipment to such enterprises; sea and river investigation enterprises not falling under another committee; real-estate enterprises; wholesale of new or recycled building materials; treatment, storage, sorting and processing of waste, other residues and earth released by these works; consultancies for soil analysis and stability studies; and b) enterprises that manufacture and install, or only install, wooden objects and products that become immovable by destination (joinery).","evidenceIds":["e1","e2","e3","e4","e6","e7","e8","e10","e12","e13","e14","e15","e16","e17","e20","e21","e23","e37","e42"]},"conditions":[{"text":"Works carried out by these enterprises or assimilated to them include, among others listed in art. 1: sea and river works, dredging, earthworks and excavation, foundations, roads and paving, masonry and concrete, prefabricated elements, façade restoration, demolition including asbestos removal, asphalting, tiling and wall or floor covering (except wood), plastering, insulation, roofing, carpentry, glazing, painting and wallpapering, marble, heating, ventilation and air-conditioning, sanitary installations, railways, scaffolding, laying out sports grounds, parks and gardens, underground pipes, ready-mixed concrete plants, fences, stone cutting, formwork, swimming pools, chemical products in construction, waterproofing, soil remediation without specific chemical processes and treatment of inert, non-hazardous construction waste. The full list is in the decree; read it before classifying a trade.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e44","e45"]},{"text":"Occasional builders: enterprises (natural or legal persons) or individuals who normally carry out no construction activity but occasionally carry out construction works under their own management, with construction workers specially hired for that purpose, in order to sell the building in whole or in part, also fall under the committee; its competence is limited to the duration of those works and to those workers.","evidenceIds":["e38","e39"]},{"text":"FOD WASO guidance (not law) on the 'normal' (gewone) activity: PC 124 is an example of a committee whose scope decree departs from the principle that the committee follows the main activity; an employer can fall under it on the basis of a normal activity, which excludes an occasional activity but need not be the main activity.","evidenceIds":["e46","e13"]}],"exceptions":[{"text":"Not competent for enterprises assimilated to enterprises that carry out exclusively logistics activities for third parties as defined in the scope of the Joint committee for transport and logistics, unless those activities are an integral part of a trading activity (inserted by royal decree of 7 May 2007, in force 10 June 2007). The binding text words this as a general exclusion: in the consolidated text it stands in the list of enterprises of point a), after the sea and river investigation enterprises, and its wording does not limit it to the wholesale category; the posting sheet places it directly after the building-materials wholesale definitions, and its carve-back for logistics that is an integral part of a trading activity matters mainly for building-materials wholesalers.","evidenceIds":["e5","e9","e18","e19"]},{"text":"Building-materials wholesalers whose workers fall under another committee because of the specific nature of the materials traded are excluded from the wholesale category.","evidenceIds":["e4","e20"]},{"text":"Waste treatment excludes recovery or processing of waste of plastics or other chemical products and industrial physico-chemical or chemical treatment of waste.","evidenceIds":["e6","e22"]},{"text":"Not competent for the seagoing personnel of enterprises that carry out dredging at sea (inserted by royal decree of 4 August 2014, in force 1 July 2014).","evidenceIds":["e40","e41","e43"]},{"text":"Carve-outs within the assimilated works list: tiling and wall or floor covering excludes wood; carpentry excludes assembling metal trusses; insulation, façade injection, joints in bridges and roads, concrete repair, use of chemical products and waterproofing exclude the manufacture of the chemical products needed and their application where it requires special knowledge of chemical processes or techniques; laying out sports grounds, parks and gardens is excluded where it is the accessory activity of an enterprise under the joint committee for horticulture; stone cutting excludes work under the joint committee for quarrying; soil remediation is covered only where no specific chemical processes are used.","evidenceIds":["e28","e29","e30","e34","e35","e36","e45"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The authoritative scope is the royal decree of 4 March 1975 setting the committee's competence, art. 1 (archived Justel consolidated text, last amendment royal decree of 4 August 2014), now cited as primary evidence; the posting sheet is a summary. Scope decides only the joint committee; it is separate from the per-CLA scope clauses. Art. 1 attaches the committee to enterprises whose 'normal' (gewone) activities are of the listed kind and does not define that term. That a normal activity need not be the main activity rests on the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b); case law was not read.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: cited the binding royal decree of 4 March 1975, art. 1 (joint-committee-pc124-royal-decree-1975, passages p-129ba479b0bc458ff2ed14b8, p-16d4ad7389f19fed11c98005, p-5091a6aa3e0cc6d2116837ba) and added point b) (wooden joinery), sea and river investigation and real-estate enterprises, the assimilated works list with its carve-outs, the occasional-builder extension and the exclusion of seagoing dredging staff (in force 1 July 2014); replaced 'buildings' by 'constructions' for 'bouwwerken'. The logistics exclusion is stated as the binding text words it: the decree's wording and placement do not limit it to the wholesale category, so it is kept general with a note on the sheet's placement. The record was kept as one definition rather than split: all elements are parts of the single art. 1 scope definition and are not separately actionable. The quotes are from the Dutch consolidated text; the French text of the decree was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e40","e41"],"note":"Start of the latest part of art. 1 of the royal decree of 4 March 1975 that this record states: the exclusion of seagoing dredging staff, in force on 1 July 2014 (note under art. 1). The rest of the scope is older. The start of the Federal Public Service Employment guidance on the meaning of the listed activities, where the record uses it, is not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14553973-172a-405f-8052-d792e3b71d08

- inputSha256: `857fd8cb8b21ede99a9c7b66e75f07c4f3ea0356cfa73a6c459d1dd2f795b438`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-cab724112ff4b9f6383dffd9 (cited), fps-employment-posting-sheet-pc124-en/p-83469488be2b25600f816b6d (cited), fps-employment-posting-sheet-pc124-en/p-e7938eb38a77ff5f013eb9bb (cited), fps-employment-posting-sheet-pc124-en/p-488c9c3e03044cb89f1f7696 (cited), fps-employment-posting-sheet-pc124-en/p-fa0ae5e057a41a664a2e8692 (context), fps-employment-posting-sheet-pc124-fr/p-b798d609ef5ad0706c7a016a (context), fps-employment-posting-sheet-pc124-fr/p-766ebb8aa0e562f021158495 (cited), fps-employment-posting-sheet-pc124-fr/p-5e0c15cf66661c4311f5db9b (context), fps-employment-posting-sheet-pc124-fr/p-fe71915d468abef04d5e1ad3 (cited), fps-employment-posting-sheet-pc124-fr/p-fbc44469b802fc3a17badf7e (context), fps-employment-posting-sheet-pc124-en/p-ecc7e450623b7d10139719e8 (context), fps-employment-posting-sheet-pc124-en/p-013b6b182cb3b2109b2955d9 (cited), fps-employment-posting-sheet-pc124-en/p-29f947f3d4087f1f112dc06d (context), fps-employment-posting-sheet-pc124-en/p-4a80187879340e4f37f259bb (cited), fps-employment-posting-sheet-pc124-en/p-b134840a047fbe35e48ac8ac (cited), fps-employment-posting-sheet-pc124-en/p-6e51a45a0940e34c0a9c2c08 (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14553973-172a-405f-8052-d792e3b71d08","kind":"reference","title":"Fidelity stamps not received: contact union or OPOC; complain to the employer and Social Law Inspection; after six months petition the welfare fund for a litigation document; on bankruptcy claim within 45 days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83469488be2b25600f816b6d","quote":"Art. 15. If the worker has not received the document by the date stated in Article 14, he/she must"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e7938eb38a77ff5f013eb9bb","quote":"Art. 16. If the non-receipt of the document is due to the failure of the employer, the worker requests"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e7938eb38a77ff5f013eb9bb","quote":"document six months after the date stated in Article 14, he/she must file a petition with the ‘Welfare"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e7938eb38a77ff5f013eb9bb","quote":"called ‘litigation document’ which corresponds to the value of the stamp he/she"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-488c9c3e03044cb89f1f7696","quote":"Art. 17. If the non-receipt of the document is due to the bankruptcy of the employer, the worker files"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-488c9c3e03044cb89f1f7696","quote":"his claim for stamps directly with the ‘Welfare fund for construction workers’ within 45 days after the"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-766ebb8aa0e562f021158495","quote":"Art.15. Si l'ouvrier n'a pas reçu son document à la date indiquée à l'article 14, il contacte au plus vite"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-fe71915d468abef04d5e1ad3","quote":"construction dans les 45 jours à dater du jugement déclaratif de la faillite."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-013b6b182cb3b2109b2955d9","quote":"The amount of the stamps delivered in accordance with Article 17 will be paid no later than one year"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-cab724112ff4b9f6383dffd9","quote":"workers concerned at the latest by the date mentioned in the previous article."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4a80187879340e4f37f259bb","quote":"document mentioned in Article 10, paragraph 1 and sends it to the worker at the latest by 31 October\nfollowing the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps\nare concerned."},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b134840a047fbe35e48ac8ac","quote":"Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."}],"actor":{"text":"A PC 124 worker who has not received the fidelity stamp document.","evidenceIds":["e1","e7"]},"action":{"text":"Must contact the union or OPOC/PDOK as soon as possible; if the employer is at fault, ask the employer to correct it and otherwise complain to the Social Law Inspection; if still not received six months after the article 14 date (for fidelity stamps: six months after 31 October following the end of the year of service), petition the welfare fund, which issues a \"litigation document\" worth the stamp if the claim is well founded.","evidenceIds":["e1","e2","e3","e4","e7","e10","e11"]},"exceptions":[{"text":"If non-receipt is due to the employer's bankruptcy, the worker files the claim directly with the welfare fund within 45 days after the bankruptcy judgment; the amount is paid no later than one year after the bankruptcy adjudication.","evidenceIds":["e5","e6","e8","e9"]}],"timing":[{"text":"Six months after the article 14 date; article 14 refers to the date of article 13, which for fidelity stamps is 31 October following the end of the year of service (1 July to 30 June). In case of bankruptcy: 45 days after the bankruptcy judgment.","evidenceIds":["e3","e6","e8","e10","e11","e12"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-013b6b182cb3b2109b2955d9.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","FR p-5e0c15cf66661c4311f5db9b (art. 16) and EN p-013b6b182cb3b2109b2955d9 (art. 23) are context outside the packages. A worker-facing procedure; relevant for payroll only as information.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e13"],"note":"Start set by art. 26 of the agreement of 12 September 2013 (117345/CO/124), whose arts. 10 to 17 and 23 hold this procedure. The new rules on issuing and sending the stamp documents apply to every issue from that date, also for earlier years of service. The archived amendment of 14 February 2019 changes only art. 1. The posting sheet that the record quotes is guidance and has no start date of its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce

- inputSha256: `f6b1f60f45c833034a0e7f56ed1927a3b4cceb6533cc6c93f46e804e99368fda`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b5ba5eeb681e0dfd6db0b8ed (context), fps-employment-posting-sheet-pc124-en/p-17a0e00e2a07c11c2ffd4aa1 (cited), fps-employment-posting-sheet-pc124-en/p-fe51fc7a0168ae2eeca6b039 (cited), fps-employment-posting-sheet-pc124-en/p-be2ae0162b9b289cfe4a7154 (cited), fps-employment-posting-sheet-pc124-fr/p-bd602421f64c118b4668de02 (context), fps-employment-posting-sheet-pc124-fr/p-dbf3cc9ba37838441066c7d4 (cited), fps-employment-posting-sheet-pc124-fr/p-c8f623f83f1d5245a06805c7 (cited), fps-employment-posting-sheet-pc124-fr/p-0cd4f8345d5219d98c80b822 (context), fps-employment-posting-sheet-pc124-en/p-8652a895785e61eacc4b944c (context), pc124-cao-2009-05-14-seniority-bonus/p-65492bb022086b11994603a1 (cited), pc124-cao-2009-05-14-seniority-bonus/p-5fe4f31df8c59cdd3d586dea (context), pc124-cao-2009-05-14-seniority-bonus/p-23f290a7dfdcd896193d8dae (cited), pc124-cao-2009-05-14-seniority-bonus/p-8cf5419b2a4a576b619f69dc (cited), pc124-cao-2009-05-14-seniority-bonus/p-e66941a02872e23117b53828 (cited), pc124-cao-2009-05-14-seniority-bonus/p-30d88404ec1b8f2d002a1faa (cited), pc124-cao-2009-05-14-seniority-bonus/p-8e86ee5cb1c629bb58a47c23 (cited), pc124-cao-2009-05-14-seniority-bonus/p-d7ca0d1a511dd2581bb6583d (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-4e4723f304745cdb63c1b5b6 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-8c0080f7e38e2009273a5b8e (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-d6b4668561f7394a4a660ae8 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-cf710d441e444ff40c8f27d2 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-df33359e71a8302b3ffa7051 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-0ede01a00cdd76b42b4dc58f (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-b52d1f29ace498d874086b87 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-8fb2f6bc016743cc5ebdebc9 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-7668d6bb12729e12bd0883ad (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-0b59ab5e154cf147d108ec0d (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-d513229099e749bcbff60d59 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce","kind":"financial","title":"PC 124 seniority bonus: gross single premium of EUR 500 at 25 years and EUR 700 at 35 years of uninterrupted seniority, paid on the day reached or the next pay day","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"Art. 2. The blue-collar worker who, as of 1st July 2009, has achieved an uninterrupted period of 25"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"years of seniority in the same company shall be entitled to a gross single premium of EUR 500."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"For this purpose, the blue-collar worker must have worked at least one day during the period of one"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fe51fc7a0168ae2eeca6b039","quote":"Art. 3. Without prejudice to Article 2, the blue-collar worker achieving, from 1st July 2009 on, an"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dbf3cc9ba37838441066c7d4","quote":"même entreprise, a droit à une prime unique brute de 500 EUR."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c8f623f83f1d5245a06805c7","quote":"ininterrompue de 35 ans dans la même entreprise, a droit à une prime unique brute de 700 EUR."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-be2ae0162b9b289cfe4a7154","quote":"Art. 4. The present collective labour agreement is of a suppletive nature."},{"id":"e9","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-65492bb022086b11994603a1","quote":"CAO van 14mei 2009 CCTdu14mei2009"},{"id":"e10","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"malige brutopremie van 500 €. unique brute de 500 €."},{"id":"e11","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"L'ouvrier doit à cet effet avoir travaillé au moins un"},{"id":"e12","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"tard, lors du prochain jour de paie."},{"id":"e13","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-8cf5419b2a4a576b619f69dc","quote":"a droit à une prime unique brute de 700 €."},{"id":"e14","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-e66941a02872e23117b53828","quote":"vail a un caractère supplétif."},{"id":"e15","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-30d88404ec1b8f2d002a1faa","quote":"ne peuvent pas prétendre à la différence entre le"},{"id":"e16","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-8e86ee5cb1c629bb58a47c23","quote":"prétendre à la différence entre le montant tel que"},{"id":"e17","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-d7ca0d1a511dd2581bb6583d","quote":"treedt in werking op 1 juli 2009 en vervangt de CAO"},{"id":"e18","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e19","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 14 mei 2009,"},{"id":"e20","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-cf710d441e444ff40c8f27d2","quote":"93291/CO/124)"},{"id":"e22","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-b52d1f29ace498d874086b87","quote":"1 juli 2009 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e23","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-7668d6bb12729e12bd0883ad","quote":"recht op een éénmalige brutopremie van 500 EUR."},{"id":"e24","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-0b59ab5e154cf147d108ec0d","quote":"ming bereikt, recht op een éénmalige brutopremie van 700 EUR;"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of a PC 124 manual worker reaching 25 or 35 years of uninterrupted seniority in the same company from 1 July 2009.","evidenceIds":["e1","e5"]},"action":{"text":"Must pay a gross single premium of EUR 500 (25 years) and EUR 700 (35 years, without prejudice to the 25-year premium).","evidenceIds":["e2","e5","e6","e7","e10","e13"]},"conditions":[{"text":"The worker must have worked at least one day in the year before the day the seniority is reached.","evidenceIds":["e3","e11"]},{"text":"The agreement (art. 4) and the sheet state that the CLA is suppletive; neither explains what that means for companies with their own scheme.","evidenceIds":["e8","e14"]}],"exceptions":[{"text":"Transitional (agreement arts. 5 and 6): workers who already received the seniority bonus for 25 years under the agreements of 2 June 2005 and 21 June 2007, or for 35 years under the agreement of 21 June 2007, or any equivalent advantage, cannot claim the difference between that amount and the amount of art. 2 or art. 3.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Payable on the day the seniority is acquired or at the latest on the next pay day.","evidenceIds":["e4","e12"]},{"text":"The agreement is dated 14 May 2009 (93291/CO/124); it enters into force on 1 July 2009 and replaces the agreement of 21 June 2007 on the seniority bonus.","evidenceIds":["e9","e17"]},{"text":"Binding force: agreement 93291/CO/124 was made generally binding by the royal decree of 28 April 2010 (Gazette of 16 June 2010), which dates the agreement 14 May 2009 and reproduces it as annex with the amounts of EUR 500 and EUR 700. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2009, less than a year before 16 June 2010, so it binds all PC 124 employers and workers from 1 July 2009.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"EUR 500 gross at 25 years; EUR 700 gross at 35 years.","evidenceIds":["e2","e6","e7","e10","e13"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-be2ae0162b9b289cfe4a7154.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 14 May 2009 (93291), in effect from 1 July 2009. The French sheet dates the CLA '19 mai 2009'; that is an error on the sheet, the agreement itself is dated 14 May 2009 in both languages. The agreement and the sheet call the CLA suppletive (art. 4, EN context passage p-be2ae0162b9b289cfe4a7154); what that means for companies with their own scheme is not explained. FR passages p-dbf3cc9ba37838441066c7d4 and p-c8f623f83f1d5245a06805c7 are the assigned parallels.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: the deposited text of agreement 93291/CO/124 (pc124-cao-2009-05-14-seniority-bonus, Dutch and French in two columns) is now archived. It settles the date (14 May 2009, not 19 May) and confirms EUR 500 at 25 years, EUR 700 at 35 years, the one-day-worked condition, the payment moment, the suppletive character and the start on 1 July 2009; the transitional arts. 5 and 6 were added as an exception. Still open: the royal decree declaring it binding (28 April 2010, Gazette 16 June 2010, according to the FOD WASO search) is not in the copy and was not read; later agreements amending or replacing 93291 were not searched for, so the amounts are those of 2009.","Update 2026-12-09: the royal decree of 28 April 2010 is now archived as pc124-seniority-bonus-cao-binding-2010-04-28 (Gazette of 16 June 2010, Dutch and French in two columns) and was read. It settles the point left open on 8 December: agreement 93291 is generally binding from 1 July 2009; the decree itself dates the agreement 14 May 2009, which confirms that '19 mai' on the French sheet is an error; the Gazette annex has the same amounts, the one-day-worked condition and art. 4 (suppletive). The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: later agreements amending or replacing 93291 were not searched for, so the amounts are those of 2009; what 'suppletive' means for companies with their own scheme is still not explained.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-01","evidenceIds":["e22","e17","e25","e26"],"note":"PC 124 agreement of 14 May 2009 (93291) is in force on 1 July 2009; the royal decree of 28 April 2010 makes it generally binding from that date (Act of 5 December 1968, art. 32)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c6e3d64-05e7-47b7-a494-1af97f74784c

- inputSha256: `ab720e9d7d3562fd163c980f811c028c850568fd43b6ba843c7e7111a30b71d4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (cited), fps-employment-posting-sheet-pc124-en/p-ae0ba3728bb8fcf49808664c (cited), fps-employment-posting-sheet-pc124-en/p-a6f4b942733390d437ec934c (context), fps-employment-posting-sheet-pc124-fr/p-36105d66673461f938e279f8 (context), fps-employment-posting-sheet-pc124-fr/p-cfd84dab69d816a1898a07fc (cited), fps-employment-posting-sheet-pc124-fr/p-48e27f37cbe03af5d42046f5 (context), pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c6e3d64-05e7-47b7-a494-1af97f74784c","kind":"financial","title":"PC 124 driver allowance: a worker driving colleagues outside working hours in an employer vehicle gets EUR 0.1579/km from the first km for the whole journey, in effect since 1 May 2020; drivers who do not drive staff get the passenger rate unless they meet the § 4 conditions for driving alone","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7ebbe87a3f17046b8c70091a","quote":"§5. By way of derogation from §3 and §4, a manual worker who drives staff to and from the place of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7ebbe87a3f17046b8c70091a","quote":"allowance as lump-sum compensation. That allowance is equal to EUR 0,1579 per kilometre actually"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7ebbe87a3f17046b8c70091a","quote":"A driver who, at the employer's request, drives staff to the workplace and/or back with an employer's"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ae0ba3728bb8fcf49808664c","quote":"§6. Drivers who do not drive staff and who do not meet the conditions set out in §4, receive the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cfd84dab69d816a1898a07fc","quote":"réellement parcouru dès le premier kilomètre. Les défraiements de frais existants, au moins"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"à € 0,1579 par kilomètre réellement parcouru dès"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"portée au minimum à 0,1579 euro."},{"id":"e11","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e12","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the\nrequest of the employer, travel to the place of work alone in a commercial vehicle and for whom\ncollective transport is not possible, are fixed as follows:"}],"actor":{"text":"Employer whose PC 124 manual worker drives staff to and from the workplace outside working hours in an employer-provided vehicle.","evidenceIds":["e1"]},"action":{"text":"Must pay the driver a lump-sum mobility allowance of EUR 0.1579 per kilometre actually driven from the first kilometre, for the entire journey including legs driven alone; existing at least equivalent compensation continues.","evidenceIds":["e1","e2","e4","e6","e8"]},"exceptions":[{"text":"Drivers who do not drive staff and do not meet the § 4 conditions receive the passenger allowance of § 3. The § 4 conditions: the worker travels alone to the place of work in a commercial vehicle at the employer's request and collective transport is not possible; the separate § 4 amounts then apply (recorded in lk-856f12eb-9588-4e49-8f52-cd65598edd15).","evidenceIds":["e5","e13"]}],"timing":[{"text":"EUR 0.1579 applies from 1 May 2020: art. 12 § 4 of CLA 156421 gives art. 5 § 5 effect only when the royal decree raising the mobility-allowance ceiling of the royal decree of 28 November 1969 to at least EUR 0.1579 enters into force; the royal decree of 26 March 2020 replaced EUR 0.1316 by EUR 0.1579 in that ceiling and entered into force on 1 May 2020. Until then the driver allowance was EUR 0.1316 per km.","evidenceIds":["e9","e10","e11","e12"]}],"quantities":[{"text":"EUR 0.1579 per km.","evidenceIds":["e2","e8"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-ae0ba3728bb8fcf49808664c.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Travel CLA of 30 September 2019 (156421), amended by CLA of 26 June 2023 (181686) and by CLA of 5 February 2026 (198496, binding force requested), as summarised on the sheet. The register entry REG-f8914123 records readings of the underlying travel agreements; compare this summary with them.","EN p-ae0ba3728bb8fcf49808664c (§6) is context outside the packages. A \"two drivers\" rule is an organisational requirement; how travel time is measured is not specified here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the two-driver rule was removed from the conditions. In art. 5 § 5 of CLA 156421 it is a separate organisational sentence, and the allowance does not depend on it; it is recorded in lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778. Its evidence is kept here verbatim: former e3, fps-employment-posting-sheet-pc124-en p-7ebbe87a3f17046b8c70091a: \"If the travel time per trip exceeds 2 hours, there must be two drivers.\"; former e7, fps-employment-posting-sheet-pc124-fr p-cfd84dab69d816a1898a07fc: \"Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y avoir deux chauffeurs.\". The deposited CLA 156421 (pc124-cao-2019-09-30-travel, art. 5 § 5, p-ad7d129ea825d1542ad3d7ff) is now cited for the amount, and the start date is added from art. 12 § 4 (p-3c723f2d0ab71b83977b92d4) and the archived royal decree of 26 March 2020 (mobility-allowance-ceiling-royal-decree-2020-03-26, art. 1 and the recorded entry into force of 1 May 2020). The earlier EUR 0.1316 rule is recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b. The later raising of the ceiling by the royal decree of 18 May 2024 does not change the CLA amount; the amending CLAs 181686 (2023, arts. 3 to 5) and 198496 (2026, arts. 3 to 5) change other provisions (art. 1, art. 5 § 4, art. 6 and art. 10), not art. 5 § 5."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e9","e10","e11","e12"],"note":"Art. 12, § 4 of the travel agreement of 30 September 2019 (156421) gives the amount of EUR 0.1579 in art. 5, § 5 effect only when the royal decree raising the allowance ceiling enters into force; the royal decree of 26 March 2020 did so on 1 May 2020. Before that date the amount was EUR 0.1316. The archived amendments of 26 June 2023 and 5 February 2026 do not change art. 5, § 5 or § 6; the first changes only the amounts in the table of § 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-80abac44-1556-497d-8a44-b0268160292a

- inputSha256: `244dd592830c5d506b7a331e8baaa2f9cf7d1f915ed05c3bc8e912a0eefbb14b`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5dea6e057fdb7de714848e5 (cited), fps-employment-posting-sheet-pc124-en/p-05aefb71ec58ed02c94b975c (context), fps-employment-posting-sheet-pc124-fr/p-dd61114ab1988eb647552089 (cited), fps-employment-posting-sheet-pc124-fr/p-c1449039ae2819a1b117a7c8 (cited), fps-employment-posting-sheet-pc124-fr/p-42bfffb6c627a48ed5c92ca3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80abac44-1556-497d-8a44-b0268160292a","kind":"reference","title":"PC 124 posting sheet: listed wages and conditions are minimums; a joint-committee CLA binds member employers from its entry into force and, for its individual clauses, all other employers in the committee's remit from 15 days after its Gazette notice (Act of 5 December 1968, arts. 19, 25, 26); the sheet applies them to posted workers once the CLA is declared generally binding (the decree takes effect from the CLA's entry into force, never more than one year before the decree's publication)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"This information sheet lists the wages and other terms of employment as concluded by collective labour"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"These wages and other provisions also apply to posted workers, when this CLA has been declared"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"Royal Decree in the Belgian Official Gazette, with retroactive effect (up to a maximum of one year before"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"Ces salaires et autres dispositions s'appliquent également aux travailleurs détachés, lorsque cette"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"vigueur 10 jours après la publication de l'arrêté royal au Moniteur belge, avec effet rétroactif (jusqu'à"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"Cette fiche est régulièrement mise à jour. Il est recommandé aux travailleurs détachés et à leurs"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c1449039ae2819a1b117a7c8","quote":"Concertation sociale ne peut pas être rendu responsable pour d'éventuelles imperfections."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e16","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e17","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Employers of workers employed in Belgium in joint committee 124, including foreign employers posting workers to Belgium.","evidenceIds":["e1","e2","e4"]},"action":{"text":"According to the sheet, employers must pay at least the wages and apply the terms of employment fixed by the committee's CLAs to workers employed in Belgium, according to the position performed, and for posted workers these apply when the CLA has been declared generally binding by royal decree. Under the Act of 5 December 1968: a CLA concluded in the joint committee binds of itself the signatory organisations and the employers that are their members or signed it (art. 19); its clauses on individual relations between employer and worker also bind all other employers and workers within the joint committee's remit and the agreement's scope (art. 26), so an employer in the committee's remit that is not a member of a signatory organisation is bound by those clauses without a royal decree; and a CLA declared generally binding binds all employers and workers within the committee's remit and the agreement's scope (art. 31).","evidenceIds":["e1","e2","e4","e10","e11","e12"]},"conditions":[{"text":"Whether and when a CLA was declared binding can be checked in the Gazette or FOD WASO's CLA search; the sheet is updated regularly and posted workers and employers are advised to consult it throughout the posting. FOD WASO disclaims responsibility for possible imperfections in the sheet, so the sheet is a pointer to the CLA and decree, not a substitute for them.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Art. 26: the binding effect on employers and workers other than those of art. 19 does not arise where the individual employment contract contains a written clause contrary to the agreement. Art. 31 on a CLA declared generally binding contains no such reservation.","evidenceIds":["e13","e10"]}],"timing":[{"text":"Act of 5 December 1968: members of signatory organisations and signatory employers are bound from the CLA's entry into force (art. 19); the binding effect of art. 26 on all other employers in the committee's remit applies fifteen days after the notice in the Belgian Official Gazette under art. 25, first paragraph (subject, date, duration, scope and place of filing of the CLA). The notice dates of the PC 124 CLAs summarised in the sheet were not checked and are unknown here.","evidenceIds":["e11","e14","e15"]},{"text":"Art. 32 of the Act of 5 December 1968: the royal decree declaring a CLA generally binding takes effect from the date on which the CLA enters into force, but can never reach back more than one year before the decree's publication.","evidenceIds":["e8","e9"]},{"text":"Guidance wording only (FOD WASO sheet, not law): the sheet says the provisions enter into force 10 days after the royal decree's publication in the Belgian Official Gazette, with retroactive effect of up to one year before publication. Art. 32 of the archived Act contains no 10-day rule; the legal basis of the sheet's 10-day wording was not checked and it is not used as the effective date.","evidenceIds":["e3","e5"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The sheet also states that it meets the information requirements of Directive (EU) 2020/1057 for posting of road-transport drivers; that claim was not examined. The table of contents of the French version (passage p-42bfffb6c627a48ed5c92ca3) is navigation only and was not turned into claims.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-10: timing and title restated from art. 32 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-0bdd4ed71d11f396d4bbc92d); the sheet's '10 days after publication' wording is kept only as attributed guidance (AUTHORITY, GUIDANCE_AS_LAW).","LR5 improvement 2026-12-10: the sheet's disclaimer is a statement about the source's reliability, not an exception to the employer's obligation; moved from exceptions to the condition on consulting the sheet, and exceptions are now empty.","LR5 improvement 2026-12-10: action attributed to the sheet and completed with the binding basis in arts. 19 and 31 of the Act of 5 December 1968 (passages p-384076158ee5caffb9ca3388, p-577d811dd337a771f8867700). The Posting Act's own reference to generally binding CLAs was not re-read here.","LR5 improvement 2026-12-10: two independent reviews found that the record implied a PC 124 employer that is not a member of a signatory organisation is bound only after a declaration of general binding force. Art. 26 of the Act of 5 December 1968 (passage p-a697d61c3b1144682431b98f), with the art. 25 notice (p-7e368a41bca44b22b1a24544), was added to title, action, exceptions and timing. Not determined here: which clauses of each PC 124 CLA are clauses on individual relations in the sense of art. 26, whether art. 26 reaches an employer established abroad that posts workers (the sheet ties posted workers to general binding force; the Posting Act was not re-read), and how a written contrary clause relates to a generally binding CLA beyond the wording of arts. 26 and 31.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e16","e17","e18"],"note":"Latest start among the parts: the posted-worker statement rests in law on art. 5 of the Posting Act of 5 March 2002, whose present text starts on 30 July 2020 (Justel marker 1; marker 2 of 11 July 2022 concerns drivers in road transport only). Arts. 19, 25, 26, 31 and 32 of the Act of 5 December 1968 carry no later marker in the quoted parts and apply since 15 July 1969. The FOD WASO sheet is guidance; its last change, 13 October 2026, is not a rule start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c17c6ec-6ecd-452f-be3b-7c299b071967

- inputSha256: `13cd240ce1ebe1629487780dbdd180d896c74c047120ad8ea5095fff2f00732d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (context), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (cited), fps-employment-posting-sheet-pc124-en/p-3a6513328c3023e00887e720 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-318f15c2c591bb2944aeaac9 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-95cd9b9b689649b799717308 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b10caa8321cf65c9dc05d677 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-c6c651850356167400f464b5 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f7faffa0818c72c16c5b05ed (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-0178bdc94528152dbf02c0da (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-3ec6d27e945fa42b04d9c14e (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-2aaae3f22063c3e25ab8f03e (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-54423ad7d0d7bd67227941da (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8c17c6ec-6ecd-452f-be3b-7c299b071967","kind":"definition","title":"PC 124 category IA: above-average category I workers, diploma starters and recruits after IBO/FPI/PFI/IBU training; category II wage after 6 months and category IIA within 24 months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• the blue collar workers who begin their working life and who have obtained a construction"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"diploma at the end of their full time education. After 6 months their wage amounts minimum"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"to that of the category II. Within a period of maximum 24 months from the recruitment, they"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• The blue collar workers recruited after completion of an \"individuele beroepsopleiding\""},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"After six months their wage amounts minimum to that of the category II. Within a maximum period of"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"employer, the period of 24 months can be reduced."},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-95cd9b9b689649b799717308","quote":"22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-95cd9b9b689649b799717308","quote":"9 januari 2020, gesloten in het Paritair Comité voor het bouwbe-"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-c6c651850356167400f464b5","quote":"BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-0178bdc94528152dbf02c0da","quote":"3 maart 2020 onder het nummer 157427/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-f966896ab3450af27f52254d","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le\n1 september 2019."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-ba8afcf862e55dadc8dc80f5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-ba8afcf862e55dadc8dc80f5","quote":"33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e22","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e23","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"(PFI via FOREM). Na 6 maanden"},{"id":"e24","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e25","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."}],"actor":{"text":"Employer of a PC 124 manual worker in category IA.","evidenceIds":["e1"]},"action":{"text":"Category IA covers category I workers with more than average ability in the employer's opinion, starters with a construction diploma from full-time education, and workers recruited after an individual vocational training (IBO via VDAB, FPI via Bruxelles Formation, PFI via FOREM, IBU via ADG).","evidenceIds":["e1","e2","e5"]},"timing":[{"text":"Diploma starters and recruits after these trainings earn at least the category II wage after 6 months and move to category IIA within at most 24 months of recruitment with the same employer; the employer may shorten the 24 months.","evidenceIds":["e3","e4","e6","e7"]},{"text":"Art. 5 of agreement 123570/CO/124 (generally binding by the royal decree of 10 April 2015, from 1 July 2014) has the rule for diploma starters; its last indent, on workers recruited after an individual vocational training (IBO, FPIe, PFI, IBU), reads as replaced by art. 3 of agreement 157427/CO/124 of 9 January 2020, in force from 1 September 2019. That agreement was made generally binding by the royal decree of 22 June 2020 (Gazette of 3 August 2020). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 September 2019 is less than a year before 3 August 2020, so the replaced indent binds generally from 1 September 2019.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"History of the indent: it was first added to art. 5 by art. 3 of agreement 155214/CO/124 of 30 September 2019 (workers recruited after an IBO via VDAB, FPIe via Bruxelles Formation or PFI via FOREM, without IBU), in force from 1 September 2019 and made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020); under art. 32 of the Act of 5 December 1968 that binding force runs from 1 September 2019, less than a year before publication. Agreement 157427 then replaced the indent from the same date and added IBU via ADG.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Art. 5 was amended by CLAs 155214 and 157427 according to the sheet; check the current consolidated text.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decrees binding agreement 123570 (10 April 2015, pc124-worker-categories-cao-binding-2015-04-10) and the amending agreement 157427 (22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) are now archived and were read. They settle what the sheet only asserted: art. 5 gives diploma starters at least the category II wage after 6 months and category IIA within at most 24 months from recruitment with the same employer (the employer may shorten the 24 months), and art. 3 of 157427 gives the same rule to workers recruited after an IBO (VDAB), FPIe (Bruxelles Formation; the sheet says FPI), PFI (FOREM) or IBU (ADG), in force 1 September 2019 and generally binding from that date. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: the amendment of 30 September 2019 (155214), which first added this indent, and its binding decree (6 March 2020 according to the sheet) were not read here; amendments after 2022 were not searched for.","Update 2026-12-10: the royal decree of 6 March 2020 binding agreement 155214 is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, annex in Dutch and French) and was read. It settles the point left open on 9 December: art. 3 of 155214 added the indent on workers recruited after an IBO (VDAB), FPIe (Bruxelles Formation) or PFI (FOREM), with the category II wage after 6 months and category IIA within at most 24 months (same employer, shortening at the employer's discretion), in force 1 September 2019 and generally binding from that date; IBU (ADG) came only with 157427, which replaced the indent from the same date. A timing entry was added. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-b8ff7699fdc5c328b72e33e7) reads as here and also spells the Brussels route 'FPle'. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e12","e13","e25"],"note":"Start of the present last indent of art. 5 of agreement 123570/CO/124 (recruits after IBO, FPIe, PFI or IBU training), set by art. 4 of agreement 157427/CO/124 of 9 January 2020, which works back to 1 September 2019. The rules for the other workers of category IA apply since 1 July 2014. The archived amendment of 20 January 2022 changes only art. 6 and adds art. 11bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1

- inputSha256: `e2535e4d245ba7bd386487c4bcc6c3d3fdab8981a98417164f66e12f4b3243e8`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (cited), fps-employment-posting-sheet-pc124-fr/p-de44c6505a121e51502e2df0 (context), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (context), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (cited), unified-status-act-2013-12-26/p-cd367900023ca5b5fe4ebe1e (context), unified-status-act-2013-12-26/p-654313e464857f4a8a2e7f26 (context), unified-status-act-2013-12-26/p-bd45ff9525870db90fe97418 (cited), unified-status-act-2013-12-26/p-310075acd72bd755dcf9c7f6 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-946f52437c3b8bf22358db00 (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-ed895d3aa7c10f178f560e68 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-93f3b199ebb686bcf71e5522 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-c0d8cfbdc1b366bdf15f091f (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-bd9f5cb22e259ab03adecdc3 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-3fd745d2b4413e5fd7d7829b (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-d63419f2cb3a498264218d84 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-2e175a955f8d08087c488039 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-8fc179b92b0f2ce768c008cd (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-db978f72ddc1ffc78d53e1f1 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-1ed05876ecd27c77b29ae978 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-b1795aef548165053468b9ae (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-23a7bc427457fe23d6738c9b (cited), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (cited), fps-employment-posting-sheet-pc124-nl/p-214dfc248a27a1d65d432142 (context), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (context), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (cited), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), collective-agreements-act-1968/p-8b75a0431d13a6a55096730e (context), collective-agreements-act-1968/p-bc10252bc45e4d02fd929953 (cited), collective-agreements-act-1968/p-ddafc1f45f920c9184e1b48c (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1","kind":"obligation","title":"PC 124 (agreement 85650 of 13 September 2007): seniority under earlier fixed-term or replacement contracts with the same employer counts for the wage scale and, in the agreement's text, the notice period (for notices from 1 January 2014 the statutory notice rules of arts. 37/2-37/4 of the Employment Contracts Act govern; effect of the agreement on notice unknown); no new probationary period after such contracts of at least 6 months for the same job (only for contracts begun before 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"No new probationary period can be agreed upon if, after several fixed-term or replacement contracts"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 November 2007 for an indefinite period."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a870c1b45e7d3a0799c769cc","quote":"Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen."},{"id":"e8","sourceId":"unified-status-act-2013-12-26","passageId":"p-bd45ff9525870db90fe97418","quote":"Art. 28. Artikel 48 van dezelfde wet wordt opgeheven."},{"id":"e9","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e10","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-ed895d3aa7c10f178f560e68","quote":"van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers"},{"id":"e11","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-93f3b199ebb686bcf71e5522","quote":"Artikel 2. De anciënniteit van een arbeider die bij Article 2. L'ancienneté d'un ouvrier qui, à l'issue\neenzelfde werkgever, na afloop van een contract d'un contrat à durée déterminée ou d'un contrat de\nvan bepaalde duur of een vervangingsovereen- remplacement, est engagé chez le même\nkomst wordt aangeworven met een contract van employeur dans le cadre d'un contrat à durée\nonbepaalde duur, wordt mee in rekening genomen indéterminée, est prise en considération pour la\nvoor de vaststelling van het loonbarema en van de fixation du barème salarial et du délai de préavis.\nopzeggingstermijn."},{"id":"e12","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-c0d8cfbdc1b366bdf15f091f","quote":"Artikel 3. Er kan geen nieuwe proefperiode Article 3. Une nouvelle période d'essai ne peut\nworden overeengekomen indien een arbeider na être convenue, si à l'issue de plusieurs contrats à\nafloop van opeenvolgende contracten van durée déterminée ou de remplacement de 6 mois\nbepaalde duur of vervangingsovereenkomsten van au moins, un ouvrier est engagé pour la même\ntelkens minstens 6 maanden, voor dezelfde functie fonction avec un contrat à durée indéterminée.\nwordt aangeworven in een contract van\nonbepaalde duur."},{"id":"e13","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"treedt in werking op 1 november 2007. travail entre en vigueur le 1 er novembre 2007."},{"id":"e14","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,"},{"id":"e15","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La"},{"id":"e16","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"BELGISCH STAATSBLAD — 03.07.2008"},{"id":"e17","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-2e175a955f8d08087c488039","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf,"},{"id":"e20","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e21","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"1 november 2007."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"wordt mee in rekening genomen voor de vaststelling van het loon-"},{"id":"e25","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"barema en van de opzeggingstermijn."},{"id":"e26","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-db978f72ddc1ffc78d53e1f1","quote":"bepaalde duur of vervangingsovereenkomsten van telkens minstens"},{"id":"e27","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"ze te allen tijde kan worden aangepast aan bepalingen van andere in het"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"wordt mee in rekening genomen voor de vaststelling van het loonbarema."},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair"},{"id":"e32","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven"},{"id":"e34","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker"},{"id":"e36","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e37","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013"},{"id":"e38","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-bc10252bc45e4d02fd929953","quote":"1. strijdig zijn met de dwingende bepalingen van wetten, besluiten en in Belgi"},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e42","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être\naangepast aan bepalingen van andere in het mise en concordance avec les dispositions"}],"actor":{"text":"Employer that hires a PC 124 manual worker on an open-ended contract after fixed-term or replacement contracts with the same employer.","evidenceIds":["e1","e4","e10","e11"]},"action":{"text":"Must take the earlier seniority into account for the wage scale. Art. 2 of the agreement also counts it for the notice period; for a notice given from 1 January 2014 that limb is not a validated current obligation, because the statute fixes the notice periods and the seniority they are based on and a joint-committee agreement cannot deviate from those periods (see the fourth timing entry).","evidenceIds":["e1","e4","e11","e24","e25","e28","e31","e33","e34"]},"conditions":[{"text":"No new probationary period may be agreed if, after several fixed-term or replacement contracts of at least 6 months, the worker is hired for the same job on an open-ended contract (art. 3 of the agreement). The Dutch text of the agreement (also in the Gazette annex) and the Dutch posting sheet are more precise than the French text and the English and French sheets: successive contracts ('opeenvolgende') of at least 6 months each ('telkens minstens 6 maanden').","evidenceIds":["e2","e5","e12","e26","e29"]}],"timing":[{"text":"CLA of 13 September 2007 (85650), in effect from 1 November 2007 for an indefinite period (art. 4 of the agreement); it may at any time be brought into line with other agreements of the joint committee (deposited text and Gazette annex). The deposited text adds that either party may terminate it with six months' notice; the archived Gazette copy is a single page (p. 35501) that ends before any such clause, so it does not show whether the annex contains it too.","evidenceIds":["e3","e13","e14","e15","e27","e42"]},{"text":"Probation after 2013: the Act of 26 December 2013, in force 1 January 2014, repealed art. 48 of the Employment Contracts Act (art. 28) and lets probation clauses in contracts whose performance began before 1 January 2014 keep their effects until they expire, under the rules that applied until 31 December 2013 (art. 71). The ban on a new probationary period in this agreement therefore only has an object for clauses from before 2014.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Binding force: agreement 85650/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 November 2007, less than a year before 3 July 2008, so it binds all PC 124 employers and manual workers from 1 November 2007.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e30"]},{"text":"Notice period from 1 January 2014: art. 37/3 of the Employment Contracts Act (inserted by art. 4 of the Act of 26 December 2013, in force 1 January 2014) provides that no collective agreement concluded in a joint committee may deviate from the notice periods of art. 37/2. Art. 37/4 computes them on the seniority acquired when the notice starts, meaning the period of uninterrupted service with the same undertaking, plus, for notice by the employer, up to one year of earlier work as an agency worker with that employer as user. For contracts that began before 1 January 2014, the employer's notice is the sum of two parts (art. 67 of the Act of 26 December 2013): the first based on uninterrupted service acquired on 31 December 2013 and the statutory, regulatory and conventional rules applying on that date (art. 68), the second based on uninterrupted service from 1 January 2014 and only the statutory or regulatory rules applying when notice is given (art. 69). Clauses of a collective agreement contrary to mandatory statute are void (art. 9 of the Act of 5 December 1968), and mandatory statute ranks above a generally binding agreement (art. 51). On these texts the statutory seniority of art. 37/4 is the default for a notice given from 1 January 2014; whether art. 2 of 85650 can still add earlier, interrupted fixed-term or replacement periods (for the second part, or for a contract begun from 2014) is unknown, as is its effect on the first part under art. 68. Where the earlier contracts followed each other without interruption, the service may already be uninterrupted under art. 37/4; that depends on facts and case law not read here. The wage-scale limb is not affected by these articles.","evidenceIds":["e31","e32","e33","e34","e35","e36","e37","e38","e9","e40","e41","e11","e24","e25"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-a870c1b45e7d3a0799c769cc.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Probation clauses were abolished for contracts starting from 1 January 2014 by the Act of 26 December 2013 (see the update of 9 December 2026 below). FR p-a870c1b45e7d3a0799c769cc is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles the point this proposition left unverified: art. 28 repeals art. 48 of the Employment Contracts Act (marked as repealed from 1 January 2014 in the archived consolidated Act) and art. 41 repeals art. 67; art. 71 keeps only the probation clauses of contracts that started before 1 January 2014; arts. 13 and 18 to 20 replace 'during the probation period' by 'during the first six months' in other articles. What remains of probation in the Act is the first three working days of a student contract (art. 127 as replaced by art. 22) and the rule for temporary agency work (art. 74). So the probation sentence of the 2007 agreement has no practical effect for contracts started from 1 January 2014; the abolition of probation does not affect the seniority sentence (for the notice period see the fourth timing entry). Still open: the wording of art. 48 before its repeal is not in the archive.","Update 2026-12-09 (second): the deposited text of the agreement of 13 September 2007 (pc124-cao-2007-09-13-fixed-term-replacement-contracts, registration 85650/CO/124, one page, Dutch and French in two columns) is now archived and was read in full (arts. 1 to 4). It settles that the sheets render the agreement correctly: art. 1 (employers and manual workers of the joint committee for construction), art. 2 (seniority counted for the wage scale and the notice period when the same employer hires the worker on an open-ended contract after a fixed-term or replacement contract), art. 3 (no new probationary period) and art. 4 (in force 1 November 2007, indefinite period, terminable with six months' notice). One nuance was added to the condition: the Dutch text of art. 3 requires successive contracts of at least 6 months each, where the French text and both sheets say 'several contracts of at least 6 months'. The quotes from the agreement are taken from a two-column extraction, so Dutch and French fragments alternate on each line; read the original PDF. Still open: later amendments or termination of the agreement were not searched.","Update 2026-12-10: the royal decree of 18 May 2008 is now archived as pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 (Gazette of 3 July 2008, edition 4, Dutch and French in two columns) and was read. It settles the point left open on 9 December: agreement 85650 is generally binding, from 1 November 2007 under art. 32 (a timing entry was added); the annex has art. 2 with both the wage scale and the notice period ('van het loonbarema en van de opzeggingstermijn') and art. 3 with 'telkens minstens 6 maanden'. Art. 4 of the annex, like the deposited text, says the agreement may at any time be brought into line with other agreements of the committee. The archived Gazette copy is one page (p. 35501) and ends right after that clause, so it does not show whether the annex also contains the six-month notice for termination of the deposited text; the next page is not archived. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passages p-c3ae467862c992d21a3236fe and p-7887b7561a443442f336a316) is also archived: it follows the Dutch text in art. 3 ('telkens minstens 6 maanden'), but its art. 2 mentions only the wage scale ('loonbarema') and leaves out the notice period, which the English and French sheets and the binding annex include. The date from which it binds generally follows from applying art. 32 to the dates of the agreement and the decree. Still open: the relation of art. 2 to the PC 124 notice-period decrees (pc124-notice-periods-royal-decree-2012-12-10) was not analysed.","LR5 improvement 2026-12-11: currency of the notice-period limb. Arts. 37/3 and 37/4 of the Employment Contracts Act (employment-contracts-act-1978, passages p-1f301fb5cb41c4ecdc16a91e and p-48db36317e5d7756c02bcdec), arts. 67 to 69 of the Act of 26 December 2013 (p-121cac168b882ef0e255ed53, p-685c522352731d4143c80b7f, p-4d493570f69d3307b88bc988) and arts. 9 and 51 of the Act of 5 December 1968 were read and cited (fourth timing entry, unresolved reference). The title and action no longer present the notice-period limb, or the probation limb, as current rules for every contract: the wage-scale limb stands; for notices from 1 January 2014 the statutory seniority of art. 37/4 is the default and the agreement's effect on notice is unknown; the probation limb concerns only contracts begun before 2014. Under D-047877e9 the question whether art. 2 of 85650 can still lengthen a notice may need one open-question register entry with both readings; this improvement did not edit the register. Flie must not compute a notice period from the agreement's seniority without the company administrator's own recorded value, and never as validated compliance.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"unresolvedReferences":[{"type":"CONFLICTS_WITH","citation":"Employment Contracts Act of 3 July 1978, arts. 37/2 to 37/4 (notice periods, no deviation by joint-committee agreement, seniority as uninterrupted service), and arts. 67 to 69 of the Act of 26 December 2013 (notice for contracts begun before 2014)","sourceId":"employment-contracts-act-1978","evidenceIds":["e31","e33","e34","e36","e37","e38"],"note":"No proposition records arts. 37/2 to 37/4 yet. The notice-period limb of art. 2 of agreement 85650 may conflict with them for notices from 1 January 2014; the probation limb is bounded separately by art. 71 of the Act of 26 December 2013."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9","e32","e21"],"note":"Latest start among the parts: the notice rules of the Act of 26 December 2013. Agreement 85650 itself is in force since 1 November 2007. Its probation part has effect only for contracts begun before 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda

- inputSha256: `0829db68b45acac97265d59c1a4f47cd80e19b829f214a626e94cadb4d60efbe`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (context), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (cited), fps-employment-posting-sheet-pc124-en/p-b641a094bbf258fd4fb1f27c (cited), fps-employment-posting-sheet-pc124-en/p-4881192e1ddfe08b6ea02b3c (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (context), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (cited), fps-employment-posting-sheet-pc124-fr/p-8ae13b3f96f9d3f73b50f4b6 (cited), fps-employment-posting-sheet-pc124-fr/p-85356479ee31cc32260bbe37 (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda","kind":"definition","title":"Posting in PC 124 (fidelity stamps CLA art. 1 § 2): fidelity and bad-weather stamps belong to the posting conditions; a \"comparable arrangement\" means a home-country yearly bonus of about one month's pay, not holiday or secondment allowances; bad-weather stamp contributions do not apply to foreign employers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"stamps referred to in this agreement are part of the salary and working conditions to be complied with"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"Christmas bonus or 13th month). Usually this bonus is granted every year and the amount"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"the workers' annual holidays, nor secondment allowances. The provisions of this agreement"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b641a094bbf258fd4fb1f27c","quote":"stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées."},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"L'employeur étranger reste tenu de respecter les"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-8ae13b3f96f9d3f73b50f4b6","quote":"dispositions légales générales belges qui assurent l'octroi d'un salaire journalier garanti de manière\ncomplète en cas d'interruption d'une journée de travail suite à des intempéries."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren."},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :"},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"A foreign employer posting workers to Belgium whose activity falls within joint committee 124.","evidenceIds":["e1","e7"]},"action":{"text":"Must respect the fidelity stamps and bad-weather stamps as part of the wage and working conditions, with reference to article 5 of the Act of 5 March 2002.","evidenceIds":["e1","e7"]},"conditions":[{"text":"A comparable arrangement (which lets an EU-established employer escape the fidelity-stamp contribution, allocation and valuation provisions) means a bonus on top of normal pay required by the home-country rules: end-of-year bonus, Christmas bonus or 13th month, usually yearly and about one month's salary.","evidenceIds":["e2","e3","e4","e8"]}],"exceptions":[{"text":"Allowances for annual holidays and secondment allowances do not count as a comparable arrangement.","evidenceIds":["e5","e9"]},{"text":"The contribution, allocation and valuation provisions for bad-weather stamps do not apply to foreign employers and their temporarily posted workers; the foreign employer remains bound by the general Belgian legal provisions that ensure full guaranteed daily pay when a working day is interrupted by bad weather.","evidenceIds":["e6","e10","e11","e12","e13"]}],"timing":[{"text":"This wording of art. 1 § 2 was inserted by the agreement of 14 February 2019 (151099/CO/124), in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 (Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so it is generally binding from 1 January 2019.","evidenceIds":["e14","e15","e16","e17","e18","e19"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-b641a094bbf258fd4fb1f27c.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet; the binding text of the 2019 amendment is archived as pc124-stamps-cao-binding-2019-06-23. The collecting body of article 6 is OPOC/PDOK.","Related propositions by batch P1-035 on the French section 5 summary: lk-1de2e5d6-d16b-4247-a0f5-96386f64244c (9.12% contribution owed by foreign employers unless exempted) and lk-75e58ef1-3028-45d7-bb64-027aa2724768 (registration with OPOC through Limosa, EU equivalence exemption); those claims are not repeated here.","The archived binding text in force from 1 January 2019 still provides for the bad-weather stamps; amendments after 2019 were not checked.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e14","e16"],"note":"Art. 4 of the agreement of 14 February 2019 (151099/CO/124), whose art. 2 replaces art. 1, § 2 of the agreement of 12 September 2013: in force on 1 January 2019. An earlier wording for foreign employers applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741

- inputSha256: `f6e1dba608f03a8357521ea9b476884adab6897d9932169b734373f567d1b025`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b641a094bbf258fd4fb1f27c (context), fps-employment-posting-sheet-pc124-en/p-4881192e1ddfe08b6ea02b3c (cited), fps-employment-posting-sheet-pc124-en/p-b226cfbdc65b440951ee4527 (context), fps-employment-posting-sheet-pc124-en/p-1f1a3b53cef952a953d6d721 (context), fps-employment-posting-sheet-pc124-en/p-e66c9dddfbcc0d09d85398a8 (cited), fps-employment-posting-sheet-pc124-en/p-7392e5363e176679151c7bd9 (context), fps-employment-posting-sheet-pc124-fr/p-8ae13b3f96f9d3f73b50f4b6 (context), fps-employment-posting-sheet-pc124-fr/p-85356479ee31cc32260bbe37 (cited), fps-employment-posting-sheet-pc124-fr/p-56247a2ebd751fdcb452070c (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (cited), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741","kind":"reference","title":"Comparable-bonus claims of foreign PC 124 employers: OPOC assesses and reports, may ask for information, which the employer must supply, and its finding that the fidelity-stamp provisions do not apply holds only if the Social Law Inspection finds no evidence to the contrary","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"When the foreign employer invokes a similar arrangement, the aforementioned collecting body will"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"will report its findings to the foreign employer. If necessary, the foreign employer will provide the"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"employer, is only valid provided the Inspection unit ‘Control of Social Legislation’ finds no evidence"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e66c9dddfbcc0d09d85398a8","quote":"When a foreign employer mentions a comparable scheme, the above-mentioned collecting body"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-85356479ee31cc32260bbe37","quote":"communique ses constatations à l'employeur étranger. Le cas échéant, l'employeur étranger fournit"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-85356479ee31cc32260bbe37","quote":"Lois Sociales n'émette pas de constatations selon lesquelles cet employeur étranger ne verse malgré"},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever."},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen."},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :"},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"OPOC/PDOK, the collecting body, when a foreign employer invokes an arrangement comparable to fidelity stamps.","evidenceIds":["e1","e4","e7"]},"action":{"text":"Assesses whether the arrangement is comparable and reports its findings to the employer; where appropriate, the employer must supply the necessary additional information at its request.","evidenceIds":["e1","e2","e4","e5","e7","e8"]},"conditions":[{"text":"Being released from the fidelity-stamp provisions requires that the employer is established in an EU Member State and that its workers already receive comparable benefits for the period of work in Belgium (art. 1 § 2; what counts as comparable is recorded in lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda).","evidenceIds":["e10"]}],"exceptions":[{"text":"A finding that the fidelity-stamp contribution, allocation and valuation provisions do not apply to the employer is valid only as long as the Social Law Inspection finds no evidence that the employer does not pay a comparable bonus after all.","evidenceIds":["e3","e6","e9"]}],"timing":[{"text":"Art. 1 § 3 was added by the agreement of 14 February 2019 (151099/CO/124), in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 (Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so it is generally binding from 1 January 2019.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5, rq-c3165186e35fcfe7b0439742daa48c92 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). Art. 1 § 3 on the assessment and the validity of the finding was added by the agreement of 14 February 2019; before that a similar rule stood in art. 1 § 2 of the agreement of 12 September 2013. The collecting body of article 6 is OPOC/PDOK.","Related propositions by batch P1-035 on the French section 5 summary: lk-1de2e5d6-d16b-4247-a0f5-96386f64244c (9.12% contribution owed by foreign employers unless exempted) and lk-75e58ef1-3028-45d7-bb64-027aa2724768 (registration with OPOC through Limosa, EU equivalence exemption); those claims are not repeated here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e14","e12","e15","e16"],"note":"Art. 1, § 3, was added to the PC 124 stamps agreement by the agreement of 14 February 2019, in force on 1 January 2019; the royal decree of 23 June 2019 makes it generally binding from that date (Act of 5 December 1968, art. 32)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb7e2891-6887-4608-8c4d-09d70f2db3af

- inputSha256: `cd155f7474b3553b9929fc01c70f8b254f72b05229de84c1c35f69c9a51f497f`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-1451bf3bdfa57e2783cc87ec (context), fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (cited), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (context), pc124-cao-2014-06-12-worker-categories/p-2ecfcfdbc0f61a3e6a642827 (context), pc124-cao-2014-06-12-worker-categories/p-5949c77240f8785fc55561c2 (cited), pc124-cao-2014-06-12-worker-categories/p-58cee29776f0a9f979466860 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-e32b843d513904262b4b26ab (context), fps-employment-posting-sheet-pc124-nl/p-b8cb2c3db9302475c07b874e (cited), fps-employment-posting-sheet-pc124-nl/p-b1bf62a76edab3db64df4fe8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb7e2891-6887-4608-8c4d-09d70f2db3af","kind":"definition","title":"PC 124 category I: very simple work and starters without a construction diploma; employer evaluates after nine months at the latest and raises to at least category IA if positive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers responsible for the implementation of very simple work, such as cleaning-up the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers who begin their working life without having obtained a construction diploma after"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"framework of an industrial apprenticeship or an alternating work-linked training. For these"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"workers, the employer shall assess and report after nine months, the degree of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"professionalism and increase, in case of positive evaluation, the wage to at least those of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"de werkgever uiterlijk na 9 maanden de graad van"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"triel et l'apprentissage construction. Après 9 mois"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"tout au plus, l'employeur évalue le degré de com-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"het industrieel leerlingenwezen en de elterneren-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"gunstige evaluatie, het loon tot minimaal dat van"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze"}],"actor":{"text":"Employer of a PC 124 manual worker in category I.","evidenceIds":["e1","e2"]},"action":{"text":"Category I covers workers doing very simple work requiring no specialisation (site and hut cleaning, moving equipment and materials) and starters without a construction diploma after full-time education or who successfully followed training under the industrial apprenticeship and the alternating construction training; for these starters the employer must evaluate the degree of professional competence after nine months at the latest and, if the evaluation is positive, raise the wage to at least that of category IA.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e10","e19","e20"]},"timing":[{"text":"Evaluation after nine months at the latest (agreement art. 4: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus'). The English sheet says 'assess and report after nine months'; the agreement has no fixed moment and no duty to report.","evidenceIds":["e4","e6","e7","e8","e19"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Job classification CLA of 12 June 2014 (123570) as amended in 2019, 2020 and 2022 according to the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Change 2026-12-08: no claim changed at that time. The French sheet version of art. 4 (FR p-c32d97e660dd26c6bf353a71) differs from the English sheet text on three points: the evaluation is due 'après 9 mois tout au plus' (after nine months at most, a latest date and not a fixed moment); it says the employer 'évalue' and has no equivalent of 'and report'; and the second training route is 'l'apprentissage industriel et l'apprentissage construction' where the English says 'industrial apprenticeship or an alternating work-linked training'.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 4 agrees with the French sheet on all three points, in Dutch and French: nine months is a latest date, the employer evaluates (no 'report'), and the training route is the industrial apprenticeship and the alternating construction training ('alternerende bouwopleiding', 'apprentissage construction'). The claim and title were corrected; the English sheet wording is kept only as the sheet's reading. This is the 2014 text; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update; the binding royal decree is archived separately (see the update of 9 December).","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Art. 4 (category I) is unchanged by the 2019, 2020 and 2022 amendments; no claim changed. The binding royal decrees are archived separately (see the update of 9 December).","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. Agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 4 (evaluation after nine months at the latest: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus') as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. The royal decree of 6 March 2020 (Gazette of 13 May 2020) binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214; its art. 3 only adds an indent to art. 5 (category IA) and does not touch art. 4. Amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-b8cb2c3db9302475c07b874e) is now archived and was read. It reads as the agreement and the French sheet on the three points noted on 8 December: 'uiterlijk na 9 maanden' (a latest date), the employer 'evalueert' (no duty to report) and 'het industrieel leerlingenwezen en de alternerende bouwopleiding'; the English sheet is the only version that differs.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e6","e15"],"note":"Start set by art. 15 of the agreement of 12 June 2014 on worker categories (123570/CO/124), whose art. 4 holds this rule. The archived amendments of 2019, 2020 and 2022 change only arts. 5 and 6 and add art. 11bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc

- inputSha256: `8fbd98f0815de85fe7f4fb72b98679290da4376cccc6ccc08a9d39ef64b3b409`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-d57489d508777f0bd7cf10da (cited), fps-employment-posting-sheet-pc124-en/p-e1f19cd2e0497565a492c4a5 (cited), fps-employment-posting-sheet-pc124-en/p-99aa273b1a89e44f0c314ec5 (cited), fps-employment-posting-sheet-pc124-en/p-a22e291fe102061e9a39a9ff (context), fps-employment-posting-sheet-pc124-fr/p-0b7a79fb6ceded0e8c9fe24b (cited), fps-employment-posting-sheet-pc124-fr/p-94d2bec4d8514b1d49e75857 (cited), fps-employment-posting-sheet-pc124-fr/p-00a52256106da38214c276ef (context), fps-employment-posting-sheet-pc124-fr/p-3385c1e6d37875ec69a7f3c9 (context), fps-employment-posting-sheet-pc124-en/p-fd8cee00b6c142f32a77c5c7 (context), fps-employment-posting-sheet-pc124-en/p-a6f4b942733390d437ec934c (context), fps-employment-posting-sheet-pc124-en/p-0acba0b2675f2f3d92ec3fa7 (cited), fps-employment-posting-sheet-pc124-en/p-08b772c65195b9ece2fdfcf2 (cited), fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (cited), fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (cited), fps-employment-posting-sheet-pc124-en/p-b32d54becb6ec94b15037052 (cited), fps-employment-posting-sheet-pc124-en/p-534c6f8dde347c1aa9361eed (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc","kind":"obligation","title":"PC 124 home-work travel: workers travel by own means unless the employer provides a vehicle; employer pays rail-based travel reimbursement plus, from 10 km actually travelled per day, a mobility allowance (also with an employer vehicle); bicycle allowance instead for cyclists","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e1f19cd2e0497565a492c4a5","quote":"Art. 2. § 1. Workers must travel between their home and the head office or workplace by their own"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"§ 2. The employer is obliged to contribute to the costs incurred by the manual worker. Such"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"allowance, which the manual worker also receives when they travel with a vehicle provided by the"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"A worker who travels by bicycle shall receive a bicycle travel allowance instead of reimbursement of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"Where the employer makes a vehicle available for travel, workers shall be reimbursed travel expenses"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"level from which and to which the worker may use the vehicle provided by the employer."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-94d2bec4d8514b1d49e75857","quote":"§ 2. L'employeur est tenu d'intervenir dans les frais supportés par l'ouvrier. Cette intervention prend la"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-0b7a79fb6ceded0e8c9fe24b","quote":"Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre leur domicile et le siège social ou"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d57489d508777f0bd7cf10da","quote":"Article 1. The provisions of this collective labour agreement concerning the granting of a mobility"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0acba0b2675f2f3d92ec3fa7","quote":"Art. 7. The employer's contribution is divided for accounting purposes into two parts. The first"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-08b772c65195b9ece2fdfcf2","quote":"Art. 8. Payment of the mobility allowance shall be made at the same time as the reimbursement of"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b32d54becb6ec94b15037052","quote":"Art. 5. §1. Provided that the actual total distance travelled per day is at least 10 km, the mobility\nallowance is due for all kilometres actually travelled."},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"Art. 4. The reimbursement of travel expenses is effective from the first kilometre."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-13aec82843a65aa2736c1e24","quote":"Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period."},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"december 2019 en wordt gesloten voor"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e20","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"}],"actor":{"text":"Employer of PC 124 manual workers travelling between home and head office or workplace.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Must contribute to travel costs: reimbursement of travel expenses based on railway fares when the worker travels by own means, supplemented, if at least 10 km is actually travelled per day, by a mobility allowance which is also due when the worker travels in an employer-provided vehicle.","evidenceIds":["e2","e3","e7","e12","e13"]},"conditions":[{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5 § 1). The travel reimbursement has no such minimum: it is due from the first kilometre (art. 4).","evidenceIds":["e12","e13","e14","e15"]},{"text":"With an employer vehicle, the worker gets travel reimbursement for home to the agreed collection point and the mobility allowance for the entire journey (subject to the 10 km minimum).","evidenceIds":["e5","e6","e12"]},{"text":"The mobility allowance provisions also apply to young people in dual learning.","evidenceIds":["e9"]},{"text":"For accounting, the contribution splits into normal routine travel (home to head office or collection point) and excess travel to the site.","evidenceIds":["e10"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of travel reimbursement and mobility allowance.","evidenceIds":["e4"]},{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle has a separate allowance, which art. 5 § 5 sets per kilometre actually travelled from the first kilometre; recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e16"]}],"timing":[{"text":"The mobility allowance is paid at the same time as, and supplements, the travel reimbursement.","evidenceIds":["e11"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0acba0b2675f2f3d92ec3fa7, p-d57489d508777f0bd7cf10da.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Travel CLA of 30 September 2019 (156421), amended by CLA of 26 June 2023 (181686) and by CLA of 5 February 2026 (198496, binding force requested), as summarised on the sheet. The 2019 agreement was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020); its annex (pc124-travel-cao-2019-binding-2020-09-06) is cited for art. 4 and art. 5 §§ 1 and 5. The register entry REG-f8914123 records readings of the underlying travel agreements; compare this summary with them.","EN p-d57489d508777f0bd7cf10da (art. 1) and p-0acba0b2675f2f3d92ec3fa7 (art. 7) are context outside the packages. Pay-slip display and the monthly kilometre breakdown (art. 9) are covered by lk-cf42c986-9290-4051-91f4-b93612c09288 (batch P1-035, FR) and not repeated here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e16","e17","e18","e19","e20"],"note":"Latest start among the quoted parts: the driver allowance of EUR 0.1579 in art. 5, § 5, quoted for the exception, has effect from 1 May 2020 (art. 12, § 4 of the agreement and the royal decree of 26 March 2020). The main rules (arts. 2, 4, 5, § 1, 7 and 8 of the travel agreement of 30 September 2019, 156421) apply since 1 December 2019 (art. 12, § 1). The archived amendments of 26 June 2023 and 5 February 2026 change the amounts for driving alone, the bicycle amount and the mobility day and add winter training, not the rules stated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cda80e0d-c449-44a2-8530-05d4cb8c3912

- inputSha256: `cf69449b68deb1db759fd5dd5c1c85b8bfe856ea747ab59e754814cae72e92d4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-14733e0436cc99b12374fb3f (context), fps-employment-posting-sheet-pc124-en/p-95ab9ea4877946adec962547 (cited), fps-employment-posting-sheet-pc124-en/p-2cb38b130da36579074e2a84 (cited), fps-employment-posting-sheet-pc124-en/p-ef5f9b810ff069bcd23d08fe (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), fps-employment-posting-sheet-pc124-en/p-03cd08522decc540d9ea85e1 (context), fps-employment-posting-sheet-pc124-en/p-d3ba914e4f618206b34dc402 (cited), fps-employment-posting-sheet-pc124-en/p-823cd0bd77979744e874afd0 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-bd0ab8e30e9b7d33f0c5658b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-246895c1c5b22ba6f459fa4a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ea50d0d064d82f29c550044f (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cda80e0d-c449-44a2-8530-05d4cb8c3912","kind":"deadline","title":"PC 124 accession approval timing: select committee decides unanimously within six weeks of receiving a complete file, extendable by two weeks on a reasoned request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-95ab9ea4877946adec962547","quote":"Art. 10. § 1. The select committee (Article 44 of the joint labour agreement of December 22, 2005)"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-95ab9ea4877946adec962547","quote":"These decisions are taken by consensus of the members present, within a period of six weeks from"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-95ab9ea4877946adec962547","quote":"Upon a reasoned request from a member of the committee, the period of six weeks referred to in the"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2cb38b130da36579074e2a84","quote":"§ 2. The file shall be complete when it contains all the documents and elements defined in this"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"Le Comité restreint (article 44 de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"membres présents, dans un délai de six semaines"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"van zes weken met twee weken worden verlengd."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c8b8171120786a44943da725","quote":"§ 2. Le dossier est complet lorsqu'il comporte tous"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3ba914e4f618206b34dc402","quote":"CLA of 12 June 2014 (123 050) (R.D. 10/04/2015 – B.O.G.06/05/2015)"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-246895c1c5b22ba6f459fa4a","quote":"Deze beslissing wordt genomen bij eenparigheid van de aanwezige leden, binnen een termijn van zes weken vanaf de datum waarop de voorzitter van het paritair comité het volledige dossier heeft ontvangen, zoals omschreven in paragraaf 2."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The select committee of Joint Committee 124 (art. 44 of the CLA of 22 December 2005).","evidenceIds":["e1","e5","e10"]},"action":{"text":"Delivers reasoned decisions on acts of accession and joint accession agreements by unanimity of the members present ('bij eenparigheid', 'à l'unanimité'; the English sheet says 'by consensus') within six weeks after the chairman receives the complete file.","evidenceIds":["e1","e2","e6","e7","e14"]},"conditions":[{"text":"A file is complete when it contains all documents and elements defined in the CLA.","evidenceIds":["e4","e9"]}],"timing":[{"text":"Six weeks, extendable by two weeks on a reasoned request of a committee member; the chairman informs the employer of the extension.","evidenceIds":["e2","e3","e7","e8"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 10. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-5b9b1c7013e48234863d6b173d10278e (batch P1-034).","LR5 improvement 2026-12-11: (1) the FPS sheet itself lists 'CLA of 12 June 2014 (123 050) (R.D. 10/04/2015 – B.O.G.06/05/2015)' (e10), naming a royal decree of 10 April 2015 (Belgian Official Gazette 6 May 2015) as the decree making the agreement generally binding; that decree is archived (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10) and its annex reproduces art. 10; it binds generally from 6 May 2014 (see timing). (2) Overlap: the same art. 10 rule (unanimity of the members present, six weeks from the complete file, two-week extension) is stated from the deposited CAO text in lk-caec6365-8166-4c80-b551-83772d65952b, which also covers the 8-day notice, deemed approval and refusal; this record cites the FPS guidance sheet, the deposited text and the binding decree and adds the art. 10 § 2 completeness condition. The two are recorded as overlapping, not merged: their sources and scope differ.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 12 June 2014 (123050) on modernisation of labour law and working-time organisation in PC 124, implementing Labour Act article 26bis and the royal decree of 11 September 2013, as summarised on the sheet.","The limited scope of the committee's review, notification within 8 days and tacit approval are covered by lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf (batch P1-035, FR); EN p-ef5f9b810ff069bcd23d08fe and p-dc32bbda37c9cf0c4a27e6b9 are reported as duplicates.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Language versions: the French version of art. 10, § 1 (FR p-5836eaf6481baff6e70be4fd) says the decision is taken 'à l'unanimité des membres présents' (unanimously), where the English says 'by consensus of the members present'; the six weeks, the two-week extension and § 2 read the same.","Text update 2026-12-08: checked against the deposited text of agreement 123050/CO/124 (pc124-cao-2014-06-12-working-time-organisation), art. 10. The Dutch ('bij eenparigheid van de aanwezige leden') and the French ('à l'unanimité des membres présents') both require unanimity, as the French sheet says; the English sheet's 'by consensus' is a loose translation. Claim and title now say unanimity; six weeks, the two-week extension and § 2 are confirmed. Still open: later amendments of art. 10 were not fully checked (the article headings of the archived amending agreement of 26 June 2023, pc124-cao-2023-06-26-working-time-organisation, show a replaced art. 53bis and new arts. 8bis, not art. 10; other amendments were not searched for); art. 44 of the agreement of 22 December 2005, which sets up the select committee, was not read for this check."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-06","evidenceIds":["e15","e16","e17","e18"],"note":"Agreement 123050 of 12 June 2014 (joint committee 124) is in force from 1 January 2014. Its binding decree was published on 6 May 2015, and under art. 32 of the Act of 5 December 1968 a binding decree can reach back at most one year, so it is generally binding from 6 May 2014. The date here is the start of the general binding force; the approval procedure existed between the signatories since 1 January 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1b06c8e-85b5-4cce-a905-db26938379bd

- inputSha256: `cfc4c5dcddb15ddd177ab4193bf11ec7bc348b80e654c19bbb63d33f8d21589c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-4a80187879340e4f37f259bb (cited), fps-employment-posting-sheet-pc124-en/p-cab724112ff4b9f6383dffd9 (cited), fps-employment-posting-sheet-pc124-en/p-83469488be2b25600f816b6d (context), fps-employment-posting-sheet-pc124-en/p-b134840a047fbe35e48ac8ac (cited), fps-employment-posting-sheet-pc124-en/p-6e51a45a0940e34c0a9c2c08 (context), fps-employment-posting-sheet-pc124-fr/p-b798d609ef5ad0706c7a016a (context), fps-employment-posting-sheet-pc124-fr/p-766ebb8aa0e562f021158495 (cited), fps-employment-posting-sheet-pc124-fr/p-5e0c15cf66661c4311f5db9b (context), pc124-stamps-cao-binding-2014-04-28/p-43d5c786f145b7d240f499d4 (cited), pc124-stamps-cao-binding-2014-04-28/p-86b0d51516299fee0733f35e (cited), pc124-stamps-cao-binding-2014-04-28/p-fa9133424e4ebd4d8ab067ee (context), pc124-stamps-cao-binding-2014-04-28/p-c2ff1f919cfa03878d81dd12 (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1b06c8e-85b5-4cce-a905-db26938379bd","kind":"deadline","title":"Fidelity stamps for posted workers: OPOC sends the stamp document to the foreign employer or its Belgian representative, who must hand it to the workers by 31 October after the service year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-cab724112ff4b9f6383dffd9","quote":"Art. 14. In the event of workers being posted in Belgium by a foreign employer in the year of service,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-cab724112ff4b9f6383dffd9","quote":"The foreign employer or his/her representatives in Belgium are required to deliver the document to the"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4a80187879340e4f37f259bb","quote":"following the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b134840a047fbe35e48ac8ac","quote":"Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-766ebb8aa0e562f021158495","quote":"L'employeur étranger ou son représentant en Belgique sont tenus de remettre le document aux"},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd."},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data."},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;"},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."}],"actor":{"text":"A foreign employer, or its representative in Belgium, that posted PC 124 workers during the year of service.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Receives the stamp document from the collecting body and must deliver it to the workers concerned.","evidenceIds":["e1","e2","e5","e6","e7"]},"exceptions":[{"text":"Since 1 January 2019 the provisions on paying the contributions and on issuing and cashing the fidelity stamps do not apply to a foreign employer established in an EU Member State and its workers temporarily employed in Belgium where the workers already receive, for their period of work in Belgium, benefits comparable to the fidelity stamps (art. 1 § 2 as replaced by the agreement of 14 February 2019, made generally binding by the royal decree of 23 June 2019, Gazette of 11 July 2019).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"By the date in article 13: 31 October following the end of the year of service (1 July to 30 June).","evidenceIds":["e2","e3","e4","e7","e8"]},{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e15","e16","e17","e13","e14"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-4a80187879340e4f37f259bb, p-b134840a047fbe35e48ac8ac.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement changes only art. 1, not arts. 11, 13 and 14. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","EN p-4a80187879340e4f37f259bb (art. 13) and p-b134840a047fbe35e48ac8ac (art. 11) are context outside the packages.","This record covers the fidelity stamps only. Since 1 January 2019 no bad-weather stamps are issued for foreign employers and the workers they employ temporarily in Belgium (see lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e12","e11","e13","e14"],"note":"The amending PC 124 agreement on fidelity stamps entered into force on 1 January 2019 (art. 4). It was made generally binding by a royal decree published within a year of that start, so under art. 32 of the Act of 5 December 1968 it binds the whole sector from the same date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3319921-0c1f-48c2-86fe-a0f882072aff

- inputSha256: `a80bbb0e241cd544a4f5dc55b5273d00b13afd8b100a83101292cb85d0147e35`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b641a094bbf258fd4fb1f27c (context), fps-employment-posting-sheet-pc124-en/p-4881192e1ddfe08b6ea02b3c (cited), fps-employment-posting-sheet-pc124-en/p-b226cfbdc65b440951ee4527 (cited), fps-employment-posting-sheet-pc124-fr/p-85356479ee31cc32260bbe37 (context), fps-employment-posting-sheet-pc124-fr/p-56247a2ebd751fdcb452070c (cited), fps-employment-posting-sheet-pc124-fr/p-c35d50a498a60e1e7bbb00c6 (context), fps-employment-posting-sheet-pc124-en/p-b4947b76065dcd2c8b7536c4 (cited), fps-employment-posting-sheet-pc124-en/p-6e51a45a0940e34c0a9c2c08 (cited), fps-employment-posting-sheet-pc124-en/p-b134840a047fbe35e48ac8ac (context), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (cited), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (context), fps-employment-posting-sheet-pc124-fr/p-2d49c0ced609616351d8ab96 (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (cited), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a8853fa094cd01972aa43f72 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-5e55bd029939f86d6572bca2 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-09ce2ace8ac3091c69eb5092 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-cc1d96d38dc79a178d98b200 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1fb56fdf832ee502b54b5b18 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-29a693436467980c32bf0ae8 (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (cited), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3319921-0c1f-48c2-86fe-a0f882072aff","kind":"financial","title":"PC 124 fidelity stamps contribution under CLA art. 2 and 4: companies and temporary work agencies pay 9.12% (9% stamps, 0.12% costs) on 100% of the gross pay of manual workers and temporary agency workers declared in the quarterly DmfA, excluding student employment contracts (flexi-job contracts from 1 July 2026: binding effect of the sector exclusion open)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"Art.2. The companies which are competent under Article 1 and the temporary work agencies must pay"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"to the Welfare Fund for the Construction Workers a global contribution of 9.12 %, 9 % of which is"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-56247a2ebd751fdcb452070c","quote":"sécurité d'existence des ouvriers de la construction d'une cotisation globale de 9,12% dont 9% sont"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b226cfbdc65b440951ee4527","quote":"Art. 4. § 1. The contributions referred to in Article 2 are calculated on the total gross salary of the"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6e51a45a0940e34c0a9c2c08","quote":"Art. 10. The collecting body (the non-profit making organisation called Employers’ Office for the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"This CLA is not applicable to people employed with a student employment contract."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-56247a2ebd751fdcb452070c","quote":"100% des ouvriers et intérimaires, figurant sur la déclaration DMFA trimestrielle."},{"id":"e9","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au"},{"id":"e10","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-5e55bd029939f86d6572bca2","quote":"aan 100% van de arbeiders en uitzendkrachten brutes à 100% des ouvriers et intérimaires, figurant"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b4947b76065dcd2c8b7536c4","quote":"§ 2. When the employer and the worker to whom this agreement applies are not subject to the"},{"id":"e12","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-1fb56fdf832ee502b54b5b18","quote":"een globale bijdrage van 9,12 % verschuldigd,"},{"id":"e13","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e14","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30"},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-f1240f4a203a0decb3b246ad","quote":"overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de"},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e21","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e22","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013."}],"actor":{"text":"Companies within the fidelity stamps CLA's scope and temporary work agencies.","evidenceIds":["e1"]},"action":{"text":"Must pay the construction workers' welfare fund a global contribution of 9.12%: 9% to finance the fidelity stamps and 0.12% for management costs.","evidenceIds":["e1","e2","e3","e12"]},"conditions":[{"text":"Calculated on 100% of the gross pay of the manual workers and temporary agency workers shown on the quarterly DmfA declaration (EN sheet: 'total gross salary'; FR sheet and deposited agreement: 'à 100%' / 'aan 100%'); OPOC/PDOK issues the stamp documents for which contributions were paid.","evidenceIds":["e4","e5","e8","e10"]},{"text":"Applies to an employer and workers subject to the quarterly DmfA. Where the employer and worker are not subject to the DmfA, art. 4 § 2 bases the contribution on a special declaration to OPOC instead; that alternative is recorded in lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3 and not repeated here.","evidenceIds":["e4","e11"]}],"exceptions":[{"text":"The agreement, and so this contribution, does not apply to employment under a student employment contract (Title VII of the Act of 3 July 1978 on employment contracts). Negative scenario: the pay of a summer student employed by a PC 124 company under a student employment contract is not part of the 9.12% base, even though it is declared in the DmfA.","evidenceIds":["e6","e7","e9"]},{"text":"Flexi-job workers, binding status unknown: art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs (202768/CO/124; in force 1 July 2026, expiring 30 June 2027 under its art. 8, its exclusions ceasing in any case without a new agreement; replacing under art. 9 the agreement of 16 July 2026, whose art. 6 had the same clause) provides that for workers employed by a PC 124 undertaking under a flexi-job contract the sectoral subsistence-security contributions, including the fidelity-stamp and bad-weather-stamp contributions, are not due, and that these workers are excluded from all sectoral subsistence-security benefits. No royal decree making that agreement generally binding is archived; whether the exclusion binds an employer that is not a member of a signatory organisation is open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 9 (company value if built, default unknown; both readings shown, as in lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab). For all other manual workers this record's base is unchanged.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"9.12% = 9% + 0.12%.","evidenceIds":["e2","e3","e12"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-56247a2ebd751fdcb452070c, p-6e51a45a0940e34c0a9c2c08, p-b226cfbdc65b440951ee4527.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. The collecting body of article 6 is OPOC/PDOK.","Related propositions by batch P1-035 on the French section 5 summary: lk-1de2e5d6-d16b-4247-a0f5-96386f64244c (9.12% contribution owed by foreign employers unless exempted) and lk-75e58ef1-3028-45d7-bb64-027aa2724768 (registration with OPOC through Limosa, EU equivalence exemption); those claims are not repeated here.","FR p-56247a2ebd751fdcb452070c (art. 2), EN p-b226cfbdc65b440951ee4527 (art. 4 § 1) and p-6e51a45a0940e34c0a9c2c08 (art. 10) are context. The rate should be checked against current OPOC/RSZ contribution instructions.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: added the student employment contract exclusion of art. 1 § 1 of the fidelity stamps agreement (EN sheet p-28515294c67895ae608f94b3, FR sheet p-dc807e46c9af2adbd467f22a, deposited agreement 117345 p-4559eda960173cb7f0cdb102) as an exception with a negative scenario. Amendment 151099 (pc124-cao-2019-02-14-stamps, arts. 2 and 3, p-09f29ea23ef097b3738792f7 and p-1687a4f55f54c881ed9763ce) replaces only art. 1 § 2 and adds § 3, so § 1 and its exclusion stay unchanged; the 2013 agreement was declared generally binding by royal decree of 28 April 2014 (pc124-stamps-cao-binding-2014-04-28, p-e95e3a7d1f0bdd36b33230ed). Later amendments after the sheet of 13/10/2026 were not searched.","LR5 improvement 2026-12-11: qualified the base as 100% of gross pay ('à 100%' in the FR sheet art. 4 § 1 and in the deposited agreement art. 4 § 1, p-5e55bd029939f86d6572bca2) and as the DmfA case only, with the art. 4 § 2 special-declaration alternative pointed to lk-74da4b98-c2e0-42f4-a352-b772b7a9e9b3. The deposited agreement is extracted as two interleaved Dutch/French columns, so quotes e9 and e10 mix both languages exactly as the archive extracts them.","LR5 improvement 2026-12-11: after the FINAL_REVIEW findings (run-lr5-opus-spot-fin-a, run-lr5-opus-spot-fin-b), the title now limits the base to the gross pay of manual workers and temporary agency workers (deposited agreement art. 4 § 1, p-5e55bd029939f86d6572bca2), and the 9.12% rate also cites art. 2 of the deposited agreement 117345 (p-1fb56fdf832ee502b54b5b18, evidence e12), not the FPS sheet alone.","LR5 improvement 2026-12-12: after review run-lr5-opus-fullctx-w9p92-b (EXCEPTIONS), added the flexi-job exclusion of art. 6 of the PC 124 agreement of 15 October 2026 (pc124-cao-2026-10-15-flexi-jobs, arts. 1, 6, 8 and 9; and art. 6 of the replaced agreement of 16 July 2026, pc124-cao-2026-07-16-flexi-jobs) as an exception whose binding effect stays open (Q-e694eb3e row 9), and qualified the title. This corrects the earlier statement that later amendments were not searched: the flexi-job agreements were found; no other later amendment of the fidelity stamps agreement was searched. The same exception is carried by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf and lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab; quotes e13 to e21 are copied from the latter and mix both languages as the archive extracts them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e18","e22"],"note":"Latest start among the parts: the exclusion of flexi-job workers stands in agreement 202768, in force from 1 July 2026 (art. 8). The contribution of 9.12% itself comes from the agreement of 12 September 2013, in force from 1 September 2013 (art. 24). Whether the flexi-job exclusion binds all employers is open, as the record says."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the contribution in the archived text. The flexi-job agreement 202768 expires on 30 June 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c

- inputSha256: `44f7ddaf6a59b0905aef7d1f75f951a922f9cf728166c45ba7d504cdb8baa9ed`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-a22e291fe102061e9a39a9ff (context), fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (cited), fps-employment-posting-sheet-pc124-en/p-b32d54becb6ec94b15037052 (context), fps-employment-posting-sheet-pc124-fr/p-00a52256106da38214c276ef (context), fps-employment-posting-sheet-pc124-fr/p-1717f8aa7ed5e577ebda13dd (cited), fps-employment-posting-sheet-pc124-fr/p-5d0869da185ecb95fbb67f2c (context), fps-employment-posting-sheet-pc124-en/p-e1f19cd2e0497565a492c4a5 (context), fps-employment-posting-sheet-pc124-en/p-99aa273b1a89e44f0c314ec5 (cited), fps-employment-posting-sheet-pc124-en/p-ae0ba3728bb8fcf49808664c (context), fps-employment-posting-sheet-pc124-en/p-a6f4b942733390d437ec934c (cited), fps-employment-posting-sheet-pc124-en/p-0acba0b2675f2f3d92ec3fa7 (context), fps-employment-posting-sheet-pc124-fr/p-0b7a79fb6ceded0e8c9fe24b (context), fps-employment-posting-sheet-pc124-fr/p-94d2bec4d8514b1d49e75857 (cited), pc124-cao-2019-09-30-travel/p-046873c5553234bdf81b9b70 (context), pc124-cao-2019-09-30-travel/p-1da68a93dc586a20c53ab09c (cited), pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (context), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), fps-employment-posting-sheet-pc124-en/p-08b772c65195b9ece2fdfcf2 (context), fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (cited), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c","kind":"financial","title":"PC 124 travel reimbursement for workers travelling by their own means: due from the first kilometre; train users per scale A, other means per scale B (weekly amounts); scales follow railway fares; combined modes calculated separately and added; employer vehicle limits it to home to collection point; cyclists get the bicycle allowance instead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"Art. 4. The reimbursement of travel expenses is effective from the first kilometre."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"in scale A. This scale determines the weekly amount due for the distance in kilometres mentioned on"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"amount is taken from pay scale B. This scale determines the weekly amount due for the total distance"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"The amount of the reimbursement of travel expenses mentioned in scales A and B shall be adjusted"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"If the manual worker uses several means of transport (train, bus, private vehicle, etc.) for their journey,"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-1717f8aa7ed5e577ebda13dd","quote":"Art. 4. Le remboursement des frais de déplacement est effectif dès le premier kilomètre."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-1717f8aa7ed5e577ebda13dd","quote":"B), et les montants ainsi obtenus sont ensuite additionnés."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"railway fares, where the manual worker travels by their own means. It is supplemented by a mobility"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"Where the employer makes a vehicle available for travel, workers shall be reimbursed travel expenses"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"as provided for below for any journey between their home and the place of collection and shall receive"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a6f4b942733390d437ec934c","quote":"Article 6. The worker who travels by bicycle shall receive a bicycle travel allowance instead of a"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-94d2bec4d8514b1d49e75857","quote":"fer, lorsque l'ouvrier se déplace par ses propres moyens. Elle est complétée par une indemnité de"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-94d2bec4d8514b1d49e75857","quote":"entre leur domicile et l'endroit de prise en charge, ainsi que de l'indemnité de mobilité pour la totalité"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"spoorwegvervoer wanneer de arbeider zich op chemins de fer, lorsque l'ouvrier se déplace par ses"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"verplaatsing tussen hun woonplaats en de entre leur domicile et l'endroit de prise en charge,"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-13aec82843a65aa2736c1e24","quote":"Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period."},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"december 2019 en wordt gesloten voor"}],"actor":{"text":"Employer of PC 124 manual workers.","evidenceIds":["e1","e6"]},"action":{"text":"Must reimburse travel expenses from the first kilometre to a worker who travels by their own means: train users per scale A (weekly amount for the train-map distance), other means per scale B (weekly amount for the total distance actually travelled per day).","evidenceIds":["e1","e2","e3","e6","e8","e12","e14","e16"]},"conditions":[{"text":"Where several means are used, train and other legs are calculated separately (scale A and B) and added.","evidenceIds":["e5","e7"]},{"text":"Where the employer makes a vehicle available for the journey, the travel reimbursement covers only any journey between the worker's home and the place of collection agreed at company level (the mobility allowance, a separate record, covers the entire journey).","evidenceIds":["e9","e10","e13","e15"]}],"exceptions":[{"text":"A worker who travels by bicycle receives the bicycle travel allowance instead of this reimbursement and the mobility allowance (art. 6 of the travel CLA, in its 2019 wording and as reproduced on the sheet after the amendments by 181686 and 198496); the amount is recorded in lk-2da07e43-376d-4864-9952-ed9a291ede43.","evidenceIds":["e11","e17"]}],"timing":[{"text":"Scales A and B are adjusted at each railway fare change; the new scales are deposited at FOD WASO's registry with the signatories' agreement.","evidenceIds":["e4"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Travel CLA of 30 September 2019 (156421), amended by CLA of 26 June 2023 (181686) and by CLA of 5 February 2026 (198496, binding force requested), as summarised on the sheet. The register entry REG-f8914123 records readings of the underlying travel agreements; compare this summary with them.","The scale amounts are not in these passages. Copies of scales A and B from 1 February 2026 are archived as pc124-barema-a-2026-02-01 and pc124-barema-b-2026-02-01; they are secondary copies published by a signatory union, not the registry deposit, and were not read for this proposition.","LR5 improvement 2026-12-12: limited the reimbursement to travel by the worker's own means (CLA 156421 art. 2 § 2 and Dutch art. 4 'op eigen kracht'), added the employer-vehicle condition (only home to the agreed collection point is reimbursed) and the bicycle exception (art. 6), citing the archived CLA text and the sheet's art. 2 § 2 and art. 6; the French art. 4 wording does not repeat 'own means', but art. 2 § 2 states it in both languages. Not read: how the bicycle allowance combines with a train leg in a mixed journey.","LR5 improvement 2026-12-12: updated the scale note; archived secondary copies of scales A and B now exist.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e18","e19"],"note":"Start set by art. 12, § 1 of the travel agreement of 30 September 2019 (156421), whose arts. 2, 4 and 6 hold these rules. The archived amendments of 26 June 2023 and 5 February 2026 do not change arts. 2 and 4; they replace art. 6 but keep its rule that cyclists get the bicycle allowance instead. The weekly amounts of scales A and B are not stated here and change with railway fares."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-basic-safety-training-faq p-ec4e8b4b30131682289aa920 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
moeten de personen die deze activiteiten verrichten deze basisveiligheidsopleiding niet volgen.
Het verband tussen de voorbereidende studiewerken, sonderingen of boringen enerzijds en de
realisatie van het bouwwerk moet wel onderzocht worden in het kader van de veiligheidscoördinatie
in het kader van het ontwerp van het bouwwerk. Indien blijkt dat er een interactie bestaat tussen
deze voorafgaande werken en de realisatie van het bouwwerk, waardoor er risico’s kunnen
Pagina 3 van 10
Versie 2/6/2026
gecreëerd worden in de ene of de andere fase, moeten ook de personen die deze voorbereidende
werkzaamheden uitvoeren geïnformeerd worden over de risico’s en preventiemaatregelen op de
bouwplaats
Moeten personen die de bouwplaats opruimen en schoonmaken voor oplevering ook de
basisveiligheidsopleiding volgen?
Het opruimen en schoonmaken van een bouwplaats voor oplevering is de laatste activiteit in de
realisatie van het bouwwerk. Vaak zal hiermee al begonnen worden, terwijl er nog andere
aannemers aan het werk zijn, zodat er een interactie kan zijn met deze aannemers. Dit impliceert dat
ook personen die de bouwplaats opruimen en schoonmaken voor oplevering de
basisveiligheidsopleiding moeten volgen.
TOEPASSING OP STAGIAIRS, JONGEREN EN UITZENDKRACHTEN
Moeten de verschillende soorten stagiairs en leerlingen uit het Duaal Leren ook de opleiding
gevolgd hebben?
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50quater van het KB TMB bepaalt dat de aannemers ervoor zorgen dat de
basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem
toepassen.
In het PC 124 wordt geëist dat het gaat om een fysieke opleiding. Dit is verkieslijk, omdat een fysieke
opleiding beter kan inspelen op de specifieke behoeften van de deelnemers. Het is echter wel
mogelijk om de opleiding online te volgen, voor zover een deel van de opleiding bestaat uit fysieke
contacturen.
Moet het opleidingsprogramma dat via een CAO in andere paritaire comités wordt vastgelegd
gelijk zijn aan het opleidingsprogramma vastgesteld in het paritair comité 124?
Elk paritair comité kan door middel van een CAO vorm geven aan het concrete opleidingsprogramma.
Het is immers mogelijk dat in een ander paritair comité andere accenten moeten worden gelegd en
andere risico’s en preventiemaatregelen moeten aan bod komen dan deze vastgesteld in de CAO van
het PC 124. Wel moet dit programma beantwoorden aan de vijf doelstellingen die werden
opgenomen in artikel 50bis van het KB TMB en moet de opleiding tenminste 8 uur omvatten.
Hoe kan de basisveiligheidsopleiding gevolgd worden door werknemers die een vreemde taal
spreken bv. Russisch, Albanees, Chinees etc…?
De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers
van (buitenlandse) aannemers wel degelijk over de kennis beschikken die voorzien is in de
basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren.
Het is de verantwoordelijkheid van elke aannemer om ervoor te zorgen dat zijn werknemers over de
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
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
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce, lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cda80e0d-c449-44a2-8530-05d4cb8c3912, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce, lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cda80e0d-c449-44a2-8530-05d4cb8c3912, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce, lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cda80e0d-c449-44a2-8530-05d4cb8c3912, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-posting-sheet-pc124-en p-745e480109323b9b33e6180e (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
(1) R. D. 15.10.1982 B.O.G.30.10.1982
(2) R. D. 01.10.1987 B.O.G.16.10.1987
(3) R. D. 20.01.1994 B.O.G.11.02.1994
(4) R. D. 16.03.1995 B.O.G.29.03.1995
(5) R. D. 13.02.2001 B.O.G.06.03.2001
(6) R. D. 07.05.2007 B.O.G.31.05.2007
(7) R. D. 04.08.2014 B.O.G.21.08.2014
```

### fps-employment-posting-sheet-pc124-en p-04da8b3d83423cf8d15a45d4 (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Article 1. The joint committee is responsible for the workers whose occupation is mostly of a manual
nature and for their employers, and this for:
a) Enterprises whose normal purpose is to execute construction, alteration, completion, upkeep,
repairing and demolition works of buildings;
• Enterprises and individuals constructing buildings repeatedly for their own account or in order
to sell these buildings;
• Enterprises whose normal purpose is to hire equipment to the aforementioned enterprises;
• Enterprises whose normal purpose is the wholesale trade of new or recycled building
materials, except the enterprises whose workers fall within the remit of another joint
committee because of the specific nature of the sold equipment.
• “Wholesale trade of building materials” shall refer to the purchase, sale, transport, storage,
packaging and all the other activities related to the trade of building materials.
• “Building materials” shall refer to the raw materials, finished materials and the material used
for the construction, upkeep or repair of buildings.
The joint committee is not responsible for the enterprises classified in the same category as
enterprises performing exclusively logistics activities on behalf of third parties as defined in the scope
of the Joint committee for Transport and Logistics, except if these activities are an integral part of a
trading activity;
• Enterprises whose normal purpose is to treat, store, sort and transform the waste, other debris
and earth resulting from these activities during the works, whatever the used techniques and
```

### fps-employment-posting-sheet-pc124-en p-47c957955013400e8f33dcfa (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
products are, except the recycling or/and transformation of synthetic or chemical products
waste, as well as the industrial exploitation, treatment and recycling of waste, by-products and
remnants through physics-chemical and/or chemical processes;
• Consultancy offices for soil analysis and stability studies.
The following activities are classified among the works carried out by these enterprises or assimilated
to such works:
• Maritime and fluvial works, including the refloating of ships and boats and wrecks removal;
• Dredging works;
JC 124 4
Latest modification: 13/10/2026
• Excavation and/or earth-moving works, including drilling, boring, well sinking, drainage,
groundwater level lowering, groundwater purification resulting from excavating and
earthmoving works;
• Foundation works, including piles, sheet piling and ground consolidation works through all
kinds of systems;
• Works related to roads, airplane runways, bicycle lanes; pointing, cobbling and installation of
roadsigns and markings;
• Masonry and concrete works, boiler masonry, industrial furnaces and similar structures, as
well as factory chimneys and sewers construction;
• Production and installation of prefabricated products when these activities are performed by
```

### fps-employment-posting-sheet-pc124-en p-2b16c88961bad4436d0d111c (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
the enterprise as a main activity;
• Installation of prefabricated products;
• Restoration, cleaning and washing of façades and monuments;
• Demolition and levelling works, including demolition and/or withdrawal of asbestos or
asbestos-containing materials;
• Asphalting and tarring works;
• Tiles and mosaic laying and all kinds of floor and wall covering works except with wood;
• Plastering and coating works;
• Repointing works;
• Stucco and staff works;
• Thermal and/or sound insulation work, except the preparation of the necessary chemical
products and their subsequent application provided that the application of these products
requires a particular knowledge of chemical processes or techniques;
• Roofing works;
• Carpentry works, except the assembly of steel structures;
• Glazing, mirror and stained-glass windows works and implementation of all kinds of
transparent or translucent materials (including, besides the fixing of window panes, glass,
mirrors, stained-glass windows and all kinds of transparent or translucent materials and the
construction of transparent concrete walls and coating, the preparatory and ancillary works
for the execution of these activities);
```

### fps-employment-posting-sheet-pc124-fr p-cd0be7256cbbc5a42d1534df (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
[0] A.R. 04.03.1975 M.B. 19.04.1975
[1] A.R. 15.10.1982 M.B. 30.10.1982
[2] A.R. 01.10.1987 M.B. 16.10.1987
[3] A.R. 20.01.1994 M.B. 11.02.1994
[4] A.R. 16.03.1995 M.B. 29.03.1995
[5] A.R. 13.02.2001 M.B. 06.03.2001
[6] A.R. 07.05.2007 M.B. 31.05.2007
[7] A.R. 04.08.2014 M.B. 21.08.2014
```

### fps-employment-posting-sheet-pc124-fr p-b1a28a8a2ad714e296ad38d7 (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Article 1er compétente pour les travailleurs dont l'occupation est de caractère principalement manuel
et leurs employeurs, et ce pour :
a. les entreprises qui ont pour objet normal l'exécution de travaux d'édification, de transformation,
d'achèvement, d'entretien, de réparation ou de démolition de constructions :
• les entreprises et particuliers qui construisent de façon répétée des bâtiments pour leur
propre compte ou en vue de la vente de ces bâtiments ;
• les entreprises qui ont pour objet normal la location aux entreprises mentionnées ci-avant de
matériel ;
• les entreprises qui ont pour objet normal le commerce de gros de matériaux de construction
neufs ou de récupération, à l'exception des entreprises dont les ouvriers qui, de par la nature
spécifique des matériaux vendus, ressortissent sous une autre commission paritaire.
Par commerce de gros de matériaux de construction, on entend : l'achat, la vente, le transport, le
stockage, l'emballage et toutes les autres activités qui sont liées au commerce de matériaux de
construction.
On entend par matériaux de construction : les matières premières, les matériaux finis et le matériel
pour l'édification, l'entretien ou la réparation de constructions.
La commission paritaire n'est pas compétente pour les entreprises assimilées aux entreprises qui
exercent pour le compte de tiers exclusivement des activités logistiques tel que défini dans le champ
de compétence de la Commission paritaire du transport et de la logistique, sauf si ces activités
constituent un élément indissociable d'une activité de commerce :
```

### fps-employment-posting-sheet-pc124-fr p-dff8a330b9fe75ac23da43ba (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
• les entreprises qui ont pour objet normal le traitement, le stockage, le triage et la
transformation de déchets, d'autres résidus et de terre qui en résultent pendant ces travaux,
quels que soient les techniques et produits appliqués, à l'exception de la récupération et/ou
de la transformation de déchets de produits synthétiques ou autres produits chimiques, ainsi
que l'exploitation, le traitement et la récupération industriels de déchets, sous-produits et
résidus par des procédés physico-chimiques et/ou chimiques;
• les bureaux d'étude pour l'analyse du sol et les études de stabilité.
Sont rangés parmi les travaux effectués par ces entreprises ou assimilés à de pareils travaux :
• les travaux maritimes et fluviaux, y compris le renflouage de bateaux et navires ainsi que
l'enlèvement d’épaves ;
• les travaux de dragage ;
• les travaux de terrassements et/ou de déblai, y compris les travaux de forage, de sondage, de
fonçage de puits, de drainage et de rabattement de la nappe aquifère et d'épuration des eaux
souterraines résultant des travaux de terrassement et/ou de fouille ;
CP 124 4
Dernière adaptation: 13/10/2026
• les travaux de fondation, y compris pieux, palplanches et travaux de consolidation du sol par
tous systèmes ;
• les travaux de route, de piste d'aviation, de pistes cyclables, de jointoyage, de pavage et
d'installation de signalisation routière ;
```

### fps-employment-posting-sheet-pc124-fr p-cbc2ebb03757a58b682b095e (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
• les travaux de maçonnerie et de béton, ainsi que les maçonneries de chaudières, fours
industriels et autres ouvrages analogues et la construction d'égouts et de cheminées d’usines;
• la fabrication ainsi que le placement d'éléments préfabriqués lorsque ces activités sont
exercées en ordre principal par l’entreprise ;
• le placement d'éléments préfabriqués ;
• les travaux de restauration, de nettoyage et de lavage des façades et monuments ;
• les travaux de démolition et d'arasement y compris la démolition et/ou le retrait d'asbeste ou
de matériaux contenant de l’asbeste ;
• les travaux d'asphaltage et de bitumage ;
• les travaux de carrelage et de mosaïque et tous autres travaux de revêtement des murs et du
sol, le bois excepté ;
• les travaux de plafonnage et d’enduits ;
• les travaux de rejointoyage ;
• les travaux de stuc et de staff ;
• les travaux d'isolation thermique et/ou acoustique, à l'exception de la préparation des produits
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• les travaux de couverture de constructions ;
• les travaux de charpenterie, à l'exception du montage de charpentes métalliques ;
• les travaux de vitrerie, de miroiterie, de vitraux et la mise en œuvre de tous les matériaux
```

### joint-committee-pc124-royal-decree-1975 p-87150b8ed5571b7e039a88b9 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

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
Dossiernummer : 1975030401
Naar boven
Naar boven
```

### joint-committee-pc124-royal-decree-1975 p-0a9019546cbeccacc75dc80f (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Titel
1975030401
4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 16-10-1987 en tekstbijwerking tot 21-08-2014)
Publicatie: 19 april 1975
Nummer: 1975030401
bladzijde: 4844
Dossiernummer: 1975-03-04/01
Inwerkingtreding : 29 april 1975
6 gearchiveerde versies
4 uitvoeringbesluiten
```

### joint-committee-pc124-royal-decree-1975 p-2fe60992d7820e45523daae8 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Inhoudstafel
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### fps-employment-posting-sheet-pc124-en p-714fdb1e8832d7c4d0ae4e2b (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
another joint committee;
• Real estate companies;
• Production of asphalt to be used only for the construction of roads, in plants specially
equipped to that end;
• Formwork and/or concrete release works;
• Swimming pools installation;
• Injections in façades and/or walls, except the preparation of the necessary chemical products
and their subsequent application provided that the application of these products requires a
particular knowledge of chemical processes or techniques;
• Pointing works on bridges and/or roads, except the preparation of the necessary chemical
products and their subsequent application provided that the application of these products
requires a particular knowledge of chemical processes or techniques;
• Concrete and/or concrete resin repair works, except the preparation of the necessary
chemical products and their subsequent application provided that the application of these
products requires a particular knowledge of chemical processes or techniques;
• Use of chemical products during the construction process and/or the upkeep and restoration
of buildings, except the preparation of the necessary chemical products and their subsequent
application provided that the application of these products requires a particular knowledge of
chemical processes or techniques;
• Covering and/or watertight making of buildings and structures, except the preparation of the
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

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

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-competent-joint-committee p-603f3df9b99b811819cd1217 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Reële activiteit uitgeoefend in België
Het belangrijkste criterium om het bevoegd paritair comité te bepalen is de activiteit die werkelijk wordt uitgeoefend door de werkgever op het Belgisch grondgebied:
deze activiteit kan worden gedefinieerd als die welke het bestaan rechtvaardigt en de aard bepaalt van de onderneming of van de vereniging. Bijvoorbeeld, een vervoersactiviteit uitgeoefend in een onderneming van handel in bouwmaterialen wordt niet beschouwd als de reële activiteit van de werkgever maar als een activiteit die bijdraagt tot de verwezenlijking van de activiteit die het bestaan van de onderneming rechtvaardigt;
dit betekent eveneens dat de activiteiten die worden onderaanbesteed door een onderneming niet moeten in aanmerking worden genomen;
tenslotte moet eveneens een onderscheid worden gemaakt tussen de activiteit uitgeoefend door de werkgever en de functies uitgeoefend in de onderneming door de werknemers : een verkoper in een onderneming voor metaalfabricage zal bijvoorbeeld tot de sector van de metaalfabrikaten behoren en niet tot de sector van de handel.
De elementen die het mogelijk maken om de activiteit van een onderneming te bepalen zijn met name de volgende:
de activiteit uitgeoefend door de onderneming zelf;
de activiteit waarin het personeel is tewerkgesteld;
objectieve criteria zoals de fabricageprocédés, gebruikte werktuigen, de aard en de bestemming van de geproduceerde of verkochte producten, de verdeling van de omzet tussen posten zoals handel, fabricage, verwerking, montage, verpakking, onderhoud, plaatsing, vervoer, enz.
De volgende criteria zijn daarentegen niet relevant om de activiteit van de onderneming af te bakenen: het sociaal oogmerk; het type van arbeidsovereenkomst, de opleiding of de taken van de werknemer; het lidmaatschap bij een werkgeversfederatie; de activiteit aangegeven bij het handelsregister; het RSZ-kengetal of de bepalingen van de collectieve arbeidsovereenkomsten.
Tenslotte bestaat er een uitzondering op dit principe: sommige paritaire comités worden toegekend op basis van het beroep of de overeenkomst van de werknemers, zoals bijvoorbeeld het nationaal paritair comité voor de sport nr. 223, bevoegd voor de betaalde sportbeoefenaars, of het paritair comité voor het beheer van gebouwen en voor de dienstboden nr. 323, bevoegd voor de werknemers met een arbeidsovereenkomst voor huispersoneel.
```

### fps-employment-competent-joint-committee p-7b5bc1932485fe1fd20a3786 (cited by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Eén paritair comité per werkgever
Een werkgever valt in principe onder één enkel paritair comité, volgens het principe "de bijzaak volgt de hoofdzaak". De hoofdactiviteit is de economische activiteit waaraan de meeste arbeidsuren worden besteed of waaraan de meeste personeelsleden worden tewerkgesteld.
Er bestaan echter uitzonderingen op deze regel:
er bestaan specifieke paritaire comités voor arbeiders en voor bedienden; een onderneming kan dus onder verschillende paritaire comités vallen voor haar arbeiders en haar bedienden (voorbeelden: de scheikundige nijverheid, de voedingsnijverheid,…);
sommige koninklijke besluiten tot vaststelling van de bevoegdheid van de paritaire comités wijken af van het principe dat de bijzaak de hoofdzaak volgt en preciseren dat een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124), of op basis van een bijkomstige activiteit (bijvoorbeeld het paritair comité voor het vermakelijkheidsbedrijf nr. 304);
een onderneming die verschillende activiteiten uitoefent zonder onderlinge verwantschap, uitgeoefend in verschillende lokalen met personeel dat uitsluitend wordt ingezet voor elk van deze activiteiten, kan onder verschillende paritaire comités vallen;
wanneer valabele argumenten kunnen worden verstrekt, bijvoorbeeld in functie van de traditie of van een oude gewoonte, kunnen verschillende paritaire comités worden toegekend.
```

### fps-employment-competent-joint-committee p-49c844a90909f0221fae7276 (context by lk-069f8763-be82-40b5-8204-c5abfae8db9d)

```text
Rol van de Algemene Directie van de Collectieve Arbeidsbetrekkingen
De Algemene Directie van de Collectieve Arbeidsbetrekkingen heeft een opdracht inzake informatie en advies aan de werkgevers en derden opdat deze op een efficiënte manier de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités (PDF, 165.44 KB) zouden kunnen naleven of doen naleven.
In de praktijk brengt de Algemene Directie van de Collectieve Arbeidsbetrekkingen, op verzoek van een werkgever of van een derde, advies uit tot bepaling van het bevoegd paritair comité, op basis van een onderzoek dat ter plaatse gebeurt door de Arbeidsinspectie - Algemene Directie Toezicht op de Sociale Wetten.
Het advies dat verstrekt wordt door de administratie heeft geen enkele bindende kracht en heeft geen enkel juridisch gevolg. Het advies vormt geen administratieve handeling.
Enkel de arbeidsrechtbank kan een bindend besluit nemen betreffende het behoren tot een paritair comité. Enkel de individuele geschillen kunnen echter voor de rechtbank komen, met name in geval van geschil tussen werkgever en werknemer betreffende de toepassing van de sectorale collectieve arbeidsovereenkomsten of tussen de werkgever en de RSZ of een Fonds voor Bestaanszekerheid betreffende de inning van de bijdragen. De beslissing van de rechtbank zal slechts een individuele draagkracht hebben en zal geen invloed hebben op sectoraal niveau.
```

### fps-employment-posting-sheet-pc124-en p-cab724112ff4b9f6383dffd9 (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 14. In the event of workers being posted in Belgium by a foreign employer in the year of service,
the document referred to in Article 10, paragraph 1, is sent to the employer or his/her representative in
Belgium.
The foreign employer or his/her representatives in Belgium are required to deliver the document to the
workers concerned at the latest by the date mentioned in the previous article.
```

### fps-employment-posting-sheet-pc124-en p-83469488be2b25600f816b6d (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 15. If the worker has not received the document by the date stated in Article 14, he/she must
contact his union or the collecting body referred to in Article 6 as soon as possible in order to find out
what the reason might be.
```

### fps-employment-posting-sheet-pc124-en p-e7938eb38a77ff5f013eb9bb (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 16. If the non-receipt of the document is due to the failure of the employer, the worker requests
him/her to correct the matter immediately and, if the latter fails to do so, complains to the Inspection
unit ‘Control of social legislation’. If the worker, despite his/her efforts, has still not received the
document six months after the date stated in Article 14, he/she must file a petition with the ‘Welfare
fund for construction workers’ with a view to obtaining further compensation from this fund. This
petition should include all necessary information concerning the complaint lodged against the
employer. If the claim is well founded, the ‘Welfare fund for construction workers’ provides the worker
with a document called ‘litigation document’ which corresponds to the value of the stamp he/she
should have been allocated.
```

### fps-employment-posting-sheet-pc124-en p-488c9c3e03044cb89f1f7696 (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 17. If the non-receipt of the document is due to the bankruptcy of the employer, the worker files
his claim for stamps directly with the ‘Welfare fund for construction workers’ within 45 days after the
adjudication of bankruptcy.
If the claim is proven, the ‘Welfare fund for construction workers’ provides the worker with a document
called ‘litigation document’ which corresponds to the value of the stamp he/she should have been
allocated.
```

### fps-employment-posting-sheet-pc124-en p-fa0ae5e057a41a664a2e8692 (context by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 18. If the non-receipt of the document is due to an incorrect worker’s address, the worker
communicates the correct address to the collecting body referred to in Article 6 in order to receive the
document.
```

### fps-employment-posting-sheet-pc124-fr p-b798d609ef5ad0706c7a016a (context by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 13. À la fin de l'exercice, l'organisme de perception visé à l'article 6 établit le document visé à
l'article 10, 1erralinéa et l'envoie à l'ouvrier, au plus tard : le 31 octobre suivant la fin de l'exercice fixé à
l'article 11, alinéa 2, 1°, s'il s'agit du timbre intempéries.
```

### fps-employment-posting-sheet-pc124-fr p-766ebb8aa0e562f021158495 (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 14. Par dérogation à l'article précédent, pour les ouvriers qui, au cours de l'exercice, ont été
détachés en Belgique au service d'un employeur étranger, le document visé à l'article 10, 1' alinéa est
envoyé à l'employeur ou à son représentant en Belgique.
CP 124 13
Dernière adaptation: 13/10/2026
L'employeur étranger ou son représentant en Belgique sont tenus de remettre le document aux
ouvriers concernés au plus tard à la date indiquée à l'article qui précède.
Art.15. Si l'ouvrier n'a pas reçu son document à la date indiquée à l'article 14, il contacte au plus vite
son organisation syndicale ou l'organisme de perception visé à l'article 6 afin d'en connaître la raison.
```

### fps-employment-posting-sheet-pc124-fr p-5e0c15cf66661c4311f5db9b (context by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 16. Si la non-réception du document est due à la défaillance de l'employeur, l'ouvrier demande à
son employeur de régulariser immédiatement la situation et, en l'absence d'une régularisation,
introduit une plainte auprès de l'Inspection pour le Contrôle des lois sociales.
Si, malgré ces démarches, l'ouvrier n'a pas été mis, six mois après les dates fixées à l'article 14, en
possession de son document, il lui incombe d'introduire une requête au Fonds de sécurité d'existence
des ouvriers de la construction en vue d'obtenir l'intervention supplétive dudit fonds, en joignant à sa
requête toutes les indications nécessaires concernant la plainte déposée à charge de son employeur.
Si la requête est fondée, le Fonds de sécurité d'existence des ouvriers de la construction délivre à
l'ouvrier un document dit "contentieux" correspondant à la valeur du timbre mérité.
```

### fps-employment-posting-sheet-pc124-fr p-fe71915d468abef04d5e1ad3 (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 17. Si la non-réception du document est due à la faillite de l'employeur, l'ouvrier introduit
directement sa créance pour timbres auprès du Fonds de sécurité d'existence des ouvriers de la
construction dans les 45 jours à dater du jugement déclaratif de la faillite.
Si la créance est prouvée, le Fonds de sécurité d'existence des ouvriers de la construction délivre à
l'ouvrier un document dit "contentieux" correspondant à la valeur du timbre mérité.
```

### fps-employment-posting-sheet-pc124-fr p-fbc44469b802fc3a17badf7e (context by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 18. Si la non-réception du document est due à l'absence de coordonnées exactes de l'ouvrier, ce
dernier communique les coordonnées exactes à l'organisme de perception visé à l'article 6 afin de
recevoir le document.
```

### fps-employment-posting-sheet-pc124-en p-ecc7e450623b7d10139719e8 (context by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 22. Unionized workers apply to the paying body of the union to which they belong. Both unionized
and non-unionized workers may also apply to the collecting body referred to in Article 6.
```

### fps-employment-posting-sheet-pc124-en p-013b6b182cb3b2109b2955d9 (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 23. As far as fidelity stamps are concerned, the amount of the stamps mentioned in the
documents referred to in chapter V will be paid starting on the Monday prior to 1 November following
the end of the year of service as set out in Article 11, paragraph 2, 1°.
The amount of the stamps delivered in accordance with Article 17 will be paid no later than one year
after the date of bankruptcy adjudication.
2.2.1.6 General provisions
```

### fps-employment-posting-sheet-pc124-en p-29f947f3d4087f1f112dc06d (context by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 24. The employers and temporary work agencies referred to in Article 1 must comply with the
guidelines issued by the collecting body referred to in Article 6 in implementation of this CLA.
2.2.1.7 Validity
```

### fps-employment-posting-sheet-pc124-en p-4a80187879340e4f37f259bb (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 13. At the end of the year of service, the collecting body referred to in Article 6 draws up the
document mentioned in Article 10, paragraph 1 and sends it to the worker at the latest by 31 October
following the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps
are concerned.
```

### fps-employment-posting-sheet-pc124-en p-b134840a047fbe35e48ac8ac (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year.
2.2.1.4 Provisions concerning the sending of the stamps by the employer
```

### fps-employment-posting-sheet-pc124-en p-6e51a45a0940e34c0a9c2c08 (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Art. 10. The collecting body (the non-profit making organisation called Employers’ Office for the
Organization and Supervision of the Welfare schemes (Office Patronal d'Organisation et de Contrôle
des Régimes de Sécurité d'Existence /Patronale Dienst voor Organisatie en Kontrole van de
Bestaanszekerheidsstelsels – OPOC/PDOK)) is responsible for providing the documents containing the
stamps to which workers are entitled and for which contributions were paid by their employer, in
accordance with chapter II of this agreement, for all quarters of the year of service in question. The
stamps, in accordance with Article 2, amount to 9% of the wages for the allocation of bad-weather
stamps.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-14553973-172a-405f-8052-d792e3b71d08, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### fps-employment-posting-sheet-pc124-en p-b5ba5eeb681e0dfd6db0b8ed (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 26.This CLA comes into effect on 1 September 2013 and is concluded for an indefinite period.
2.2.2 Seniority bonus
CLA of 14 May 2009 (93291) (R.D.28/04/2010 – B.O.G.16/06/2010)
2.2.2.1 Granting of a seniority bonus
```

### fps-employment-posting-sheet-pc124-en p-17a0e00e2a07c11c2ffd4aa1 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. The blue-collar worker who, as of 1st July 2009, has achieved an uninterrupted period of 25
years of seniority in the same company shall be entitled to a gross single premium of EUR 500.
For this purpose, the blue-collar worker must have worked at least one day during the period of one
year preceding the day on which he reaches that seniority.
The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at
the latest, on the next pay day.
```

### fps-employment-posting-sheet-pc124-en p-fe51fc7a0168ae2eeca6b039 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Without prejudice to Article 2, the blue-collar worker achieving, from 1st July 2009 on, an
uninterrupted period of 35 years in the same company, is entitled to a gross single premium of EUR
700.
For this purpose, the blue-collar worker must have worked at least one day during the period of one
year preceding the day on which he reaches that seniority.
The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at
the latest, on the next pay day.
2.2.2.2 Suppletive regime
```

### fps-employment-posting-sheet-pc124-en p-be2ae0162b9b289cfe4a7154 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. The present collective labour agreement is of a suppletive nature.
JC 124 14
Latest modification: 13/10/2026
2.2.2.3 Validity
```

### fps-employment-posting-sheet-pc124-fr p-bd602421f64c118b4668de02 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est
conclue pour une durée indéterminée.
2.2.2 Prime d'ancienneté
CCT du 19 mai 2009 (93291) (A.R. 28/04/2010 - M.B. 16/06/2010)
2.2.2.1 Octroi d'une prime d'ancienneté
```

### fps-employment-posting-sheet-pc124-fr p-dbf3cc9ba37838441066c7d4 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. L'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté ininterrompue de 25 ans dans la
même entreprise, a droit à une prime unique brute de 500 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
```

### fps-employment-posting-sheet-pc124-fr p-c8f623f83f1d5245a06805c7 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Sans préjudice de l'article 2, l'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté
ininterrompue de 35 ans dans la même entreprise, a droit à une prime unique brute de 700 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
2.2.2.2 Régime supplétif
```

### fps-employment-posting-sheet-pc124-fr p-0cd4f8345d5219d98c80b822 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. La présente convention collective de travail a un caractère supplétif.
2.2.2.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-en p-8652a895785e61eacc4b944c (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 7. This CLA comes into effect on 1 July 2009 and is concluded for an indefinite period
2.2.3 Work in successive shifts
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.3.1 Work in successive shifts
```

### pc124-cao-2009-05-14-seniority-bonus p-65492bb022086b11994603a1 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Neerlegging-Dépôt: 25/05/2009
Regist.-Enregistr.: 03/08/2009
N°: 93291/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 14mei 2009 CCTdu14mei2009
Anciënniteitspremie Prime d'ancienneté
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2009-05-14-seniority-bonus p-5fe4f31df8c59cdd3d586dea (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondernemingen die onder de bevoegdheid des entreprises ressortissant à la Commission
van het Paritair Comité voor het Bouwbedrijf ressor- Paritaire de la Construction.
teren.
Onder "arbeiders" wordt verstaan, de arbeiders en L'on entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Hoofdstuk 2 - Toekenning van een Chapitre 2 - Octroi d'une prime
anciënniteitspremie d'ancienneté
```

### pc124-cao-2009-05-14-seniority-bonus p-23f290a7dfdcd896193d8dae (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 2. Een arbeider, die vanaf 1 juli 2009 een Article 2. L'ouvrier qui atteint, à partir du 1erjuillet
ononderbroken anciënniteit van 25 jaar binnen de- 2009, une ancienneté ininterrompue de 25 ans
zelfde onderneming bereikt, heeft recht op een één- dans la même entreprise, a droit à une prime
malige brutopremie van 500 €. unique brute de 500 €.
Hiertoe is vereist dat de arbeider minstens één dag L'ouvrier doit à cet effet avoir travaillé au moins un
gewerkt heeft in een période van één jaar die voor- jour dans la période d'un an qui précède le jour où il
afgaat aan de dag waarop hij betreffende anciënni- atteint cette ancienneté.
teit bereikt.
De werkgever is gehouden de bedoelde premie te L'employeur est tenu de payer la prime visée le jour
betalen op de dag dat de werknemer zijn anciën- où le travailleur acquiert son ancienneté, ou au plus
niteit verwerft, of ten laatste, op de eerstvolgende tard, lors du prochain jour de paie.
betaaldag.
```

### pc124-cao-2009-05-14-seniority-bonus p-8cf5419b2a4a576b619f69dc (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 3. Onverminderd artikel 2, heeft een arbei- Article 3. Sans préjudice de l'article 2, l'ouvrier qui
der die vanaf 1 juli 2009 een ononderbroken atteint, à partir du 1 e r juillet 2009, une ancienneté
anciënniteit van 35 jaar binnen dezelfde ininterrompue de 35 ans dans la même entreprise,
onderneming bereikt, recht op een éénmalige a droit à une prime unique brute de 700 €.
brutopremie van 700 €.
Hiertoe is vereist dat de arbeider minstens één dag L'ouvrier doit à cet effet avoir travaillé au moins un
gewerkt heeft in een période van één jaar die jour dans la période d'un an qui précède le jour où il
voorafgaat aan de dag waarop hij betreffende atteint cette ancienneté.
anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te L'employeur est tenu de payer la prime visée le jour
betalen op de dag dat de werknemer zijn où le travailleur acquiert son ancienneté, ou au plus
anciënniteit verwerft, of ten laatste, op de tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
Anciënniteitspremie - CAO - 14/05/2009 - CCT - Prime d'ancienneté - 1
Hoofdstuk 3 - Suppletieve regeling Chapitre 3 - Régime supplétif
```

### pc124-cao-2009-05-14-seniority-bonus p-e66941a02872e23117b53828 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 4. Deze collectieve arbeidsovereenkomst is Article 4. La présente convention collective de tra-
suppletief. vail a un caractère supplétif.
Hoofdstuk 4 - Overgangsbepalingen Chapitre 4 - Dispositions transitoires
```

### pc124-cao-2009-05-14-seniority-bonus p-30d88404ec1b8f2d002a1faa (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 5. De arbeiders die de anciënniteitspremie Article 5. Les ouvriers qui ont bénéficié de la prime
genoten hebben voor 25 jaar anciënniteit binnen d'ancienneté pour une ancienneté ininterrompue de
dezelfde onderneming, bepaald in de CAO's van 2 25 dans la même entreprise, fixée dans les CCT
juni 2005 en 21 juni 2007 betreffende de des 2 juin 2005 et 21 juin 2007 concernant la prime
anciënniteitspremie, of elk ander équivalent d'ancienneté, ou de tout autre avantage équivalent,
voordeel, hebben geen recht op het verschil tussen ne peuvent pas prétendre à la différence entre le
het bedrag bepaald in de voormelde CAO's en het montant tel que défini par les CCT précitées et le
bedrag bepaald in artikel 2 van deze overeenkomst. montant déterminé par l'article 2 de la présente
convention.
```

### pc124-cao-2009-05-14-seniority-bonus p-8e86ee5cb1c629bb58a47c23 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 6. De arbeiders die de anciënniteitspremie Article 6. Les ouvriers qui ont bénéficié de la prime
genoten hebben voor 35 jaar anciënniteit binnen d'ancienneté pour une ancienneté ininterrompue de
dezelfde onderneming, bepaald in de CAO van 21 35 dans la même entreprise, fixée dans la CCT du
juni betreffende de anciënniteitspremie, of elk ander 21 juin 2007 concernant la prime d'ancienneté, ou
équivalent voordeel, hebben geen recht op het de tout autre avantage équivalent, ne peuvent pas
verschil tussen het bedrag bepaald in de voormelde prétendre à la différence entre le montant tel que
CAO en het bedrag bepaald in artikel 3 van deze défini par la CCT précitée et le montant déterminé
overeenkomst. par l'article 3 de la présente convention.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2009-05-14-seniority-bonus p-d7ca0d1a511dd2581bb6583d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 7. Deze collectieve arbeidsovereenkomst Article 7. La présente convention collective de
treedt in werking op 1 juli 2009 en vervangt de CAO travail entre en vigueur le 1 e r juillet 2009 et
van 21 juni 2007 betreffende de remplace la CCT du 21 juin 2007 concernant la
anciënniteitspremie. prime d'ancienneté .
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée, étant
dien verstande dat ze te allen tijde kan worden aan- entendu qu'elle peut, en tout temps, être mise en
gepast aan bepalingen van andere in het Paritair concordance avec les dispositions d'autres conven-
Comité voor het Bouwbedrijf gesloten collectieve tions collectives de travail conclues au sein de la
arbeidsovereenkomsten. Commission Paritaire de la Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par l'une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois, signifié par let-
maanden. De opzegging wordt betekend bij aange- tre recommandée au Président de la Commission
tekend schrijven, gericht aan de Voorzitter van het Paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Anciënniteitspremie - CAO - 14/05/2009 - CCT - Prime d'ancienneté - 2
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-4e4723f304745cdb63c1b5b6 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
37534 BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 1932 [2010/202190] F. 2010 — 1932 [2010/202190]
28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend 28 AVRIL 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 14 mei 2009, collective de travail du 14 mai 2009, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende Commission paritaire de la construction, relative à la prime
de anciënniteitspremie (1) d’ancienneté (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-8c0080f7e38e2009273a5b8e (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-d6b4668561f7394a4a660ae8 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 mei 2009, geslo- du 14 mai 2009, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la prime d’ancienneté.
anciënniteitspremie.
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-cf710d441e444ff40c8f27d2 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 28 april 2010. Donné à Bruxelles, le 28 avril 2010.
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
Collectieve arbeidsovereenkomst van 14 mei 2009 Convention collective de travail du 14 mai 2009
Anciënniteitspremie Prime d’ancienneté
(Overeenkomst geregistreerd op 3 augustus 2009 onder het nummer (Convention enregistrée le 3 août 2009
93291/CO/124) sous le numéro 93291/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-df33359e71a8302b3ffa7051 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. La présente convention collective de travail s’applique
op de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. compétence de la Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. L’on entend par ″ouvriers″ : les ouvriers et les ouvrières.
HOOFDSTUK II. - Toekenning van een anciënniteitspremie CHAPITRE II. — Octroi d’une prime d’ancienneté
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-0ede01a00cdd76b42b4dc58f (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 6. De arbeiders die de anciënniteitspremie genoten hebben voor Art. 6. Les ouvriers qui ont bénéficié de la prime d’ancienneté pour
35 jaar anciënniteit binnen dezelfde onderneming, bepaald in de une ancienneté ininterrompue de 35 ans dans la même entreprise, fixée
collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de dans la convention collective de travail du 21 juin 2007 concernant la
anciënniteitspremie, of elk ander equivalent voordeel, hebben geen prime d’ancienneté, ou de tout autre avantage équivalent, ne peuvent
recht op het verschil tussen het bedrag bepaalde in de voormelde pas prétendre à la différence entre le montant tel que défini par la
collectieve arbeidsovereenkomst en het bedrag in artikel 3 van deze convention collective de travail précitée et le montant déterminé par
overeenkomst. l’article 3 de la présente convention.
HOOFDSTUK V. — Geldigheidsduur CHAPITRE V. — Durée de validité
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-b52d1f29ace498d874086b87 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 7. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 7. La présente convention collective de travail entre en vigueur
1 juli 2009 en vervangt de collectieve arbeidsovereenkomst van le 1er juillet 2009 et remplace la convention collective de travail du
21 juni 2007 betreffende de anciënniteitspremie. 21 juin 2007 concernant la prime d’ancienneté.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat Elle est conclue pour une durée indéterminée, étant entendu qu’elle
ze ten allen tijde kan worden aangepast aan bepalingen van andere in peut, en tout temps, être mise en concordance avec les dispositions
het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids- d’autres conventions collectives de travail conclues au sein de la
overeenkomsten. Commission paritaire de la construction.
Zij kan door één van de partijen worden opgezegd met in achtne- Elle peut être dénoncée par l’une des parties, moyennant un préavis
ming van een opzeggingstermijn van zes maanden. De opzegging de six mois, signifié par lettre recommandée adressée au président de la
wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 28 avril 2010.
28 april 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-8fb2f6bc016743cc5ebdebc9 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
N. 2010 — 1933 [C − 2010/12112] F. 2010 — 1933 [C − 2010/12112]
28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend 28 AVRIL 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 16 decem- collective de travail du 16 décembre 2008, conclue au sein de la
ber 2008, gesloten in het Paritair Comité voor de bewakings- en/of Commission paritaire pour les services de gardiennage et/ou de
toezichtsdiensten, betreffende de barema’s van toepassing in de surveillance, relative aux barèmes en vigueur dans le secteur (1)
sector (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-7668d6bb12729e12bd0883ad (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. Een arbeider, die vanaf 1 juli 2009 een ononderbroken Art. 2. L’ouvrier qui atteint, à partir du 1er juillet 2009, une
anciënniteit van 25 jaar binnen dezelfde onderneming bereikt, heeft ancienneté ininterrompue de 25 ans dans la même entreprise, a droit à
recht op een éénmalige brutopremie van 500 EUR. une prime unique brute de 500 EUR.
Hiertoe is vereist dat de arbeider minstens één dag gewerkt heeft in L’ouvrier doit à cet effet avoir travaillé au moins un jour dans la
een periode van één jaar die voorafgaat aan de dag waarop hij période d’un an qui précède le jour où il atteint cette ancienneté.
betreffende anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te betalen op de dag L’employeur est tenu de payer la prime visée le jour où le travailleur
dat de werknemer zijn anciënniteit verwerft, of ten laatste, op de acquiert son ancienneté, ou au plus tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-0b59ab5e154cf147d108ec0d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Onverminderd artikel 2, heeft een arbeider die vanaf 1 juli 2009 Art. 3. Sans préjudice de l’article 2, l’ouvrier qui atteint, à partir du
een ononderbroken anciënniteit van 35 jaar binnen dezelfde onderne- 1er juillet 2009, une ancienneté ininterrompue de 35 ans dans la même
ming bereikt, recht op een éénmalige brutopremie van 700 EUR; entreprise, a droit à une prime unique brute de 700 EUR.
BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE 37535
Hiertoe is vereist dat de arbeider minstens één dag gewerkt heeft in L’ouvrier doit à cet effet avoir travaillé au moins un jour dans la
een periode van één jaar die voorafgaat aan de dag waarop hij période d’un an qui précède le jour où il atteint cette ancienneté.
betreffende anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te betalen op de dag L’employeur est tenu de payer la prime visée le jour où le travailleur
dat de werknemer zijn anciënniteit verwerft, of ten laatste, op de acquiert son ancienneté, ou au plus tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
HOOFDSTUK III. — Suppletieve regeling CHAPITRE III. — Régime supplétif
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-d513229099e749bcbff60d59 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is suppletief. Art. 4. La présente convention collective de travail a un caractère
supplétif.
HOOFDSTUK IV. — Overgangsbepalingen CHAPITRE IV. — Dispositions transitoires
```

### fps-employment-posting-sheet-pc124-en p-46c8763cc0c3b461962e8f6d (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the
request of the employer, travel to the place of work alone in a commercial vehicle and for whom
collective transport is not possible, are fixed as follows:
JC 124 25
Latest modification: 13/10/2026
Total distance actually Mobility allowance per km
travelled per day round trip
0 - 59 km 0.1000EUR
60 - 77 km 0.1060 EUR
78 - 103 km 0.1085 EUR
104 - 129 km 0.1110 EUR
130 - 155 km 0.1162 EUR
156 - 207 km 0.1209 EUR
208 - 259 km 0.1236 EUR
260 km and + 0.1261 EUR
```

### fps-employment-posting-sheet-pc124-en p-7ebbe87a3f17046b8c70091a (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§5. By way of derogation from §3 and §4, a manual worker who drives staff to and from the place of
work outside working hours with a vehicle provided by the employer shall be entitled, having regard to
the distances to be covered and the special costs incurred on behalf of the employer, to a mobility
allowance as lump-sum compensation. That allowance is equal to EUR 0,1579 per kilometre actually
driven from the first kilometre. Existing expenses, which are at least equivalent, shall continue to
apply.
If the travel time per trip exceeds 2 hours, there must be two drivers.
A driver who, at the employer's request, drives staff to the workplace and/or back with an employer's
vehicle shall receive the mobility allowance for driver for the entire journey, i.e. also for the journey
they make alone.
```

### fps-employment-posting-sheet-pc124-en p-ae0ba3728bb8fcf49808664c (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§6. Drivers who do not drive staff and who do not meet the conditions set out in §4, receive the
"passenger" allowance as set out in §3.
```

### fps-employment-posting-sheet-pc124-en p-a6f4b942733390d437ec934c (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Article 6. The worker who travels by bicycle shall receive a bicycle travel allowance instead of a
reimbursement of travel expenses and the mobility allowance referred to in Articles 4 and 5 of this
collective labour agreement. The bicycle travel allowance amounts to € 0.32 per kilometre actually
travelled.
By way of derogation from the preceding paragraph, the amount of the bicycle travel allowance is
equal to the amount per kilometre set in accordance with Article 6 of CLA nr. 164, concluded by the
National Labour Council on January 24th, 2023, concerning the employer's contribution for journeys
made by bicycle by the worker between home and workplace, if this amount is higher than the amount
set out in the preceding paragraph.
```

### fps-employment-posting-sheet-pc124-fr p-36105d66673461f938e279f8 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§ 4. Par dérogation au § 3, les montants de base de l'indemnité de mobilité pour les ouvriers qui, à la
demande de l'employeur, se rendent seul au chantier avec un véhicule de l'entreprise et pour lesquels
un transport collectif n'est pas possible, sont fixés comme suit :
Distance totale réellement Indemnité de mobilité par
parcourue par jour km aller et retour
0 - 59 km 0,1000 EUR
60 - 77 km 0,1060 EUR
78 - 103 km 0,1085 EUR
104 -129 km 0,1110 EUR
130 - 155 km 0,1162 EUR
156 - 207 km 0,1209 EUR
208 - 259 km 0,1236 EUR
260 km et plus 0,1261 EUR
```

### fps-employment-posting-sheet-pc124-fr p-cfd84dab69d816a1898a07fc (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§ 5. Par dérogation aux §§ 3 et 4, l'ouvrier qui conduit du personnel jusqu'au et du lieu de travail, en
dehors des heures de travail, avec un véhicule mis à disposition par l'employeur, a droit, eu égard aux
distances à parcourir et aux frais particuliers exposés pour compte de l'employeur, à une indemnité
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est égale à 0,1579 EUR par kilomètre
réellement parcouru dès le premier kilomètre. Les défraiements de frais existants, au moins
équivalents, restent d'application.
CP 124 27
Dernière adaptation: 13/10/2026
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y avoir deux chauffeurs.
Le chauffeur qui, à la demande de l'employeur, conduit du personnel jusqu'au lieu de travail et/ou
retour avec un véhicule de l'employeur reçoit l'indemnité de mobilité "chauffeur" pour le trajet complet,
donc également pour le trajet qu'il parcourt seul.
```

### fps-employment-posting-sheet-pc124-fr p-48e27f37cbe03af5d42046f5 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§ 6. Le chauffeur qui ne conduit pas de personnel et qui ne répond pas aux conditions fixées au § 4,
reçoit l'indemnité "passager", comme fixée au § 3.
```

### pc124-cao-2019-09-30-travel p-264f6e03578ba20b36661db6 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants
basisbedragen van de mobiliteitsvergoeding voor de base de l'indemnité de mobilité pour les
de arbeiders die op vraag van de werkgever met l'ouvriers qui, à la demande de l'employeur, se
een bedrijfsvoertuig zich alleen verplaatsen naar rendent seul au chantier avec un véhicule de
de werf en voor wie geen collectief vervoer l'entreprise et pour lesquels un transport collectif
mogelijk is, als volgt vastgesteld: n'est pas possible, sont fixés comme suit:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0650 o à 59 km € 0,0650
60 tot 77 km € 0,0710 60 à 77 km €0,0710
78 tot 103 km € 0,0735 78 à 103 km € 0,0735
104 tot 129 km € 0,0760 104 à 129 km € 0,0760
130 tot 155 km € 0,0812 130 à 155 km € 0,0812
156 tot 207 km € 0,0859 156 à 207 km € 0,0859
208 tot 259 km € 0,0886 208 à 259 km € 0,0886
260 km en meer € 0,0911 260 km et plus € 0,0911
```

### pc124-cao-2019-09-30-travel p-ad7d129ea825d1542ad3d7ff (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,
arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du
vervoert, buiten de werkuren met een voertuig ter lieu de travail, en dehors des heures de travail,
beschikking gesteld door de werkgever, gelet op de avec un véhicule mis à disposition par l'employeur,
afstanden die moeten worden afgelegd en de a droit, eu égard aux distances à parcourir et aux
bijzondere onkosten eigen aan de werkgever, recht frais particuliers exposés pour compte de
ten titel van forfaitaire compensatie op een l'employeur, à une indemnité corrigée de mobilité à
gecorrigeerde mobiliteitsvergoeding. Deze is gelijk titre de compensation forfaitaire. Celle-ci est égale
aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès
vanaf de eerste kilometer. Bestaande le premier kilomètre. Les défraiements de frais
onkostenvergoedingen die minstens gelijkwaardig existants, au moins équivalents, restent
zijn blijven van kracht. d'application.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours
twee chauffeurs. dépasse 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling conduit du personnel jusqu'au lieu de travail et/ou
vervoert en/of terug met een voertuig van de retour avec un véhicule de l'employeur reçoit
werkgever, ontvangt de mobiliteitsvergoeding l'indemnité de mobilité "chauffeur" pour le trajet
chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il
traject dat hij alleen rijdt. parcourt seul.
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-1e70e0e4e2753fab4c9855d0 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
tot € 0,1579, blijven de volgende bepalingen van
kracht:
1. De arbeider die personeel naar en van de 1. L'ouvrier qui transporte du personnel à
werkplaats vervoert, buiten de werkuren destination et en provenance du lieu de
met een voertuig ter beschikking gesteld travail, en dehors des heures de travail au
door de werkgever, heeft, gelet op de moyen d'un véhicule mis à la disposition
afstanden die moeten worden afgelegd en par l'employeur, a droit à une indemnité de
mobilité corrigée à titre de de
de bijzondere onkosten eigen aan de
compensation forfaitaire, compte tenu des
werkgever, recht ten titel van forfaitaire
distances à parcourir et des dépenses
compensatie op een gecorrigeerde
spéciales propres à l'employeur. Cette
mobiliteitsvergoeding. Deze is gelijk aan €
indemnité s'élève à 0,1316 Euro par
0,1316 per werkelijk afgelegde kilometer
kilomètre effectivement parcouru dès le
vanaf de eerste kilometer. Bestaande
premier kilomètre. Les défraiements
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Inhoudstafel
```

### fps-employment-posting-sheet-pc124-en p-e5329d98c176b1761ba1f84a (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§3. For manual workers using a means of transport other than rail, the amount of the mobility
allowance varies according to the total distance actually travelled per day, as shown in the table
below. The daily amount of the mobility allowance is obtained by multiplying the basic amount by the
total number of kilometres actually travelled.
Total distance actually Mobility allowance per km
travelled per day round trip
0 -59 km 0.0619 EUR
60 - 77 km 0.0676 EUR
78 - 103 km 0.0700 EUR
104 -129 km 0.0724 EUR
130 -155 km 0.0773 EUR
156 - 207 km 0.0818 EUR
208 -259 km 0.0844 EUR
260 km and + 0.0868 EUR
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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-80abac44-1556-497d-8a44-b0268160292a)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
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

### posting-act-2002 p-d82efe54064af5d9954df742 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-d9cee5c8d2c750c3d3a3215f (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 6. § 1. In geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, die noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is artikel 5 niet van toepassing, voor wat de loonvoorwaarden en de reglementering inzake jaarlijkse vakantie betreft, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt.
§ 2. Paragraaf 1 is niet van toepassing op de door de Koning bepaalde activiteiten in de bouwsector.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-80abac44-1556-497d-8a44-b0268160292a)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### fps-employment-posting-sheet-pc124-en p-3a6513328c3023e00887e720 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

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

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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

### fps-employment-posting-sheet-pc124-en p-28515294c67895ae608f94b3 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in
paragraph 1 and to the temporary work agencies supplying them.
In accordance with the provision of Article12 of the Act of 24 July 1987 on temporary employment and
the supply of workers for a user, this agreement also applies to temporary workers employed by a
company referred to in paragraph 1 and to the temporary work agencies supplying them.
This CLA is not applicable to people employed with a student employment contract.
```

### fps-employment-posting-sheet-pc124-en p-da8e1e632877f43541dca2b3 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
§ 2. In accordance with Article 5 of the Act of 5 March 2002 implementing Directive 96/71/EC of the
European Parliament and of the Council of 16 December 1996 concerning the posting of workers in
JC 124 11
Latest modification: 13/10/2026
the framework of the provision of services and establishing a simplified system of social
documentation for undertakings posting workers to Belgium, the fidelity stamps and bad-weather
stamps referred to in this agreement are part of the salary and working conditions to be complied with
by any foreign employer posting workers to Belgium and whose activity falls within the competence of
the Joint Committee for the construction sector
The provisions of this agreement concerning the payment of the contributions and the allocation and
valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the
Member States of the European Union, nor to the workers they temporarily post to Belgium if these
workers are already receiving benefits for their period of employment in Belgium, which are
comparable to the fidelity stamps.
A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is
subject to in his/her country, is obliged to pay a bonus on top of the normal wage (end-of-year bonus,
Christmas bonus or 13th month). Usually this bonus is granted every year and the amount
corresponds approximately to one month's salary. This does not concern allowances with regard to
the workers' annual holidays, nor secondment allowances. The provisions of this agreement
concerning the payment of the contributions and the allocation and valuation of the bad-weather
```

### fps-employment-posting-sheet-pc124-en p-b641a094bbf258fd4fb1f27c (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium.
```

### fps-employment-posting-sheet-pc124-en p-4881192e1ddfe08b6ea02b3c (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
§3. Foreign employers are required to register with the collecting body defined in Article 6. Foreign
employers automatically satisfy the aforementioned obligation by submitting the Limosa declaration,
pursuant to Chapter 8 of Title IV of the Programme act (I) of 27 December 2006, which refers to
'construction' as the nature of the services provided as part of the secondment in Belgium and
answers the question whether the worker is paid a bonus comparable to the fidelity stamp benefit
referred to in this collective labour agreement.
When the foreign employer invokes a similar arrangement, the aforementioned collecting body will
assess whether or not this arrangement is comparable in accordance with the previous paragraph and
will report its findings to the foreign employer. If necessary, the foreign employer will provide the
aforementioned collecting body with all necessary information at the latter's request. The finding of
the aforementioned collecting body that the provisions of this agreement on the payment of the
contributions and the allocation and valuation of the fidelity stamps do not apply to a foreign
employer, is only valid provided the Inspection unit ‘Control of Social Legislation’ finds no evidence
that shows that this foreign employer does not pay a comparable bonus after all.
2.2.1.2 Contributions intended to allocate the stamps
Art.2. The companies which are competent under Article 1 and the temporary work agencies must pay
to the Welfare Fund for the Construction Workers a global contribution of 9.12 %, 9 % of which is
intended to allocate the fidelity stamps to their workers while the remaining 0.12 % is intended to
cover the management costs.
```

### fps-employment-posting-sheet-pc124-fr p-dc807e46c9af2adbd467f22a (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une
entreprise visée à l'alinéa1er, et aux agences d'intérim qui les mettent à disposition.
Conformément à la disposition de l'article 12 de la loi du 24 juillet 1987 sur le travail temporaire, le
travail intérimaire et la mise de travailleurs à la disposition d'utilisateurs, cette convention s'applique
également aux intérimaires occupés chez une entreprise visée à l'alinéa 1, et aux agences d'intérim
qui les mettent à disposition.
La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un
contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de
travail.
```

### fps-employment-posting-sheet-pc124-fr p-e72561bcb6bb98560d00da61 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
§ 2. Conformément à l'article 5 de la loi du 5 mars 2002 transposant la directive 96/71/CE du
Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs
effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de
documents sociaux par les entreprises qui détachent des travailleurs en Belgique, les timbres fidélité
et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et
de salaire que doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique
et dont l'activité relève de la compétence de la Commission paritaire de la construction.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres fidélité ne s'appliquent toutefois pas à l'employeur étranger établi dans l'un
des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,
lorsque ces ouvriers bénéficient déjà, pour la période de leur occupation, d'avantages comparables
aux timbres fidélité.
Un régime comparable aux timbres fidélité implique que l'employeur est tenu, en application des
régimes en vigueur dans son pays, de payer en plus du salaire normal, une prime (prime de fin
d'année, prime de Noël ou 13ème mois). En général, il s'agit d'une prime qui est octroyée chaque
année et dont le montant correspond environ à un mois de salaire. Les indemnités relatives aux
vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres intempéries ne s'appliquent pas aux employeurs étrangers et aux ouvriers
qu'ils occupent temporairement en Belgique. L'employeur étranger reste tenu de respecter les
```

### fps-employment-posting-sheet-pc124-fr p-8ae13b3f96f9d3f73b50f4b6 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
dispositions légales générales belges qui assurent l'octroi d'un salaire journalier garanti de manière
complète en cas d'interruption d'une journée de travail suite à des intempéries.
```

### fps-employment-posting-sheet-pc124-fr p-85356479ee31cc32260bbe37 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
§3. Un employeur étranger est tenu de s'inscrire auprès de l'organisme de perception visé à l'article 6.
Un employeur étranger satisfait à l'obligation précitée par le biais de la déclaration Limosa, en
application du chapitre 8 du titre IV de la loi-programme (I) du 27 décembre 2006, dans laquelle il
indique que la "construction" est la nature des services effectués dans le cadre du détachement en
Belgique et dans laquelle il répond également à la question de savoir si une prime comparable à
l'avantage du timbre fidélité visé par la présente convention collective de travail est versée à l'ouvrier.
CP 124 12
Dernière adaptation: 13/10/2026
Lorsque un employeur étranger invoque un régime comparable, l'organisme de perception
susmentionné juge si le régime est équivalent ou non conformément à l'alinéa précédent, et
communique ses constatations à l'employeur étranger. Le cas échéant, l'employeur étranger fournit
des informations nécessaires complémentaires à l'organisme de perception susmentionné, à la
demande de ce dernier.
La constatation de l'organisme de perception susmentionné que les dispositions de la présente
convention concernant le paiement des cotisations et l'émission et la valorisation des timbres fidélité
ne s'appliquent pas à un employeur étranger, vaut sous réserve que l'Inspection pour le Contrôle des
Lois Sociales n'émette pas de constatations selon lesquelles cet employeur étranger ne verse malgré
tout pas de prime comparable.
2.2.1.2 Cotisations destinées à l'octroi des timbres
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-63c2236f55a7abc8e29c95ce (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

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
Inhoudstafel van 11 juli 2019
Numac : 2019202458
2019202458
```

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

### fps-employment-posting-sheet-pc124-en p-b226cfbdc65b440951ee4527 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Art. 4. § 1. The contributions referred to in Article 2 are calculated on the total gross salary of the
workers and temporary staff members mentioned on the quarterly DMFA declaration.
```

### fps-employment-posting-sheet-pc124-en p-1f1a3b53cef952a953d6d721 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
Art. 10. A worker who receives a mobility allowance on an annual basis (January-December) for a total
of 28 500 kilometres or more, is entitled to a "mobility day", which can be taken by mutual agreement
with the employer.
The employer pays the normal salary for the "mobility day", calculated in accordance with the R.D.of
18 April 1974, which determines the general manner of implementation of the Act of 4 January 1974
concerning public holidays.
The "mobility day" shall be taken by mutual agreement with the employer no later than 31 March
following the year to which the "mobility day" relates.
The employer shall only owe the normal salary if the "mobility day" is actually taken up. They do not
have to pay the salary for that day if the worker does not take up the “mobility day” or has not been
able to do so due to suspension or termination of the contract.
This article 10 comes into effect on 1 September 2023 for an indefinite period.
5 Welfare fund
Legal basis:
CLA of 12 September 2013 (117345), as amended by the CLA of 14 February 2019 (151099)
(R.D.28/04/2014 - B.O.G.19/08/2014)
(R.D.23/06/2019 - B.O.G.11/07/2019)
The fidelity stamps (= end-of-year bonus) are part of the salary and working conditions to be complied
with by any foreign employer posting workers to Belgium and whose activity falls within the
competence of the Joint Committee for the construction sector.
```

### fps-employment-posting-sheet-pc124-en p-e66c9dddfbcc0d09d85398a8 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
This advantage is not paid directly by the employer to his blue collar workers. It is allocated by the
Welfare fund of the sector and the employer pays a contribution to the Fund to finance the benefit.
The foreign employer located in one of the Member States of the European Union may be exempted
from this contribution if he can demonstrate that the posted blue collar workers are already receiving
benefits, for their period of employment in Belgium, which are comparable to the fidelity stamps,
pursuant to the rules which their employer is subject to in his/her country of location.
Foreign employers are required to register with the collecting body Employer’s Office for the
Organisation and Control of Welfare Schemes (abbreviated OPOC/PDOK).
Foreign employers automatically satisfy the aforementioned obligation by submitting the Limosa
declaration, pursuant to Chapter 8 of Title IV of the Programme act (I) of 27 December 2006, which
refers to 'construction' as the nature of the services provided as part of the secondment in Belgium
JC 124 33
Latest modification: 13/10/2026
and answers the question whether the worker is paid a bonus comparable to the fidelity stamp benefit
referred to in this collective labour agreement .
When a foreign employer mentions a comparable scheme, the above-mentioned collecting body
assesses whether or not the scheme is comparable.
The companies which obtained no exemption in accordance with the above procedure, must pay a
contribution of 9,12%, 9% of which is intended to allocate the fidelity stamps to their blue-collar
workers, while and 0,12% is intended to cover the management costs.
```

### fps-employment-posting-sheet-pc124-en p-7392e5363e176679151c7bd9 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
More information:
• Limosa website
• Employer’s Office for the Organisation and Control of Welfare Schemes (abbreviated
OPOC/PDOK)
Rue du Lombard, 34-42
1000 BRUSSELS
Tel.: +32 (0) 2 54.55.639
Fax: +32 (0) 2 54.55.903
foreign@opoc-pdok.be
• Welfare Fund of the blue collar workers in the building sector (fbz-fse Constructiv)
Rue Royale, 132 boîte 1
1000 BRUSSELS
Tel.: +32 (0) 2 20.96.565
Fax: +32 (0) 2 20.96.500
fbz@constructiv.be
http://www.constructiv.be
JC 124 34
```

### fps-employment-posting-sheet-pc124-fr p-56247a2ebd751fdcb452070c (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Art. 2. Les entreprises et les agences d'intérim visées à l'article 1 er sont redevables au Fonds de
sécurité d'existence des ouvriers de la construction d'une cotisation globale de 9,12% dont 9% sont
destinés à l'octroi de timbres fidélité à leurs ouvriers et 0,12% à couvrir les frais de gestion.
Art.4. § 1. Les cotisations visées à l’article 2 sont calculées sur la base des rémunérations brutes à
100% des ouvriers et intérimaires, figurant sur la déclaration DMFA trimestrielle.
```

### fps-employment-posting-sheet-pc124-en p-1451bf3bdfa57e2783cc87ec (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies.
2.1.2.2 Category I
```

### pc124-cao-2014-06-12-worker-categories p-2ecfcfdbc0f61a3e6a642827 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 3. Een aanvullende overeenkomst regelt be- Article 3. Une convention complémentaire régit cer-
paalde arbeidsvoorwaarden van de aan boord van taines des conditions de travail des ouvriers occupés
het baggermaterieel tewerkgestelde arbeiders, als- à bord du matériel de dragage, ainsi que des ouvriers
mede van de arbeiders die na het aanleggen van de occupés à la déverse après confection des digues, à
deen op het stort zijn tewerkgesteld, met uitzonde- l'exclusion de ceux occupés à la préparation de la
ring van diegenen die tewerkgesteld zijn aan de voor- déverse et au surhaussement des digues.
bereiding van het stort en aan het ophogen van de
dijken.
Een andere aanvullende overeenkomst regelt be- Une autre convention complémentaire régit certaines
paalde arbeidsvoorwaarden van de arbeiders tewerk- des conditions de travail des ouvriers occupés dans
gesteld in de betoncentrales die stortklaar beton pro- les centrales à béton qui produisent et fournissent du
duceren en leveren aan derden. béton préparé à des tiers.
Voor de bij deze aanvullende overeenkonnsten niet Les cas non visés par ces conventions complémen-
beoogde gevallen, geldt de huidige CAO. taires tombent sous l'application de la présente con-
vention collective de travail.
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers — 1
Hoofdstuk 2 — Categorieén van arbeiders: Chapitre 2 — Catégories d'ouvriers:
definities définitions
```

### pc124-cao-2014-06-12-worker-categories p-5949c77240f8785fc55561c2 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 4. Categorie I Article 4. Catégorie I
Tot de categorie I behoren de arbeiders: Appartiennent à la catégorie I:
de arbeiders die instaan voor de uitvoering van les ouvriers qui sont chargés de l'exécution de tra-
zeer eenvoudige werken, zoals de opruiming van vaux très simples, tels que le déblai du chantier,
de bouwplaats, het reinigen van de gebouwen en le nettoyage des bâtiments et des baraques, ainsi
van de keet, alsmede de uitvoering van werken que de l'exécution de travaux ne nécessitant au-
waarvoor geen enkele specialisatie vereist is, zo- cune spécialisation, tels que la manutention du
als voor het verplaatsen van materieel en materi- matériel et des matériaux;
alen;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profession-
en die geen bouwdiploma na voltijds onderwijs nelle et qui ne disposent pas d'un diplôme cons-
hebben behaeld, alsook diegenen die een oplei- truction après avoir suivi l'enseignement à temps
ding gevolgd hebben met vrucht in het kader van plein, ainsi que ceux qui ont suivi avec fruit une
het industrieel leerlingenwezen en de elterneren- formation dans le cadre de l'apprentissage indus-
de bouwopleiding. Voor deze arbeiders evalueert triel et l'apprentissage construction. Après 9 mois
de werkgever uiterlijk na 9 maanden de graad van tout au plus, l'employeur évalue le degré de com-
beroepsbekwaamheid en verhoogt, in geval van pétence professionnelle qu'ont atteint ces ouvriers
gunstige evaluatie, het loon tot minimaal dat van et augmente leur salaire dans le cas d'une éva-
categorie I A. luation positive, jusqu'au moins celui de la catégo-
rie I A.
```

### pc124-cao-2014-06-12-worker-categories p-58cee29776f0a9f979466860 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 5. Categorie I A Article 5. Catégorie I A
Tot de categorie I A behoren: Appartiennent à la catégorie I A:
- de arbeiders bedoeld in artikel 4 die naar het oor- - les ouvriers visés à l'article 4 qui selon l'apprécia-
deel van de werkgever blijk geven van een meer tion de l'employeur ont une aptitude supérieure à
dan gemiddelde bekwaamheid; la moyenne;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profes-
en die een bouwdiploma na voltijds onderwijs sionnelle et qui ont décroché un diplôme cons-
'hebben behaald. Na 6 maanden bedraagt hun truction après avoir suivi l'enseignement à temps
loon minimaal dat van categorie II. Binnen een plein. Après 6 mois, leur salaire s'élève à au
periode van maximum 24 maanden vanaf de aan- moins celui de la catégorie II. Dans une période
werving, gaan zij over naar categorie II A (zelfde de maximum 24 mois à compter de l'embauche,
werkgever). Naar het oordeel van de werkgever ils passent à la catégorie II A (même employeur).
kan de periode van 24 maanden verminderd wor- Cette période de 24 mois peut être réduite à l'ap-
den. préciation de l'employeur.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### fps-employment-posting-sheet-pc124-nl p-e32b843d513904262b4b26ab (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden
bepaald in deze CAO ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen,
zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die
in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### fps-employment-posting-sheet-pc124-nl p-b8cb2c3db9302475c07b874e (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO.
2.1.2.2 Categorie I
Art.4. Tot de categorie I behoren:
• de arbeiders die instaan voor de uitvoering van zeer eenvoudige werken, zoals de opruiming
van de bouwplaats, het reinigen van de gebouwen en van de keet, alsmede de uitvoering van
werken waarvoor geen enkele specialisatie vereist is, zoals voor het verplaatsen van materieel
en materialen;
• de arbeiders die hun beroepsloopbaan beginnen en die geen bouwdiploma na voltijds
onderwijs hebben behaald, alsook diegenen die een opleiding gevolgd hebben met vrucht in
het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze
arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid
en verhoogt, in geval van gunstige evaluatie, het loon tot minimaal dat van categorie I A.
PC 124 8
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-b1bf62a76edab3db64df4fe8 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
2.1.2.3 Categorie I A
```

### fps-employment-posting-sheet-pc124-en p-d57489d508777f0bd7cf10da (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Article 1. The provisions of this collective labour agreement concerning the granting of a mobility
allowance also apply to young people employed under an agreement in a dual learning system.
```

### fps-employment-posting-sheet-pc124-en p-e1f19cd2e0497565a492c4a5 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 2. § 1. Workers must travel between their home and the head office or workplace by their own
means unless the employer makes a vehicle available for such travel.
```

### fps-employment-posting-sheet-pc124-en p-99aa273b1a89e44f0c314ec5 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§ 2. The employer is obliged to contribute to the costs incurred by the manual worker. Such
intervention shall take the form of reimbursement of travel expenses, calculated on the basis of
railway fares, where the manual worker travels by their own means. It is supplemented by a mobility
allowance, which the manual worker also receives when they travel with a vehicle provided by the
employer.
A worker who travels by bicycle shall receive a bicycle travel allowance instead of reimbursement of
travel expenses and the mobility allowance.
Where the employer makes a vehicle available for travel, workers shall be reimbursed travel expenses
as provided for below for any journey between their home and the place of collection and shall receive
a mobility allowance for the entire journey. The "place of collection" is: the place agreed at company
level from which and to which the worker may use the vehicle provided by the employer.
```

### fps-employment-posting-sheet-pc124-en p-a22e291fe102061e9a39a9ff (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 3. The amount of the employer's contributions is calculated on the basis of the actual number of
kilometres travelled. The method and procedures for calculating the actual distance travelled shall be
determined in consultation at company level.
In the case of train journeys, the distance actually travelled will always be equal to the number of
kilometres mentioned on the train map or on the SNCB's website (distance to be consulted via the
“zoek biljetten en abonnementen/Recherche billets et abonnements" module under
“vervoersbewijzen/titres de transport" on www.belgiantrain.be).
JC 124 24
Latest modification: 13/10/2026
If the method of calculation is not fixed at company level or in the event of a dispute, the number of
kilometres to be compensated is then determined with the help of the Google Maps route planner,
which is available on the Internet (https://www.google.be/maps). When using this route planner, the
actually travelled journey must be taken into account.
```

### fps-employment-posting-sheet-pc124-fr p-0b7a79fb6ceded0e8c9fe24b (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre leur domicile et le siège social ou
le lieu de travail par leurs propres moyens sauf si l'employeur met un véhicule à disposition pour ces
déplacements.
```

### fps-employment-posting-sheet-pc124-fr p-94d2bec4d8514b1d49e75857 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§ 2. L'employeur est tenu d'intervenir dans les frais supportés par l'ouvrier. Cette intervention prend la
forme d'un remboursement des frais de déplacement, calculé sur la base des tarifs des chemins de
fer, lorsque l'ouvrier se déplace par ses propres moyens. Elle est complétée par une indemnité de
mobilité, dont l'ouvrier bénéficie également lorsqu'il se déplace avec un véhicule mis à disposition par
l'employeur.
Le travailleur qui se déplace à vélo reçoit une indemnité de déplacement à bicyclette au lieu d'un
remboursement des frais de déplacement et de l'indemnité de mobilité.
Lorsque l'employeur met un véhicule à disposition pour les déplacements, les travailleurs bénéficient
du remboursement des frais de déplacement tel que prévu ci-après pour leur déplacement éventuel
entre leur domicile et l'endroit de prise en charge, ainsi que de l'indemnité de mobilité pour la totalité
du trajet. L'endroit de prise en charge est l'endroit convenu au niveau de l'entreprise à partir duquel et
jusqu'où l'ouvrier peut utiliser le véhicule mis à disposition par l'employeur.
```

### fps-employment-posting-sheet-pc124-fr p-00a52256106da38214c276ef (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 3. Le montant des interventions de l'employeur est calculé sur la base du nombre réel de
kilomètres parcourus. Le mode et les modalités du calcul de la distance réellement parcourue sont
fixés en concertation au niveau de l'entreprise. En cas de déplacements en train, la distance
réellement parcourue sera toujours égale au nombre de kilomètres mentionné sur la carte-train ou sur
le site web de la SNCB (distance à consulter via le module "Quel titre de transport me convient le
mieux ?" sous "Billets & abonnements" sur www.belgiantrain.be).
Si le mode de calcul n'est pas fixé au niveau de l'entreprise ou en cas de contestation, le nombre de
kilomètres à indemniser est alors déterminé à l'aide du calculateur d'itinéraires Google Maps,
disponible sur Internet (https://www.google.be/maps). Lors de l'usage de ce calculateur d'itinéraires,
il y a lieu de tenir compte du trajet réellement parcouru.
```

### fps-employment-posting-sheet-pc124-fr p-3385c1e6d37875ec69a7f3c9 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Article 1er. Les dispositions de cette convention collective de travail relatives à l'octroi d'une
indemnité de mobilité sont également d'application aux jeunes occupés avec un contrat dans le cadre
d'un régime d'alternance.
```

### fps-employment-posting-sheet-pc124-en p-fd8cee00b6c142f32a77c5c7 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
article 6 is amended by the CLA 198496
```

### fps-employment-posting-sheet-pc124-en p-0acba0b2675f2f3d92ec3fa7 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 7. The employer's contribution is divided for accounting purposes into two parts. The first
concerns the normal routine travel between the home and the head office or place of collection. The
second concerns the excess travel to the construction site.
```

### fps-employment-posting-sheet-pc124-en p-08b772c65195b9ece2fdfcf2 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 8. Payment of the mobility allowance shall be made at the same time as the reimbursement of
travel expenses, thus supplementing the latter.
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 9. The pay slip shall include the amount of the mobility allowance.
The employer is required to issue a written breakdown to the worker every month.
The breakdown shall include per day the actual number of kilometres travelled according to the
method of calculation applied by the employer in accordance with Article 3 of this collective labour
agreement and the amount granted. The detail shall be issued at the same time as the pay slip.
JC 124 26
Latest modification: 13/10/2026
The manual worker individually or the trade union delegation collectively may exempt the employer
from this obligation.
No changes shall be made to the existing provisions at company level relating to the method and
procedures for calculating the distance actually travelled.
Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period.
Art.1 comes into effect on 1 January 2019.
```

### fps-employment-posting-sheet-pc124-en p-73b71d22e5786f312ac47f5b (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 4. The reimbursement of travel expenses is effective from the first kilometre.
For manual workers who travel by train, the amount of the reimbursement of travel expenses is set out
in scale A. This scale determines the weekly amount due for the distance in kilometres mentioned on
the train card or on the SNCB website.
For manual workers who use a means of transport other than rail, the travel expense reimbursement
amount is taken from pay scale B. This scale determines the weekly amount due for the total distance
actually travelled per day.
The amount of the reimbursement of travel expenses mentioned in scales A and B shall be adjusted
each time the railway fares are changed. The new scales shall each time be the subject of a document
which, with the agreement of the signatory parties to this agreement, shall be deposited at the
Registry of the Administration of Collective Labour Relations of the Federal Public Service
Employment, Labour and Social Dialogue.
If the manual worker uses several means of transport (train, bus, private vehicle, etc.) for their journey,
the contribution must be calculated separately for the journey for which the worker uses the train
(scale A) and for the journey for which they use other means of transport (scale B), and the amounts
thus obtained are then added together.
```

### fps-employment-posting-sheet-pc124-en p-b32d54becb6ec94b15037052 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 5. §1. Provided that the actual total distance travelled per day is at least 10 km, the mobility
allowance is due for all kilometres actually travelled.
```

### fps-employment-posting-sheet-pc124-en p-534c6f8dde347c1aa9361eed (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§2. For manual workers travelling by train, the daily amount of the mobility allowance is equal to EUR
0.0870 multiplied by the number of kilometres mentioned on the train map or on the SNCB website.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### fps-employment-posting-sheet-pc124-en p-7a8c3d24f71275b4942f1c09 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§3. By way of derogation from the first paragraph, the provisions of Articles 1 and 10 shall take effect
from January 1st, 2019 and shall be concluded for the same period of validity and subject to the same
conditions as those set out in §1.
4 Working hours
4.1 Working hours
Working hours on an annual basis: 38 hours.
* CLA of 22 December 2005 (78810) (R.D. 24/09/2006 – B.O.G. 15/12/2006)
This CLA comes into effect on 1 January 2006 for an indefinite period.
* CLA of 10 February 2022 (172954) (R.D. 08/01/2023- B.O.G. 30/03/2023), amended by CLA of 28 Oktober
2025 (196413) (he universal applicability of the CLA is requested)
This CLA comes into effect on 1 January 2023 and and ceases to be in force on 31 December 2026
* R.D. of 18 May 2022 setting the rest days granted to blue-collar workers employed by employers belonging to
the Joint Committee for Construction as a reduction in working hours (B.O.G. 13/06/2022)
4.2 Public Holidays
10 Public Holidays (R.D.18 April 1974 art.1) :
• New Year's Day (1/1)
• Easter Monday
• Labour Day (1/5)
• Ascension
• Whit Monday
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc, lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### fps-employment-posting-sheet-pc124-en p-14733e0436cc99b12374fb3f (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. The organizations that have signed the Collective Labour Agreement, explicitly agree:
• on the principle not to oppose the increase in the internal limit (article 26bis, § 1bis) or the
quota overtime (Article 26bis, § 2bis) to a maximum of 143 hours per year;
• not to negotiate additional benefits accompanying the increase of the internal limit (article
26bis, § 1bis) or of the quota of overtime (Article 26bis, § 2bis) to a maximum of 143 hours
per year
4.4.11.2 Section 2. Approval procedure
```

### fps-employment-posting-sheet-pc124-en p-95ab9ea4877946adec962547 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 10. § 1. The select committee (Article 44 of the joint labour agreement of December 22, 2005)
shall deliver reasoned decisions.
These decisions are taken by consensus of the members present, within a period of six weeks from
the date when the Chairman of the Joint Committee has received the full file as provided for in the
paragraph 2.
Upon a reasoned request from a member of the committee, the period of six weeks referred to in the
paragraph 1 may be extended by two weeks. The chairman of the Joint Committee shall inform the
employer of the extension of the period.
```

### fps-employment-posting-sheet-pc124-en p-2cb38b130da36579074e2a84 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. The file shall be complete when it contains all the documents and elements defined in this
agreement.
```

### fps-employment-posting-sheet-pc124-en p-ef5f9b810ff069bcd23d08fe (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. The powers of the select committee shall be strictly limited to the verification of the conformity of
the accession agreements and the acts of accession containing the provisions of this agreement.
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### fps-employment-posting-sheet-pc124-en p-03cd08522decc540d9ea85e1 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. In derogation of the § 1, the limits for the beginning and end of the working day for the companies
trading building materials, are established during the period from 1 April to 31 October at 5 a.m. and
7.30 p.m. for blue collar workers who are involved in the delivery of building materials. These rules
only apply however provided the employer has submitted an application to the Joint Bargaining
Committee 124.
4.4.9 Final provisions
```

### fps-employment-posting-sheet-pc124-en p-d3ba914e4f618206b34dc402 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 58. This CLA comes into effect on 1 January 2006 and is concluded for an indefinite period
CLA of 12 June 2014 (123 050) (R.D. 10/04/2015 – B.O.G.06/05/2015)
Modernisation of labour law and modification of various CLA on working time organization in
companies governed by the Joint Committee for the construction industry
4.4.10 Purpose of the CLA
```

### fps-employment-posting-sheet-pc124-en p-823cd0bd77979744e874afd0 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 3. This collective labour agreement was concluded in appliance of, among others, the provisions
of:
• The Act of 17 March 1987 and the Collective Labour Agreement No. 42 of 2 June 1987 on the
introduction of new working arrangements in the enterprises;
• The Act of 17 August 2013 on the modernization of labour law and various provisions;
• The R.D.of 11 September 2013 establishing the bargaining procedures for increasing the
internal limit of the working hours which should be respected during the reference period and
of the quota of overtime for which the worker may waive the compensatory rest in application
of the Article 26bis, § 1bis and § 2 bis of the Labour Act of 16 March 1971.
4.4.11 Implementation of Article 26bis of the Labour Act of 16 March 1971
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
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
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-bd0ab8e30e9b7d33f0c5658b (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. De organisaties die deze collectieve arbeidsovereenkomst hebben ondertekend, verbinden zich uitdrukkelijk :
- zich principieel niet te verzetten tegen de verhoging van de interne grens (artikel 26bis, § 1bis) of van het quotum overuren (artikel 26bis, § 2bis) tot maximum 143 uur per jaar;
- niet te onderhandelen over bijkomende voordelen bij de verhoging van de interne grens (artikel 26bis, § 1bis) of van het quotum overuren (artikel 26bis, § 2bis) tot maximum 143 uur per jaar.
Afdeling 2. - Goedkeuringsprocedure
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-246895c1c5b22ba6f459fa4a (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 10. § 1. Het beperkt comité (artikel 44 van de collectieve arbeidsovereenkomst van 22 december 2005) spreekt zich uit bij gemotiveerde beslissing.
Deze beslissing wordt genomen bij eenparigheid van de aanwezige leden, binnen een termijn van zes weken vanaf de datum waarop de voorzitter van het paritair comité het volledige dossier heeft ontvangen, zoals omschreven in paragraaf 2.
Op gemotiveerd verzoek van een lid van het beperkt comité, kan de bij lid 1 bedoelde termijn van zes weken met twee weken worden verlengd. De voorzitter van het paritair comité brengt de werkgever op de hoogte van de verlenging van de termijn.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ea50d0d064d82f29c550044f (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. Het dossier is volledig wanneer het alle in deze overeenkomst vastgestelde documenten en elementen bevat.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### pc124-stamps-cao-binding-2014-04-28 p-43d5c786f145b7d240f499d4 (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 13. Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :
1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;
2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft.
Het voormelde inningsorganisme stuurt tegelijk het in artikel 10, 3e lid bedoelde overzichtsdocument aan de werkgever.
```

### pc124-stamps-cao-binding-2014-04-28 p-86b0d51516299fee0733f35e (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 14. Voor de arbeiders die in het dienstjaar naar België werden gedetacheerd in dienst van een buitenlandse werkgever, wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd.
De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data.
```

### pc124-stamps-cao-binding-2014-04-28 p-fa9133424e4ebd4d8ab067ee (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 15. Zo de arbeider op de in artikel 14 vermelde data zijn document niet heeft ontvangen, neemt hij zo snel mogelijk contact op met zijn vakorganisatie of het in artikel 6 bedoelde inningsorganisme, ten einde de reden te kennen.
```

### pc124-stamps-cao-binding-2014-04-28 p-c2ff1f919cfa03878d81dd12 (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 12. De gegevens uit de DMFA-aangiften en de bijzondere aangiftestaten worden opgetekend en per bijdrageplichtige werkgever op een individuele rekening genoteerd.
Op het einde van elk halfjaar van het dienstjaar sluit het in artikel 6 bedoelde inningsorganisme de individuele rekening af en maakt een vergelijking tussen het resultaat en de gegevens uit de aangiften, bedoeld in het vorige lid.
De aldus opgemaakte verrekening wordt meegedeeld aan de werkgevers die hun verplichtingen niet zijn nagekomen.
HOOFDSTUK V. - Bepalingen betreffende de verzending van de zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### fps-employment-posting-sheet-pc124-fr p-c35d50a498a60e1e7bbb00c6 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
§2. Lorsque l'employeur et l'ouvrier auxquels la présente convention est applicable ne sont pas
soumis à la déclaration DMFA trimestrielle, les cotisations visées aux articles 2 et 3 sont calculées sur
la base de la rémunération brute mentionnée sur une déclaration spéciale à faire parvenir à
l'organisme visé à l'article 6 (l’Association sans but lucratif "Office patronal d'organisation et de
contrôle des régimes de sécurité d'existence" (en abrégé OPOC)).
À cet effet, l'employeur est tenu de se faire immatriculer auprès de cet organisme avant la date du
début des travaux à réaliser, relevant de la compétence de la Commission paritaire de la construction.
La déclaration spéciale justificative du montant des cotisations dues doit être transmise, au plus tard
le dernier jour du mois qui suit chaque trimestre civil auquel la déclaration se rapporte, à l'organisme
visé à l'article 6.
2.2.1.3 Dispositions d'ordre administratif
```

### fps-employment-posting-sheet-pc124-en p-b4947b76065dcd2c8b7536c4 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
§ 2. When the employer and the worker to whom this agreement applies are not subject to the
quarterly DMFA declaration, the contributions referred to in Articles 2 and 3 are calculated on the
gross salary mentioned on a special declaration to be returned to the body referred to in Article 6.
Therefore, this employer must register at this body before the starting date of the work to be
performed which falls within the field of competence of the Joint Committee for the construction
sector. The special declaration justifying the amount of the contributions to be paid must be filed with
the body referred to in Article 6 no later than the last day of the month following each calendar quarter
to which the declaration relates.
JC 124 12
Latest modification: 13/10/2026
2.2.1.3 Administrative provisions
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### fps-employment-posting-sheet-pc124-fr p-2d49c0ced609616351d8ab96 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Art. 15. La présente convention collective de travail entre en vigueur le 1 er juillet 2014. Elle est conclue
pour une durée indéterminée
CP 124 11
Dernière adaptation: 13/10/2026
2.2 Primes/Indemnités
2.2.1 Timbres fidélité
CCT du 12 septembre 2013 (117345) (A.R. 28/04/2014 - M.B. 19/08/2014)
modifiée par la CCT du 14 février 2019 (151099) (A.R. 23/06/2019 –M.B. 11/07/2019)
Art.1§2 est modifié par la CCT 151099
Art.1§3 est ajouté par la CCT 151099
2.2.1.1 Champ d'application
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-87219bd53a58b6fc85c2ecfa (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-4559eda960173cb7f0cdb102 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
tewerkstellingen van personen met een s'applique pas aux occupations des personnes
arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au
Titel VII van de wet van 3 juli 1978 betreffende de Titre VII de la loi du 3 juillet 1978 relative aux
arbeidsovereenkomsten. contrats de travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-206e94735a37712e7e019199 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a8853fa094cd01972aa43f72 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
collectieve arbeidsovereenkomst van 5 juli 2001 tot collective de travail du 5 juillet 2001 fixant le
vaststelling van het bedrag van de bijdrage aan het montant de la cotisation au Fonds de sécurité
Fonds voor Bestaanszekerheid van de Werklieden d'existence des ouvriers de la construction.
uit het Bouwbedrijf.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-5e55bd029939f86d6572bca2 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Artikel 4. § 1. De in artikel 2 en 3 bedoelde bijdra- Article 4. § 1. Les cotisations visées aux articles 2
gen worden berekend op de brutobezoldigingen et 3 sont calculées sur la base des rémunérations
aan 100% van de arbeiders en uitzendkrachten brutes à 100% des ouvriers et intérimaires, figurant
vermeld op de driemaandelijkse DMFA-aangifte. sur la déclaration DMFA trimestrielle.
De gegevens uit de DMFA-aangiften worden door Les données des déclarations DMFA sont
het Fonds voor Bestaanszekerheid van de collectées par le Fonds de sécurité d'existence des
Werklieden uit het Bouwbedrijf opgehaald via de ouvriers de la construction par le biais de la
Kruispuntbank van de Sociale Zekerheid en aan Banque-Carrefour de la Sécurité sociale et
het in artikel 6 bedoelde inningsorganisme transmises à l'organisme de perception visé à
bezorgd. l'article 6.
Wijzigingen van deze gegevens die een verminde- Les modifications de ces données qui ont pour
ring van de brutobezoldigingen tot gevolg hebben effet une diminution des rémunérations brutes, ne
worden niet meer in aanmerking genomen, noch sont plus prises en considération, ni pour le calcul
voor de berekening van de verschuldigde bijdra- des cotisations dues, ni pour le calcul de la valeur
gen, noch voor de berekening van de waarde van du timbre intempéries ou du timbre fidélité, lorsque
de weerverletzegel of de getrouwheidszegel, ces modifications ne sont disponibles qu'au
wanneer deze wijzigingen pas beschikbaar zijn op moment où l'organisme de perception visé à
het ogenblik dat het in artikel 6 bedoelde l'article 6 a émis soit le timbre intempéries, soit le
inningsorganisme, met betrekking tot het kwartaal timbre fidélité se rapportant au trimestre concerné
waarop de wijziging betrekking heeft, hetzij de par la modification.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-09ce2ace8ac3091c69eb5092 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
weerverletzegel, hetzij de getrouwheidszegel al
uitgegeven heeft.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-cc1d96d38dc79a178d98b200 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
inlichtingen aan het voormelde inningsorganisme. perception susmentionné.
Wanneer de buitenlandse werkgever een Lorsque l'employeur étranger sollicite un régime
vergelijkbare regeling inroept, beoordeelt het équivalent, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
niet vergelijkbaar is. Het deelt zijn bevindingen non. Il communique ses constatations à
mee aan de buitenlandse werkgever die slechts l'employeur étranger, lesquelles valent uniquement
gelden onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat zijn arbeiders niet het lesquelles ses ouvriers ne reçoivent pas l'avantage
voordeel ontvangen waarop zij recht hebben. auquel ils ont droit.
Hoofdstuk 2- Bijdragen bestemd voor de Chapitre 2- Cotisations destinées à
toekenning van zegels l'octroi des timbres
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1fb56fdf832ee502b54b5b18 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Artikel 2. De in artikel 1 bedoelde ondernemingen Article 2. Les entreprises et les agences d'intérim
en uitzendkantoren zijn het Fonds voor Bestaans- visées à l'article 1 er sont redevables au Fonds de
zekerheid van de Werklieden uit het Bouwbedrijf sécurité d'existence des ouvriers de la construction
een globale bijdrage van 9,12 % verschuldigd, d'une cotisation globale de 9,12% dont 9% sont
waarvan 9 % bestemd is voor de toekenning van destinés à l'octroi de timbres fidélité à leurs
getrouwheidszegels aan hun arbeiders en 0,12 % ouvriers et 0,12% à couvrir les frais de gestion.
om de beheerskosten te dekken.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-29a693436467980c32bf0ae8 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Artikel 3. De ondernemingen die bedoeld zijn Article 3. Les entreprises visées à l'article 1 er,
onder artikel 1, le lid, en die gerangschikt zijn in de alinéa 1, et classées dans la catégorie A, indice-
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries —2
categorie A, kengetal-bouw 024 of in de categorie construction 024 ou dans la catégorie B, indice-
B, kengetal-bouw 054, overeenkomstig artikel 5, 10 construction 054, conformément à l'article 5, 1° et
en 2° van de collectieve arbeidsovereenkomst van 2° de la convention collective de travail du 5 juillet
5 juli 2001 tot vaststelling van het bedrag van de 2001 fixant le montant de la cotisation au Fonds de
bijdrage aan het Fonds voor Bestaanszekerheid sécurité d'existence des ouvriers de la
van de Werklieden uit het Bouwbedrijf, zijn aan dit construction, sont en outre redevables à ce Fonds
Fonds bovendien een bijdrage verschuldigd van d'une cotisation de 2,10%, dont 2% sont destinés à
2,10 %, waarvan 2% bestemd is voor de l'octroi de timbres intempéries à leurs ouvriers et
toekenning van de weerverletzegels aan hun 0,10% à couvrir les frais de gestion.
arbeiders en 0,10% om de beheerskosten te
dekken.
Deze bijdrage is ook verschuldigd door de Cette cotisation est également due par les
uitzendkantoren voor de arbeiders die zij ter agences d'intérim pour les ouvriers qu'elles
beschikking stellen van gebruikers die mettent à la disposition d'utilisateurs classés dans
gerangschikt zijn in de categorie A, kengetal-bouw la catégorie A, indice-construction 024 ou dans la
024 of in de categorie B, kengetal-bouw 054, catégorie B, indice-construction 054, confor-
overeenkomstig artikel 5, 10 en 2° van de mément à l'article 5, 1° et 2° de la convention
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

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

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-d3319921-0c1f-48c2-86fe-a0f882072aff)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### fps-employment-posting-sheet-pc124-fr p-1717f8aa7ed5e577ebda13dd (cited by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le premier kilomètre.
Pour les ouvriers qui se déplacent en train, le montant du remboursement des frais de déplacement
est repris dans le barème A. Ce barème détermine le montant hebdomadaire dû pour la distance en
kilomètres mentionnée sur la carte-train ou sur le site web de la SNCB.
Pour les ouvriers qui utilisent un autre moyen de transport que le train, le montant du remboursement
des frais de déplacement est repris dans le barème B. Ce barème détermine le montant hebdomadaire
dû pour la distance totale réellement parcourue par jour.
A chaque modification des tarifs des chemins de fer, le montant du remboursement des frais de
déplacement mentionné dans les barèmes A et B est adapté. Les nouveaux barèmes feront à chaque
fois l'objet d'un document qui, après accord des parties signataires de cette convention collective de
travail, est déposé au Greffe de l'Administration des Relations collectives de travail du Service Public
Fédéral Emploi, Travail et Concertation sociale.
CP 124 26
Dernière adaptation: 13/10/2026
Dans le cas où l'ouvrier utilise plusieurs moyens de transport (train, autobus, véhicule personnel, etc.)
pour son déplacement, l'intervention doit être calculée séparément pour le trajet pour lequel l'ouvrier
utilise le train (barème A) et pour le trajet pour lequel il utilise d’autres moyens de transport (barème
B), et les montants ainsi obtenus sont ensuite additionnés.
```

### fps-employment-posting-sheet-pc124-fr p-5d0869da185ecb95fbb67f2c (context by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Art. 5. § 1er. Pour autant que la distance totale réelle parcourue par jour est d'au moins 10 kilomètres,
l'indemnité de mobilité est due pour tous les kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-046873c5553234bdf81b9b70 (context by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social
zetel of de plaats van tewerkstelling dienen te ou le lieu de travail par leurs propres moyens sauf
gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour
werkgever voor deze verplaatsingen een voertuig ces déplacements.
ter beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-1da68a93dc586a20c53ab09c (cited by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten forme d'un remboursement des frais de
berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des
spoorwegvervoer wanneer de arbeider zich op chemins de fer, lorsque l'ouvrier se déplace par ses
eigen kracht verplaatst. Ze wordt aangevuld met propres moyens. Elle est complétée par une
een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie
eveneens geniet wanneer hij zich verplaatst met également lorsqu'il se déplace avec un véhicule
een voertuig dat de werkgever ter beschikking stelt. mis à disposition par l'employeur.
De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une
ontvangt een fietsvergoeding in plaats van een indemnité de déplacement à bicyclette au lieu d'un
terugbetaling van de reiskosten en de remboursement des frais de déplacement et de
mobiliteitsvergoeding. l'indemnité de mobilité.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 1
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de pour les déplacements, les travailleurs bénéficient
arbeiders van een terugbetaling van de reiskosten du remboursement des frais de déplacement tel
zoals hierna bepaald voor de eventuele que prévu ci-après pour leur déplacement éventuel
verplaatsing tussen hun woonplaats en de entre leur domicile et l'endroit de prise en charge,
opstapplaats en van de mobiliteitsvergoeding over ainsi que de l'indemnité de mobilité pour la totalité
```

### pc124-cao-2019-09-30-travel p-c2ba45ddbf2eeb0f0158a3b2 (context by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit
verstaan de op ondernemingsniveau afgesproken convenu au niveau de l'entreprise à partir duquel et
plaats van waaruit en tot waar de arbeider gebruik jusqu'où l'ouvrier peut utiliser le véhicule mis à
maakt van het voertuig dat de werkgever ter disposition par l'employeur.
beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (context by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (cited by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (context by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé
van deze cao, wordt neergelegd op de griffie van au greffe de l'administration des relations
de administratie van de collectieve collectives de travail du Service Public Fédéral
arbeidsbetrekkingen van de Federale Emploi, Travail et Concertation sociale.
Overheidsdienst Werkgelegenheid, Arbeid en
SociaalOverleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, transport (train, autobus, véhicule personnel, etc.)
autobus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden calculée séparément pour le trajet pour lequel
voor het traject dat de arbeider per trein aflegt l'ouvrier utilise le train (barème A) et pour le trajet
(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (cited by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-8dbfdef2d688257b87aea9eb (context by lk-dd168b5d-ae23-4c2c-b3d2-c18ce4f4c75c)

```text
Artikel 7. De patronale tussenkomst wordt, voor Article 7. L'intervention patronale est scindée pour
wat betreft zijn berekeningswijze, in twee delen sa comptabilisation en deux parties. La première
gesplitst. Het eerste deel betreft de normale concerne le déplacement normal courant entre le
verplaatsing tussen de woonplaats en de sociale domicile et le siège social ou l'endroit de prise en
zetel of de opstapplaats. Het tweede deel betreft charge. La deuxième concerne le déplacement
de ex-sedentaire verplaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

