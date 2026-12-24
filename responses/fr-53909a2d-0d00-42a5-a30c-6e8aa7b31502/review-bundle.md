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
  "seconds": 17.3,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-069f8763-be82-40b5-8204-c5abfae8db9d

- inputSha256: `d6116596b956706210be1077f31a3ab5e7a4752c647bcf46ea2da1cf1b66169d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-745e480109323b9b33e6180e (context), fps-employment-posting-sheet-pc124-en/p-04da8b3d83423cf8d15a45d4 (cited), fps-employment-posting-sheet-pc124-en/p-47c957955013400e8f33dcfa (cited), fps-employment-posting-sheet-pc124-en/p-2b16c88961bad4436d0d111c (context), fps-employment-posting-sheet-pc124-fr/p-cd0be7256cbbc5a42d1534df (context), fps-employment-posting-sheet-pc124-fr/p-b1a28a8a2ad714e296ad38d7 (cited), fps-employment-posting-sheet-pc124-fr/p-dff8a330b9fe75ac23da43ba (cited), fps-employment-posting-sheet-pc124-fr/p-cbc2ebb03757a58b682b095e (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), fps-employment-posting-sheet-pc124-en/p-714fdb1e8832d7c4d0ae4e2b (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (cited), fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-competent-joint-committee/p-603f3df9b99b811819cd1217 (context), fps-employment-competent-joint-committee/p-7b5bc1932485fe1fd20a3786 (cited), fps-employment-competent-joint-committee/p-49c844a90909f0221fae7276 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-069f8763-be82-40b5-8204-c5abfae8db9d","kind":"definition","title":"PC 124 scope (royal decree of 4 March 1975, art. 1, and posting sheet summary): manual workers of construction enterprises and of the enterprise categories in point a) (regular builders, equipment hire, building-materials wholesale, construction-waste treatment, soil/stability consultancies, sea and river investigation, real estate), the assimilated works list, point b) wooden joinery manufacture and installation, and occasional builders; exclusions for third-party logistics enterprises, seagoing dredging staff and listed carve-outs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"Article 1. The joint committee is responsible for the workers whose occupation is mostly of a manual"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"a) Enterprises whose normal purpose is to execute construction, alteration, completion, upkeep,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"• Enterprises whose normal purpose is to hire equipment to the aforementioned enterprises;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"• Enterprises whose normal purpose is the wholesale trade of new or recycled building"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"The joint committee is not responsible for the enterprises classified in the same category as"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-04da8b3d83423cf8d15a45d4","quote":"• Enterprises whose normal purpose is to treat, store, sort and transform the waste, other debris"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"• Consultancy offices for soil analysis and stability studies."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b1a28a8a2ad714e296ad38d7","quote":"Article 1er compétente pour les travailleurs dont l'occupation est de caractère principalement manuel"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b1a28a8a2ad714e296ad38d7","quote":"La commission paritaire n'est pas compétente pour les entreprises assimilées aux entreprises qui"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dff8a330b9fe75ac23da43ba","quote":"• les bureaux d'étude pour l'analyse du sol et les études de stabilité."},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :"},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :"},{"id":"e14","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;"},{"id":"e15","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;"},{"id":"e16","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair"},{"id":"e17","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen in onroerende goederen)."},{"id":"e18","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair"},{"id":"e19","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>"},{"id":"e20","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair"},{"id":"e21","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen;"},{"id":"e22","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten"},{"id":"e23","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de studiebureaus voor grondonderzoek en stabiliteitsstudies;"},{"id":"e24","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :"},{"id":"e25","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- baggerwerken;"},{"id":"e26","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;"},{"id":"e27","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;"},{"id":"e28","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;"},{"id":"e29","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken"},{"id":"e30","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- dakbedekkingen;\n- timmerwerk, met uitzondering van het monteren van metalen gebinten;"},{"id":"e31","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- schilderen, stofferen en behangen;"},{"id":"e32","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;\n- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;"},{"id":"e33","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- oprichten van steigers;"},{"id":"e34","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair"},{"id":"e35","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- het plaatsen van afsluitingen;\n- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair"},{"id":"e36","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- bodemsaneringswerken, waarvoor geen specifieke chemische proc"},{"id":"e37","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e38","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen."},{"id":"e39","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.)"},{"id":"e40","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1"},{"id":"e41","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e42","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"b) Enterprises whose activity is the manufacture and installation or the installation only of all\nkinds of wooden objects and products meant to become immovable by their intended use."},{"id":"e43","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"This joint committee is not responsible for the seagoing personnel of enterprises performing activities\nof dredging at sea."},{"id":"e44","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"The following activities are classified among the works carried out by these enterprises or assimilated\nto such works:"},{"id":"e45","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig"},{"id":"e46","sourceId":"fps-employment-competent-joint-committee","passageId":"p-7b5bc1932485fe1fd20a3786","quote":"sommige koninklijke besluiten tot vaststelling van de bevoegdheid van de paritaire comités wijken af van het principe dat de bijzaak de hoofdzaak volgt en preciseren dat een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124)"}],"actor":{"text":"Joint committee 124 (construction).","evidenceIds":["e1","e8","e11","e12"]},"action":{"text":"Is competent for workers whose occupation is mainly manual, and their employers, in: a) enterprises whose normal activity is the construction, alteration, completion, upkeep, repair or demolition of constructions ('bouwwerken', wider than buildings); enterprises and individuals who regularly erect buildings for their own account or for sale; enterprises hiring equipment to such enterprises; sea and river investigation enterprises not falling under another committee; real-estate enterprises; wholesale of new or recycled building materials; treatment, storage, sorting and processing of waste, other residues and earth released by these works; consultancies for soil analysis and stability studies; and b) enterprises that manufacture and install, or only install, wooden objects and products that become immovable by destination (joinery).","evidenceIds":["e1","e2","e3","e4","e6","e7","e8","e10","e12","e13","e14","e15","e16","e17","e20","e21","e23","e37","e42"]},"conditions":[{"text":"Works carried out by these enterprises or assimilated to them include, among others listed in art. 1: sea and river works, dredging, earthworks and excavation, foundations, roads and paving, masonry and concrete, prefabricated elements, façade restoration, demolition including asbestos removal, asphalting, tiling and wall or floor covering (except wood), plastering, insulation, roofing, carpentry, glazing, painting and wallpapering, marble, heating, ventilation and air-conditioning, sanitary installations, railways, scaffolding, laying out sports grounds, parks and gardens, underground pipes, ready-mixed concrete plants, fences, stone cutting, formwork, swimming pools, chemical products in construction, waterproofing, soil remediation without specific chemical processes and treatment of inert, non-hazardous construction waste. The full list is in the decree; read it before classifying a trade.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e44","e45"]},{"text":"Occasional builders: enterprises (natural or legal persons) or individuals who normally carry out no construction activity but occasionally carry out construction works under their own management, with construction workers specially hired for that purpose, in order to sell the building in whole or in part, also fall under the committee; its competence is limited to the duration of those works and to those workers.","evidenceIds":["e38","e39"]},{"text":"FOD WASO guidance (not law) on the 'normal' (gewone) activity: PC 124 is an example of a committee whose scope decree departs from the principle that the committee follows the main activity; an employer can fall under it on the basis of a normal activity, which excludes an occasional activity but need not be the main activity.","evidenceIds":["e46","e13"]}],"exceptions":[{"text":"Not competent for enterprises assimilated to enterprises that carry out exclusively logistics activities for third parties as defined in the scope of the Joint committee for transport and logistics, unless those activities are an integral part of a trading activity (inserted by royal decree of 7 May 2007, in force 10 June 2007). The binding text words this as a general exclusion: in the consolidated text it stands in the list of enterprises of point a), after the sea and river investigation enterprises, and its wording does not limit it to the wholesale category; the posting sheet places it directly after the building-materials wholesale definitions, and its carve-back for logistics that is an integral part of a trading activity matters mainly for building-materials wholesalers.","evidenceIds":["e5","e9","e18","e19"]},{"text":"Building-materials wholesalers whose workers fall under another committee because of the specific nature of the materials traded are excluded from the wholesale category.","evidenceIds":["e4","e20"]},{"text":"Waste treatment excludes recovery or processing of waste of plastics or other chemical products and industrial physico-chemical or chemical treatment of waste.","evidenceIds":["e6","e22"]},{"text":"Not competent for the seagoing personnel of enterprises that carry out dredging at sea (inserted by royal decree of 4 August 2014, in force 1 July 2014).","evidenceIds":["e40","e41","e43"]},{"text":"Carve-outs within the assimilated works list: tiling and wall or floor covering excludes wood; carpentry excludes assembling metal trusses; insulation, façade injection, joints in bridges and roads, concrete repair, use of chemical products and waterproofing exclude the manufacture of the chemical products needed and their application where it requires special knowledge of chemical processes or techniques; laying out sports grounds, parks and gardens is excluded where it is the accessory activity of an enterprise under the joint committee for horticulture; stone cutting excludes work under the joint committee for quarrying; soil remediation is covered only where no specific chemical processes are used.","evidenceIds":["e28","e29","e30","e34","e35","e36","e45"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The authoritative scope is the royal decree of 4 March 1975 setting the committee's competence, art. 1 (archived Justel consolidated text, last amendment royal decree of 4 August 2014), now cited as primary evidence; the posting sheet is a summary. Scope decides only the joint committee; it is separate from the per-CLA scope clauses. Art. 1 attaches the committee to enterprises whose 'normal' (gewone) activities are of the listed kind and does not define that term. That a normal activity need not be the main activity rests on the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b); case law was not read.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: cited the binding royal decree of 4 March 1975, art. 1 (joint-committee-pc124-royal-decree-1975, passages p-129ba479b0bc458ff2ed14b8, p-16d4ad7389f19fed11c98005, p-5091a6aa3e0cc6d2116837ba) and added point b) (wooden joinery), sea and river investigation and real-estate enterprises, the assimilated works list with its carve-outs, the occasional-builder extension and the exclusion of seagoing dredging staff (in force 1 July 2014); replaced 'buildings' by 'constructions' for 'bouwwerken'. The logistics exclusion is stated as the binding text words it: the decree's wording and placement do not limit it to the wholesale category, so it is kept general with a note on the sheet's placement. The record was kept as one definition rather than split: all elements are parts of the single art. 1 scope definition and are not separately actionable. The quotes are from the Dutch consolidated text; the French text of the decree was not read."]}
```

## lk-14553973-172a-405f-8052-d792e3b71d08

- inputSha256: `bdcda798eb5148b97f2f00d204cd1b2eb7371304e9fcdac1f22683c2aca4367d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-cab724112ff4b9f6383dffd9 (cited), fps-employment-posting-sheet-pc124-en/p-83469488be2b25600f816b6d (cited), fps-employment-posting-sheet-pc124-en/p-e7938eb38a77ff5f013eb9bb (cited), fps-employment-posting-sheet-pc124-en/p-488c9c3e03044cb89f1f7696 (cited), fps-employment-posting-sheet-pc124-en/p-fa0ae5e057a41a664a2e8692 (context), fps-employment-posting-sheet-pc124-fr/p-b798d609ef5ad0706c7a016a (context), fps-employment-posting-sheet-pc124-fr/p-766ebb8aa0e562f021158495 (cited), fps-employment-posting-sheet-pc124-fr/p-5e0c15cf66661c4311f5db9b (context), fps-employment-posting-sheet-pc124-fr/p-fe71915d468abef04d5e1ad3 (cited), fps-employment-posting-sheet-pc124-fr/p-fbc44469b802fc3a17badf7e (context), fps-employment-posting-sheet-pc124-en/p-ecc7e450623b7d10139719e8 (context), fps-employment-posting-sheet-pc124-en/p-013b6b182cb3b2109b2955d9 (cited), fps-employment-posting-sheet-pc124-en/p-29f947f3d4087f1f112dc06d (context), fps-employment-posting-sheet-pc124-en/p-4a80187879340e4f37f259bb (cited), fps-employment-posting-sheet-pc124-en/p-b134840a047fbe35e48ac8ac (cited), fps-employment-posting-sheet-pc124-en/p-6e51a45a0940e34c0a9c2c08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-14553973-172a-405f-8052-d792e3b71d08","kind":"reference","title":"Fidelity stamps not received: contact union or OPOC; complain to the employer and Social Law Inspection; after six months petition the welfare fund for a litigation document; on bankruptcy claim within 45 days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83469488be2b25600f816b6d","quote":"Art. 15. If the worker has not received the document by the date stated in Article 14, he/she must"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e7938eb38a77ff5f013eb9bb","quote":"Art. 16. If the non-receipt of the document is due to the failure of the employer, the worker requests"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e7938eb38a77ff5f013eb9bb","quote":"document six months after the date stated in Article 14, he/she must file a petition with the ‘Welfare"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e7938eb38a77ff5f013eb9bb","quote":"called ‘litigation document’ which corresponds to the value of the stamp he/she"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-488c9c3e03044cb89f1f7696","quote":"Art. 17. If the non-receipt of the document is due to the bankruptcy of the employer, the worker files"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-488c9c3e03044cb89f1f7696","quote":"his claim for stamps directly with the ‘Welfare fund for construction workers’ within 45 days after the"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-766ebb8aa0e562f021158495","quote":"Art.15. Si l'ouvrier n'a pas reçu son document à la date indiquée à l'article 14, il contacte au plus vite"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-fe71915d468abef04d5e1ad3","quote":"construction dans les 45 jours à dater du jugement déclaratif de la faillite."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-013b6b182cb3b2109b2955d9","quote":"The amount of the stamps delivered in accordance with Article 17 will be paid no later than one year"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-cab724112ff4b9f6383dffd9","quote":"workers concerned at the latest by the date mentioned in the previous article."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4a80187879340e4f37f259bb","quote":"document mentioned in Article 10, paragraph 1 and sends it to the worker at the latest by 31 October\nfollowing the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps\nare concerned."},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b134840a047fbe35e48ac8ac","quote":"Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year."}],"actor":{"text":"A PC 124 worker who has not received the fidelity stamp document.","evidenceIds":["e1","e7"]},"action":{"text":"Must contact the union or OPOC/PDOK as soon as possible; if the employer is at fault, ask the employer to correct it and otherwise complain to the Social Law Inspection; if still not received six months after the article 14 date (for fidelity stamps: six months after 31 October following the end of the year of service), petition the welfare fund, which issues a \"litigation document\" worth the stamp if the claim is well founded.","evidenceIds":["e1","e2","e3","e4","e7","e10","e11"]},"exceptions":[{"text":"If non-receipt is due to the employer's bankruptcy, the worker files the claim directly with the welfare fund within 45 days after the bankruptcy judgment; the amount is paid no later than one year after the bankruptcy adjudication.","evidenceIds":["e5","e6","e8","e9"]}],"timing":[{"text":"Six months after the article 14 date; article 14 refers to the date of article 13, which for fidelity stamps is 31 October following the end of the year of service (1 July to 30 June). In case of bankruptcy: 45 days after the bankruptcy judgment.","evidenceIds":["e3","e6","e8","e10","e11","e12"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-013b6b182cb3b2109b2955d9.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","FR p-5e0c15cf66661c4311f5db9b (art. 16) and EN p-013b6b182cb3b2109b2955d9 (art. 23) are context outside the packages. A worker-facing procedure; relevant for payroll only as information.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-2faf3176-51fd-49de-aea1-860f1411fcf1

- inputSha256: `59b32e881d979e12098e9f0acd3f88d0366ca67b5b9eea62eec6f823e847bf5f`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (cited), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","kind":"obligation","title":"Adoption leave: six weeks plus additional weeks phased in to 2027, written notice one month ahead, protection against dismissal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"May take continuous adoption leave (benefit paid by health insurance), notifying the employer in writing at least one month ahead (employer and employee may agree on a shorter period) with start and end dates; the employer may not dismiss for reasons linked to it.","evidenceIds":["e1","e4","e5","e10","e16"]},"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after notice is presumed linked to the leave (three months' gross pay lump sum).","evidenceIds":["e6","e9"]}],"timing":[{"text":"Start within two months after the child's registration in the population or aliens register as part of the employee's family; protection from two months before until one month after the leave.","evidenceIds":["e3","e5"]},{"text":"Intercountry adoption: the leave may already start from the day after the competent central authority of the community approves the decision to entrust the child to the adopter, in order to collect the child in the State of origin.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Six weeks per adoptive parent, plus extra weeks for the adoptive parent or for both together (shared between them): one from 1 January 2019, two from 1 January 2021, three from 1 January 2023, four from 1 January 2025 and five from 1 January 2027; the maximum is doubled for a disabled child; +2 weeks per adoptive parent for the simultaneous adoption of several minor children.","evidenceIds":["e1","e2","e7","e8","e13"]},{"text":"Each increase applies only to requests made from its start date and only to leave that starts on or after that date; the fifth extra week therefore needs both a request and a start on or after 1 January 2027. The King may set an earlier start date for the second to fifth extra week.","evidenceIds":["e14","e15","e13"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Lump sum for dismissal is six months' gross pay (§ 4).","No executable rule; empty collections do not imply absence.","The doubling also applies on the medico-social scale criteria (at least 4 points in pillar 1 or 9 points in all three pillars), not only at 66% incapacity.","Whether a royal decree set an earlier start date for one of the extra weeks was not checked."]}
```

## lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3

- inputSha256: `a79f027f99f00308a32cf32ea15543a888639c7d4cca3043a76ce5f8cf94d783`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d9f49dd33ecdedb93741bc29 (context), employment-contracts-act-1978/p-d5aa786549355c6962400c34 (cited), employment-contracts-act-1978/p-978a5b95cc3e44127acf5126 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), civil-code-book-5-obligations-2022/p-b113875808d3b0c4e4a172f9 (context), civil-code-book-5-obligations-2022/p-b8386cb471150502dcda9df6 (cited), civil-code-book-5-obligations-2022/p-65f1b2605a4cc8cf2abd20a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3","kind":"reference","title":"Ways an employment contract ends, besides the general ways obligations end: term, completion of work, will of a party, death of the employee, force majeure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door afloop van de termijn;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door de dood van de werknemer;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door overmacht."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"Behoudens de algemene wijzen waarop de verbintenissen te niet gaan"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d5aa786549355c6962400c34","quote":"door de wil van een der partijen, wanneer de overeenkomst voor onbepaalde tijd werd gesloten, of ingeval een dringende reden"},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-b8386cb471150502dcda9df6","quote":"3° door de opzegging ervan in onderlinge overeenstemming overeenkomstig artikel 5.70, eerste lid;"}],"actor":{"text":"Parties to employment contracts.","evidenceIds":["e1"]},"action":{"text":"Besides the general ways in which obligations are extinguished (for example termination by mutual agreement, art. 5.112, 3°, of the Civil Code), obligations end by expiry of the term, completion of the work, the will of a party (open-ended contract or urgent reason), death of the employee, or force majeure.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8"]},"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","General list, not exhaustive because of the reservation for the general ways of extinction, which are not all listed here; specific procedures (notice, art. 34 medical force majeure, art. 35 urgent reason) apply.","No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns how an employment contract ends."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 32."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-314efe34-7305-40a1-a776-a3e3875e9034

- inputSha256: `7c4173edcc2a24eeda0d69fa9fb7f3e7b237d952678dba43ed5a1285340c8842`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (context), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (cited), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-314efe34-7305-40a1-a776-a3e3875e9034","kind":"obligation","title":"Temporary-work agencies add user-company data to the Dimona (art. 6 § 1); for workers with an open-ended agency contract § 2 derogates: basic data when the worker starts, and per assignment the worker's identification and the § 1 data that the institution does not yet hold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"1° de datum van aanvang van tewerkstelling bij de gebruiker;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"3° het nummer waaronder de gebruiker is ingeschreven bij de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer"},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int."},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-71dd376c2bb5f7468353ed45","quote":"Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>"},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"2° de datum van het einde van de tewerkstelling bij de gebruiker;"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"4° het nummer van het Paritair Comité voor de uitzendarbeid;\n5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen."},{"id":"e14","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;"}],"actor":{"text":"Employers under the joint committee for agency work (temporary-work agencies).","evidenceIds":["e1","e5"]},"action":{"text":"Must communicate, with the art. 4 and 5 data, the start and end dates of employment with the user, the user's registration number with the institution (if there is none: for a natural person the name, first name and main residence, for a legal person the company name, legal form and registered office, or in either case another means of identification determined by the institution), the agency joint committee number and, where applicable, proof of electronic reading of the social identity card. For an agency worker employed as an occasional worker with a user under the joint committee for hotels, agriculture or horticulture, also the start and end time of the work per day (§ 1, 6°).","evidenceIds":["e1","e2","e12","e3","e13","e9","e14"]},"exceptions":[{"text":"Open-ended agency contract (art. 8ter of the Act of 24 July 1987): § 2 derogates from § 1. The agency declares the art. 4 and 5 data for the worker, and for each assignment entrusted to that worker it communicates the worker's identification number (or, if there is none, name, first names, place and date of birth and main residence) and the data listed in § 1, except data that the institution collecting the contributions already holds.","evidenceIds":["e6","e4","e7","e8"]}],"timing":[{"text":"General rule: the data of this section are communicated at the latest when the worker starts work (art. 8).","evidenceIds":["e10"]},{"text":"Open-ended agency contract: the art. 4 and 5 data at the latest when the worker starts work (§ 2, first paragraph). The second paragraph, on the data per assignment, gives no moment of its own.","evidenceIds":["e4","e7"]},{"text":"§ 2 applies from 16 October 2017 according to the publisher.","evidenceIds":["e11"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The general declaration deadline is recorded in lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a. How the general deadline of art. 8 works for the data per assignment under § 2, second paragraph, was not checked in RSZ instructions.","For Flie: when a construction company uses agency workers, the agency (not the user) files Dimona and names the user; the user's own obligations (e.g. attendance registration) are separate.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-562d121f-11db-4a2f-a379-78edf53d6976

- inputSha256: `a4e18199065bbbd96c56e34ec4f0cbae4472b04dbe1871be821402ce094d4fa7`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-562d121f-11db-4a2f-a379-78edf53d6976","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): a user outside joint committee 124 ensures the agency worker has followed the basic safety training of the temporary or mobile sites regulation","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"}],"actor":{"text":"A contractor outside joint committee 124 that uses a temporary agency worker (the user undertaking).","evidenceIds":["e2"]},"action":{"text":"Agency workers are workers, and the user ensures the agency worker has followed the basic safety training described in the regulation on temporary or mobile construction sites.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ passages cited name no exemption specific to agency workers; its general answer on timing (in principle before the work on the site starts, at the latest within one month) is not recorded here. The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound record."}]}
```

## lk-5c6e3d64-05e7-47b7-a494-1af97f74784c

- inputSha256: `caf1a3c0d7a9f09052d12b86dfd8a7cd2185213257c4d2690643c044959c0d20`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (cited), fps-employment-posting-sheet-pc124-en/p-ae0ba3728bb8fcf49808664c (cited), fps-employment-posting-sheet-pc124-en/p-a6f4b942733390d437ec934c (context), fps-employment-posting-sheet-pc124-fr/p-36105d66673461f938e279f8 (context), fps-employment-posting-sheet-pc124-fr/p-cfd84dab69d816a1898a07fc (cited), fps-employment-posting-sheet-pc124-fr/p-48e27f37cbe03af5d42046f5 (context), pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c6e3d64-05e7-47b7-a494-1af97f74784c","kind":"financial","title":"PC 124 driver allowance: a worker driving colleagues outside working hours in an employer vehicle gets EUR 0.1579/km from the first km for the whole journey, in effect since 1 May 2020; drivers who do not drive staff get the passenger rate unless they meet the § 4 conditions for driving alone","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7ebbe87a3f17046b8c70091a","quote":"§5. By way of derogation from §3 and §4, a manual worker who drives staff to and from the place of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7ebbe87a3f17046b8c70091a","quote":"allowance as lump-sum compensation. That allowance is equal to EUR 0,1579 per kilometre actually"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7ebbe87a3f17046b8c70091a","quote":"A driver who, at the employer's request, drives staff to the workplace and/or back with an employer's"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ae0ba3728bb8fcf49808664c","quote":"§6. Drivers who do not drive staff and who do not meet the conditions set out in §4, receive the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cfd84dab69d816a1898a07fc","quote":"réellement parcouru dès le premier kilomètre. Les défraiements de frais existants, au moins"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"à € 0,1579 par kilomètre réellement parcouru dès"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"portée au minimum à 0,1579 euro."},{"id":"e11","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e12","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the\nrequest of the employer, travel to the place of work alone in a commercial vehicle and for whom\ncollective transport is not possible, are fixed as follows:"}],"actor":{"text":"Employer whose PC 124 manual worker drives staff to and from the workplace outside working hours in an employer-provided vehicle.","evidenceIds":["e1"]},"action":{"text":"Must pay the driver a lump-sum mobility allowance of EUR 0.1579 per kilometre actually driven from the first kilometre, for the entire journey including legs driven alone; existing at least equivalent compensation continues.","evidenceIds":["e1","e2","e4","e6","e8"]},"exceptions":[{"text":"Drivers who do not drive staff and do not meet the § 4 conditions receive the passenger allowance of § 3. The § 4 conditions: the worker travels alone to the place of work in a commercial vehicle at the employer's request and collective transport is not possible; the separate § 4 amounts then apply (recorded in lk-856f12eb-9588-4e49-8f52-cd65598edd15).","evidenceIds":["e5","e13"]}],"timing":[{"text":"EUR 0.1579 applies from 1 May 2020: art. 12 § 4 of CLA 156421 gives art. 5 § 5 effect only when the royal decree raising the mobility-allowance ceiling of the royal decree of 28 November 1969 to at least EUR 0.1579 enters into force; the royal decree of 26 March 2020 replaced EUR 0.1316 by EUR 0.1579 in that ceiling and entered into force on 1 May 2020. Until then the driver allowance was EUR 0.1316 per km.","evidenceIds":["e9","e10","e11","e12"]}],"quantities":[{"text":"EUR 0.1579 per km.","evidenceIds":["e2","e8"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-ae0ba3728bb8fcf49808664c.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Travel CLA of 30 September 2019 (156421), amended by CLA of 26 June 2023 (181686) and by CLA of 5 February 2026 (198496, binding force requested), as summarised on the sheet. The register entry REG-f8914123 records readings of the underlying travel agreements; compare this summary with them.","EN p-ae0ba3728bb8fcf49808664c (§6) is context outside the packages. A \"two drivers\" rule is an organisational requirement; how travel time is measured is not specified here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the two-driver rule was removed from the conditions. In art. 5 § 5 of CLA 156421 it is a separate organisational sentence, and the allowance does not depend on it; it is recorded in lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778. Its evidence is kept here verbatim: former e3, fps-employment-posting-sheet-pc124-en p-7ebbe87a3f17046b8c70091a: \"If the travel time per trip exceeds 2 hours, there must be two drivers.\"; former e7, fps-employment-posting-sheet-pc124-fr p-cfd84dab69d816a1898a07fc: \"Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y avoir deux chauffeurs.\". The deposited CLA 156421 (pc124-cao-2019-09-30-travel, art. 5 § 5, p-ad7d129ea825d1542ad3d7ff) is now cited for the amount, and the start date is added from art. 12 § 4 (p-3c723f2d0ab71b83977b92d4) and the archived royal decree of 26 March 2020 (mobility-allowance-ceiling-royal-decree-2020-03-26, art. 1 and the recorded entry into force of 1 May 2020). The earlier EUR 0.1316 rule is recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b. The later raising of the ceiling by the royal decree of 18 May 2024 does not change the CLA amount; the amending CLAs 181686 (2023, arts. 3 to 5) and 198496 (2026, arts. 3 to 5) change other provisions (art. 1, art. 5 § 4, art. 6 and art. 10), not art. 5 § 5."]}
```

## lk-62bd095c-85dd-47b5-8420-9925fd0d1aea

- inputSha256: `c3a882d125445b132d9febe59d10e94393ae9b6fe64d9a8c026fa52eb3ac0a1a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (context), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context), employment-contracts-act-1978/p-e03c260d8c67bd2376e3bd1e (cited), employment-contracts-act-1978/p-c14a7f48a2970b475137b222 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62bd095c-85dd-47b5-8420-9925fd0d1aea","kind":"financial","title":"Employer may recover guaranteed wage and social contributions from a liable third party","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"De werkgever kan tegen derden die aansprakelijk zijn voor de in � 1 bedoelde ongeval of ziekte een rechtsvordering instellen"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen"}],"actor":{"text":"Employer that paid guaranteed wage to a manual worker after an accident (art. 52) or after a work accident, an accident on the way to or from work or an occupational disease (art. 54).","evidenceIds":["e1","e2","e4"]},"action":{"text":"May bring a claim against the liable third party for repayment of the wage paid and the social contributions owed by law or by individual or collective agreement.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 52, paragraph 4, and 54, paragraph 4. A right of action, not an obligation; litigation rules not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns guaranteed wage paid after an accident."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 52, Art. 54."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6b343ada-a1a7-4358-a523-7771fcde12ce

- inputSha256: `5b372183cf3fa3033016d24b6baf01898044236df4fac0a2f807ba6687b60261`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (cited), fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b343ada-a1a7-4358-a523-7771fcde12ce","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): job students are workers and must follow the training; a school VCA training or a curriculum meeting the objectives can exempt them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst."},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Zij moeten dus de basisveiligheidsopleiding volgen."},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"en uiterlijk binnen een maand na het begin van die tewerkstelling."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f4083470bc92a996ea21bec1","quote":"steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"}],"actor":{"text":"Contractors who employ job students on a temporary or mobile site.","evidenceIds":["e1","e2"]},"action":{"text":"Job students are workers because they have an employment contract, so they must follow the basic safety training.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A job student doing work in line with their professional training can be exempted if they successfully followed a VCA training at school; the FAQ's timing answer also exempts a job student whose school training demonstrably meets the objectives of the basic safety training.","evidenceIds":["e3","e4"]},{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"In principle before starting work on the site and at the latest within one month after starting; an exempted job student must still receive the site-specific risk information.","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ says specific rules on the employment of young people also apply; they were not read.","The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound record."}]}
```

## lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c

- inputSha256: `c4cbe67011697fa99739a478d7935fe40a9b2ea5b70f1293065e40a17b2b84d4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-60c430b8dc87572d80e72ae3 (context), fps-employment-posting-sheet-pc124-en/p-6db550060d42657aa20adf7f (cited), fps-employment-posting-sheet-pc124-en/p-5ae3f9f9a390be9435344e29 (context), fps-employment-posting-sheet-pc124-fr/p-468099ae48adba3c5ff7690e (context), fps-employment-posting-sheet-pc124-fr/p-8795f01178adfceef4543460 (cited), fps-employment-posting-sheet-pc124-fr/p-f9312d0f34d49e3d22f6016d (context), fps-employment-posting-sheet-pc124-nl/p-e81c238806e675d1f7dace39 (context), fps-employment-posting-sheet-pc124-nl/p-301c3bbbf3dc6d6510838935 (cited), fps-employment-posting-sheet-pc124-nl/p-e2e822c27d997031aa10b6de (context), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d8adf89176f884dcb1eed993 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-6442d2d923f0d57f30303013 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-517c42a425be637afa1fc0a3 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-2152f9d41a99f2823e3b345a (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c","kind":"reference","title":"PC 124 act of accession (CLA 123050 art. 8): during the 8-day observation period the worker or his representative may also send observations to the district head of the Social Law Inspection; the worker's name may not be communicated or divulged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"to the District Head of the Social Legislation Inspectorate of the place where the company is located."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"The worker’s name may not be communicated or divulged."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-8795f01178adfceef4543460","quote":"Pendant ce même délai de 8 jours, l'ouvrier ou son représentant peut également communiquer les"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-301c3bbbf3dc6d6510838935","quote":"Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Pendant ce même délai de 8 jours, l'ouvrier ou son"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"représentant peut également communiquer les"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"observations au chef de district de l'Inspection des"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Le nom de l'ouvrier ne peut être ni communiqué, ni"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"de arbeider mag niet meegedeeld of ruchtbaar"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-517c42a425be637afa1fc0a3","quote":"Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn opmerkingen meedelen aan het districtshoofd van de Inspectie der Sociale Wetten van de plaats waar de onderneming gevestigd is. De naam van de arbeider mag niet meegedeeld of ruchtbaar gemaakt worden."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Manual worker of a PC 124 firm using the act of accession, or the worker's representative.","evidenceIds":["e3","e5"]},"action":{"text":"May, during the same 8-day period, also communicate observations on the act of accession to the district head of the Social Law Inspection for the place where the firm is established. The worker's name may not be communicated or divulged.","evidenceIds":["e1","e3","e4","e5","e6","e7","e2","e8","e9","e14"]},"timing":[{"text":"Within the 8 days from the handover of the copy of the act of accession.","evidenceIds":["e3","e5"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 8. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, arts. 7 to 11 and the annexed specimen forms), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheets for joint committee 124 (guidance, INSTRUCTION).","Kind 'reference': the schema has no entitlement kind; the text grants the worker a possibility ('kan' / 'peut'), not a duty. The English sheet's 'shall' is a translation error (see the history of lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079); the deposited CLA reads 'peut' and 'kan'.","The sentence 'The worker's name may not be communicated or divulged' ('Le nom de l'ouvrier ne peut être ni communiqué, ni divulgué') is a confidentiality rule; it does not make the observation anonymous, and the text does not say who bears the duty. Recorded here as part of the rule, not as an obligation of the employer.","For Flie: the employer runs this procedure outside Flie; Flie must not collect or show who made observations to the inspectorate.","LR5 improvement 2026-12-11: split from the compound record lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079, where this worker entitlement was listed as a condition of the employer's obligation and the title said observations may go to the inspectorate 'anonymously'. Both were wrong: the observation is the worker's possibility, not a condition, and the text is a confidentiality rule. The deposited CLA 123050 is cited.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079","evidenceIds":["e5"],"note":"Atomic successor: the worker's possibility to write to the Social Law Inspection under CLA 123050 art. 8, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e

- inputSha256: `e4e1f2e54cafcd2e8a48a12cde9f2fc64bb3f01bf9ad16febda12b756f057724`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","kind":"obligation","title":"Economic unemployment of manual workers, default regime of art. 51 § 2 where no sector royal decree under § 1 exists (not PC 124): notice by posting or individual writing at least seven days ahead, same-day electronic notice to RVA/ONEM, limits of four weeks full or three months partial","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan "},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn;"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e17","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit� voor het bouwbedrijf ressorteren."},{"id":"e18","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e19","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e20","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e21","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst"},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid."}],"actor":{"text":"Employer suspending manual workers' contracts for economic lack of work where no royal decree under § 1 regulates its sector (the default regime of § 2).","evidenceIds":["e1","e15"]},"action":{"text":"May fully suspend for at most four weeks or introduce partial work; must notify by posting in the premises or individual writing at least seven days ahead stating the number and dates of unemployment days, start and end dates and the commitment not to outsource, and in a posting also either the workers concerned or the section(s) of the undertaking where work is suspended; must send the same-day electronic notice to RVA/ONEM with the economic reasons, inform the works council or union delegation the same day, and report the first day of actual suspension each month.","evidenceIds":["e1","e3","e4","e5","e7","e9","e11","e12","e25"]},"conditions":[{"text":"After four weeks of full suspension or three months of partial work (under three days a week or under one week in two), a full working week must be restored before a new suspension. Partial work of at least three days a week or one week in two may last longer than three months; partial work of less than one week in two needs at least two working days in the week worked, failing which its duration follows the four-week rule for full suspension (§ 3).","evidenceIds":["e1","e2","e6","e22","e23"]}],"exceptions":[{"text":"Non-compliance with notice formalities: seven days' normal pay from the first day of suspension; missing monthly notice: normal pay for suspended days (only before the notice if late).","evidenceIds":["e8","e10"]},{"text":"A later paragraph of § 7 adds, for an employer that does not follow 'the provisions of the first and third paragraphs', besides the seven days' normal pay, a normal wage of an amount set by the King for the suspended days of the following period; exceeding the maximum duration of the suspension or partial work costs normal pay for the period beyond the limits.","evidenceIds":["e13","e14"]},{"text":"Where a royal decree under § 1 regulates the sector, its notice form, notice terms and durations apply instead of § 2. For PC 124 (construction) the royal decree of 30 July 2010 does so: notice by posting when all manual workers of the company or of a site are suspended collectively, otherwise by a written notice handed to each worker; full suspension notified at the latest four working days ahead so that it can start on the fifth day; partial work notified at least seven days ahead, day of posting not included; no maximum duration for partial work of at least three days a week or one week in two. The same-day electronic notice to RVA/ONEM also applies under a § 1 regime (§ 1, third paragraph).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]},{"text":"The monthly notice of the first day of actual suspension is not required when a notice for the worker concerned was already made in the same calendar month under art. 49, § 2, first paragraph, or art. 50, third paragraph (§ 3quater, last paragraph).","evidenceIds":["e26"]}],"timing":[{"text":"Notice at least seven days ahead, day of posting not included; RVA notice the same day; monthly first-day notice immediately.","evidenceIds":["e3","e4","e5","e7"]}],"quantities":[{"text":"4 weeks full; 3 months partial; 7 days notice.","evidenceIds":["e1","e3","e6"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The PC 124 royal decree of 30 July 2010 under § 1 (pc124-economic-unemployment-royal-decree-2010, in force 3 September 2010) is recorded in lk-742b6ea0-c85c-451b-a551-3b5b56f56587 (notice terms), lk-a6280b58-3113-428d-9920-2a4757b43f3b (form of notice), lk-8635ea07-6f3a-409a-822e-9314a02154ac (four weeks full) and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771 (partial-work durations); this record only names that derogation. Decrees for other joint committees were not read. BC42 in the construction plan concerns this regime. Flie may prepare the posting text and planning view but must not file with RVA.","No executable rule; empty collections do not imply absence.","Which paragraphs 'the first and third paragraphs' in the later paragraph of § 7 (wage set by the King after the first seven days) refers to is not clear from the consolidated text, and the royal decree setting that wage was not read for this record.","LR5 improvement 2026-12-10: § 2 applies only \"bij ontstentenis van de bij § 1 getroffen regeling\" (e15), and the archived PC 124 royal decree of 30 July 2010 sets four working days for a full suspension; the title and actor therefore state the default regime, and an exception records the § 1 derogation with the PC 124 terms (e16-e21). Art. 51bis is linked with DEPENDS_ON (e24)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e24"],"note":"Art. 51bis: a suspension under art. 51 is possible only after all full compensatory rest days due have been granted (target record)."}]}
```

## lk-970173de-ea33-4718-b95c-5d23cc163107

- inputSha256: `7c8db3b69263e0281ac3374af7d7d1a25d139d19a6c22fe44687409cbc96bd84`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-718edcabec4814b69722f975 (context), employment-contracts-act-1978/p-db703b76cc69f2200175d284 (cited), employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (cited), employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-rate-outplacement-act-2001-09-05/p-03e067aba38e9b3847fa601a (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (cited), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (context), employment-rate-outplacement-act-2001-09-05/p-b08c3b1dcc0fffa547e2832e (context), employment-rate-outplacement-act-2001-09-05/p-aaef2275c60296e22f49ac95 (cited), employment-rate-outplacement-act-2001-09-05/p-65a429e50035bee20b69e3bb (context), employment-rate-outplacement-act-2001-09-05/p-bcd2d6fe8347000098f5db8b (context), employment-rate-outplacement-act-2001-09-05/p-49c0fc2ba7aa4c3e9d107e20 (cited), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (cited), employment-rate-outplacement-act-2001-09-05/p-aa4475c9832f0fbd3fce6841 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-970173de-ea33-4718-b95c-5d23cc163107","kind":"financial","title":"Indemnity in lieu of notice equals current pay and benefits for the notice period, with variable pay averaged over twelve months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"in artikel 40 van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien."},{"id":"e12","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit"},{"id":"e13","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"De outplacementbegeleiding wordt gewaardeerd op 4 weken loon"},{"id":"e14","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding"},{"id":"e15","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"In dat geval mag de werkgever geen vier weken aanrekenen op de in"},{"id":"e16","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>"},{"id":"e17","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-aaef2275c60296e22f49ac95","quote":"Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact."},{"id":"e18","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-49c0fc2ba7aa4c3e9d107e20","quote":"herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn"},{"id":"e19","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-ea64daa6cc8e1070b359d99f","quote":"schriftelijk een geldig outplacementaanbod aan de werknemer"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e22","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>"}],"actor":{"text":"Party ending an open-ended contract without urgent reason or without observing the notice period set in arts. 37/2, 37/5, 37/6 and 37/11.","evidenceIds":["e1","e8"]},"action":{"text":"Must pay the other party an indemnity equal to current pay for the notice period (or its remainder), including contractual benefits; variable parts averaged over the previous twelve months.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"During adapted work (art. 31/1) or certain reduced-work periods, current pay is the pay without the reduction.","evidenceIds":["e4","e7"]},{"text":"When the employer gives notice in breach of art. 40 of the Labour Act of 16 March 1971 (pregnancy protection), the indemnity always equals current pay for the full notice period, never only the remainder; the art. 40 protection indemnity is due on top (art. 39, § 3).","evidenceIds":["e9","e10"]},{"text":"For flat-rate-paid workers, the weekly pay used to compute the indemnity is the monthly pay multiplied by three and divided by thirteen.","evidenceIds":["e11"]}],"exceptions":[{"text":"When the dismissal is given by an undertaking in difficulty or one facing exceptionally unfavourable economic circumstances (both as defined by royal decree), the employer may pay the indemnity in index-linked monthly instalments (art. 39bis).","evidenceIds":["e5","e6","e20","e21"]},{"text":"Outplacement set-off (Act of 5 September 2001, arts. 11/1, 11/5, 11/7, 11/11; in force 1 January 2014, except art. 11/5, § 4: 15 February 2018): when the employer ends the contract with an indemnity based on a notice period of at least 30 weeks (or its remainder), the worker is entitled to a dismissal package of 60 hours of outplacement valued at 4 weeks' pay plus an indemnity on which four weeks are set off for that value. The employer must make a valid written outplacement offer within fifteen days after the contract ends; if he offers none after the art. 11/7 procedure, offers a non-compliant one or does not actually provide it, the worker regains the full indemnity (art. 11/11). No set-off when the worker proves within seven days, by medical certificates, that he is medically unfit for outplacement (art. 11/5, § 4). The section does not apply to workers under chapter V of title IV of the Generation Pact Act of 23 December 2005.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e22"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: payroll export data (variable pay history) may feed such calculations, but Flie does not compute indemnities.","No executable rule; empty collections do not imply absence.","The archived Dutch text of art. 39 § 1 reads 'zonder dringende reden of zonder inachtneming van de opzeggingstermijn' ('or'); the actor text follows it. The royal decree defining the undertakings of art. 39bis was not read for this record.","LR5 improvement 2026-12-11: added the outplacement set-off of the Act of 5 September 2001 (archived employment-rate-outplacement-act-2001-09-05, arts. 11/1, 11/5, 11/7, 11/11) as an exception, the art. 39, § 1 rules on notice in breach of art. 40 of the Labour Act and on flat-rate weekly pay as conditions. No existing proposition records the art. 11/5 package, so no DEPENDS_ON edge is added; the outplacement rules (60 hours, minimum and maximum value, phases) are summarised only as far as they change the indemnity. Sector agreements (e.g. construction) and the art. 39ter employability budget, financed by contributions on part of the indemnity, are not covered here."]}
```

## lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1

- inputSha256: `cc692c547b15cf0cf19dbe3ccc44cec7bb760b9efb0215f60842b49d28db5aa0`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (cited), fps-employment-posting-sheet-pc124-fr/p-de44c6505a121e51502e2df0 (context), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (context), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (cited), unified-status-act-2013-12-26/p-cd367900023ca5b5fe4ebe1e (context), unified-status-act-2013-12-26/p-654313e464857f4a8a2e7f26 (context), unified-status-act-2013-12-26/p-bd45ff9525870db90fe97418 (cited), unified-status-act-2013-12-26/p-310075acd72bd755dcf9c7f6 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-946f52437c3b8bf22358db00 (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-ed895d3aa7c10f178f560e68 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-93f3b199ebb686bcf71e5522 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-c0d8cfbdc1b366bdf15f091f (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-bd9f5cb22e259ab03adecdc3 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-3fd745d2b4413e5fd7d7829b (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-d63419f2cb3a498264218d84 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-2e175a955f8d08087c488039 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-8fc179b92b0f2ce768c008cd (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-db978f72ddc1ffc78d53e1f1 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-1ed05876ecd27c77b29ae978 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-b1795aef548165053468b9ae (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-23a7bc427457fe23d6738c9b (cited), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (cited), fps-employment-posting-sheet-pc124-nl/p-214dfc248a27a1d65d432142 (context), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (context), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (cited), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), collective-agreements-act-1968/p-8b75a0431d13a6a55096730e (context), collective-agreements-act-1968/p-bc10252bc45e4d02fd929953 (cited), collective-agreements-act-1968/p-ddafc1f45f920c9184e1b48c (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1","kind":"obligation","title":"PC 124 (agreement 85650 of 13 September 2007): seniority under earlier fixed-term or replacement contracts with the same employer counts for the wage scale and, in the agreement's text, the notice period (for notices from 1 January 2014 the statutory notice rules of arts. 37/2-37/4 of the Employment Contracts Act govern; effect of the agreement on notice unknown); no new probationary period after such contracts of at least 6 months for the same job (only for contracts begun before 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"No new probationary period can be agreed upon if, after several fixed-term or replacement contracts"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 November 2007 for an indefinite period."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a870c1b45e7d3a0799c769cc","quote":"Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen."},{"id":"e8","sourceId":"unified-status-act-2013-12-26","passageId":"p-bd45ff9525870db90fe97418","quote":"Art. 28. Artikel 48 van dezelfde wet wordt opgeheven."},{"id":"e9","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e10","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-ed895d3aa7c10f178f560e68","quote":"van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers"},{"id":"e11","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-93f3b199ebb686bcf71e5522","quote":"Artikel 2. De anciënniteit van een arbeider die bij Article 2. L'ancienneté d'un ouvrier qui, à l'issue\neenzelfde werkgever, na afloop van een contract d'un contrat à durée déterminée ou d'un contrat de\nvan bepaalde duur of een vervangingsovereen- remplacement, est engagé chez le même\nkomst wordt aangeworven met een contract van employeur dans le cadre d'un contrat à durée\nonbepaalde duur, wordt mee in rekening genomen indéterminée, est prise en considération pour la\nvoor de vaststelling van het loonbarema en van de fixation du barème salarial et du délai de préavis.\nopzeggingstermijn."},{"id":"e12","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-c0d8cfbdc1b366bdf15f091f","quote":"Artikel 3. Er kan geen nieuwe proefperiode Article 3. Une nouvelle période d'essai ne peut\nworden overeengekomen indien een arbeider na être convenue, si à l'issue de plusieurs contrats à\nafloop van opeenvolgende contracten van durée déterminée ou de remplacement de 6 mois\nbepaalde duur of vervangingsovereenkomsten van au moins, un ouvrier est engagé pour la même\ntelkens minstens 6 maanden, voor dezelfde functie fonction avec un contrat à durée indéterminée.\nwordt aangeworven in een contract van\nonbepaalde duur."},{"id":"e13","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"treedt in werking op 1 november 2007. travail entre en vigueur le 1 er novembre 2007."},{"id":"e14","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,"},{"id":"e15","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La"},{"id":"e16","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"BELGISCH STAATSBLAD — 03.07.2008"},{"id":"e17","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-2e175a955f8d08087c488039","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf,"},{"id":"e20","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e21","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"1 november 2007."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"wordt mee in rekening genomen voor de vaststelling van het loon-"},{"id":"e25","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"barema en van de opzeggingstermijn."},{"id":"e26","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-db978f72ddc1ffc78d53e1f1","quote":"bepaalde duur of vervangingsovereenkomsten van telkens minstens"},{"id":"e27","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"ze te allen tijde kan worden aangepast aan bepalingen van andere in het"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"wordt mee in rekening genomen voor de vaststelling van het loonbarema."},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair"},{"id":"e32","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven"},{"id":"e34","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker"},{"id":"e36","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e37","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013"},{"id":"e38","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-bc10252bc45e4d02fd929953","quote":"1. strijdig zijn met de dwingende bepalingen van wetten, besluiten en in Belgi"},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e42","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être\naangepast aan bepalingen van andere in het mise en concordance avec les dispositions"}],"actor":{"text":"Employer that hires a PC 124 manual worker on an open-ended contract after fixed-term or replacement contracts with the same employer.","evidenceIds":["e1","e4","e10","e11"]},"action":{"text":"Must take the earlier seniority into account for the wage scale. Art. 2 of the agreement also counts it for the notice period; for a notice given from 1 January 2014 that limb is not a validated current obligation, because the statute fixes the notice periods and the seniority they are based on and a joint-committee agreement cannot deviate from those periods (see the fourth timing entry).","evidenceIds":["e1","e4","e11","e24","e25","e28","e31","e33","e34"]},"conditions":[{"text":"No new probationary period may be agreed if, after several fixed-term or replacement contracts of at least 6 months, the worker is hired for the same job on an open-ended contract (art. 3 of the agreement). The Dutch text of the agreement (also in the Gazette annex) and the Dutch posting sheet are more precise than the French text and the English and French sheets: successive contracts ('opeenvolgende') of at least 6 months each ('telkens minstens 6 maanden').","evidenceIds":["e2","e5","e12","e26","e29"]}],"timing":[{"text":"CLA of 13 September 2007 (85650), in effect from 1 November 2007 for an indefinite period (art. 4 of the agreement); it may at any time be brought into line with other agreements of the joint committee (deposited text and Gazette annex). The deposited text adds that either party may terminate it with six months' notice; the archived Gazette copy is a single page (p. 35501) that ends before any such clause, so it does not show whether the annex contains it too.","evidenceIds":["e3","e13","e14","e15","e27","e42"]},{"text":"Probation after 2013: the Act of 26 December 2013, in force 1 January 2014, repealed art. 48 of the Employment Contracts Act (art. 28) and lets probation clauses in contracts whose performance began before 1 January 2014 keep their effects until they expire, under the rules that applied until 31 December 2013 (art. 71). The ban on a new probationary period in this agreement therefore only has an object for clauses from before 2014.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Binding force: agreement 85650/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 November 2007, less than a year before 3 July 2008, so it binds all PC 124 employers and manual workers from 1 November 2007.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e30"]},{"text":"Notice period from 1 January 2014: art. 37/3 of the Employment Contracts Act (inserted by art. 4 of the Act of 26 December 2013, in force 1 January 2014) provides that no collective agreement concluded in a joint committee may deviate from the notice periods of art. 37/2. Art. 37/4 computes them on the seniority acquired when the notice starts, meaning the period of uninterrupted service with the same undertaking, plus, for notice by the employer, up to one year of earlier work as an agency worker with that employer as user. For contracts that began before 1 January 2014, the employer's notice is the sum of two parts (art. 67 of the Act of 26 December 2013): the first based on uninterrupted service acquired on 31 December 2013 and the statutory, regulatory and conventional rules applying on that date (art. 68), the second based on uninterrupted service from 1 January 2014 and only the statutory or regulatory rules applying when notice is given (art. 69). Clauses of a collective agreement contrary to mandatory statute are void (art. 9 of the Act of 5 December 1968), and mandatory statute ranks above a generally binding agreement (art. 51). On these texts the statutory seniority of art. 37/4 is the default for a notice given from 1 January 2014; whether art. 2 of 85650 can still add earlier, interrupted fixed-term or replacement periods (for the second part, or for a contract begun from 2014) is unknown, as is its effect on the first part under art. 68. Where the earlier contracts followed each other without interruption, the service may already be uninterrupted under art. 37/4; that depends on facts and case law not read here. The wage-scale limb is not affected by these articles.","evidenceIds":["e31","e32","e33","e34","e35","e36","e37","e38","e9","e40","e41","e11","e24","e25"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-a870c1b45e7d3a0799c769cc.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Probation clauses were abolished for contracts starting from 1 January 2014 by the Act of 26 December 2013 (see the update of 9 December 2026 below). FR p-a870c1b45e7d3a0799c769cc is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles the point this proposition left unverified: art. 28 repeals art. 48 of the Employment Contracts Act (marked as repealed from 1 January 2014 in the archived consolidated Act) and art. 41 repeals art. 67; art. 71 keeps only the probation clauses of contracts that started before 1 January 2014; arts. 13 and 18 to 20 replace 'during the probation period' by 'during the first six months' in other articles. What remains of probation in the Act is the first three working days of a student contract (art. 127 as replaced by art. 22) and the rule for temporary agency work (art. 74). So the probation sentence of the 2007 agreement has no practical effect for contracts started from 1 January 2014; the abolition of probation does not affect the seniority sentence (for the notice period see the fourth timing entry). Still open: the wording of art. 48 before its repeal is not in the archive.","Update 2026-12-09 (second): the deposited text of the agreement of 13 September 2007 (pc124-cao-2007-09-13-fixed-term-replacement-contracts, registration 85650/CO/124, one page, Dutch and French in two columns) is now archived and was read in full (arts. 1 to 4). It settles that the sheets render the agreement correctly: art. 1 (employers and manual workers of the joint committee for construction), art. 2 (seniority counted for the wage scale and the notice period when the same employer hires the worker on an open-ended contract after a fixed-term or replacement contract), art. 3 (no new probationary period) and art. 4 (in force 1 November 2007, indefinite period, terminable with six months' notice). One nuance was added to the condition: the Dutch text of art. 3 requires successive contracts of at least 6 months each, where the French text and both sheets say 'several contracts of at least 6 months'. The quotes from the agreement are taken from a two-column extraction, so Dutch and French fragments alternate on each line; read the original PDF. Still open: later amendments or termination of the agreement were not searched.","Update 2026-12-10: the royal decree of 18 May 2008 is now archived as pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 (Gazette of 3 July 2008, edition 4, Dutch and French in two columns) and was read. It settles the point left open on 9 December: agreement 85650 is generally binding, from 1 November 2007 under art. 32 (a timing entry was added); the annex has art. 2 with both the wage scale and the notice period ('van het loonbarema en van de opzeggingstermijn') and art. 3 with 'telkens minstens 6 maanden'. Art. 4 of the annex, like the deposited text, says the agreement may at any time be brought into line with other agreements of the committee. The archived Gazette copy is one page (p. 35501) and ends right after that clause, so it does not show whether the annex also contains the six-month notice for termination of the deposited text; the next page is not archived. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passages p-c3ae467862c992d21a3236fe and p-7887b7561a443442f336a316) is also archived: it follows the Dutch text in art. 3 ('telkens minstens 6 maanden'), but its art. 2 mentions only the wage scale ('loonbarema') and leaves out the notice period, which the English and French sheets and the binding annex include. The date from which it binds generally follows from applying art. 32 to the dates of the agreement and the decree. Still open: the relation of art. 2 to the PC 124 notice-period decrees (pc124-notice-periods-royal-decree-2012-12-10) was not analysed.","LR5 improvement 2026-12-11: currency of the notice-period limb. Arts. 37/3 and 37/4 of the Employment Contracts Act (employment-contracts-act-1978, passages p-1f301fb5cb41c4ecdc16a91e and p-48db36317e5d7756c02bcdec), arts. 67 to 69 of the Act of 26 December 2013 (p-121cac168b882ef0e255ed53, p-685c522352731d4143c80b7f, p-4d493570f69d3307b88bc988) and arts. 9 and 51 of the Act of 5 December 1968 were read and cited (fourth timing entry, unresolved reference). The title and action no longer present the notice-period limb, or the probation limb, as current rules for every contract: the wage-scale limb stands; for notices from 1 January 2014 the statutory seniority of art. 37/4 is the default and the agreement's effect on notice is unknown; the probation limb concerns only contracts begun before 2014. Under D-047877e9 the question whether art. 2 of 85650 can still lengthen a notice may need one open-question register entry with both readings; this improvement did not edit the register. Flie must not compute a notice period from the agreement's seniority without the company administrator's own recorded value, and never as validated compliance.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"unresolvedReferences":[{"type":"CONFLICTS_WITH","citation":"Employment Contracts Act of 3 July 1978, arts. 37/2 to 37/4 (notice periods, no deviation by joint-committee agreement, seniority as uninterrupted service), and arts. 67 to 69 of the Act of 26 December 2013 (notice for contracts begun before 2014)","sourceId":"employment-contracts-act-1978","evidenceIds":["e31","e33","e34","e36","e37","e38"],"note":"No proposition records arts. 37/2 to 37/4 yet. The notice-period limb of art. 2 of agreement 85650 may conflict with them for notices from 1 January 2014; the probation limb is bounded separately by art. 71 of the Act of 26 December 2013."}]}
```

## lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1

- inputSha256: `fd91cb660464d44e62ee3317d3bd15c1db8457caf013bba201a154808e900ea5`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b9dd265bc52b4f2290a72384 (context), employment-contracts-act-1978/p-bd32149e6d41c206bf808a2d (cited), employment-contracts-act-1978/p-cbe667d63b9b5fd6590b23c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1","kind":"reference","title":"Transition path during notice: dismissed worker placed with a user-employer via an agency or public employment service, under a written agreement","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"kan de werkgever aan de werknemer een transitietraject aanbieden"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"Dit geschrift moet worden opgesteld v��r het begin van de terbeschikkingstelling."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-bd32149e6d41c206bf808a2d","quote":"De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn."}],"actor":{"text":"Employer dismissing with notice, the employee, a user-employer and an agency or regional public employment service.","evidenceIds":["e1"]},"action":{"text":"During notice the worker may be placed with another user-employer, by derogation from the ban on placing workers; conditions and duration in a writing signed by all four parties before the placement. The dismissing employer keeps paying the wage: the wage that applies at the user for the function performed there, or the worker's current wage with the dismissing employer if that is higher; the user must reimburse part of it to the dismissing employer. The user applies the workplace labour-protection rules and, once the path is completed, must hire the worker on an open-ended contract.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"exceptions":[{"text":"A user that does not hire the worker after a completed path owes the worker compensation equal to the current wage for half the duration of the path.","evidenceIds":["e8"]},{"text":"The worker and the user may end the path early by written notice to each other and to the dismissing employer, observing a notice period.","evidenceIds":["e9"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: a worker on a transition path works for the user-employer; attendance and site obligations then sit with the user (art. 19 of the 1987 Act). The minimum duration is set by royal decree (not read).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac

- inputSha256: `12dc9f85c9be0f76b89b9b6ab97cfc03c2499d365de231db2884bd989334cade`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (context), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (cited), employment-contracts-act-1978/p-4d23906ceec946edee0900ec (cited), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context), employment-contracts-act-1978/p-b1bb079d828144efa40a1912 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac","kind":"financial","title":"Bereavement leave days from the fourth day count towards the guaranteed-wage period when incapacity directly follows","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-4d23906ceec946edee0900ec","quote":"De bepalingen van de [3 artikelen 52, � � 1, 6, en 7,]3 en 53 gelden voor dat loon."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-4d23906ceec946edee0900ec","quote":"voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt"}],"actor":{"text":"Employer of a manual worker (art. 52 § 6) or white-collar employee (art. 70, or art. 71 with art. 52 § 6 for a fixed term of less than three months or defined work that normally takes less than three months) whose incapacity follows bereavement leave.","evidenceIds":["e2","e3","e9","e10"]},"action":{"text":"Counts the bereavement leave days granted under art. 2, 5°, of the royal decree of 28 August 1963, from the fourth day onward, against the guaranteed-wage period.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Incapacity caused by an illness other than an occupational disease, or by an accident other than an accident at work or on the way to or from work, directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner. Art. 70 states this cause expressly; for manual workers it follows from art. 52 § 1, which sets the guaranteed wage concerned.","evidenceIds":["e2","e7","e8"]},{"text":"The fourth day directly follows a third day of absence allowed under art. 2, 5°, of the 1963 decree.","evidenceIds":["e1"]}],"exceptions":[{"text":"For workers outside the 1963 decree's scope the King sets the counting; it may not be less favourable.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 52, paragraph 6, and 70, second paragraph (inserted by the Act of 27 June 2021, in force 25 July 2021 per footnotes), and article 71, second paragraph, which declares article 52, paragraph 6, applicable (footnotes: Acts of 27 June 2021 and 17 March 2022). The 1963 royal decree on short leave was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 70, Art. 52, Art. 71. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306

- inputSha256: `1f6555c9d8bf1e1c66c7c4275028239fddc19ca099da82eef49b087b486ba27b`
- dependencyDigests: `{}`
- passages: fod-waso-part-time-extra-hours-premium/p-63c686f9376f979e39b957de (context), fod-waso-part-time-extra-hours-premium/p-1d688398e9e88e166162c122 (cited), fod-waso-part-time-extra-hours-premium/p-64b9d6049c46ababd653dba1 (cited), fod-waso-part-time-fixed-schedules/p-fa85b80f07ad349419c4bc99 (context), fod-waso-part-time-fixed-schedules/p-03335ffbde6742bd99369483 (cited), fod-waso-part-time-fixed-schedules/p-273992a4966449480fb754d5 (context), fod-waso-part-time-extra-hours-premium/p-94dcb0b12bcec20116c7d896 (context), fod-waso-part-time-extra-hours-premium/p-e5bae48e4d61c267ea14c4e1 (cited), fod-waso-part-time-extra-hours-premium/p-f4cd698c4c1ab029f041a99c (cited), fod-waso-part-time-extra-hours-premium/p-3e7b707918a96fce6f3c3b28 (cited), fod-waso-part-time-extra-hours-premium/p-a358c1e800557a7774514c81 (context), fod-waso-part-time-extra-hours-premium/p-ed0184d5be54564834364ec8 (context), fod-waso-part-time-extra-hours-premium/p-02ce5bc33e67b7171407c921 (cited), fod-waso-part-time-extra-hours-premium/p-08639fab1bb5f2fc4507e918 (context), fod-waso-part-time-extra-hours-premium/p-3ca67550e626910c94c4ec46 (cited), fod-waso-part-time-extra-hours-premium/p-75a6609477af1fc2ed5ae420 (context), fod-waso-part-time-extra-hours-premium/p-175758de4ce7b27b44b5c1e7 (cited), fod-waso-part-time-extra-hours-premium/p-00d2c144809abbd593f02555 (context), fod-waso-part-time-variable-schedules/p-736cf1b37e6b303e37b2633e (context), fod-waso-part-time-variable-schedules/p-67369d4a5684b106dd27e361 (cited), fod-waso-part-time-variable-schedules/p-90fe90aac564d849d8c47832 (context), working-time-part-time-overtime-royal-decree-1990-06-25/p-b93f2ae383ec482daeda18ef (context), working-time-part-time-overtime-royal-decree-1990-06-25/p-d5dec1c1a1e79aea9adc670b (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-86d8fa8137d231659fc693a7 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-6bb8e7ab4462cbbb106c9737 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-27bceb9f5601eacf3f7954bb (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-d1bb1a87593573e2d7b6d4f7 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-44f1bf01b99a5b1030f7d049 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-b2fdffb5181124dfbf18741f (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-d62b3a34124668f95a8826d1 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-47dc78613078a6a0eeb977c7 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-7de99f986d93e6d2ab5063bf (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c5a0e00693e5bd052c361646 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-abe38a8be61fbd4d86700f45 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-6491765f99fa656867a79d08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306","kind":"financial","title":"FOD WASO guidance: part-time extra hours, when they open a right to an overtime premium, and the monthly or reference-period credit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-1d688398e9e88e166162c122","quote":"Meer specifiek worden de bijkomende uren omschreven als de uren die de overeengekomen arbeidsduur van de deeltijdse werknemer overschrijden, zonder echter de normale duur te overschrijden die door de wet of door de collectieve arbeidsovereenkomst werd vastgelegd."},{"id":"e2","sourceId":"fod-waso-part-time-fixed-schedules","passageId":"p-03335ffbde6742bd99369483","quote":"De deeltijdse werknemer heeft voor bijkomende uren in principe recht op loon (d.w.z. het gewone loon aan 100%)."},{"id":"e3","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-e5bae48e4d61c267ea14c4e1","quote":"worden bepaalde bijkomende prestaties van deeltijdse werknemers gelijkgesteld met overwerk en openen ze een recht op overloon van 50 % (voor prestaties tijdens de week, zaterdag incl.) of 100% (prestaties op een zondag of een feestdag)."},{"id":"e4","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-e5bae48e4d61c267ea14c4e1","quote":"Deze regel is slechts van toepassing op de deeltijdse werknemers die onderworpen zijn aan de bepalingen inzake arbeidsduur (hoofdstuk 3, afdeling 2) uit de arbeidswet van 16 maart 1971, maar geldt niet wanneer er sprake is van een collectieve arbeidsovereenkomst die de veranderingen of overschrijdingen van de werkroosters regelt."},{"id":"e5","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-3e7b707918a96fce6f3c3b28","quote":"Bij toepassing van een vast of variabel werkrooster met vaste arbeidsregeling zijn de bijkomende prestaties die recht geven op overloon, al de prestaties uitgevoerd buiten het voorziene vast of variabel werkrooster, met uitzondering van de eerste twaalf uren per kalendermaand."},{"id":"e6","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-02ce5bc33e67b7171407c921","quote":"hetzij in het kader van het voorziene werkrooster, maar boven de na te leven gemiddelde arbeidsduur."},{"id":"e7","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-02ce5bc33e67b7171407c921","quote":"Dit evenwel met uitzondering van een krediet van 3 uren en 14 minuten vermenigvuldigd met het aantal weken begrepen in de referteperiode, met een maximum van 168 uren."},{"id":"e8","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-f4cd698c4c1ab029f041a99c","quote":"alle prestaties die het overeengekomen werkrooster te boven gaan, recht geven op een overloon van 50%"},{"id":"e9","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-64b9d6049c46ababd653dba1","quote":"De bijkomende uren op vraag van de werkgever mogen enkel mits akkoord van de werknemer worden verricht"},{"id":"e10","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-64b9d6049c46ababd653dba1","quote":"Deze inhaalrust moet toegekend worden binnen de dertien weken volgend op het kwartaal."},{"id":"e11","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-3ca67550e626910c94c4ec46","quote":"moeten alle afwijkingen op het voorziene vast of variabel werkrooster, waaronder iedere prestatie van bijkomende uren, worden vastgesteld"},{"id":"e12","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-175758de4ce7b27b44b5c1e7","quote":"Sinds 1 april 2026 kan een deeltijdse werknemer maar vrijwillige overuren presteren wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst."},{"id":"e13","sourceId":"fod-waso-part-time-variable-schedules","passageId":"p-67369d4a5684b106dd27e361","quote":"Koninklijk besluit van 25 juni 1990 tot gelijkstelling van sommige prestaties van deeltijds tewerkgestelde werknemers met overwerk"},{"id":"e14","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d5dec1c1a1e79aea9adc670b","quote":"op de deeltijds tewerkgestelde werknemers die onderworpen zijn aan de bepalingen van hoofdstuk III, afdeling 2 van de arbeidswet van 16 maart 1971"},{"id":"e15","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d5dec1c1a1e79aea9adc670b","quote":"die de veranderingen van werkroosters of de overschrijdingen van werkroosters regelen."},{"id":"e16","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-6bb8e7ab4462cbbb106c9737","quote":"moeten alle bijkomende prestaties die in de loop van een maand worden verricht, worden betaald met een toeslag zoals vastgesteld door artikel 29"},{"id":"e17","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-6bb8e7ab4462cbbb106c9737","quote":"met uitzondering van de eerste twaalf uren per kalendermaand."},{"id":"e18","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-27bceb9f5601eacf3f7954bb","quote":"vermenigvuldigd met het aantal weken begrepen in de referteperiode bedoeld bij artikel 11bis van voornoemde wet van 3 juli 1978, met een maximum van [1 168 uren]1"},{"id":"e19","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-86d8fa8137d231659fc693a7","quote":"in het kader van een werkrooster dat door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van dezelfde wet, maar boven de gemiddelde wekelijkse arbeidsduur"},{"id":"e20","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d1bb1a87593573e2d7b6d4f7","quote":"wanneer er een omwisseling van werkrooster is na een schriftelijk vastgesteld akkoord van de betrokken werknemers;"},{"id":"e21","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d1bb1a87593573e2d7b6d4f7","quote":"wanneer er een verschuiving van werkrooster is op schriftelijk verzoek van de werknemer."},{"id":"e22","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-44f1bf01b99a5b1030f7d049","quote":"Het bij artikel 3 vastgestelde krediet van twaalf uren en het bij artikel 4 vastgestelde krediet kunnen bij collectieve arbeidsovereenkomst worden gewijzigd."},{"id":"e23","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-47dc78613078a6a0eeb977c7","quote":"kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst"},{"id":"e24","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-47dc78613078a6a0eeb977c7","quote":"Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026"},{"id":"e25","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026"},{"id":"e26","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-abe38a8be61fbd4d86700f45","quote":"Publicatie: 1 juni 2026"},{"id":"e27","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-47dc78613078a6a0eeb977c7","quote":"Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985"},{"id":"e28","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-47dc78613078a6a0eeb977c7","quote":"Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen."},{"id":"e29","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-175758de4ce7b27b44b5c1e7","quote":"Tot slot wordt in de wet ook uitdrukkelijk bevestigd dat het niet mogelijk is om vrijwillige overuren te presteren wanneer de deeltijdse werknemer zijn arbeidsprestaties heeft verminderd in het kader van de loopbaanonderbreking"},{"id":"e30","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-f4cd698c4c1ab029f041a99c","quote":"recht geven op een overloon van 50% (in geval van prestaties tijdens de week, zaterdag incl.) of van 100% (in geval van prestaties tijdens een zondag of een feestdag)"}],"actor":{"text":"Employers of part-time workers covered by the working-time chapter of the Labour Act of 16 March 1971 (FOD WASO guidance).","evidenceIds":["e4"]},"action":{"text":"According to FOD WASO guidance (INSTRUCTION, not law), extra hours of a part-time worker are paid at the normal wage, and some of them are treated as overtime and carry a premium of 50% (weekdays including Saturday) or 100% (Sundays and public holidays). The variable-schedule page names the royal decree of 25 June 1990 equating some part-time work with overtime as the regulation behind this.","evidenceIds":["e2","e3","e13"]},"conditions":[{"text":"Extra hours are hours above the part-time worker's agreed working time that do not exceed the normal full-time duration set by law or collective agreement; beyond that limit real overtime starts.","evidenceIds":["e1"]},{"text":"Fixed schedule, or variable schedule with a fixed weekly duration: all hours worked outside the planned schedule carry the premium, except the first twelve hours per calendar month.","evidenceIds":["e5"]},{"text":"Variable schedule with a variable weekly duration (average over a reference period): hours outside the planned schedule and hours within it but above the average to be respected carry the premium, except a credit of 3 hours 14 minutes per week of the reference period, at most 168 hours.","evidenceIds":["e6","e7"]},{"text":"Fixed-schedule contract derogating from the one-tenth minimum (daily work of at least 4 hours): every hour above the agreed schedule carries the premium of 50% (weekdays including Saturday) or 100% (Sunday or public holiday), and extra work is only allowed directly before or after the agreed hours.","evidenceIds":["e8","e30"]},{"text":"Without a sector collective agreement on extra hours: extra hours at the employer's request need the worker's agreement; when the schedule is exceeded by at least one hour a week over a quarter, the worker may ask for an adapted contract or, if the extra hours average 20% of the agreed schedule, for compensatory rest.","evidenceIds":["e9"]},{"text":"Every extra hour is a deviation from the schedule and must be recorded through a reliable time-tracking system or a compliant control document.","evidenceIds":["e11"]},{"text":"Since 1 April 2026 a part-time worker may work voluntary overtime only during a temporary increase in work and after at least three years of part-time work (guidance; workers with an agreement on 1 June 2026 are excepted according to the same page). According to the same page, voluntary overtime is not possible for a part-time worker who reduced working time under a career break (for example time credit or thematic leave).","evidenceIds":["e12","e29"]},{"text":"Legislation, the royal decree of 25 June 1990 (Justel text updated to 5 April 2017): it covers part-time workers subject to chapter III, section 2, of the Labour Act and their employers, except for work done under a collective agreement regulating schedule changes or overruns (art. 1). Extra hours are work outside the fixed schedule, or, with a variable schedule, outside the schedule set by the employer or within it but above the average weekly duration (art. 2). With a fixed weekly duration all extra hours of the month carry the art. 29, § 1, premium except the first twelve hours per calendar month (art. 3); with an average over a reference period, all except a credit of three hours fourteen minutes per week of the reference period, at most 168 hours (art. 4). This confirms the guidance.","evidenceIds":["e14","e15","e19","e16","e17","e18"]},{"text":"Legislation, Act of 18 May 2026 (Gazette 1 June 2026), art. 2, inserting art. 25bis, § 4, of the Labour Act: workers who reduce their working time under chapter IV, section 5, of the Recovery Act of 22 January 1985 (career break and time credit) are excluded from voluntary overtime altogether (first paragraph). Any other part-time worker may use voluntary overtime only during a temporary increase in work and after at least three years under a part-time contract, unless bound by a voluntary-overtime agreement with the employer on the date the Act was published (second and third paragraphs); art. 8 gives chapter 2 effect from 1 April 2026. This confirms the guidance (e12), whose 1 June 2026 is the publication date.","evidenceIds":["e23","e24","e25","e26","e27","e28"]}],"exceptions":[{"text":"The premium rule does not apply where a collective agreement regulates changes to or overruns of the schedules, and it covers only part-time workers subject to the working-time chapter of the Labour Act.","evidenceIds":["e4"]},{"text":"Legislation, royal decree of 25 June 1990, art. 5: no premium is due for work outside the published schedule when schedules are swapped after a written agreement of the workers concerned or shifted at the worker's written request; control of deviations still applies. Art. 6: a collective agreement may change the twelve-hour and the reference-period credits. Neither point is in the FOD WASO pages quoted here.","evidenceIds":["e20","e21","e22"]}],"timing":[{"text":"Compensatory rest for extra hours, where it applies, is granted within the thirteen weeks after the quarter.","evidenceIds":["e10"]}],"quantities":[{"text":"Premium 50% (weekdays including Saturday) or 100% (Sunday or public holiday).","evidenceIds":["e3"]},{"text":"Credit without premium: 12 hours per calendar month (fixed duration); 3 hours 14 minutes times the weeks of the reference period, at most 168 hours (variable duration).","evidenceIds":["e5","e7"]}],"limitations":["Guidance: fod-waso-part-time-extra-hours-premium and fod-waso-part-time-fixed-schedules / fod-waso-part-time-variable-schedules are FOD WASO web pages (INSTRUCTION, not law, publication dates not recorded). The royal decree of 25 June 1990 they name is now archived (working-time-part-time-overtime-royal-decree-1990-06-25, Justel, updated to 5 April 2017) and its arts. 1 to 6 are cited; the one-tenth-minimum derogation (e8) and the 20% compensatory-rest rule (e9, e10) are not in that decree and rest on the guidance here. Legislation prevails over this summary.","The 1 April 2026 conditions on voluntary overtime for part-time workers now rest on the Act of 18 May 2026 itself (voluntary-overtime-social-penal-code-act-2026-05-18, arts. 2 and 8). Its Justel header gives entry into force on 11 June 2026, while art. 8 gives chapter 2 retroactive effect from 1 April 2026; agreements given before 1 April 2026, or for six months between 1 April 2026 and the publication, stay valid until they expire (art. 8, second and third paragraphs, not recorded as claims).","Whether a joint committee 124 (construction) collective agreement regulates part-time schedule changes, which would switch off the premium rule, was not checked.","For Flie: hours recorded beyond a part-time worker's planned schedule are candidate extra hours for the office and the payroll provider to assess; Flie should not compute or claim the premium as settled, and any indication is advice, not a block (product inference). The full-time presumption and the control document are in lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Follow-up 2026-12-09: the Labour Act of 16 March 1971 is archived as `labour-act-1971` (Justel consolidated) and arts. 25bis and 29 were read. Art. 29, § 1, sets overtime pay at least 50% above the normal wage and 100% on Sundays and public holidays, and § 3 lets the King equate some part-time work that does not reach the § 2 limits with overtime, which is the legal basis for the royal decree of 25 June 1990 the guidance names. Art. 25bis, § 4, second paragraph (Act of 18 May 2026, art. 2, in force 1 April 2026 per the Justel footnote), allows voluntary overtime for a part-time worker only during a temporary increase in work and after at least three years under a part-time contract; this confirms the guidance. The third paragraph excepts part-time workers bound by a voluntary-overtime agreement with the employer on the date the Act of 18 May 2026 was published in the Official Gazette, whereas the guidance says 1 June 2026; the archived labour-act-1971 Justel copy lists the Act as 'Wet van 18-05-2026 gepubliceerd op 01-06-2026', so the guidance's 1 June 2026 is the publication date and the two match.","Follow-up 2026-12-10: the royal decree of 25 June 1990 and the Act of 18 May 2026 are now archived and read; the former limitations that neither was archived are resolved. The decree confirms the guidance's premium rule and credits and adds two exemptions (schedule swap or shift on written request) and the possibility to change the credits by collective agreement, which the guidance leaves out. Whether a PC 124 agreement regulates part-time schedule changes remains unchecked.","Art. 25bis, § 4, of the Labour Act treats two groups differently: workers who reduce their working time under chapter IV, section 5, of the Recovery Act of 22 January 1985 are excluded from voluntary overtime (e28), and the two conditions (temporary increase in work, three years of part-time work) apply to a part-time worker 'buiten het kader van hoofdstuk IV, afdeling 5' of that Act (e27). Which forms of leave fall under chapter IV, section 5, was not read in that Act; the examples are those of the FOD WASO page."]}
```

## lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d

- inputSha256: `04ac9e2404143558d28c4675658dc413fa4f2536246c1f00ca9fbb1184e93c8f`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-01e2236eda6aa43a6844a5cb (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (cited), employment-contracts-act-1978/p-b909ef42984111f801179c22 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d","kind":"obligation","title":"Part-time contract in writing by the start, with regime and schedule (or, for a variable schedule, the regime and the fact that the schedule is variable); weekly hours at least one tenth of full time (from 1 June 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"moet echter gemiddeld worden gerespecteerd over een periode van maximum"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968."}],"actor":{"text":"Employer concluding a part-time employment contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing per worker, stating the agreed part-time regime and schedule. The schedule may be variable: it is then set under the rules in the work rules, and the contract must show this and state the agreed part-time regime, but need not state the schedule itself.","evidenceIds":["e1","e2","e3","e8"]},"conditions":[{"text":"With a variable schedule, the agreed weekly hours must be respected on average over at most a quarter; a collective agreement under the Act of 5 December 1968 or, in its absence, the work rules may extend this period to at most one year. For workers and employers outside that Act the King may extend it.","evidenceIds":["e7","e9","e10","e11"]}],"exceptions":[{"text":"Without a compliant writing, the worker may choose the most favourable part-time regime and schedule applied in the undertaking.","evidenceIds":["e4"]}],"timing":[{"text":"At the latest when performance starts. The one-tenth minimum (replacing the earlier fraction) applies from 1 June 2026 per footnote 3.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Weekly hours at least one tenth of the weekly hours of full-time workers of the same category; pay due at least on the minimum limits if fewer hours are agreed.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The 'tiende' text in the archive is the 2026 amendment; the earlier fraction is not shown. The King or a collective agreement may allow derogations. For Flie: schedules of part-time workers matter for time recording and the separate 'deviation register' rules (not in this source).","No executable rule; empty collections do not imply absence."]}
```

## lk-cb7b792b-8b19-403b-86ea-b9e0d5297994

- inputSha256: `2f039e0a9dadfc83c52ed1d0bcf3d1f5bda31d74d813d5f5d0c2748c7a5e44ae`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-978a5b95cc3e44127acf5126 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (cited), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb7b792b-8b19-403b-86ea-b9e0d5297994","kind":"obligation","title":"Medical force majeure ends a contract only after six months of incapacity and the well-being code procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"door middel van een aangetekende zending, kennis van de intentie"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming"}],"actor":{"text":"Employer or employee wishing to end the contract for definitive medical inability.","evidenceIds":["e1"]},"action":{"text":"Must notify the other party and the occupational physician by registered mail and follow the special well-being code procedure; a notification by the employer must mention the worker's right to ask the occupational physician to examine adapted or other work and the right to be assisted by the undertaking's union delegation during the procedure; termination only if definitive inability is established and adapted work was not requested, reasoned impossible, or refused.","evidenceIds":["e1","e3","e8","e9"]},"conditions":[{"text":"At least six months of uninterrupted incapacity and no reintegration path running. An effective return to work interrupts the six months, unless the worker becomes incapacitated again within the first fourteen days of that return.","evidenceIds":["e2","e7"]}],"timing":[{"text":"Six-month period (as amended from 1 January 2026).","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Occupational physician keeps related personal data at most five years after the contract ends.","evidenceIds":["e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The figure 'zes' replaced an earlier period by the Act of 19 December 2025, in force 1 January 2026.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc

- inputSha256: `ede114a9708b5f56faeba83da2453537797933ccd1c0850d8454e584ab279608`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-d57489d508777f0bd7cf10da (cited), fps-employment-posting-sheet-pc124-en/p-e1f19cd2e0497565a492c4a5 (cited), fps-employment-posting-sheet-pc124-en/p-99aa273b1a89e44f0c314ec5 (cited), fps-employment-posting-sheet-pc124-en/p-a22e291fe102061e9a39a9ff (context), fps-employment-posting-sheet-pc124-fr/p-0b7a79fb6ceded0e8c9fe24b (cited), fps-employment-posting-sheet-pc124-fr/p-94d2bec4d8514b1d49e75857 (cited), fps-employment-posting-sheet-pc124-fr/p-00a52256106da38214c276ef (context), fps-employment-posting-sheet-pc124-fr/p-3385c1e6d37875ec69a7f3c9 (context), fps-employment-posting-sheet-pc124-en/p-fd8cee00b6c142f32a77c5c7 (context), fps-employment-posting-sheet-pc124-en/p-a6f4b942733390d437ec934c (context), fps-employment-posting-sheet-pc124-en/p-0acba0b2675f2f3d92ec3fa7 (cited), fps-employment-posting-sheet-pc124-en/p-08b772c65195b9ece2fdfcf2 (cited), fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (context), fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (cited), fps-employment-posting-sheet-pc124-en/p-b32d54becb6ec94b15037052 (cited), fps-employment-posting-sheet-pc124-en/p-534c6f8dde347c1aa9361eed (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc","kind":"obligation","title":"PC 124 home-work travel: workers travel by own means unless the employer provides a vehicle; employer pays rail-based travel reimbursement plus, from 10 km actually travelled per day, a mobility allowance (also with an employer vehicle); bicycle allowance instead for cyclists","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e1f19cd2e0497565a492c4a5","quote":"Art. 2. § 1. Workers must travel between their home and the head office or workplace by their own"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"§ 2. The employer is obliged to contribute to the costs incurred by the manual worker. Such"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"allowance, which the manual worker also receives when they travel with a vehicle provided by the"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"A worker who travels by bicycle shall receive a bicycle travel allowance instead of reimbursement of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"Where the employer makes a vehicle available for travel, workers shall be reimbursed travel expenses"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-99aa273b1a89e44f0c314ec5","quote":"level from which and to which the worker may use the vehicle provided by the employer."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-94d2bec4d8514b1d49e75857","quote":"§ 2. L'employeur est tenu d'intervenir dans les frais supportés par l'ouvrier. Cette intervention prend la"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-0b7a79fb6ceded0e8c9fe24b","quote":"Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre leur domicile et le siège social ou"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d57489d508777f0bd7cf10da","quote":"Article 1. The provisions of this collective labour agreement concerning the granting of a mobility"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0acba0b2675f2f3d92ec3fa7","quote":"Art. 7. The employer's contribution is divided for accounting purposes into two parts. The first"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-08b772c65195b9ece2fdfcf2","quote":"Art. 8. Payment of the mobility allowance shall be made at the same time as the reimbursement of"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b32d54becb6ec94b15037052","quote":"Art. 5. §1. Provided that the actual total distance travelled per day is at least 10 km, the mobility\nallowance is due for all kilometres actually travelled."},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73b71d22e5786f312ac47f5b","quote":"Art. 4. The reimbursement of travel expenses is effective from the first kilometre."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."}],"actor":{"text":"Employer of PC 124 manual workers travelling between home and head office or workplace.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Must contribute to travel costs: reimbursement of travel expenses based on railway fares when the worker travels by own means, supplemented, if at least 10 km is actually travelled per day, by a mobility allowance which is also due when the worker travels in an employer-provided vehicle.","evidenceIds":["e2","e3","e7","e12","e13"]},"conditions":[{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5 § 1). The travel reimbursement has no such minimum: it is due from the first kilometre (art. 4).","evidenceIds":["e12","e13","e14","e15"]},{"text":"With an employer vehicle, the worker gets travel reimbursement for home to the agreed collection point and the mobility allowance for the entire journey (subject to the 10 km minimum).","evidenceIds":["e5","e6","e12"]},{"text":"The mobility allowance provisions also apply to young people in dual learning.","evidenceIds":["e9"]},{"text":"For accounting, the contribution splits into normal routine travel (home to head office or collection point) and excess travel to the site.","evidenceIds":["e10"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of travel reimbursement and mobility allowance.","evidenceIds":["e4"]},{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle has a separate allowance, which art. 5 § 5 sets per kilometre actually travelled from the first kilometre; recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e16"]}],"timing":[{"text":"The mobility allowance is paid at the same time as, and supplements, the travel reimbursement.","evidenceIds":["e11"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0acba0b2675f2f3d92ec3fa7, p-d57489d508777f0bd7cf10da.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Travel CLA of 30 September 2019 (156421), amended by CLA of 26 June 2023 (181686) and by CLA of 5 February 2026 (198496, binding force requested), as summarised on the sheet. The 2019 agreement was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020); its annex (pc124-travel-cao-2019-binding-2020-09-06) is cited for art. 4 and art. 5 §§ 1 and 5. The register entry REG-f8914123 records readings of the underlying travel agreements; compare this summary with them.","EN p-d57489d508777f0bd7cf10da (art. 1) and p-0acba0b2675f2f3d92ec3fa7 (art. 7) are context outside the packages. Pay-slip display and the monthly kilometre breakdown (art. 9) are covered by lk-cf42c986-9290-4051-91f4-b93612c09288 (batch P1-035, FR) and not repeated here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7

- inputSha256: `fea79e26f459cd246ee53834843dee3ee90b9897af4b16d5dccae180c4092142`
- dependencyDigests: `{}`
- passages: contractor-recognition-royal-decree-1991/p-2267a783a5387a297e33beb2 (context), contractor-recognition-royal-decree-1991/p-991aabcc274b5d85206b8657 (cited), contractor-recognition-royal-decree-1991/p-b43ec6483768986c7668bf80 (cited), contractor-recognition-royal-decree-1991/p-00f3bc6fe386ac8ccabcaa4d (cited), contractor-recognition-royal-decree-1991/p-fa4d357d8a2faa7c77459706 (cited), contractor-recognition-royal-decree-1991/p-d749153910f0e92d4a2fbfba (cited), contractor-recognition-royal-decree-1991/p-3d0487ab2ecf8a6a64e4081f (cited), contractor-recognition-royal-decree-1991/p-f41ecba157036ea9c8edd5b4 (cited), contractor-recognition-royal-decree-1991/p-c02e87bf7fdb50ac0f5d82e4 (context), contractor-recognition-royal-decree-1991/p-dcc9521eb663f0e4faabe453 (cited), contractor-recognition-royal-decree-1991/p-2669377900c86bada6f13b69 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7","kind":"threshold","title":"Financial and technical capacity criteria for contractor recognition (royal decree of 26 September 1991, arts. 10 and 11): financial capacity is assessed on equity and, at revision, the solvency ratio, plus total turnover in works in three of the last eight years; equity required ranges from EUR 45,000 (class 2) to EUR 1,800,000 (class 8) and turnover from EUR 400,000 to EUR 18,600,000; limited-liability companies below a solvency ratio of 21.7% (abridged accounts) or 14.3% (full accounts) at revision must show it did not fall by more than 20% since first recognition; technical capacity is assessed on references of completed works per (sub)category and the average number of workers and managerial staff over three freely chosen semesters (two consecutive social security quarters each) in the five years before the application","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"het eigen vermogen en in het geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;"},{"id":"e2","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"de totale omzet aan werken tijdens drie van de jongste acht jaren."},{"id":"e3","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"klasse 2 : (45 000 EUR)"},{"id":"e4","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"klasse 8 : (1 800 000 EUR)."},{"id":"e5","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"geen solvabiliteitsratio bereiken van minstens 21,7 % voor de ondernemingen met een jaarrekening volgens een verkort schema en van minstens 14,3 % voor de ondernemingen met een jaarrekening volgens een volledig schema, aan te tonen dat hun solvabiliteitsratio er niet met meer dan 20 % op achteruitging sinds het verkrijgen van hun eerste erkenning"},{"id":"e6","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"Eigen Vermogen/Totaal Vermogen x 100"},{"id":"e7","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-b43ec6483768986c7668bf80","quote":"klasse 2 : (400 000 EUR)"},{"id":"e8","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-b43ec6483768986c7668bf80","quote":"klasse 8 : (18 600 000 EUR)."},{"id":"e9","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"het gemiddeld aantal werklieden en kaderleden gedurende drie semesters vrij te kiezen uit de vijf jaren onmiddellijk voorafgaand aan het semester waarin de aanvraag wordt ingediend"},{"id":"e10","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"Onder semester wordt verstaan : twee opeenvolgende R.S.Z.-kwartalen."},{"id":"e11","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"de referenties van uitgevoerde werken waarvan het aantal en het bedrag, exclusief B.T.W., hierna worden bepaald"},{"id":"e12","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"Gaat het om erkenningen in een ondercategorie, dan worden de vermelde bedragen met 30 % verminderd."},{"id":"e13","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"8 83 44 15"},{"id":"e14","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"wordt rekening gehouden met het aantal werklieden en kaderleden tewerkgesteld door een tijdelijke vereniging, waaraan de aannemer deelneemt en dit in verhouding tot zijn deelneming."},{"id":"e15","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-3d0487ab2ecf8a6a64e4081f","quote":"Personen tewerkgesteld in een deeltijds arbeidsstelsel worden naar rato van hun tewerkstelling meegerekend."},{"id":"e16","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-3d0487ab2ecf8a6a64e4081f","quote":"de zelfstandige helpers en de meewerkende vennoten;"},{"id":"e17","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-f41ecba157036ea9c8edd5b4","quote":"worden de criteria gesteld bij artikelen 10 en 11 inzake omzet, uitgevoerde werken en aantal werklieden - type B - en kaderleden met 30 % verminderd."},{"id":"e18","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-f41ecba157036ea9c8edd5b4","quote":"worden tevens de criteria gesteld bij artikel 10 inzake eigen vermogen met 50 % verminderd."},{"id":"e19","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"door middel van een advies gegeven door een accountant of bedrijfsrevisor en kan de Commissie vragen om de betrokken accountant of bedrijfsrevisor ter zake te horen"},{"id":"e20","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"beoordeeld worden op het ogenblik van het indienen van de offerte, overeenkomstig de wijze voorzien onder 2"},{"id":"e21","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"verminderd met de door de vennoten, aandeelhouders, bestuurders of zaakvoerders van de vennootschap verschuldigde sommen."},{"id":"e22","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"het geheel der goederen dat de gemeenschappelijke waarborg voor de schuldeisers vormt."},{"id":"e23","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"werken uitgevoerd in de jongste acht jaren :"},{"id":"e24","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"of 3 van (55 000 EUR)"},{"id":"e25","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"of 5 van (1 070 000 EUR)."},{"id":"e26","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"Werklieden Kaderleden"},{"id":"e27","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"Type A Type B"},{"id":"e28","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"- S, S 1, S 2, S 3 en S 4;"},{"id":"e29","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"- T 3, T 4 en T 6."},{"id":"e30","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"- D 17;"},{"id":"e31","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-3d0487ab2ecf8a6a64e4081f","quote":"de erkende leerlingen;"},{"id":"e32","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-dcc9521eb663f0e4faabe453","quote":"De voorlopige erkenning kan verkregen worden, overeenkomstig artikel 6, voor elke categorie of ondercategorie van activiteiten uitgeoefend sinds minder dan vijf jaar en waarvoor geen erkenning werd bekomen."},{"id":"e33","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-dcc9521eb663f0e4faabe453","quote":"1° het eigen vermogen en in geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;\n2° het aantal werklieden, alsmede het aantal kaderleden, op het tijdstip van het onderzoek van de aanvraag."}],"actor":{"text":"Contractors applying for recognition or a higher class, and the recognition authority assessing them.","evidenceIds":["e1","e9"]},"action":{"text":"Show the required equity, turnover, solvency (at revision), references of completed works and average numbers of workers and managerial staff for the requested class.","evidenceIds":["e1","e2","e11","e9"]},"conditions":[{"text":"Solvency ratio test applies to limited-liability companies at revision; ratio = equity / total assets x 100 as used by the National Bank. Equity means, for limited-liability companies, the equity of the balance-sheet schema of the annual accounts less the sums owed by partners, shareholders, directors or managers, and, for sole traders and unlimited-liability companies, all assets forming the common security of the creditors.","evidenceIds":["e5","e6","e21","e22"]},{"text":"If the solvency ratio has fallen by more than 20%, the consequence is not an automatic refusal: the Minister may ask for an examination of the financial capacity by an opinion of an accountant or company auditor, and the Commission may ask to hear that accountant or auditor, to check whether the contractor still has the financial capacity needed to keep the recognition.","evidenceIds":["e19"]},{"text":"For limited-liability companies relying on art. 3 § 1, 2° of the Act of 20 March 1991, the solvency test is applied when the tender is submitted, in the same way; where there is no first recognition under that Act, a decline of more than 20% is compared with their solvency at the time of their previous registration under that provision.","evidenceIds":["e20"]}],"exceptions":[{"text":"For recognition in categories U and V and subcategory D 23 (art. 12), the art. 10 and 11 criteria on turnover, executed works and number of type B workers and managerial staff are reduced by 30%, so the turnover, references and staff figures stated here are not the required ones for those categories.","evidenceIds":["e17"]},{"text":"For recognition in subcategory D 23 the art. 10 equity criterion is additionally reduced by 50% (art. 12).","evidenceIds":["e18"]},{"text":"Provisional recognition (art. 14), for a category or subcategory in which the contractor has been active for less than five years and for which it has no recognition, is set on equity (and, at revision, the solvency ratio) and on the numbers of workers and managerial staff at the time the application is examined; the turnover, the references of works and the three-semester staff averages stated here are not among its criteria.","evidenceIds":["e32","e33"]}],"quantities":[{"text":"Equity: class 2 EUR 45,000 … class 8 EUR 1,800,000; turnover in three of the last eight years: class 2 EUR 400,000 … class 8 EUR 18,600,000. These are the amounts before the art. 12 reductions (see exceptions).","evidenceIds":["e3","e4","e2","e7","e8"]},{"text":"Staff averages per class are tabulated in columns workers type A, workers type B and managerial staff (for class 8: 83 type A workers or 44 type B workers, plus 15 managerial staff in either case; the two worker columns are alternatives, not cumulative); only recognitions in the listed categories D 17, K 3, L, L 1, L 2, M, M 1, P 2, P 3, P 4, S, S 1 to S 4, T 3, T 4 and T 6 fall under type B, and by implication the other recognitions fall under the type A column. Subcategory reference amounts are reduced by 30%; part-time staff count pro rata; recognised apprentices, self-employed helpers and working partners and technical employees count as workers; joint-venture staff count in proportion to the share.","evidenceIds":["e13","e12","e15","e16","e14","e26","e27","e30","e28","e29","e31"]},{"text":"A semester means two consecutive social security (RSZ) quarters.","evidenceIds":["e10"]},{"text":"References of completed works (art. 11 § 2, 1°): for each class a number of works executed in the last eight years, excluding VAT, of at least a stated amount, given as alternatives (for example class 2: 2 works of EUR 89,000, or 3 of EUR 55,000, or 4 of EUR 37,500, or 5 of EUR 27,500; class 8: 2 of EUR 3,465,000, or 3 of EUR 2,150,000, or 4 of EUR 1,470,000, or 5 of EUR 1,070,000); for a subcategory the amounts are reduced by 30%.","evidenceIds":["e23","e24","e25","e12"]}],"limitations":["Research package rq-4e0a79ade067873d54f3e6279e84652e. Assigned passage p-991aabcc274b5d85206b8657 (art. 10 §§ 1-2); neighbouring passages p-b43ec6483768986c7668bf80 (art. 10 § 3) and p-00f3bc6fe386ac8ccabcaa4d, p-fa4d357d8a2faa7c77459706, p-d749153910f0e92d4a2fbfba, p-3d0487ab2ecf8a6a64e4081f (art. 11) cited.","Source: royal decree of 26 September 1991 laying down implementing measures of the Act of 20 March 1991 on the recognition of contractors of works, archived Justel consolidated Dutch text (text updated to 26 April 2024; in force 1 November 1991). The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid them. Amendments after 26 April 2024 and any regional rules were not verified.","The staff table is split over extracted lines (columns: workers type A, type B, managerial staff); values were matched by order and must be checked in the official PDF. Art. 10 § 2 still refers to the royal decree of 8 October 1976 on annual accounts.","For Flie: Flie holds engagement and time data; an office export of average headcount per RSZ semester could help a company prepare a recognition file, but Flie does not compute or assert compliance with these criteria.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 10 (financial and economic capacity) and art. 11 (technical capacity) are separate, independently amendable articles with the same actor and trigger; this record keeps them together. The art. 12 reductions and the art. 14 provisional recognition are exceptions; the reduced figures are not computed here. Provisional recognition is recorded in lk-f9df9274-dd73-4e06-af72-e89c8a573431 and lk-472e2697-875e-4015-afe5-a27164a09392."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### fps-employment-posting-sheet-pc124-en p-cab724112ff4b9f6383dffd9 (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 14. In the event of workers being posted in Belgium by a foreign employer in the year of service,
the document referred to in Article 10, paragraph 1, is sent to the employer or his/her representative in
Belgium.
The foreign employer or his/her representatives in Belgium are required to deliver the document to the
workers concerned at the latest by the date mentioned in the previous article.
```

### fps-employment-posting-sheet-pc124-en p-83469488be2b25600f816b6d (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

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

### fps-employment-posting-sheet-pc124-fr p-b798d609ef5ad0706c7a016a (context by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 13. À la fin de l'exercice, l'organisme de perception visé à l'article 6 établit le document visé à
l'article 10, 1erralinéa et l'envoie à l'ouvrier, au plus tard : le 31 octobre suivant la fin de l'exercice fixé à
l'article 11, alinéa 2, 1°, s'il s'agit du timbre intempéries.
```

### fps-employment-posting-sheet-pc124-fr p-766ebb8aa0e562f021158495 (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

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

### fps-employment-posting-sheet-pc124-fr p-5e0c15cf66661c4311f5db9b (context by lk-14553973-172a-405f-8052-d792e3b71d08)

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

### fps-employment-posting-sheet-pc124-en p-4a80187879340e4f37f259bb (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 13. At the end of the year of service, the collecting body referred to in Article 6 draws up the
document mentioned in Article 10, paragraph 1 and sends it to the worker at the latest by 31 October
following the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps
are concerned.
```

### fps-employment-posting-sheet-pc124-en p-b134840a047fbe35e48ac8ac (cited by lk-14553973-172a-405f-8052-d792e3b71d08)

```text
Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year.
2.2.1.4 Provisions concerning the sending of the stamps by the employer
```

### fps-employment-posting-sheet-pc124-en p-6e51a45a0940e34c0a9c2c08 (context by lk-14553973-172a-405f-8052-d792e3b71d08)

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

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
� 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 � 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-d9f49dd33ecdedb93741bc29 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 31/2. [1 Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, � 2, tweede lid, en � 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, � 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.]1
----------
(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Einde van de overeenkomst.
```

### employment-contracts-act-1978 p-d5aa786549355c6962400c34 (cited by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 32. Behoudens de algemene wijzen waarop de verbintenissen te niet gaan, nemen de verbintenissen voortspruitende uit de door deze wet geregelde overeenkomsten een einde :
1� door afloop van de termijn;
2� door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;
3� door de wil van een der partijen, wanneer de overeenkomst voor onbepaalde tijd werd gesloten, of ingeval een dringende reden tot be�indiging voorhanden is;
4� door de dood van de werknemer;
5� door overmacht.
```

### employment-contracts-act-1978 p-978a5b95cc3e44127acf5126 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 33. Het overlijden van de werkgever maakt geen einde aan de overeenkomst. Indien dit overlijden het einde tot gevolg heeft van de activiteit waarvoor de werknemer in dienst is genomen of als de overeenkomst is gesloten met het oog op de persoonlijke medewerking, oordeelt de rechter naar billijkheid of grond tot vergoeding bestaat en bepaalt hij het bedrag ervan.
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### civil-code-book-5-obligations-2022 p-b113875808d3b0c4e4a172f9 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 5.111. Derde-medeplichtigheid aan de miskenning van een contractuele verbintenis
Een derde begaat een onrechtmatige daad wanneer hij heeft deelgenomen aan de niet-nakoming door een partij van haar contractuele verbintenissen terwijl hij het bestaan van deze verbintenissen kende of behoorde te kennen.
Afdeling 7. Tenietgaan van het contract
Onderafdeling 1. Gronden van tenietgaan
```

### civil-code-book-5-obligations-2022 p-b8386cb471150502dcda9df6 (cited by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 5.112. Opsomming
Het contract eindigt:
1° door het tenietgaan van de verbintenissen die uit het contract zijn ontstaan overeenkomstig artikel 5.244;
2° door de gerechtelijke of buitengerechtelijke nietigverklaring ervan overeenkomstig artikel 5.59;
3° door de opzegging ervan in onderlinge overeenstemming overeenkomstig artikel 5.70, eerste lid;
4° door de eenzijdige opzegging ervan overeenkomstig de artikelen 5.70, tweede lid, 5.75 en 5.76;
5° door de gerechtelijke of buitengerechtelijke ontbinding ervan wegens niet-nakoming overeenkomstig artikel 5.90;
6° door de definitieve onmogelijkheid tot nakoming overeenkomstig artikel 5.100;
7° in de overige gevallen bepaald bij wet.
```

### civil-code-book-5-obligations-2022 p-65f1b2605a4cc8cf2abd20a8 (context by lk-2ffc63c9-f3c4-4120-bfba-e40422c4a5f3)

```text
Art. 5.113. Wegvallen van het voorwerp
Het verval van een verbintenis door het wegvallen van het voorwerp ervan overeenkomstig artikel 5.265, geeft op zichzelf geen aanleiding tot het tenietgaan van het contract waaruit die verbintenis is ontstaan.
In dat geval gaat het contract enkel teniet in de gevallen bepaald in artikel 5.112.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4bc846c9af1845cb1018ac01 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e8ef23566071f98b5a8578c1 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-bc2be6fcbda8be688d4cb848 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1° het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2° de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2° niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6°, artikel 6, 2°, artikel 5bis, § 2, 2° en § 3, eerste lid, 1°, artikel 7, 3°, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### fps-employment-basic-safety-training-faq p-ec4e8b4b30131682289aa920 (context by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (cited by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (cited by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-562d121f-11db-4a2f-a379-78edf53d6976, lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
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

### fps-employment-posting-sheet-pc124-en p-ae0ba3728bb8fcf49808664c (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§6. Drivers who do not drive staff and who do not meet the conditions set out in §4, receive the
"passenger" allowance as set out in §3.
```

### fps-employment-posting-sheet-pc124-en p-a6f4b942733390d437ec934c (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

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

### pc124-cao-2019-09-30-travel p-1e70e0e4e2753fab4c9855d0 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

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

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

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

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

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

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-5c6e3d64-05e7-47b7-a494-1af97f74784c)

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

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-d9c9e135144d2300a0293d37 (cited by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 52.� 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anci�nniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
� 2. Het in � 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon.
Het in � 1 bedoelde loon is echter verschuldigd:
1� voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
� 3. Het in � 1 bedoelde loon is niet verschuldigd aan de werkman :
1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 � 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 � 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 � 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-e40b69505aba3fa2f9381171 (cited by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-69fcc97c862d58a29ee90970 (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comit� en bij een in Ministerraad overlegd besluit :
1� de anci�nniteit, bepaald bij artikel 52, � 1, laatste lid, wijzigen;
2� de voorwaarde van anci�nniteit in de onderneming door andere voorwaarden vervangen;
3� bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comit� deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978 p-e03c260d8c67bd2376e3bd1e (cited by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Art. 54.� 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
� 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de geco�rdineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde geco�rdineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde geco�rdineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
� 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in � 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978 p-c14a7f48a2970b475137b222 (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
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

### fps-employment-posting-sheet-pc124-en p-60c430b8dc87572d80e72ae3 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. The other companies shall use the ad hoc accession form labelled "joint accession agreement".
```

### fps-employment-posting-sheet-pc124-en p-6db550060d42657aa20adf7f (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8.In the companies referred to in Article 7, paragraph 2, the employer shall hand each worker a
copy of the duly completed act of accession.
During 8 days from the presentation referred to in paragraph 1, the employer shall keep a register at
the disposal of the workers in which they can record their observations.
During this period of 8 days, the worker or his representative shall also communicate his observations
to the District Head of the Social Legislation Inspectorate of the place where the company is located.
The worker’s name may not be communicated or divulged.
After the period of 8 days specified in paragraph 2:
• the employer signs and dates the act of accession;
JC 124 31
Latest modification: 13/10/2026
• the employer sends this act of accession as well as the list referred to in the same paragraph
with comments to the Chairman of the Joint Committee for the construction industry.
The documents referred to in paragraph 1 shall be sent in duplicate, in which the copy shall be
certified by the employer certified with the original.
```

### fps-employment-posting-sheet-pc124-en p-5ae3f9f9a390be9435344e29 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9.§ 1. For the companies referred to in Article 7, paragraph 3, the employer shall provide a copy of
the duly completed joint accession agreement to the union delegation.
The joint accession agreement is signed by the employer and a representative of each of the unions
sitting on the Joint Committee for the construction industry and which are represented in the trade
union delegation of the company.
In the absence of a trade union delegation in the company, the agreement referred to in paragraph 1
shall be signed by the employer and a representative of at least two trade unions sitting on the Joint
Committee for construction, and which are most representative of the blue collar workers of the
company.
```

### fps-employment-posting-sheet-pc124-fr p-468099ae48adba3c5ff7690e (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. Les autres entreprises utilisent le formulaire d'adhésion ad hoc intitulé "convention collective
d'adhésion".
```

### fps-employment-posting-sheet-pc124-fr p-8795f01178adfceef4543460 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8. Pour les entreprises visées à l'article 7, paragraphe 2, l'employeur communique à chacun de ses
ouvriers une copie de l'acte d'adhésion dûment complété.
Pendant 8 jours à dater de la communication visée à l'alinéa 1, l'employeur tient à la disposition des
ouvriers un registre où ceux-ci peuvent consigner leurs observations.
Pendant ce même délai de 8 jours, l'ouvrier ou son représentant peut également communiquer les
observations au chef de district de l'Inspection des lois sociales du lieu d'établissement de 'entreprise.
Le nom de l'ouvrier ne peut être ni communiqué, ni divulgué.
Au terme du délai de 8 jours visé au paragraphe 2, l’employeur :
• signe et date l'acte d’adhésion ;
• communique cet acte d'adhésion ainsi que le registre d'observations, visé au même alinéa, au
Président de la Commission paritaire de la construction.
La communication des documents visés à l'alinéa 1 er se fait en double exemplaire, la copie étant
certifiée conforme à l'original par l'employeur.
```

### fps-employment-posting-sheet-pc124-fr p-f9312d0f34d49e3d22f6016d (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9. § 1er. Pour les entreprises visées à l'article 7, paragraphe 3, l'employeur remet à la délégation
syndicale une copie de la convention collective d'adhésion dûment complétée.
La convention collective d'adhésion est signée par l'employeur et par un représentant de chacune des
organisations syndicales siégeant au sein de la Commission paritaire de la construction et
représentées au sein de la délégation syndicale de l'entreprise.
A défaut de délégation syndicale dans l'entreprise, la convention visée à l'alinéa 1 er est signée par
l'employeur et par un représentant d'au moins deux organisations syndicales qui siègent au sein de la
CP 124 33
Dernière adaptation: 13/10/2026
Commission paritaire de la construction et qui sont les plus représentatives du personnel ouvrier de
l'entreprise.
```

### fps-employment-posting-sheet-pc124-nl p-e81c238806e675d1f7dace39 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift
"collectieve toetredingsovereenkomst".
```

### fps-employment-posting-sheet-pc124-nl p-301c3bbbf3dc6d6510838935 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8. In de ondernemingen bedoeld bij artikel 7, paragraaf 2, overhandigt de werkgever elke arbeider
een kopie van de behoorlijk ingevulde toetredingsakte.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde overhandiging, houdt de werkgever een register ter
beschikking van de arbeiders waarin ze hun opmerkingen kunnen optekenen.
Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn
opmerkingen meedelen aan het districtshoofd van de Inspectie der Sociale Wetten van de plaats waar
de onderneming gevestigd is. De naam van de arbeider mag niet meegedeeld of ruchtbaar gemaakt
worden.
Na afloop van de bij paragraaf 2 bedoelde termijn van 8 dagen:
• tekent en dagtekent de werkgever de toetredingsakte;
• stuurt de werkgever deze toetredingsakte evenals het bij hetzelfde lid bedoelde register met
opmerkingen naar de voorzitter van het Paritair Comité voor het bouwbedrijf.
De bij lid 1 bedoelde documenten worden in twee exemplaren verstuurd waarbij de kopie door de
werkgever voor eensluidend met het origineel is verklaard.
```

### fps-employment-posting-sheet-pc124-nl p-e2e822c27d997031aa10b6de (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9. § 1. Voor de ondernemingen bedoeld in artikel 7, paragraaf 3, bezorgt de werkgever een kopie
van de behoorlijk ingevulde collectieve toetredingsovereenkomst aan de vakbondsafvaardiging.
De collectieve toetredingsovereenkomst wordt getekend door de werkgever en een vertegenwoordiger
van elk van de vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die
vertegenwoordigd zijn in de vakbondsafvaardiging van de onderneming.
Bij ontstentenis van een vakbondsafvaardiging in de onderneming, wordt de bij lid 1 bedoelde
overeenkomst getekend door de werkgever en een vertegenwoordiger van minstens twee
vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die het meest
representatief zijn voor het arbeiderspersoneel van de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### pc124-cao-2014-06-12-working-time-organisation p-e531cf2d67ec3bc7c84428b0 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 8. In de ondernemingen bedoeld bij artikel Article 8. Pour les entreprises visées à l'article 7,
7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun
arbeider een kopie van de behoorlijk ingevulde de ses ouvriers une copie de l'acte d'adhésion
toetredingsakte. dûment complété.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde Pendant 8 jours à dater de la communication visée
overhandiging, houdt de werkgever een register ter à l'alinéa 1, l'employeur tient à la disposition des
beschikking van de arbeiders waarin ze hun ouvriers un registre où ceux-ci peuvent consigner
opmerkingen kunnen optekenen. leurs observations.
Gedurende deze termijn van 8 dagen kan de Pendant ce même délai de 8 jours, l'ouvrier ou son
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —3
d.*:‹ • ey //.." /e /ffleekewe; /A: Fee.afeeigeeelMV"
arbeider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de lnspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn Au terme du délai de 8 jours visé au paragraphe 2,
van 8 dagen: l'employeur:
• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;
```

### pc124-cao-2014-06-12-working-time-organisation p-d8adf89176f884dcb1eed993 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
toetredingsakte;
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 er se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-6442d2d923f0d57f30303013 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift "collectieve toetredingsovereenkomst".
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-517c42a425be637afa1fc0a3 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 8. In de ondernemingen bedoeld bij artikel 7, paragraaf 2, overhandigt de werkgever elke arbeider een kopie van de behoorlijk ingevulde toetredingsakte.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde overhandiging, houdt de werkgever een register ter beschikking van de arbeiders waarin ze hun opmerkingen kunnen optekenen.
Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn opmerkingen meedelen aan het districtshoofd van de Inspectie der Sociale Wetten van de plaats waar de onderneming gevestigd is. De naam van de arbeider mag niet meegedeeld of ruchtbaar gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn van 8 dagen :
- tekent en dagtekent de werkgever de toetredingsakte;
- stuurt de werkgever deze toetredingsakte evenals het bij hetzelfde lid bedoelde register met opmerkingen naar de voorzitter van het Paritair Comité voor het bouwbedrijf.
De bij lid 1 bedoelde documenten worden in twee exemplaren verstuurd waarbij de kopie door de werkgever voor eensluidend met het origineel is verklaard.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-2152f9d41a99f2823e3b345a (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 9. § 1. Voor de ondernemingen bedoeld in artikel 7, paragraaf 3, bezorgt de werkgever een kopie van de behoorlijk ingevulde collectieve toetredingsovereenkomst aan de vakbondsafvaardiging.
De collectieve toetredingsovereenkomst wordt getekend door de werkgever en een vertegenwoordiger van elk van de vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die vertegenwoordigd zijn in de vakbondsafvaardiging van de onderneming.
Bij ontstentenis van een vakbondsafvaardiging in de onderneming, wordt de bij lid 1 bedoelde overeenkomst getekend door de werkgever en een vertegenwoordiger van minstens twee vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die het meest representatief zijn voor het arbeiderspersoneel van de onderneming.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van � 1, � 2, eerste lid, en � 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### employment-contracts-act-1978 p-718edcabec4814b69722f975 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 38bis. <KB225 1983-12-07/32, art. 15, 005> Bij opzegging door de werkgever, loopt de opzeggingstermijn niet gedurende de dagen inhaalrust die bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 (en van artikel 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) worden toegekend. <W 2003-04-22/40, art. 2, 056; Inwerkingtreding : 13-05-2003>
```

### employment-contracts-act-1978 p-db703b76cc69f2200175d284 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39.� 1. Is de overeenkomst voor onbepaalde tijd gesloten, dan is de partij die de overeenkomst be�indigt zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen [1 37/2, 37/5, 37/6 en 37/11]1, gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn. De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde [2 ...]2 in artikel 40 van de arbeidswet van 16 maart 1971.
De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst.
[1 Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.]1
� 2. [3 Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van uitvoering van een aangepast of ander werk bedoeld in artikel 31/1, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast.]3
[4 � 2/1. Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van vermindering van de arbeidsprestaties in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd.]4
� 3. Onverminderd het bepaalde in �1, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.
----------
(1)<W 2013-12-26/08, art. 14, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 27, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2016-12-20/03, art. 3, 084; Inwerkingtreding : 09-01-2017>
(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-ea7c083b2db29a66dfed7fe5 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> � 1. De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
� 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-rate-outplacement-act-2001-09-05 p-03e067aba38e9b3847fa601a (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
b) de nagestreefde doelstellingen met inbegrip van de specifiekere of gepersonaliseerde aspecten die zijn aangepast aan de leeftijd en het kwalificatieniveau van de werknemers;
c) de begeleidingsmethodes die concreet worden beoogd;
d) de datum van het begin van de outplacementbegeleiding;
e) het soort van outplacement dat wordt beoogd : individueel en/of groepsoutplacement;
f) het programma van de werknemer tijdens de outplacementbegeleiding via een document dat aan de werknemer overhandigd wordt ter verduidelijking van de te volgen stappen, de training en de opvolging;
g) de vermoedelijke plaats(en) waar de outplacementbegeleiding wordt ingericht;
5° de afstand tussen de woon- of werkplaats van de werknemer en de plaats waar de outplacementbegeleiding wordt ingericht, moet redelijk zijn; ter beoordeling hiervan dient uit het outplacementaanbod te blijken dat de dienstverlener blijk geeft van geografische beschikbaarheid en moet er rekening worden gehouden met de verplaatsingsmogelijkheden van de werknemer, met inbegrip van de kostprijs, alsook met de aard en het niveau van zijn kwalificatie.
§ 3. De in paragraaf 2 opgesomde criteria kunnen door de Koning worden aangevuld of vervangen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 80, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-b08c3b1dcc0fffa547e2832e (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11. Artikel 35, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, vervangen bij de wet van 26 maart 1999 en gewijzigd door de wetten van 24 december 1999 en 12 augustus 2000, wordt aangevuld als volgt :
" 7° De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de regels bepalen volgens welke de vermindering van de bijdragen bedoeld in 2° en 3° verhoogd kan worden voor de werknemers die deel uitmaken van categorie 1 of van categorie 3, die, op de laatste dag van het trimester, ten minste 58 jaar oud zijn. Het bedrag van deze bijkomende bijdragevermindering kan schommelen afhankelijk van de leeftijd van de werknemer, zonder evenwel het kwartaalbedrag te kunnen overschrijden van de bijdragevermindering bedoeld in 2° en 3°. ".
HOOFDSTUK V. - Outplacement.
Afdeling 1. [1 - Algemene regeling van outplacement]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aaef2275c60296e22f49ac95 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/1. [1 Deze afdeling is van toepassing op de werknemer wiens arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, van minstens 30 weken of een vergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn.
Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 77, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-65a429e50035bee20b69e3bb (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/2. [1 Voor de toepassing van deze afdeling moet onder "outplacementbegeleiding" worden verstaan, een geheel van begeleidende diensten en adviezen die, in opdracht van een werkgever, door een derde, hierna genoemd dienstverlener, individueel of in groep worden verleend, om een werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 78, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-bcd2d6fe8347000098f5db8b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/10. [1 Het verzoek om een outplacementbegeleiding aan te vatten of te hervatten, de ingebrekestelling, de instemming met de begeleiding of de eventuele weigering ervan, het verzoek tot verdaging van de aanvangsdatum alsook de verwittiging betreffende een nieuwe betrekking of een zelfstandige activiteit gebeuren door middel van een aangetekend schrijven of de overhandiging van een geschrift waarvan het duplicaat door de werkgever voor ontvangst wordt getekend.
Het outplacementaanbod van de werkgever, de eventuele weigering van een verzoek tot begeleiding, de instemming met of de weigering tot verdaging van de aanvangsdatum gebeuren door middel van een ter post aangetekend schrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 86, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-49c0fc2ba7aa4c3e9d107e20 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/11. [1 De werknemer bedoeld bij artikel 11/5 herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, als de werkgever :
- hem geen enkele outplacementbegeleiding aanbiedt na de procedure bepaald bij artikel 11/7 te hebben gevolgd;
- hem een aanbod voorstelt dat niet in overeenstemming is met de voorwaarden en nadere regels vastgesteld bij of krachtens deze afdeling;
- hoewel hij een outplacementbegeleiding heeft aangeboden overeenkomstig de voorwaarden en nadere regels vastgesteld in of krachtens deze afdeling, de voormelde begeleiding niet daadwerkelijk uitvoert.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 87, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-4635cb65472e233388b7025b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/12. [1 Tot en met 31 december 2015, heeft de werknemer wiens arbeidsovereenkomst is verbroken mits betaling van een opzeggingsvergoeding, recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, behalve als hij een outplacementaanbod, in overeenstemming met de voorwaarden en nadere regels bepaald bij of krachtens deze afdeling, aanvaardt dat daadwerkelijk wordt uitgevoerd door de werkgever. In dat geval zijn de bepalingen van artikel 11/5 op hem van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 88, 011; Inwerkingtreding : 01-01-2014>
Afdeling 2. [1 - Bijzondere regeling van outplacement voor de werknemers van minstens 45 jaar]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aa4475c9832f0fbd3fce6841 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/8. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, doet de werkgever uiterlijk vier weken na de aanvang van de opzeggingstermijn een outplacementaanbod.
Indien de werkgever binnen de voormelde termijn van vier weken geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen een termijn van vier weken na het verstrijken van die termijn schriftelijk in gebreke.
De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 2. De werknemer mag ten vroegste na de betekening van de opzeggingstermijn van de arbeidsovereenkomst zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 84, 011; Inwerkingtreding : 01-01-2014>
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

### employment-contracts-act-1978 p-b9dd265bc52b4f2290a72384 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/12. [1 Wanneer de werkgever in onderling akkoord met de werknemer deze laatste vrijstelt van het verrichten van arbeidsprestaties tijdens de opzeggingstermijn, is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst van het gewest waar hij zijn woonplaats heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-bd32149e6d41c206bf808a2d (cited by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/13. [1 Wanneer de werkgever de werknemer ontslaat door middel van een opzeggingstermijn, kan de werkgever aan de werknemer een transitietraject aanbieden of kan de werknemer aan de werkgever vragen om een transitietraject aangeboden te krijgen.
Het in het eerste lid bedoelde transitietraject houdt in dat, in afwijking van het verbod op terbeschikkingstelling van werknemers als bepaald bij artikel 31 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de werknemer tijdens de opzeggingstermijn wordt ter beschikking gesteld aan een andere werkgever-gebruiker door bemiddeling van een uitzendbureau of een gewestelijke openbare dienst voor arbeidsbemiddeling.
De voorwaarden en de duur van de in dit artikel bedoelde terbeschikkingstelling moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de werknemer, de werkgever-gebruiker en het uitzendbureau of de gewestelijke openbare dienst voor arbeidsbemiddeling. Dit geschrift moet worden opgesteld v��r het begin van de terbeschikkingstelling.
Tijdens de periode van terbeschikkingstelling, waarvan de minimumduur door de Koning, bij een in Ministerraad overlegd koninklijk besluit, wordt bepaald, en die maximaal gelijk is aan de te presteren opzeggingstermijn, betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker. De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever.
De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn. Deze opzeggingstermijn wordt vastgesteld volgens artikel 37/2, � 1, van deze wet als de be�indiging uitgaat van de werkgever-gebruiker en volgens artikel 37/2, � 2, van deze wet als de be�indiging uitgaat van de werknemer, en dit op basis van een anci�nniteit berekend vanaf het begin van het transitietraject. Indien de werkgever-gebruiker vervroegd een einde stelt aan het transitietraject door middel van een opzeggingstermijn, heeft de werknemer het recht om bij wijze van tegenopzegging met onmiddellijke ingang een einde te maken aan het transitietraject.
De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk, zoals bedoeld bij artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur. Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker in dienst wordt genomen op grond van een arbeidsovereenkomst, wordt voor het berekenen van de opzegtermijn conform artikel 37/2 van deze wet, ook rekening gehouden met de anci�nniteit opgebouwd gedurende het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker wordt in dienst genomen op grond van een arbeidsovereenkomst, behoudt de werknemer de anci�nniteit die hij heeft opgebouwd op grond van zijn vorige arbeidsovereenkomst, voor wat de toepassing betreft van de bepalingen die betrekking hebben op de loopbaanonderbreking en het tijdskrediet, met inbegrip van de thematische verloven.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>
```

### employment-contracts-act-1978 p-cbe667d63b9b5fd6590b23c0 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 38.� 1. De werknemer kan de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan, als bedoeld in (de artikelen 28, 1�, 2� en 5�) [2 , 30, � 2, 30bis, 30ter]2 [1 ...]1 en 31. <W 1983-11-29/31, art. 2, 006>
Bij opzegging door de werknemer gegeven v��r of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
� 2. Onverminderd het bepaalde in � 3 van dit artikel en in artikel 40 van de arbeidswet van 16 maart 1971, kan ook de werkgever in de in � 1 bedoelde gevallen de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan.
Bij opzegging door de werkgever gegeven v��r of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens die schorsing.
(Bij opzegging door de werkgever gegeven v��r of tijdens de periode van acht weken, bedoeld in artikel 39, derde lid, van de arbeidswet van 16 maart 1971, gedurende dewelke de werkneemster haar verlofdagen van postnatale rust opneemt, houdt de opzeggingstermijn op te lopen tijdens de ganse periode van acht weken.) <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 132>
� 3. [1 ...]1
----------
(1)<W 2013-12-26/08, art. 26, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 9, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-4d23906ceec946edee0900ec (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, � � 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978 p-b1bb079d828144efa40a1912 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, � 2, eerste en tweede lid, gelden voor dat loon.
```

### fod-waso-part-time-extra-hours-premium p-63c686f9376f979e39b957de (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Bijkomende uren
```

### fod-waso-part-time-extra-hours-premium p-1d688398e9e88e166162c122 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Begrip
De deeltijdse werknemer verricht normaal zijn prestaties in het kader van het voorziene (vast of variabel) werkrooster. Het is echter niet altijd mogelijk om hem tewerk te stellen binnen het kader van dit werkrooster. Zo zullen zijn prestaties dit werkrooster soms overschrijden. Men spreekt dan van ‘bijkomende uren’.
Meer specifiek worden de bijkomende uren omschreven als de uren die de overeengekomen arbeidsduur van de deeltijdse werknemer overschrijden, zonder echter de normale duur te overschrijden die door de wet of door de collectieve arbeidsovereenkomst werd vastgelegd.
Voorbeeld: Een deeltijdse werknemer wordt tewerkgesteld op grond van een vast werkrooster met een vaste wekelijkse arbeidsduur van 20 uren. In zijn onderneming bedraagt de normale wekelijkse arbeidsduur van een voltijdse werknemer 38 uren. Er zijn bijkomende uren, ten belope van 10 uren, wanneer de deeltijdse werknemer ertoe gebracht wordt 30 uren te realiseren in de loop van een week (30-20).
Opgelet: Het begrip ‘bijkomende uren’ mag niet worden verward met de bijkomende prestaties van deeltijdse werknemers die gelijkgesteld worden met overwerk en recht op overloon openen.
```

### fod-waso-part-time-extra-hours-premium p-64b9d6049c46ababd653dba1 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Voorwaarden
De paritaire comités dienen bij collectieve arbeidsovereenkomst te bepalen onder welke voorwaarden en in welke mate bijkomende uren mogen worden verricht.
Wanneer dergelijke collectieve arbeidsovereenkomst ontbreekt op sectoraal niveau, is het presteren van bijkomende uren onderworpen aan volgende voorwaarden:
1. De bijkomende uren op vraag van de werkgever mogen enkel mits akkoord van de werknemer worden verricht
De bijkomende uren gepresteerd op vraag van de werkgever geven, wanneer het voorziene werkrooster gedurende een kwartaal ten minste één uur per week wordt overschreven, op verzoek van de werknemer aanleiding tot:
ofwel een aanpassing van de overeenkomst;
ofwel de toekenning van inhaalrust, op voorwaarde dat de duur van de tijdens het kwartaal gepresteerde bijkomende uren gemiddeld 20% van het overeengekomen werkrooster bereikt. Deze inhaalrust moet toegekend worden binnen de dertien weken volgend op het kwartaal.
2. de bijkomende uren gepresteerd op vraag van de werknemer geven aanleiding tot een aanpassing van de overeenkomst indien de werknemer hierom verzoekt en mits het voorziene uurrooster gedurende een kwartaal met ten minste één uur gemiddeld per week wordt overschreden.
```

### fod-waso-part-time-fixed-schedules p-fa85b80f07ad349419c4bc99 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Toezicht op de afwijkingen op de normale werkroosters
Om het toezicht op de deeltijdse prestaties door de sociale inspectie toe te laten, moeten de afwijkingen op het voorziene vast werkrooster : worden vastgesteld, hetzij via een betrouwbaar systeem van tijdopvolging, hetzij via de optekening in een document dat aan bepaalde voorwaarden voldoet.
Meer informatie over de maatregelen inzake het toezicht op de afwijkingen op de voorziene werkroosters van de deeltijdse werknemers is terug te vinden in de rubriek Toezicht op de prestaties van de deeltijdse werknemers.
```

### fod-waso-part-time-fixed-schedules p-03335ffbde6742bd99369483 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Overloon voor bijkomende prestaties
Onder bepaalde voorwaarden kunnen de prestaties van de deeltijdse werknemer het vast werkrooster overschrijden. Men spreekt dan van 'bijkomende uren’.
De deeltijdse werknemer heeft voor bijkomende uren in principe recht op loon (d.w.z. het gewone loon aan 100%).
Bovendien worden sommige bijkomende prestaties van deeltijdse werknemers gelijkgesteld met overwerk, waardoor ze een recht op overloon openen. Dit is echter niet het geval wanneer er sprake is van een collectieve arbeidsovereenkomst die de veranderingen of overschrijdingen van de werkroosters regelt.
In beginsel moeten alle bijkomende prestaties van deeltijdse werknemers worden betaald met een toeslag van 50% of 100% (op een zondag of een feestdag), met uitzondering van een welbepaald krediet.
Wat er precies onder ‘bijkomende prestaties’ verstaan moet worden, verschilt naargelang er sprake is van een vast of een variabel werkrooster.
Ingeval van een vast werkrooster moet elke prestatie verricht buiten dit werkrooster worden betaald met een toeslag, met uitzondering van de eerste twaalf uren per kalendermaand.
Wanneer het een deeltijdse arbeidsovereenkomst met een vast uurrooster betreft die werd gesloten om af te wijken van de minimale wekelijkse 1/10de grens geldt evenwel een afwijkende regeling.
```

### fod-waso-part-time-fixed-schedules p-273992a4966449480fb754d5 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Regelgeving
```

### fod-waso-part-time-extra-hours-premium p-94dcb0b12bcec20116c7d896 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Overloon
```

### fod-waso-part-time-extra-hours-premium p-e5bae48e4d61c267ea14c4e1 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Bijkomende prestaties die recht geven op een overloon
Om het presteren van bijkomende uren te beperken, worden bepaalde bijkomende prestaties van deeltijdse werknemers gelijkgesteld met overwerk en openen ze een recht op overloon van 50 % (voor prestaties tijdens de week, zaterdag incl.) of 100% (prestaties op een zondag of een feestdag).
Deze regel is slechts van toepassing op de deeltijdse werknemers die onderworpen zijn aan de bepalingen inzake arbeidsduur (hoofdstuk 3, afdeling 2) uit de arbeidswet van 16 maart 1971, maar geldt niet wanneer er sprake is van een collectieve arbeidsovereenkomst die de veranderingen of overschrijdingen van de werkroosters regelt.
Men moet een onderscheid maken tussen verschillende gevallen:
de deeltijdse arbeidsovereenkomst met een vast uurrooster gesloten om af te wijken van de minimale wekelijkse 1/10de grens;
de deeltijdse arbeidsovereenkomst met een vast of een variabel werkrooster maar met een vaste arbeidsregeling;
de deeltijdse arbeidsovereenkomst met een variabel werkrooster en een variabele arbeidsregeling.
```

### fod-waso-part-time-extra-hours-premium p-f4cd698c4c1ab029f041a99c (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Deeltijdse arbeidsovereenkomst met een vast uurrooster gesloten om af te wijken van de minimale wekelijkse 1/10de grens
Wanneer de partijen verbonden zijn door een arbeidsovereenkomst die in het kader van een vast werkrooster dagprestaties van minimaal 4 uur voorziet en die tegelijk aan een aantal andere voorwaarden voldoet, is de 1/10de regel niet van toepassing.
Een van de voorwaarden is dat de arbeidsovereenkomst bepaalt dat bijkomende prestaties uitgesloten zijn behalve wanneer ze rechtstreeks voorafgaan aan of volgen op de in de arbeidsovereenkomst vermelde prestaties en dat alle prestaties die het overeengekomen werkrooster te boven gaan, recht geven op een overloon van 50% (in geval van prestaties tijdens de week, zaterdag incl.) of van 100% (in geval van prestaties tijdens een zondag of een feestdag).
```

### fod-waso-part-time-extra-hours-premium p-3e7b707918a96fce6f3c3b28 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Deeltijdse arbeidsovereenkomst met een vast of een variabel werkrooster maar met een vaste arbeidsregeling
Bij toepassing van een vast of variabel werkrooster met vaste arbeidsregeling zijn de bijkomende prestaties die recht geven op overloon, al de prestaties uitgevoerd buiten het voorziene vast of variabel werkrooster, met uitzondering van de eerste twaalf uren per kalendermaand.
Van het totaal aantal uren bijkomende prestaties moet men dus een krediet van 12 uren per kalendermaand aftrekken.
Voorbeeld:
Deeltijdse arbeidsovereenkomst met een variabel werkrooster en vaste arbeidsregeling (20 uren per week)
1ste week
2de week
3de week
4de week
5de week
V.R.
G.R.
V.R.
G.R.
V.R.
G.R.
V.R.
G.R.
V.R.
G.R.
```

### fod-waso-part-time-extra-hours-premium p-a358c1e800557a7774514c81 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
M
4
4
6
6
5
5
4
4
4
6
D
4
4
-
6
5
5
4
4
```

### fod-waso-part-time-extra-hours-premium p-ed0184d5be54564834364ec8 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
20
26
20
20
20
28
20
32
V.R.= voorziene rooster
G.R. = gepresteerd rooster
De deeltijdse werknemer heeft 32 uren bovenop zijn voorziene uurrooster gepresteerd.
Al deze bijkomende prestaties moeten worden betaald met een overloontoeslag, met uitzondering van een krediet van 12 uren per kalendermaand. Van deze 32 uren worden dus de eerste 12 uren krediet afgetrokken.
Er blijven 20 uren over die recht geven op de betaling van een overloon.
Van deze 20 uren werden er 4 gepresteerd op zondag. Er moeten dus 16 uren betaald worden aan 50 % en 4 uren aan 100 %.
```

### fod-waso-part-time-extra-hours-premium p-02ce5bc33e67b7171407c921 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Deeltijdse arbeidsovereenkomst met een variabel werkrooster en variabele arbeidsregeling
Bij toepassing van een variabel werkrooster met variabele arbeidsregeling zijn de prestaties die recht geven op overloon, al de prestaties uitgevoerd:
hetzij buiten het voorziene werkrooster;
hetzij in het kader van het voorziene werkrooster, maar boven de na te leven gemiddelde arbeidsduur.
Dit evenwel met uitzondering van een krediet van 3 uren en 14 minuten vermenigvuldigd met het aantal weken begrepen in de referteperiode, met een maximum van 168 uren.
Van het totaal aantal uren bijkomende prestaties moet men dus een krediet aftrekken dat gelijk is aan het aantal weken dat de referentieperiode telt x 3 uren en 14 minuten (met een maximum van 168 uren).
Voorbeeld:
Deeltijdse arbeidsovereenkomst met een variabel werkrooster en een variabele arbeidsregeling (gemiddelde wekelijkse arbeidsduur van 20 uren, na te leven over een periode van een kwartaal, hetzij 13 weken)
Week
Voorziene rooster
Gepresteerd rooster
Aantal uren buiten het vastgesteld uurrooster
Aantal uren boven de gemiddelde wekelijkse arbeidsduur
1
20
20
-
-
2
30
```

### fod-waso-part-time-extra-hours-premium p-08639fab1bb5f2fc4507e918 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
30
-
10
3
30
30
-
10
4
-
-
-
-
5
15
20
5
-
6
20
```

### fod-waso-part-time-extra-hours-premium p-3ca67550e626910c94c4ec46 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Optekening van de afwijkingen op het voorziene werkrooster
Teneinde het toezicht op de prestaties van de deeltijdse werknemers mogelijk te maken, moeten alle afwijkingen op het voorziene vast of variabel werkrooster, waaronder iedere prestatie van bijkomende uren, worden vastgesteld, hetzij via een betrouwbaar systeem van tijdopvolging, hetzij via de optekening in een document dat aan bepaalde voorwaarden voldoet.
```

### fod-waso-part-time-extra-hours-premium p-75a6609477af1fc2ed5ae420 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
265 u
15 u
50 u
Het aantal uren krediet bedraagt 13 (weken van de referentieperiode) x 3 uren en 14 minuten = 42 uren en 2 minuten.
Geven recht op de betaling van overloon:
de per week gepresteerde uren boven de overeengekomen gemiddelde arbeidsduur (maar binnen het voorziene rooster): 50 uren;
de uren gepresteerd buiten het voorziene rooster: 15 uren.
Het totaal bedraagt 65 uren, waarvan men 42 uren en 2 minuten krediet moet aftrekken.
Geven recht op overloon: 22 uren en 58 minuten:
aan 50 % indien de prestaties tijdens de week hebben plaatsgevonden;
aan 100 % indien de prestaties plaats hebben gevonden op een zondag of een feestdag.
```

### fod-waso-part-time-extra-hours-premium p-175758de4ce7b27b44b5c1e7 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Overuren
Vanaf het ogenblik waarop de deeltijdse werknemer de normale grenzen van de voltijdse arbeid vastgesteld in de onderneming, overschrijdt, worden er echte overuren gepresteerd die in beginsel recht geven op overloon en op inhaalrust.
In de hypothese dat de voltijdse arbeidsduurgrenzen worden overschreden, kunnen deeltijdse werknemers dus ook vrijwillige overuren presteren. Voor deeltijdse werknemers gelden sinds 1 april 2026 evenwel bijkomende voorwaarden om vrijwillige overuren te presteren. Sinds 1 april 2026 kan een deeltijdse werknemer maar vrijwillige overuren presteren wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst.
Die voorwaarde van drie jaar deeltijdse arbeid slaat op deeltijdse werknemers die al minstens 3 jaar deeltijds aan het werk zijn, eventueel achtereenvolgens bij verschillende werkgevers. In beginsel gaat het om een doorlopende tewerkstelling van minstens 3 jaar, maar de wet sluit niet uit dat tussenliggende periodes van niet-tewerkstelling daarin worden geneutraliseerd (= tellen niet mee voor de berekening van de drie jaar, maar gelden ook niet als onderbreking). Wat evenwel niet kan is dat de periode van deeltijdse tewerkstelling wordt onderbroken door een periode van voltijdse tewerkstelling. Het volstaat dus ook niet dat werknemers ooit, in het totaal over hun loopbaan 3 jaar deeltijds hebben gewerkt.
Bv. Een werknemer die 10 jaar geleden gedurende 3 jaar deeltijds heeft gewerkt en nu van een voltijdse tewerkstelling overstapt naar een deeltijdse tewerkstelling, zal niet aan deze voorwaarde voldoen.
Bv. Een werknemer die bij dezelfde werkgever 4 jaar ononderbroken deeltijds heeft gewerkt, vervolgens 6 maanden voltijds en pas recent is overstapt naar een deeltijdse tewerkstelling, zal niet aan deze voorwaarde voldoen.
Deze bijkomende voorwaarden gelden evenwel niet voor deeltijdse werknemers die op 1 juni 2026 verbonden waren door een akkoord met de desbetreffende werkgever om vrijwillige overuren te presteren.
Tot slot wordt in de wet ook uitdrukkelijk bevestigd dat het niet mogelijk is om vrijwillige overuren te presteren wanneer de deeltijdse werknemer zijn arbeidsprestaties heeft verminderd in het kader van de loopbaanonderbreking (bv. het tijdskrediet in de privésector (cao nr. 103) en de thematische verloven, zoals ouderschapsverlof).
```

### fod-waso-part-time-extra-hours-premium p-00d2c144809abbd593f02555 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Regelgeving
```

### fod-waso-part-time-variable-schedules p-736cf1b37e6b303e37b2633e (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
Naar de website
```

### fod-waso-part-time-variable-schedules p-67369d4a5684b106dd27e361 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 157, 159 en 160-169 van de programmawet van 22 december 1989
Naar de website
Koninklijk besluit van 8 maart 1990 tot invoering van de bepalingen van de programmawet van 22 december 1989 die betrekking hebben op het toezicht op de afwijkingen van het normale werkrooster van de deeltijdse werknemers
Naar de website
Koninklijk besluit van 25 juni 1990 tot gelijkstelling van sommige prestaties van deeltijds tewerkgestelde werknemers met overwerk
Naar de website
Home
Thema's
Arbeidsreglementering
Deeltijdse arbeid
Huidige pagina:Deeltijdse arbeid - Variabele werkroosters
```

### fod-waso-part-time-variable-schedules p-90fe90aac564d849d8c47832 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Thema's
Arbeidsreglementering
Arbeidsovereenkomsten
Paritaire comités en collectieve arbeidsovereenkomsten (CAO'S)
Werkgelegenheid en arbeidsmarkt
Werkloosheid en weer aan het werk
Herstructurering
Verloning
Feestdagen en verloven
Internationaal
Welzijn op het werk
Sociaal overleg
Gelijkheid en non-discriminatie
Opleiding
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-b93f2ae383ec482daeda18ef (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Tekst
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-d5dec1c1a1e79aea9adc670b (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Artikel 1. Dit besluit is van toepassing :
- op de deeltijds tewerkgestelde werknemers die onderworpen zijn aan de bepalingen van hoofdstuk III, afdeling 2 van de arbeidswet van 16 maart 1971
- en op hun werkgever.
(Het is niet van toepassing op de prestaties van de deeltijdse werknemers die uitgevoerd worden in toepassing van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, die de veranderingen van werkroosters of de overschrijdingen van werkroosters regelen.) <KB 1990-10-12/33, art. 1, 002; Inwerkingtreding : 1990-06-30>
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-86d8fa8137d231659fc693a7 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 2.§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
- vast werkrooster : het werkrooster dat vermeld wordt in de arbeidsovereenkomst van de deeltijdse werknemer; het vast werkrooster kan gespreid worden over een week of over een langere cyclus in de zin van artikel 158 van de programmawet van 22 december 1989, op voorwaarde dat het in een vaste orde terugkomt;
- variabel werkrooster : het werkrooster dat [1 volgens de regels die in het arbeidsreglement zijn bepaald]1 door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van de programmawet van 22 december 1989.
Wordt gelijkgesteld met een vast werkrooster, de regeling waarbij de werknemer een keer per jaar tijdelijk van een vast werkrooster, dat gespreid wordt over een week, overstapt op een ander vast werkrooster, dat eveneens over een week wordt gespreid, zoals vastgesteld in de individuele arbeidsovereenkomst of op ondernemingsvlak.
§ 2. Voor de toepassing van dit besluit wordt verstaan onder bijkomende prestaties :
- wanneer er een vast werkrooster wordt toegepast : elke prestatie die buiten het werkrooster wordt verricht;
- wanneer een variabel werkrooster wordt toegepast : elke prestatie die verricht wordt :
- buiten het werkrooster dat door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van de programmawet van 22 december 1989;
- in het kader van een werkrooster dat door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van dezelfde wet, maar boven de gemiddelde wekelijkse arbeidsduur, die in de individuele arbeidsovereenkomst werd vastgesteld en gerespecteerd moet worden overeenkomstig artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
----------
(1)<KB 2017-03-23/16, art. 1, 003; Inwerkingtreding : 01-10-2017>
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-6bb8e7ab4462cbbb106c9737 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 3. Bij toepassing van een vast of een variabel werkrooster maar met inachtneming van een vaste wekelijkse arbeidsduur, moeten alle bijkomende prestaties die in de loop van een maand worden verricht, worden betaald met een toeslag zoals vastgesteld door artikel 29, § 1 van de arbeidswet van 16 maart 1971, met uitzondering van de eerste twaalf uren per kalendermaand.
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-27bceb9f5601eacf3f7954bb (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 4.Bij toepassing van variabele werkroosters met inachtneming van een gemiddelde wekelijkse arbeidsduur over een periode van maximum een trimester of een langere periode van maximum één jaar vastgesteld bij een collectieve arbeidsovereenkomst of een koninklijk besluit zoals geregeld bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moeten alle bijkomende prestaties worden betaald met de bij artikel 3 bedoelde toeslag, met uitzondering van die prestaties die een krediet (van drie uren) [1 en veertien minuten]1, vermenigvuldigd met het aantal weken begrepen in de referteperiode bedoeld bij artikel 11bis van voornoemde wet van 3 juli 1978, met een maximum van [1 168 uren]1, niet overschrijden. <KB 1990-10-12/33, art. 2, 002; Inwerkingtreding : 1990-06-30>
----------
(1)<KB 2017-03-23/16, art. 2, 003; Inwerkingtreding : 01-10-2017>
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-d1bb1a87593573e2d7b6d4f7 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 5. De bij de artikelen 3 en 4 bedoelde toeslagen zijn niet verschuldigd voor de prestaties die worden verricht buiten het werkrooster dat werd bekendgemaakt overeenkomstig de artikelen 157 tot 159 van de programmawet van 22 december 1989 :
- wanneer er een omwisseling van werkrooster is na een schriftelijk vastgesteld akkoord van de betrokken werknemers;
- wanneer er een verschuiving van werkrooster is op schriftelijk verzoek van de werknemer.
De bij het eerste lid bedoelde vrijstelling mag geen afbreuk doen aan de verplichting om de controle na te leven op de afwijkingen van de normale werkroosters geregeld door de artikelen 160 en volgende van de programmawet van 22 december 1989.
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-44f1bf01b99a5b1030f7d049 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 6. Het bij artikel 3 vastgestelde krediet van twaalf uren en het bij artikel 4 vastgestelde krediet kunnen bij collectieve arbeidsovereenkomst worden gewijzigd.
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-b2fdffb5181124dfbf18741f (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 7. Dit besluit treedt in werking op 30 juni 1990.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-d62b3a34124668f95a8826d1 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijzigingen met betrekking tot de regeling van de vrijwillige overuren
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-47dc78613078a6a0eeb977c7 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 2. In artikel 25bis van de Arbeidswet van 16 maart 1971, ingevoegd bij wet van 5 maart 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "100 uren" vervangen door de woorden "360 uren";
2° in paragraaf 1 wordt het tweede lid opgeheven;
3° paragraaf 2 wordt vervangen als volgt:
" § 2. Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden.";
4° het artikel wordt aangevuld met de paragrafen 3 en 4, luidende:
" § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.".
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-7de99f986d93e6d2ab5063bf (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 3. In artikel 26bis, § 1bis, van dezelfde wet, ingevoegd bij de wet van 17 augustus 2013 en vervangen bij wet van 5 maart 2017, wordt het derde lid opgeheven.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-25f9b0ff362a185c4190da2a (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 7. De Rijksdienst voor Sociale Zekerheid bezorgt jaarlijks, uiterlijk op 1 juni, aan de ministers van Werk, Sociale Zaken en Financiën een verslag met betrekking tot het gebruik van de vrijwillige overuren, zoals bedoeld in artikel 25bis van de Arbeidswet van 16 maart 1971, in het voorafgaande kalenderjaar.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c9752298e6496306b6c58778 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027.
Het akkoord van de werknemer dat vóór 1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan.
Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan.
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c1a57754649aa12425fd8167 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Art. 9. In artikel 153, eerste lid, 1°, van het Sociaal Strafwetboek, worden de woorden "een werknemer of" opgeheven.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c5a0e00693e5bd052c361646 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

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
Dossiernummer : 2026051809
Naar boven
Naar boven
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-abe38a8be61fbd4d86700f45 (cited by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Titel
2026201466
18 MEI 2026. - Wet houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201466
bladzijde: 29768
Dossiernummer: 2026-05-18/09
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1971031602 2015205102 2010A09589
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-6491765f99fa656867a79d08 (context by lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### employment-contracts-act-1978 p-01e2236eda6aa43a6844a5cb (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11. <W 1985-07-17/41, art. 2, 010> Zo na het verstrijken van de termijn de partijen voortgaan met de uitvoering van de overeenkomst, dan gelden voor deze overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
```

### employment-contracts-act-1978 p-f77167a08001748b66b18ced (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, � 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum ��n trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum ��n jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorie�n of de ondernemingstakken of voor de categorie�n van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978 p-b909ef42984111f801179c22 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11ter.(� 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(� 2. De bepalingen van � 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 � 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-b7f0f1e0981122290032a7cc (cited by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 � 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
� 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts be�indigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1� de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden ge�ist, heeft bezorgd aan de werkn
[... 797 characters]
 paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
� 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- � 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
� 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te be�indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.]1
----------
(1)<W 2022-10-30/03, art. 3, 107; Inwerkingtreding : 28-11-2022>
(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-13374d765bda058856fcebb7 (context by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of v��r het verstrijken van de termijn be�indigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of v��r het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of v��r het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid ge�erbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### fps-employment-posting-sheet-pc124-en p-d57489d508777f0bd7cf10da (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Article 1. The provisions of this collective labour agreement concerning the granting of a mobility
allowance also apply to young people employed under an agreement in a dual learning system.
```

### fps-employment-posting-sheet-pc124-en p-e1f19cd2e0497565a492c4a5 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 2. § 1. Workers must travel between their home and the head office or workplace by their own
means unless the employer makes a vehicle available for such travel.
```

### fps-employment-posting-sheet-pc124-en p-99aa273b1a89e44f0c314ec5 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### fps-employment-posting-sheet-pc124-en p-a22e291fe102061e9a39a9ff (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### fps-employment-posting-sheet-pc124-fr p-0b7a79fb6ceded0e8c9fe24b (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre leur domicile et le siège social ou
le lieu de travail par leurs propres moyens sauf si l'employeur met un véhicule à disposition pour ces
déplacements.
```

### fps-employment-posting-sheet-pc124-fr p-94d2bec4d8514b1d49e75857 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### fps-employment-posting-sheet-pc124-fr p-00a52256106da38214c276ef (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### fps-employment-posting-sheet-pc124-en p-0acba0b2675f2f3d92ec3fa7 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 7. The employer's contribution is divided for accounting purposes into two parts. The first
concerns the normal routine travel between the home and the head office or place of collection. The
second concerns the excess travel to the construction site.
```

### fps-employment-posting-sheet-pc124-en p-08b772c65195b9ece2fdfcf2 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

```text
Art. 8. Payment of the mobility allowance shall be made at the same time as the reimbursement of
travel expenses, thus supplementing the latter.
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (context by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### fps-employment-posting-sheet-pc124-en p-73b71d22e5786f312ac47f5b (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### fps-employment-posting-sheet-pc124-en p-b32d54becb6ec94b15037052 (cited by lk-cd3f6f9a-0386-47de-affa-2a8cda391dfc)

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

### contractor-recognition-royal-decree-1991 p-2267a783a5387a297e33beb2 (context by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 9. De adviezen van de Commissie worden bij gewone meerderheid van stemmen uitgebracht.
Wanneer het standpunt van de minderheid ten minste een vierde der stemmen van de aanwezige leden heeft bekomen, wordt het eveneens aan de Minister medegedeeld.
Bij staking van stemmen worden de twee adviezen, samen met het standpunt van de voorzitter, aan de Minister medegedeeld.
HOOFDSTUK V. - Erkenning.
```

### contractor-recognition-royal-decree-1991 p-991aabcc274b5d85206b8657 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 10. § 1. Om de financiële en economische draagkracht van de aannemers te beoordelen, wordt rekening gehouden met :
1° het eigen vermogen en in het geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;
2° de totale omzet aan werken tijdens drie van de jongste acht jaren.
§ 2. Voor de erkenning in de verschillende klassen :
1° zijn de volgende bedragen aan eigen vermogen vereist :
klasse 2 : (45 000 EUR)
klasse 3 : (85 000 EUR)
klasse 4 : (150 000 EUR)
klasse 5 : (308 000 EUR)
klasse 6 : (550 000 EUR)
klasse 7 : (895 000 EUR)
klasse 8 : (1 800 000 EUR). <KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>
Voor de toepassing van dit besluit, wordt als eigen vermogen beschouwd :
a) voor de vennootschappen met beperkte aansprakelijkheid :
Het eigen vermogen zoals bedoeld in het schema van de balans opgenomen in bijlage bij het koninklijk besluit van 8 oktober 1976 met betrekking tot de jaarrekening van de ondernemingen verminderd met de door de vennoten, aandeelhouders, bestuurders of zaakvoerders van de vennootschap verschuldigde sommen.
b) voor de eenmanszaken en de vennootschappen met onbeperkte aansprakelijkheid : het geheel der goederen dat de gemeenschappelijke waarborg voor de schuldeisers vormt.
2° dienen de vennootschappen met beperkte aansprakelijkheid die op het ogenblik van de herziening van hun erkenning, overeenkomstig artikel 18 van de wet, geen solvabiliteitsratio bereiken van minstens 21,7 % voor de ondernemingen met een jaarrekening volgens een verkort schema en van minstens 14,3 % voor de ondernemingen met een jaarrekening volgens een volledig schema, aan te tonen dat hun solvabiliteitsratio er niet met meer dan 20 % op achteruitging sinds het verkrijgen van hun eerste erkenning op basis van de wet van 20 maart 1991.
Deze ratio wordt berekend overeenkomstig de formule : Eigen Vermogen/Totaal Vermogen x 100, zoals gehanteerd door de Nationale Bank van België.
In geval de solvabiliteitsratio er met meer dan 20 % is op achteruitgegaan kan de Minister aan de betrokkene vragen dat een onderzoek wordt ingesteld naar zijn financiële draagkracht door middel van een advies gegeven door een accountant of bedrijfsrevisor en kan de Commissie vragen om de betrokken accountant of bedrijfsrevisor ter zake te horen, ten einde na te gaan of de betrokken aannemer desalniettemin over de nodige financiële draagkracht beschikt om de erkenning te behouden.
3° de solvabiliteit zoals bepaald onder 2° van artikel 10, § 2 zal voor de vennootschappen met beperkte aansprakelijkheid die zich beroepen op artikel 3, § 1, 2° van de wet van 20 maart 1991, beoordeeld worden op het ogenblik van het indienen van de offerte, overeenkomstig de wijze voorzien onder 2° met dien verstande dat bij gebrek van een eerste erkenning op basis van de wet van 20 maart 1991, de gebeurlijke achteruitgang van hun solvabiliteit met meer dan 20 % wordt vergeleken met hun solvabiliteit op het moment van hun vorige inschrijving overeenkomstig artikel 3, § 1, 2° van de wet.
```

### contractor-recognition-royal-decree-1991 p-b43ec6483768986c7668bf80 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
§ 3. De totale omzet aan werken tijdens drie van de jongste acht jaren vereist voor de erkenning in de verschillende klassen bedraagt :
klasse 2 : (400 000 EUR)
klasse 3 : (750 000 EUR)
klasse 4 : (1 350 000 EUR)
klasse 5 : (2 750 000 EUR)
klasse 6 : (5 000 000 EUR)
klasse 7 : (10 700 000 EUR)
klasse 8 : (18 600 000 EUR). <KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>
```

### contractor-recognition-royal-decree-1991 p-00f3bc6fe386ac8ccabcaa4d (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 11. § 1. Om de technische bekwaamheid van de aannemers te beoordelen, worden volgende gegevens in aanmerking genomen :
1° voor elke categorie of ondercategorie waarvoor een erkenning wordt aangevraagd : de referenties van uitgevoerde werken waarvan het aantal en het bedrag, exclusief B.T.W., hierna worden bepaald in § 2, 1°;
2° het gemiddeld aantal werklieden en kaderleden gedurende drie semesters vrij te kiezen uit de vijf jaren onmiddellijk voorafgaand aan het semester waarin de aanvraag wordt ingediend overeenkomstig § 2, 2°.
Onder semester wordt verstaan : twee opeenvolgende R.S.Z.-kwartalen.
§ 2. Volgende referenties zijn vereist voor de erkenning in de verschillende klassen :
1° werken uitgevoerd in de jongste acht jaren :
klasse 2 : 2 van (89 000 EUR)
of 3 van (55 000 EUR)
of 4 van (37 500 EUR)
of 5 van (27 500 EUR)
klasse 3 : 2 van (178 000 EUR)
of 3 van (110 000 EUR)
of 4 van (75 000 EUR)
of 5 van (55 000 EUR)
klasse 4 : 2 van (325 000 EUR)
of 3 van (200 000 EUR)
of 4 van (137 000 EUR)
of 5 van (100 000 EUR)
klasse 5 : 2 van (580 000 EUR)
of 3 van (360 000 EUR)
```

### contractor-recognition-royal-decree-1991 p-fa4d357d8a2faa7c77459706 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
of 4 van (246 000 EUR)
of 5 van (179 000 EUR)
klasse 6 : 2 van (1 177 000 EUR)
of 3 van (725 000 EUR)
of 4 van (500 000 EUR)
of 5 van (365 000 EUR)
klasse 7 : 2 van (2 100 000 EUR)
of 3 van (1 300 000 EUR)
of 4 van (887 000 EUR)
of 5 van (645 000 EUR)
klasse 8 : 2 van (3 465 000 EUR)
of 3 van (2 150 000 EUR)
of 4 van (1 470 000 EUR)
of 5 van (1 070 000 EUR). <KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>
Gaat het om erkenningen in een ondercategorie, dan worden de vermelde bedragen met 30 % verminderd.
2° het gemiddelde aantal werklieden en kaderleden gedurende drie semesters vrij te kiezen uit de vijf jaren onmiddellijk voorafgaand aan het semester waarin de aanvraag werd ingediend :
Werklieden Kaderleden
Type A Type B
Klasse 2 3 3 1
3 5 4 1
```

### contractor-recognition-royal-decree-1991 p-d749153910f0e92d4a2fbfba (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
4 8 5 1
5 13 8 2
6 23 12 5
7 44 23 9
8 83 44 15
Enkel de erkenningen in de hiernavolgende categorieën en ondercategorieën vallen onder type B :
- D 17;
- K 3;
- L, L 1 en L 2;
- M en M 1;
- P 2, P 3 en P 4;
- S, S 1, S 2, S 3 en S 4;
- T 3, T 4 en T 6.
Voor het bepalen van deze gemiddelden wordt rekening gehouden met het aantal werklieden en kaderleden tewerkgesteld door een tijdelijke vereniging, waaraan de aannemer deelneemt en dit in verhouding tot zijn deelneming.
§ 3. Voor de toepassing van dit besluit worden als kaderpersoneel beschouwd :
- de aannemer zelf voor de éénmanszaken, de afgevaardigde-bestuurder of de zaakvoerder voor de vennootschappen;
- de houders van een universitair diploma of van een diploma van het niet-universitair hoger onderwijs;
- de houders van een diploma van het technisch onderwijs - technische afdeling - met volledig leerplan (STO of A2) of van het onderwijs voor sociale promotie (STL of B1);
- de houders van een getuigschrift van ondernemersopleiding;
- de personen die gedurende ten minste tien jaar als meesterknecht werkzaam zijn geweest.
```

### contractor-recognition-royal-decree-1991 p-3d0487ab2ecf8a6a64e4081f (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
§ 4. Met werkman wordt gelijkgesteld :
1° de erkende leerlingen;
2° de zelfstandige helpers en de meewerkende vennoten;
3° de technische bedienden.
Personen tewerkgesteld in een deeltijds arbeidsstelsel worden naar rato van hun tewerkstelling meegerekend.
```

### contractor-recognition-royal-decree-1991 p-f41ecba157036ea9c8edd5b4 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 12. In het geval van een erkenning in de categorieën U en V en de ondercategorie D 23 worden de criteria gesteld bij artikelen 10 en 11 inzake omzet, uitgevoerde werken en aantal werklieden - type B - en kaderleden met 30 % verminderd.
Gaat het om een erkenning in de ondercategorie D 23 dan worden tevens de criteria gesteld bij artikel 10 inzake eigen vermogen met 50 % verminderd.
```

### contractor-recognition-royal-decree-1991 p-c02e87bf7fdb50ac0f5d82e4 (context by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 13. Om de gelijkwaardigheid inzake de financiële en economische draagkracht en de technische bekwaamheid te beoordelen van de inschrijving op de officiële lijst van de erkende aannemers in een andere lid-Staat van de Europese Gemeenschappen wordt rekening gehouden met de criteria bepaald in de artikelen 10, 11 en 12.
```

### contractor-recognition-royal-decree-1991 p-dcc9521eb663f0e4faabe453 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 14. § 1. De voorlopige erkenning kan verkregen worden, overeenkomstig artikel 6, voor elke categorie of ondercategorie van activiteiten uitgeoefend sinds minder dan vijf jaar en waarvoor geen erkenning werd bekomen.
§ 2. Met de volgende criteria wordt rekening gehouden voor het bepalen van de klasse, de categorie en/of ondercategorie van de voorlopige erkenning :
1° het eigen vermogen en in geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;
2° het aantal werklieden, alsmede het aantal kaderleden, op het tijdstip van het onderzoek van de aanvraag.
§ 3. De voorlopige erkenning blijkt uit een bijzonder getuigschrift afgegeven door de Minister.
Dat getuigschrift vermeldt het nummer van inschrijving in een register met betrekking tot de klasse van voorlopige erkenning in een categorie of ondercategorie van werken, alsook de datum waarop de voorlopige erkenning verkregen werd en tot wanneer ze geldig is.
§ 4. Niemand kan gelijktijdig voorlopig erkend zijn in meer dan vijf categorieën of ondercategorieën.
§ 5. De klasseverhoging van een voorlopige erkenning kan ten vroegste ter gelegenheid van de eerste verlenging bekomen worden. De voorlopige erkenning kan slechts maximaal met één klasse worden verhoogd.
§ 6. De verlengingsaanvragen moeten uiterlijk drie maanden vóór de vervaldatum ingediend worden.
Behoudens in geval van herziening, klasseverhoging en uitbreiding gebeurt de verlenging zonder dat daartoe een volledig dossier moet worden ingediend.
De geldigheidsduur van elke verlenging, verkregen ingevolge een te laat ingediende aanvraag, zal worden beperkt tot het nog resterend aantal maanden te rekenen vanaf de vervaldatum van de te verlengen voorlopige erkenning.
HOOFDSTUK VI. - Overdracht van de erkenning.
```

### contractor-recognition-royal-decree-1991 p-2669377900c86bada6f13b69 (context by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 15. § 1. In de hiernavolgende gevallen kan, onverminderd de mogelijkheid tot herziening, de overdracht van de erkenning plaatsvinden :
1° Bij fusie waarbij het geheel van het activa- en passivavermogen van de erkende onderneming wordt ingebracht.
De overdracht kan in dit geval enkel plaatsvinden indien de verzoekende onderneming voldoet aan de criteria inzake eigenvermogen en solvabiliteitsratio;
2°
a) bij splitsing van een erkende onderneming met meerdere erkenningen, waarbij elk van de erkenningen slechts aan één van de nieuwe entiteiten wordt toegewezen;
b) bij omvorming van een eenmanszaak in een vennootschap of bij overname van een eenmanszaak door een andere eenmanszaak.
De overdracht kan in deze gevallen enkel plaatsvinden indien de verzoekende onderneming voldoet aan de criteria inzake eigen vermogen, solvabiliteitsratio en het aantal werklieden en kaderleden.
§ 2. In alle andere gevallen kan om aan de ter zake gestelde voorwaarden te voldoen gebruik gemaakt worden van de door de eertijds erkende onderneming gerealiseerde referenties inzake omzet, uitgevoerde werken en tewerkstelling op voorwaarde dat door de bevoegde personen van de overdragende onderneming definitief en zonder voorbehoud afstand wordt gedaan van de haar verleende erkenningen en de door haar gerealiseerde referenties.
De verzoekende onderneming dient te voldoen aan alle bij de artikelen 10 en 11 gestelde criteria.
HOOFDSTUK VII. - Sancties.
```

