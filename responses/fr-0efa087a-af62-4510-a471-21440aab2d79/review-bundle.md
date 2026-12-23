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
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 }
]
```

## lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4

- inputSha256: `2f8dad773255d88df8e555a944f290cc99ec6bb1c3be34d1b72a91b950a898bd`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8ade8fdacc0fb4afd90b02e4 (context), eu-ai-act-regulation-2024-1689/p-fadc0a40596e164454f75198 (cited), eu-ai-act-regulation-2024-1689/p-d8066c5e90d83aa80b5dfa6f (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4","kind":"obligation","title":"AI Act Article 53(1)(b): providers of general-purpose AI models must draw up, keep up to date and make available information and documentation for providers who intend to integrate the model into their AI systems, except for qualifying open-source models without systemic risk","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"informatie en documentatie opstellen, up-to-date houden en beschikbaar stellen voor aanbieders van AI-systemen die het AI-model voor algemene doeleinden in hun AI-systemen willen integreren."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"aanbieders van AI-systemen inzicht geven in de capaciteiten en beperkingen van het AI-model voor algemene doeleinden en ze in staat te stellen aan hun verplichtingen uit hoofde van deze verordening te voldoen, en"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"ten minste de in bijlage XII uiteengezette elementen bevatten;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"Deze uitzondering is niet van toepassing op AI-modellen voor algemene doeleinden met systeemrisico's."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"Aanbieders van AI-modellen voor algemene doeleinden moeten:"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"Onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen overeenkomstig het Unierecht en het nationale recht te eerbiedigen en te beschermen, moet de informatie en documentatie:"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"De in lid 1, punten a) en b) genoemde verplichtingen gelden niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Providers of general-purpose AI models.","evidenceIds":["e5"]},"action":{"text":"Must draw up, keep up to date and make available information and documentation for providers of AI systems who intend to integrate the model into their AI systems. It must give them insight into the capabilities and limitations of the model, enable them to comply with their own obligations under the Regulation, and contain at least the elements set out in Annex XII.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The content requirements apply without prejudice to the need to respect and protect intellectual property rights and confidential business information or trade secrets in accordance with Union and national law.","evidenceIds":["e6"]}],"exceptions":[{"text":"The obligation does not apply to providers of AI models that are released under a free and open-source licence allowing the model to be accessed, used, modified and distributed AND whose parameters, including the weights, the information on the model architecture and the information on model usage are made public (Article 53(2)). This exception is not available for general-purpose AI models with systemic risk.","evidenceIds":["e7","e4"]}],"timing":[{"text":"Chapter V, which contains Article 53, applies from 2 August 2025.","evidenceIds":["e8"]},{"text":"Transition: for general-purpose AI models placed on the market before 2 August 2025, providers must take the necessary steps to comply by 2 August 2027 (Article 111(3)).","evidenceIds":["e9"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","The elements of Annex XII are not listed here. When a general-purpose model has systemic risk is a separate question. The exclusions of Article 2 are not modelled here.","Integrating a third-party model into an AI system is not automatically the same as providing that model; no role of Flie or of any company is inferred.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the open-source exception was stated in full with its counter-exception, and the confidentiality qualifier and the application dates were added with evidence. Not yet independently reviewed."]}
```

## lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80

- inputSha256: `c69a8f6b9a9fd8b3df419532cd0c72b5959349ed5f4b112fb908e71e98b01de1`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (cited), eu-ai-act-regulation-2024-1689/p-6932832199de00227f990e5a (cited), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (context), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-840af3984a72d219cbbf746b (cited), eu-ai-act-regulation-2024-1689/p-fc334c939a8da3f0c3457429 (context), eu-ai-act-regulation-2024-1689/p-7119ee159d6899108fd36773 (context), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (cited), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80","kind":"obligation","title":"AI Act Article 14(5): for high-risk remote biometric identification systems, the human oversight measures must ensure that the deployer takes no measure or decision based on an identification unless at least two competent persons have separately verified and confirmed it","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6932832199de00227f990e5a","quote":"Voor AI-systemen met een hoog risico als bedoeld in bijlage III, punt 1, a), zijn de maatregelen als bedoeld in lid 3 van dit artikel zodanig dat zij waarborgen dat daarnaast door de gebruiksverantwoordelijke geen maatregelen worden getroffen of beslissingen worden genomen op basis van de identificatie door het systeem, tenzij deze identificatie door ten minste twee natuurlijke personen met de nodige bekwaamheid, opleiding en bevoegdheid apart zijn geverifieerd en bevestigd."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6932832199de00227f990e5a","quote":"Het vereiste van een afzonderlijke verificatie door ten minste twee natuurlijke personen is niet van toepassing op AI-systemen met een hoog risico die gebruikt worden voor rechtshandhaving, migratie, grenstoezicht of asiel, in gevallen waarin het Unierecht of het nationale recht de toepassing van dit vereiste onevenredig acht."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b7ba3d47d672815bd23ab72c","quote":"door de aanbieder bepaalde maatregelen die waar technisch haalbaar in het AI-systeem met een hoog risico worden ingebouwd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b7ba3d47d672815bd23ab72c","quote":"door de aanbieder bepaalde maatregelen voordat het AI-systeem met een hoog risico in de handel wordt gebracht of in gebruik wordt gesteld en die passend zijn om door de gebruiksverantwoordelijke te worden uitgevoerd."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b7ba3d47d672815bd23ab72c","quote":"De toezichtmaatregelen staan in verhouding met de risico’s, de mate van autonomie en de gebruikscontext van het AI-systeem met een hoog risico en worden gewaarborgd door middel van een of alle van de volgende soorten maatregelen:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-840af3984a72d219cbbf746b","quote":"Biometrie, voor zover het gebruik ervan is toegestaan op grond van het toepasselijke Unierecht of nationale recht:"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-840af3984a72d219cbbf746b","quote":"systemen voor biometrische identificatie op afstand."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7703580785ce574fb8a401e5","quote":"„systeem voor biometrische identificatie op afstand”: een AI-systeem dat is bedoeld voor het identificeren van natuurlijke personen, zonder dat zij daar actief bij betrokken zijn en doorgaans van een afstand, door middel van vergelijking van de biometrische gegevens van een persoon met de biometrische gegevens die zijn opgenomen in een referentiedatabank;"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-840af3984a72d219cbbf746b","quote":"Dit geldt niet voor AI-systemen die bedoeld zijn om te worden gebruikt voor biometrische verificatie met als enig doel te bevestigen dat een specifieke natuurlijke persoon de persoon is die hij of zij beweert te zijn;"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Provider of a high-risk AI system for remote biometric identification (Annex III, point 1(a)). The provider must ensure that the system complies with Section 2 and identifies the oversight measures; the deployer is the party whose measures and decisions those measures must restrain.","evidenceIds":["e3","e4","e5","e6","e1"]},"action":{"text":"Must ensure that the human oversight measures of Article 14(3), built into the system where technically feasible or identified by the provider as appropriate for the deployer to implement, are in addition such that the deployer takes no measure or decision on the basis of the identification resulting from the system unless that identification has been separately verified and confirmed by natural persons with the necessary competence, training and authority.","evidenceIds":["e1","e7","e5","e6","e4"]},"conditions":[{"text":"The system is a high-risk remote biometric identification system as referred to in Annex III, point 1(a), in so far as its use is permitted under Union or national law. Article 3(41) defines such a system as an AI system intended to identify natural persons, without their active involvement and typically at a distance, by comparing their biometric data with a reference database.","evidenceIds":["e1","e8","e9","e10"]}],"exceptions":[{"text":"Annex III, point 1(a), does not cover AI systems intended to be used for biometric verification whose sole purpose is to confirm that a specific natural person is the person they claim to be.","evidenceIds":["e11"]},{"text":"The requirement of separate verification by at least two natural persons does not apply to high-risk AI systems used for law enforcement, migration, border control or asylum, in cases where Union or national law considers the application of this requirement disproportionate.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter III, Section 2, which contains Article 14, applies from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III.","evidenceIds":["e12","e13"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"At least two natural persons, each verifying and confirming separately.","evidenceIds":["e1"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","Article 14(5) places a requirement on the oversight measures; it is not worded as a separate duty of the deployer. The deployer's own duties for high-risk systems (Article 26, including following the instructions for use and assigning human oversight) are outside this record.","Annex III lists a use only in so far as it is permitted; whether a particular biometric identification is lawful (Article 5, data protection law, national law) is not answered here. The Article 6(3) derogation and the exclusions of Article 2 are not modelled. No classification of Flie or of any company system is inferred.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the provider was named as the party that must ensure conformity and the deployer as the restrained party, the scope was limited to remote biometric identification with the verification exclusion, and the application dates were added. Not yet independently reviewed."]}
```

## lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce

- inputSha256: `6f48b80152ca32fab71691c1e41de64880f5305876fffc9667b7046fe4b72374`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-df86c8be1c0617688f7b6363 (context), eu-construction-products-regulation-2024-3110/p-6e9deff50296db605ec5fcbf (cited), eu-construction-products-regulation-2024-3110/p-162dbb1e3f90e1631d43bc9f (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce","kind":"obligation","title":"CPR Article 72(2): product contact points for construction must, on request, provide economic operators and authorities of other Member States with all useful information on products, and must also provide information on the product-related provisions of the Regulation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"2. Productcontactpunten voor de bouw verstrekken op verzoek van een marktdeelnemer of een bevoegde nationale autoriteit van een andere lidstaat alle nuttige informatie over producten, zoals:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"elektronische kopieën van of online toegang tot de nationale technische voorschriften en nationale administratieve procedures die van toepassing zijn op producten op het grondgebied waar de productcontactpunten voor de bouw zijn gevestigd;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"informatie over de vraag of voor die producten uit hoofde van het nationale recht een voorafgaande machtiging vereist is;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"regels die van toepassing zijn op de verwerking, assemblage of installatie van producten."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"De productcontactpunten voor de bouw verstrekken ook informatie over productgerelateerde bepalingen van deze verordening en van de overeenkomstig deze verordening vastgestelde handelingen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"5. De leden 1 tot en met 4 zijn ook van toepassing op producten die nog niet onder geharmoniseerde technische specificaties vallen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Product contact points for construction.","evidenceIds":["e1","e5"]},"action":{"text":"Must provide all useful information on products, such as: (a) electronic copies of, or online access to, the national technical rules and national administrative procedures that apply to products in the territory where the contact point is established; (b) information on whether national law requires prior authorisation for those products; (c) rules on the incorporation, assembly or installation of products. They must also provide information on the product-related provisions of this Regulation and of the acts adopted in accordance with it.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For the information on products (first subparagraph): at the request of an economic operator or of a competent national authority of another Member State. The second subparagraph, on the provisions of the Regulation, does not itself mention a request.","evidenceIds":["e1","e5"]},{"text":"The duty also covers products that are not yet covered by harmonised technical specifications (Article 72(5)).","evidenceIds":["e6"]}],"timing":[{"text":"Article 72 applies from 8 January 2026: it is not among the articles for which Article 96 sets another date.","evidenceIds":["e7"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","The list in points (a) to (c) gives examples and is not exhaustive. The response period and the absence of a fee (Article 72(3)) are outside this record.","Kept as one record: both subparagraphs of Article 72(2) lay down what the same body must provide.","The duty rests on the contact point, not on the company that asks. In Dutch the qualifier \"van een andere lidstaat\" can be read with the authority only or also with the economic operator; the archived text does not settle this. Which body is the Belgian contact point was not checked and is UNKNOWN.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the listed items were restored as examples of \"all useful information\", and the second subparagraph, Article 72(5) and the application date were added with evidence. Not yet independently reviewed."]}
```

## lk-6c5dc037-b705-427f-8f03-b11022e533e9

- inputSha256: `ca0e2175fa7e90e1f70d2b6d102a5b61f5c7a7bb781abcf5c31da1c2a743d15a`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (cited), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (cited), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (context), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6c5dc037-b705-427f-8f03-b11022e533e9","kind":"obligation","title":"AI Act Article 10(3): training, validation and testing datasets of high-risk AI systems must be relevant, sufficiently representative and, as far as possible, free of errors and complete in view of the intended purpose","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Provider of a high-risk AI system, who must ensure that the system complies with Section 2 of Chapter III (which contains Article 10).","evidenceIds":["e3","e4"]},"action":{"text":"Must ensure that the training, validation and testing datasets are relevant, sufficiently representative and, as far as possible, free of errors and complete in view of the intended purpose, and that they have the appropriate statistical properties, including, where applicable, as regards the persons or groups of persons in relation to whom the system is to be used. These characteristics may be met at the level of individual datasets or of a combination of them.","evidenceIds":["e1","e2","e5","e4"]},"conditions":[{"text":"The high-risk system uses techniques involving the training of AI models with data, whenever training, validation and testing datasets are used (Article 10(1)).","evidenceIds":["e6"]},{"text":"For high-risk systems that do not use techniques involving the training of AI models, the rule applies only to the testing datasets (Article 10(6)).","evidenceIds":["e7"]}],"exceptions":[{"text":"Article 10 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e8"]}],"timing":[{"text":"Chapter III, Section 2, applies from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e9","e10","e11"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e12","e13"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","Whether a system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The rule does not cover data in general, nor AI systems that are not high-risk.","Under Article 2(13), delegated acts may limit the application of Articles 9 to 15 for Article 6(1) high-risk systems; whether any such act exists was not checked. The other exclusions of Article 2, and the criteria of Articles 10(2), 10(4) and 4a(1), are outside this record.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the datasets were named, the Article 10(1) and 10(6) triggers were recorded as conditions, and the provider duty, the individual-or-combined option and the application dates were added with evidence. Not yet independently reviewed."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000008

- inputSha256: `fac46101bf12374c27739093375cd8e14c7d86ccf6bbef88abdf4fde148c1e5a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-896480c431fec6334b315ba4 (context), eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (cited), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-a8ffc179d337468bf7e7e557 (context), eu-construction-products-regulation-2024-3110/p-95fbf393b2ba41d0552d96a8 (cited), eu-construction-products-regulation-2024-3110/p-473e6802876bd2bc83f6a2d1 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000008","kind":"reference","title":"CPR Annex IV, point 2.1: the instructions for use and safety information must cover safety during transport, installation, de-installation, maintenance, dismantling and demolition","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"Veiligheid tijdens het vervoer, de installatie, de de-installatie, het onderhoud, de ontmanteling en de sloop:"},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-95fbf393b2ba41d0552d96a8","quote":"1. Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie worden verstrekt met betrekking tot bouwproducten die onder een geharmoniseerde technische specificatie of een Europese technische beoordeling vallen. De inhoud van de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie is opgenomen in bijlage IV."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer, who must ensure that the product is accompanied by the information referred to in Annex IV.","evidenceIds":["e6"]},"action":{"text":"Must include, for safety during transport, installation, de-installation, maintenance, dismantling and demolition: (a) the potential risks posed by the product and by any reasonably foreseeable misuse of it; (b) instructions for assembly, installation and connection, including drawings, diagrams and, where relevant, the means of attachment to other products and parts of construction works; (c) instructions for safe operation and maintenance, including the protective measures to be taken during those operations; (d) where necessary, instructions for the training of installers or users; (e) information on what to do in case of product defects or accidents.","evidenceIds":["e6","e7","e1","e2","e3","e4","e5"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough for the Chapter III duties of economic operators (Article 20(1)). Article 9(1) describes the second case more broadly, as products covered by a European technical assessment.","evidenceIds":["e8","e9"]}],"timing":[{"text":"When making the product available on the market.","evidenceIds":["e6"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. Annex IV and Article 9 apply from 7 January 2025 and Article 22 from 8 January 2026 (Article 96), but under Article 95(9) these dates do not by themselves start the manufacturer's duty for a product family. How Article 95(9) applies to a product CE-marked solely on the basis of a European technical assessment is also UNKNOWN.","The importer has its own duty to ensure that the Annex IV information accompanies the product (Article 24(3)); that duty is outside this record. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","The rules on language (Article 22(6)) and on the form of the information (Article 91(2)) are outside this record.","Point 2.1 is one part of Annex IV; the other points are outside this record. Annex IV is not Article 96, although the archive index labels its passages so.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the risks of the product itself and all phases of point 2.1 were added, and the manufacturer duty, the product scope and the family-specific start were given evidence from Articles 9(1), 20(1), 22(6) and 95(9). Not yet independently reviewed."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000009

- inputSha256: `72aa3af91df88ef1e90becb97db17d32062180de139ad6078b9fdcd116d591e2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (context), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (cited), eu-construction-products-regulation-2024-3110/p-0feb32dcce5dee00c22c0c53 (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-a8ffc179d337468bf7e7e557 (context), eu-construction-products-regulation-2024-3110/p-95fbf393b2ba41d0552d96a8 (cited), eu-construction-products-regulation-2024-3110/p-473e6802876bd2bc83f6a2d1 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000009","kind":"reference","title":"CPR Annex IV, point 2.3: the instructions for use and safety information must cover the maintenance needed to preserve the performance of the product during its service life","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"Onderhoudsbehoeften met het oog op het behoud van de prestaties van het product gedurende de levensduur ervan:"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-95fbf393b2ba41d0552d96a8","quote":"1. Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie worden verstrekt met betrekking tot bouwproducten die onder een geharmoniseerde technische specificatie of een Europese technische beoordeling vallen. De inhoud van de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie is opgenomen in bijlage IV."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer, who must ensure that the product is accompanied by the information referred to in Annex IV.","evidenceIds":["e3"]},"action":{"text":"Must include, on the maintenance needs for preserving the performance of the product during its service life: (a) a description of the adjustment and maintenance work to be carried out by users and the preventive maintenance measures to be observed; (b) the type and frequency of the inspections and maintenance required for safety and durability reasons and, where necessary, the parts subject to wear and the criteria for replacing them; (c) information on what to do in case of product defects or accidents.","evidenceIds":["e3","e4","e1","e2","e5"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough for the Chapter III duties of economic operators (Article 20(1)). Article 9(1) describes the second case more broadly, as products covered by a European technical assessment.","evidenceIds":["e6","e7"]}],"timing":[{"text":"When making the product available on the market.","evidenceIds":["e3"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e8","e9"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. Annex IV and Article 9 apply from 7 January 2025 and Article 22 from 8 January 2026 (Article 96), but under Article 95(9) these dates do not by themselves start the manufacturer's duty for a product family. How Article 95(9) applies to a product CE-marked solely on the basis of a European technical assessment is also UNKNOWN.","The importer has its own duty to ensure that the Annex IV information accompanies the product (Article 24(3)); that duty is outside this record. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","The rules on language (Article 22(6)) and on the form of the information (Article 91(2)) are outside this record.","\"Where necessary\" in point (b) qualifies only the parts subject to wear and their replacement criteria. Point 2.3 is one part of Annex IV; the other points are outside this record. Annex IV is not Article 96, although the archive index labels its passages so.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the safety and durability ground and the reach of \"where necessary\" were corrected, point (c) was added, and the manufacturer duty, the product scope and the family-specific start were given evidence. Not yet independently reviewed."]}
```

## lk-99f839a8-a882-40be-ae63-1b2d08ed4c06

- inputSha256: `b0c67ab71af3882855f4182eb0f63721ea840bbdc49dd37516eaba99273a4a87`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-aec36169b0562a76aa9daf1f (cited), eu-ai-act-regulation-2024-1689/p-518476543e71a9381f1ab7f2 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99f839a8-a882-40be-ae63-1b2d08ed4c06","kind":"obligation","title":"AI Act Article 50(1): providers must design AI systems intended to interact directly with natural persons so that those persons are informed that they are interacting with an AI system, unless this is obvious","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."}],"actor":{"text":"Providers of AI systems intended for direct interaction with natural persons.","evidenceIds":["e1"]},"action":{"text":"Must ensure that these systems are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system. The information must be given in a clear and distinguishable way and meet the applicable accessibility requirements (Article 50(5)).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The duty does not apply where the interaction with an AI system is obvious from the point of view of a reasonably well-informed, observant and circumspect natural person, taking into account the circumstances and the context of use.","evidenceIds":["e1"]},{"text":"The duty does not apply to AI systems authorised by law to detect, prevent, investigate or prosecute criminal offences, subject to appropriate safeguards for the rights and freedoms of third parties, unless those systems are available to the public to report a criminal offence.","evidenceIds":["e4"]}],"timing":[{"text":"The information is given at the latest at the time of the first interaction or exposure (Article 50(5)).","evidenceIds":["e2"]},{"text":"Article 50 applies from 2 August 2026, the general application date.","evidenceIds":["e5"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","The duty does not depend on the system being high-risk. It rests on the provider; a company that only uses such a system is a deployer, whose own transparency duties (Article 50(3) and (4)) are outside this record. The accessibility requirements are not identified in Article 50. The exclusions of Article 2 are not modelled here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the law-enforcement exception with its counter-exception was stated separately with evidence, and the timing and manner of Article 50(5) and the application date were added. Not yet independently reviewed."]}
```

## lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8

- inputSha256: `03c2d592e41906fbd73aa9aafe517ca01376348c774303d19b66e252f0a4a80e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-986d5b3c00a1ccb5f2c614c3 (context), eu-ai-act-regulation-2024-1689/p-1cfbacdaedf6038df26a7167 (cited), eu-ai-act-regulation-2024-1689/p-76f0f39f5e9b62b0e4050c27 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8","kind":"prohibition","title":"AI Act Article 5(1)(e): AI systems that create or expand facial recognition databases through untargeted scraping of facial images from the internet or CCTV footage may not be placed on the market, put into service for this purpose or used","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1cfbacdaedf6038df26a7167","quote":"het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen die databanken voor gezichtsherkenning aanleggen of aanvullen door ongerichte scraping van gezichtsafbeeldingen van internet of CCTV-beelden;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;"}],"actor":{"text":"Anyone who places such AI systems on the market, puts them into service for this specific purpose or uses them.","evidenceIds":["e1"]},"action":{"text":"Must not place on the market, put into service for this specific purpose, or use AI systems that create or expand facial recognition databases through untargeted scraping of facial images from the internet or CCTV footage.","evidenceIds":["e1"]},"timing":[{"text":"Chapter II, which contains Article 5, applies from 2 February 2025. The later date of 2 December 2026 concerns only Article 5(1), first subparagraph, points (ba) and (bb), and Article 5(1a) and (1b), not point (e).","evidenceIds":["e2"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","The three acts are alternatives: each is prohibited on its own. The prohibition does not depend on a high-risk classification. \"Untargeted\" scraping is not defined in the quoted text. The scope and exclusions of Article 2 and the definitions of Article 3 are not modelled here, and data protection law applies separately.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the action now names the three prohibited acts, the application date was added and the irrelevant high-risk caution was removed. Not yet independently reviewed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-8ade8fdacc0fb4afd90b02e4 (context by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4)

```text
Artikel 52
Procedure
1.
Indien een AI-model voor algemene doeleinden voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarde, stelt de betrokken aanbieder de Commissie daarvan onverwijld in kennis, doch in ieder geval binnen twee weken nadat aan die eis is voldaan of nadat bekend is geworden dat aan die eis zal worden voldaan. Die kennisgeving bevat de informatie die nodig is om aan te tonen dat aan de desbetreffende eis is voldaan. Als de Commissie kennis krijgt van een AI-model voor algemene doeleinden dat systeemrisico’s vertoont waarvan zij niet in kennis is gesteld, kan zij besluiten dit model aan te wijzen als een model met een systeemrisico.
2.
De aanbieder van een AI-model voor algemene doeleinden dat voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarden, kan bij zijn kennisgeving voldoende onderbouwde argumenten aanvoeren om aan te tonen dat het AI-model voor algemene doeleinden, hoewel het voldoet aan die eis, bij wijze van uitzondering, vanwege zijn specifieke kenmerken geen systeemrisico’s vertoont en derhalve niet zou mogen worden geclassificeerd als een AI-model voor algemene doeleinden met een systeemrisico.
3.
Indien de Commissie concludeert dat de uit hoofde van lid 2 aangevoerde argumenten niet voldoende onderbouwd zijn en de desbetreffende aanbieder niet kan aantonen dat het AI-model voor algemene doeleinden vanwege zijn specifieke kenmerken geen systeemrisico’s vertoont, verwerpt zij deze argumenten en wordt het AI-model voor algemene doeleinden beschouwd als een AI-model voor algemene doeleinden met een systeemrisico.
4.
De Commissie kan ambtshalve of na een gekwalificeerde waarschuwing van het wetenschappelijk panel op grond van artikel 90, lid 1, punt a), op basis van de in bijlage XIII vastgestelde criteria een AI-model voor algemene doeleinden aanwijzen als een AI-model dat systeemrisico’s vertoont.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om bijlage XIII te wijzigen door de in die bijlage beschreven criteria te specificeren en te actualiseren.
5.
Als een aanbieder wiens model op grond van lid 4 is aangewezen als AI-model voor algemene doeleinden met een systeemrisico een met redenen omkleed verzoek indient, neemt de Commissie dit in overweging en kan zij besluiten om opnieuw te beoordelen of het AI-model voor algemene doeleinden op basis van de criteria van bijlage XIII nog steeds wordt beschouwd als een AI-model dat systeemrisico’s vertoont. Een dergelijk verzoek moet objectieve, gedetailleerde en nieuwe redenen bevatten die na het aanwijzingsbesluit aan het licht zijn gekomen. Aanbieders kunnen ten vroegste zes maanden na het aanwijzingsbesluit om een herbeoordeling verzoeken. Indien de Commissie na haar herbeoordeling besluit de aanwijzing als AI-model voor algemene doeleinden met een systeemrisico te handhaven, kunnen aanbieders pas na zes maanden na dat besluit opnieuw om een herbeoordeling verzoeken.
6.
De Commissie zorgt ervoor dat er een lijst met AI-modellen voor algemene doeleinden met een systeemrisico wordt gepubliceerd en houdt die lijst actueel, onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
AFDELING 2
Verplichtingen voor aanbieders van AI-modellen voor algemene doeleinden
```

### eu-ai-act-regulation-2024-1689 p-fadc0a40596e164454f75198 (cited by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4)

```text
Artikel 53
Verplichtingen voor aanbieders van AI-modellen voor algemene doeleinden
1.
Aanbieders van AI-modellen voor algemene doeleinden moeten:
a)
de technische documentatie van het model opstellen en up-to-date houden, inclusief het trainings- en testproces en de resultaten van de evaluatie ervan, die ten minste de in bijlage XI vermelde informatie moet bevatten, zodat deze op verzoek aan het AI-bureau en de nationale bevoegde autoriteiten kunnen worden verstrekt;
b)
informatie en documentatie opstellen, up-to-date houden en beschikbaar stellen voor aanbieders van AI-systemen die het AI-model voor algemene doeleinden in hun AI-systemen willen integreren. Onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen overeenkomstig het Unierecht en het nationale recht te eerbiedigen en te beschermen, moet de informatie en documentatie:
i)
aanbieders van AI-systemen inzicht geven in de capaciteiten en beperkingen van het AI-model voor algemene doeleinden en ze in staat te stellen aan hun verplichtingen uit hoofde van deze verordening te voldoen, en
ii)
ten minste de in bijlage XII uiteengezette elementen bevatten;
c)
beleid opstellen ter naleving van het Unierecht inzake auteursrechten en naburige rechten en dan met name ter vaststelling en naleving, onder meer door middel van geavanceerde technologieën, van een op grond van artikel 4, lid 3, van Richtlijn (EU) 2019/790 tot uitdrukking gebracht voorbehoud van rechten.
d)
een voldoende gedetailleerde samenvatting opstellen en openbaar maken over de voor het trainen van het AI-model voor algemene doeleinden gebruikte content, volgens een door het AI-bureau verstrekt sjabloon.
2.
De in lid 1, punten a) en b) genoemde verplichtingen gelden niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt. Deze uitzondering is niet van toepassing op AI-modellen voor algemene doeleinden met systeemrisico's.
3.
Aanbieders van AI-modellen voor algemene doeleinden werken zo nodig samen met de Commissie en de nationale bevoegde autoriteiten bij de uitoefening van hun bevoegdheden uit hoofde van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-d8066c5e90d83aa80b5dfa6f (context by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4)

```text
4.
Aanbieders van AI-modellen voor algemene doeleinden kunnen zich baseren op praktijkcodes in de zin van artikel 56 om de naleving van de in lid 1 van dit artikel vastgestelde verplichtingen aan te tonen, totdat er een geharmoniseerde norm is gepubliceerd. Door Europese geharmoniseerde normen na te leven genieten aanbieders een vermoeden van overeenstemming, voor zover die normen die verplichtingen dekken. Aanbieders van AI-modellen voor algemene doeleinden die zich niet aan een goedgekeurde praktijkcode houden of niet voldoen aan een Europese geharmoniseerde norm, tonen alternatieve passende wijzen van naleving aan die door de Commissie moeten worden beoordeeld.
5.
Om de naleving van bijlage XI, en met name punt 2, d) en e), te vergemakkelijken, is de Commissie bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen waarin de meet- en berekeningsmethoden worden gespecificeerd zodat de documentatie vergelijkbaar en verifieerbaar wordt.
6.
De Commissie is bevoegd overeenkomstig artikel 97, lid 2, gedelegeerde handelingen vast te stellen om bijlagen XI en XII te wijzigen in het licht van evoluerende technologische ontwikkelingen.
7.
Uit hoofde van dit artikel verkregen informatie of documentatie, met inbegrip van bedrijfsgeheimen, worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4, lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4, lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4, lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4, lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4, lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-2e4de3c7-8dc6-4f98-bba4-1fb9d8b962a4, lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-b7ba3d47d672815bd23ab72c (cited by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
Artikel 14
Menselijk toezicht
1.
AI-systemen met een hoog risico worden zodanig ontworpen en ontwikkeld, met inbegrip van passende mens-machine-interface-instrumenten, dat hierop tijdens de periode dat zij worden gebruikt, op doeltreffende wijze toezicht kan worden uitgeoefend door natuurlijke personen.
2.
Het menselijk toezicht is gericht op het voorkomen of beperken van de risico’s voor de gezondheid, veiligheid of grondrechten die zich kunnen voordoen wanneer een AI-systeem met een hoog risico wordt gebruikt in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, met name wanneer dergelijke risico’s blijven bestaan ondanks de toepassing van andere eisen van deze afdeling.
3.
De toezichtmaatregelen staan in verhouding met de risico’s, de mate van autonomie en de gebruikscontext van het AI-systeem met een hoog risico en worden gewaarborgd door middel van een of alle van de volgende soorten maatregelen:
a)
door de aanbieder bepaalde maatregelen die waar technisch haalbaar in het AI-systeem met een hoog risico worden ingebouwd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
b)
door de aanbieder bepaalde maatregelen voordat het AI-systeem met een hoog risico in de handel wordt gebracht of in gebruik wordt gesteld en die passend zijn om door de gebruiksverantwoordelijke te worden uitgevoerd.
4.
Met het oog op de uitvoering van de leden 1, 2 en 3 wordt het AI-systeem met een hoog risico zodanig aan de gebruiksverantwoordelijke verstrekt dat natuurlijke personen die verantwoordelijk zijn voor het menselijk toezicht, in staat worden gesteld om waar passend en evenredig:
a)
de relevante capaciteiten en beperkingen van het AI-systeem met een hoog risico goed te begrijpen en de werking ervan naar behoren te kunnen monitoren, onder meer met het oog op het opsporen en aanpakken van onregelmatigheden, storingen en onverwachte prestaties;
b)
zich bewust te blijven van de mogelijke neiging om automatisch of te veel te vertrouwen op de output van een AI-systeem met een hoog risico (de zogenaamde „automation bias”), met name voor AI-systemen met een hoog risico die worden gebruikt om informatie of aanbevelingen te verstrekken voor beslissingen die door natuurlijke personen moeten worden genomen;
c)
de output van het AI-systeem met een hoog risico juist te interpreteren, bijvoorbeeld de beschikbare instrumenten en methoden voor interpretatie;
```

### eu-ai-act-regulation-2024-1689 p-6932832199de00227f990e5a (cited by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
d)
in alle specifieke situaties te kunnen besluiten om het AI-systeem met een hoog risico niet te gebruiken of de output van het AI-systeem met een hoog risico op andere wijze te negeren, door een andere beslissing te vervangen of terug te draaien;
e)
in te grijpen in de werking van het AI-systeem met een hoog risico of het systeem te onderbreken door middel van een stopknop of een vergelijkbare procedure waarmee het systeem op veilige wijze kan worden stopgezet.
5.
Voor AI-systemen met een hoog risico als bedoeld in bijlage III, punt 1, a), zijn de maatregelen als bedoeld in lid 3 van dit artikel zodanig dat zij waarborgen dat daarnaast door de gebruiksverantwoordelijke geen maatregelen worden getroffen of beslissingen worden genomen op basis van de identificatie door het systeem, tenzij deze identificatie door ten minste twee natuurlijke personen met de nodige bekwaamheid, opleiding en bevoegdheid apart zijn geverifieerd en bevestigd.
Het vereiste van een afzonderlijke verificatie door ten minste twee natuurlijke personen is niet van toepassing op AI-systemen met een hoog risico die gebruikt worden voor rechtshandhaving, migratie, grenstoezicht of asiel, in gevallen waarin het Unierecht of het nationale recht de toepassing van dit vereiste onevenredig acht.
```

### eu-ai-act-regulation-2024-1689 p-82ba88da3531e9da3a7030a8 (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 15
Nauwkeurigheid, robuustheid en cyberbeveiliging
1.
AI-systemen met een hoog risico worden op zodanige wijze ontworpen en ontwikkeld dat deze een passend niveau van nauwkeurigheid, robuustheid en cyberbeveiliging bieden, alsook consistente prestaties gedurende de levensduur met betrekking tot deze aspecten.
2.
Ter verduidelijking van de technische aspecten van de meting van het passende niveau van nauwkeurigheid en robuustheid als bedoeld in lid 1 en andere relevante prestatiestatistieken, moedigt de Commissie, in samenwerking met relevante belanghebbenden en organisaties, zoals metrologie- en benchmarkingautoriteiten, waar passend, de ontwikkeling van benchmarks en meetmethoden aan.
3.
De niveaus van nauwkeurigheid en de relevante maatstaven voor de nauwkeurigheid van AI-systemen met een hoog risico worden vermeld in de bijbehorende gebruiksaanwijzingen.
4.
AI-systemen met een hoog risico zijn zo goed mogelijk bestand tegen fouten en onregelmatigheden die zich binnen het systeem of de omgeving waarin het systeem wordt gebruikt, kunnen voordoen, met name als gevolg van de interactie ervan met natuurlijke personen of andere systemen. In dat opzicht worden technische en organisatorische maatregelen genomen.
De robuustheid van AI-systemen met een hoog risico kan worden gerealiseerd door middel van technische oplossingen voor redundantie, die plannen voor de back-up of de veiligheid bij defecten kunnen omvatten.
AI-systemen met een hoog risico die blijven leren nadat ze in de handel zijn gebracht of in gebruik zijn gesteld, worden op zodanige wijze ontwikkeld dat het risico op beïnvloeding van toekomstige operaties door gebruik van vertekende outputs als input („feedback loops”) wordt weggenomen of zo veel mogelijk worden beperkt en dat elke dergelijke feedback loop naar behoren wordt aangepakt met behulp van passende beperkende maatregelen.
5.
AI-systemen met een hoog risico zijn bestand tegen pogingen van ongeautoriseerde derden om het gebruik, de outputs of de prestaties ervan te wijzigen door gebruik te maken van de kwetsbaarheden van het systeem.
De technische oplossingen die gericht zijn op het waarborgen van de cyberbeveiliging van AI-systemen met een hoog risico sluiten aan op de relevante omstandigheden en risico’s.
De technische oplossingen voor het aanpakken van AI-specifieke kwetsbaarheden omvatten, waar passend, maatregelen voor het voorkomen, traceren, reageren op, oplossen en beheersen van aanvallen waarmee een poging wordt gedaan tot het manipuleren van de dataset voor de training (de zogenaamde „datavervuiling”), van vooraf getrainde componenten die in de training zijn gebruikt (de zogenaamde „modelvervuiling”), van input die is gecreëerd om fouten van het model te veroorzaken (zogenaamde „vijandige voorbeelden” of „modelontwijking”), van aanvallen om vertrouwelijke gegevens te bemachtigen of van tekortkomingen van het model.
AFDELING 3
Verplichtingen van aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico en andere partijen
```

### eu-ai-act-regulation-2024-1689 p-9c31354c79407ae58bee5cbb (cited by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 16
Verplichtingen van aanbieders van AI-systemen met een hoog risico
Aanbieders van AI-systemen met een hoog risico:
a)
zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;
b)
vermelden op het AI-systeem met een hoog risico of, wanneer dit niet mogelijk is, op de verpakking of in de bij het product gevoegde documentatie, naargelang het geval, hun naam, geregistreerde handelsnaam of geregistreerd merk en hun contactadres;
c)
beschikken over een systeem voor kwaliteitsbeheer dat in overeenstemming is met artikel 17;
d)
bewaren de in artikel 18 bedoelde documentatie;
e)
bewaren de in artikel 19 bedoelde logs die automatisch door hun AI-systemen met een hoog risico zijn gegenereerd, wanneer zij hierover de controle hebben;
f)
zorgen ervoor dat voor het AI-systeem met een hoog risico de desbetreffende in artikel 43 bedoelde conformiteitsbeoordelingsprocedure wordt uitgevoerd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
g)
stellen een EU-conformiteitsverklaring op, in overeenstemming met artikel 47;
h)
brengen de CE-markering aan op het AI-systeem met een hoog risico of, wanneer dit niet mogelijk is, op de verpakking of in de bij het product gevoegde documentatie, om aan te geven dat aan deze verordening is voldaan, overeenkomstig artikel 48;
i)
```

### eu-ai-act-regulation-2024-1689 p-1aaf89203c2be396e0ded12f (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80, lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
leven de registratieverplichtingen als bedoeld in artikel 49, lid 1, na;
j)
nemen de noodzakelijke corrigerende maatregelen en verstrekken de uit hoofde van artikel 20 vereiste informatie;
k)
tonen op een met redenen omkleed verzoek van een nationale bevoegde autoriteit de overeenstemming aan van het AI-systeem met een hoog risico met de eisen van afdeling 2;
l)
zorgen ervoor dat het AI-systeem met een hoog risico voldoet aan de toegankelijkheidseisen overeenkomstig de Richtlijnen (EU) 2016/2102 en (EU) 2019/882.
```

### eu-ai-act-regulation-2024-1689 p-3bc31c3def1d257afeaf7bcd (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
v)
in voorkomend geval, zijn prestaties met betrekking tot specifieke personen of groepen personen voor wie het systeem moet worden gebruikt;
vi)
in voorkomend geval, specificaties voor de inputdata of eventuele andere relevante informatie met betrekking tot de gebruikte datasets voor training, validatie en tests, rekening houdend met het beoogde doel van het AI-systeem met een hoog risico;
vii)
in voorkomend geval, informatie om de gebruiksverantwoordelijken in staat te stellen de output van het AI-systeem met een hoog risico te interpreteren en op passende wijze te gebruiken;
c)
de wijzigingen van het AI-systeem met een hoog risico en de prestaties ervan die vooraf door de aanbieder zijn bepaald op het moment van de eerste conformiteitsbeoordeling, indien van toepassing;
d)
de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;
e)
de benodigde rekenkracht en hardware, de verwachte levensduur van het AI-systeem met een hoog risico en eventuele noodzakelijke maatregelen — en de frequentie daarvan — voor onderhoud en verzorging ter waarborging van de goede werking van dat AI-systeem, ook in verband met software-updates;
f)
in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12.
```

### eu-ai-act-regulation-2024-1689 p-a6f60ca74e8f210cb43997ed (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
—
illegale handel in verdovende middelen of psychotrope stoffen,
—
illegale handel in wapens, munitie of explosieven,
—
moord, zware mishandeling,
—
illegale handel in menselijke organen of weefsels,
—
illegale handel in nucleaire of radioactieve stoffen,
—
ontvoering, wederrechtelijke vrijheidsberoving of gijzeling,
—
misdrijven die onder de rechtsmacht van het Internationaal Strafhof vallen,
—
kaping van vliegtuigen of schepen,
—
verkrachting,
—
milieucriminaliteit,
```

### eu-ai-act-regulation-2024-1689 p-840af3984a72d219cbbf746b (cited by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
—
georganiseerde of gewapende diefstal,
—
sabotage,
—
deelneming aan een criminele organisatie die betrokken is bij een of meer van de hierboven genoemde strafbare feiten.
BIJLAGE III
In artikel 6, lid 2, bedoelde AI-systemen met een hoog risico
AI-systemen met een hoog risico op grond van artikel 6, lid 2, zijn de vermelde AI-systemen op de volgende gebieden:
1.
Biometrie, voor zover het gebruik ervan is toegestaan op grond van het toepasselijke Unierecht of nationale recht:
a)
systemen voor biometrische identificatie op afstand.
Dit geldt niet voor AI-systemen die bedoeld zijn om te worden gebruikt voor biometrische verificatie met als enig doel te bevestigen dat een specifieke natuurlijke persoon de persoon is die hij of zij beweert te zijn;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor biometrische categorisering op basis van gevoelige of beschermde eigenschappen of kenmerken, of op basis van wat uit die eigenschappen of kenmerken wordt afgeleid;
c)
AI-systemen die bedoeld zijn om te worden gebruikt voor emotieherkenning.
2.
Kritieke infrastructuur: AI-systemen die bedoeld zijn om te worden gebruikt als veiligheidscomponent bij het beheer of de exploitatie van kritieke digitale infrastructuur, wegverkeer of bij de levering van water, gas, verwarming en elektriciteit.
```

### eu-ai-act-regulation-2024-1689 p-fc334c939a8da3f0c3457429 (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
3.
Onderwijs en beroepsopleiding:
a)
AI-systemen die bedoeld zijn om te worden gebruikt voor het bepalen van toegang of toelating tot of het toewijzen van natuurlijke personen aan instellingen voor onderwijs en beroepsonderwijs op alle niveaus;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het evalueren van leerresultaten, ook wanneer die resultaten worden gebruikt voor het sturen van het leerproces van natuurlijke personen in instellingen voor onderwijs en beroepsonderwijs op alle niveaus;
c)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beoordelen van het passende onderwijsniveau dat een persoon zal ontvangen of waartoe hij toegang zal hebben, in het kader van of binnen instellingen voor onderwijs en beroepsonderwijs op alle niveaus;
d)
AI-systemen die bedoeld zijn om te worden gebruikt voor het monitoren en detecteren van ongeoorloofd gedrag van studenten tijdens toetsen in de context van of binnen instellingen voor onderwijs en beroepsonderwijs op alle niveaus.
4.
Werkgelegenheid, personeelsbeheer en toegang tot zelfstandige arbeid:
a)
AI-systemen die bedoeld zijn om te worden gebruikt voor het werven of selecteren van natuurlijke personen, met name voor het plaatsen van gerichte vacatures, het analyseren en filteren van sollicitaties, en het beoordelen van kandidaten;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het nemen van besluiten die van invloed zijn op de voorwaarden van arbeidsgerelateerde betrekkingen, de bevordering of beëindiging van arbeidsgerelateerde contractuele betrekkingen, voor het toewijzen van taken op basis van individueel gedrag of persoonlijke eigenschappen of kenmerken, of voor het monitoren en evalueren van prestaties en gedrag van personen in dergelijke betrekkingen.
5.
Toegang tot en gebruik van essentiële particuliere en publieke diensten en uitkeringen:
a)
AI-systemen die bedoeld zijn om door of namens overheidsinstanties te worden gebruikt om te beoordelen of natuurlijke personen in aanmerking komen voor essentiële overheidsuitkeringen en -diensten, waaronder gezondheidsdiensten, of om dergelijke uitkeringen en diensten te verlenen, te beperken, in te trekken of terug te vorderen;
```

### eu-ai-act-regulation-2024-1689 p-7119ee159d6899108fd36773 (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
26)
„markttoezichtautoriteit”: de nationale autoriteit die de activiteiten verricht en maatregelen neemt als bedoeld in Verordening (EU) 2019/1020;
27)
„geharmoniseerde norm”: een geharmoniseerde norm zoals gedefinieerd in artikel 2, lid 1, punt c), van Verordening (EU) nr. 1025/2012;
28)
„gemeenschappelijke specificatie”: een reeks technische specificaties zoals gedefinieerd in artikel 2, punt 4, van Verordening (EU) nr. 1025/2012, om te voldoen aan bepaalde voorschriften zoals vastgelegd in deze verordening;
29)
„trainingsdata”: data die worden gebruikt voor het trainen van een AI-systeem door de leerbare parameters hiervan aan te passen;
30)
„validatiedata”: data die worden gebruikt voor het verrichten van een evaluatie van het getrainde AI-systeem en voor het afstemmen van onder andere de niet-leerbare parameters en het leerproces ervan, om underfitting of overfitting te voorkomen;
31)
„validatiedataset”: een afzonderlijke dataset of deel van de trainingsdataset, als vaste of variabele opdeling;
32)
„testdata”: data die worden gebruikt voor het verrichten van een onafhankelijke evaluatie van het AI-systeem om de verwachte prestaties van dat systeem te bevestigen voordat het in de handel wordt gebracht of in gebruik wordt gesteld;
33)
„inputdata”: data die in een AI-systeem worden ingevoerd of direct door een AI-systeem worden verworven en op basis waarvan het systeem een output genereert;
34)
„biometrische gegevens”: persoonsgegevens die het resultaat zijn van een specifieke technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijk persoon, zoals gezichtsafbeeldingen of vingerafdrukgegevens;
35)
„biometrische identificatie”: de geautomatiseerde herkenning van fysieke, fysiologische, gedragsgerelateerde of psychologische menselijke kenmerken om de identiteit van een natuurlijk persoon vast te stellen door biometrische gegevens van die persoon te vergelijken met in een databank opgeslagen biometrische gegevens van personen;
```

### eu-ai-act-regulation-2024-1689 p-7703580785ce574fb8a401e5 (cited by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
36)
„biometrische verificatie”: de geautomatiseerde één-op-éénverificatie, met inbegrip van de authenticatie, van de identiteit van natuurlijke personen door hun biometrische gegevens te vergelijken met eerder verstrekte biometrische gegevens;
37)
„bijzondere categorieën persoonsgegevens”: de categorieën persoonsgegevens als bedoeld in artikel 9, lid 1, van Verordening (EU) 2016/679, artikel 10 van Richtlijn (EU) 2016/680 en artikel 10, lid 1, van Verordening (EU) 2018/1725;
38)
„gevoelige operationele gegevens”: operationele gegevens met betrekking tot activiteiten op het gebied van preventie, opsporing, onderzoek of vervolging van strafbare feiten waarvan de openbaarmaking de integriteit van strafprocedures in het gedrang zou kunnen brengen;
39)
„systeem voor het herkennen van emoties”: een AI-systeem dat is bedoeld voor het vaststellen of afleiden van de emoties of intenties van natuurlijke personen op basis van hun biometrische gegevens;
40)
„systeem voor biometrische categorisering” een AI-systeem dat is bedoeld voor het indelen van natuurlijke personen in specifieke categorieën op basis van hun biometrische gegevens, tenzij dit een aanvulling vormt op een andere commerciële dienst en om objectieve technische redenen strikt noodzakelijk is;
41)
„systeem voor biometrische identificatie op afstand”: een AI-systeem dat is bedoeld voor het identificeren van natuurlijke personen, zonder dat zij daar actief bij betrokken zijn en doorgaans van een afstand, door middel van vergelijking van de biometrische gegevens van een persoon met de biometrische gegevens die zijn opgenomen in een referentiedatabank;
42)
„systeem voor biometrische identificatie op afstand in real time”: een systeem voor biometrische identificatie op afstand, waarbij het vastleggen van biometrische gegevens, de vergelijking en de identificatie zonder significante vertraging plaatsvinden, zowel wanneer de identificatie niet enkel onmiddellijk plaatsvindt, maar ook wanneer de identificatie met beperkte korte vertragingen plaatsvindt, om omzeiling te voorkomen;
43)
„systeem voor biometrische identificatie op afstand achteraf”: een ander biometrisch systeem voor de identificatie op afstand dan een systeem voor biometrische identificatie op afstand in real time;
44)
„openbare ruimte”: een fysieke plek die in publieke of private handen is en toegankelijk is voor een onbepaald aantal natuurlijke personen, ongeacht of bepaalde voorwaarden voor de toegang van toepassing zijn, en ongeacht eventuele capaciteitsbeperkingen;
45)
„rechtshandhavingsinstantie”:
```

### eu-ai-act-regulation-2024-1689 p-bdeef1367d5a51839c3aade9 (context by lk-33e253fc-cbd0-4af6-9aa4-c5178a805c80)

```text
a)
iedere overheidsinstantie die bevoegd is voor de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid, of
b)
ieder ander orgaan dat of iedere andere entiteit die krachtens het recht van de lidstaten is gemachtigd openbaar gezag en openbare bevoegdheden uit te oefenen met het oog op de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
46)
„rechtshandhaving”: activiteiten die worden verricht door of namens rechtshandhavings-instanties met het oog op de voorkoming van, het onderzoek naar, de opsporing of de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
47)
„AI-bureau”: de taak van de Commissie waarbij zij bijdraagt aan de uitvoering van, de monitoring van en het toezicht op AI-systemen en AI-modellen voor algemene doeleinden, en AI-governance, als bepaald in het besluit van de Commissie van 24 januari 2024; verwijzingen in deze verordening naar het AI-bureau worden begrepen als verwijzingen naar de Commissie;
48)
„nationale bevoegde autoriteit”: een aanmeldende autoriteit of een de markttoezichtautoriteit; wat betreft AI-systemen die door instellingen, organen en instanties van de EU in gebruik worden gesteld of worden gebruikt, worden verwijzingen naar nationale bevoegde autoriteiten of markttoezichtautoriteiten in deze verordening begrepen als verwijzingen naar de Europese Toezichthouder voor gegevensbescherming;
49)
„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:
a)
het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;
b)
een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;
c)
een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;
d)
ernstige schade aan eigendommen of het milieu;
```

### eu-construction-products-regulation-2024-3110 p-df86c8be1c0617688f7b6363 (context by lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce)

```text
elke andere aanpak die zij heeft vastgesteld en de reden daarvoor.
5. De lidstaten zetten een nationaal informatiesysteem of een nationale e-maildistributiedienst op om hun bevoegde nationale autoriteiten, de op hun grondgebied actieve marktdeelnemers, TBI’s en aangemelde instanties met vestigingsplaats op hun grondgebied en, op verzoek, ook andere TBI’s en aangemelde instanties, te informeren over alle aangelegenheden die van belang zijn voor de juiste interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels. Daarbij houden zij rekening met de informatie die beschikbaar is in het in lid 1 bedoelde informatie- en communicatiesysteem.
6. Bevoegde nationale autoriteiten, TBI’s en aangemelde instanties die in de respectieve lidstaat gevestigd zijn, registreren zich in het systeem of voor de e-maildistributiedienst en nemen alle via die kanalen doorgegeven informatie in aanmerking. Marktdeelnemers kunnen zich registreren in het systeem of voor de e-maildistributiedienst. De lidstaten nemen passende maatregelen om het systeem of de e-maildistributiedienst onder de aandacht van de marktdeelnemers te brengen.
7. Het nationale informatiesysteem of de nationale e-maildistributiedienst kan klachten ontvangen van natuurlijke of rechtspersonen, met inbegrip van TBI’s en aangemelde instanties, over de ongelijke toepassing van de bij of op grond van deze verordening vastgestelde regels. Wanneer dat passend wordt geacht, zendt het centrale contactpunt die klachten door aan haar collega’s in de andere lidstaten en aan de Commissie.
```

### eu-construction-products-regulation-2024-3110 p-6e9deff50296db605ec5fcbf (cited by lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce)

```text
Artikel 72
Productcontactpunten voor de bouw
1. De lidstaten ondersteunen marktdeelnemers via productcontactpunten voor de bouw. De lidstaten wijzen op hun grondgebied ten minste één productcontactpunt voor de bouw aan en handhaven dat contactpunt, en zorgen ervoor dat hun productcontactpunten voor de bouw over voldoende bevoegdheden en toereikende middelen beschikken om hun taken naar behoren uit te voeren. Zij zorgen ervoor dat productcontactpunten voor de bouw hun diensten verlenen overeenkomstig Verordening (EU) 2018/1724 en dat zij samenwerken met de op grond van artikel 9, lid 1, van Verordening (EU) 2019/515 van het Europees Parlement en de Raad (29) ingestelde productcontactpunten voor wederzijdse erkenning.
2. Productcontactpunten voor de bouw verstrekken op verzoek van een marktdeelnemer of een bevoegde nationale autoriteit van een andere lidstaat alle nuttige informatie over producten, zoals:
a)
elektronische kopieën van of online toegang tot de nationale technische voorschriften en nationale administratieve procedures die van toepassing zijn op producten op het grondgebied waar de productcontactpunten voor de bouw zijn gevestigd;
b)
informatie over de vraag of voor die producten uit hoofde van het nationale recht een voorafgaande machtiging vereist is;
c)
regels die van toepassing zijn op de verwerking, assemblage of installatie van producten.
De productcontactpunten voor de bouw verstrekken ook informatie over productgerelateerde bepalingen van deze verordening en van de overeenkomstig deze verordening vastgestelde handelingen.
3. De productcontactpunten voor de bouw verstrekken informatie binnen 15 werkdagen na ontvangst van een verzoek uit hoofde van lid 2, en brengen daarvoor geen vergoeding in rekening.
4. De productcontactpunten voor de bouw zijn in staat hun taken op zodanige wijze uit te oefenen dat belangenconflicten worden voorkomen, met name waar het gaat om de procedures ter verkrijging van de CE-markering.
5. De leden 1 tot en met 4 zijn ook van toepassing op producten die nog niet onder geharmoniseerde technische specificaties vallen.
6. De Commissie maakt een lijst van de nationale productcontactpunten voor de bouw bekend en werkt die regelmatig bij.
```

### eu-construction-products-regulation-2024-3110 p-162dbb1e3f90e1631d43bc9f (context by lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce)

```text
Artikel 73
Opleidingen en uitwisseling van personeelsleden
1. Markttoezichtautoriteiten, productcontactpunten voor de bouw, aanwijzende autoriteiten, TBI’s, aanmeldende autoriteiten en aangemelde instanties zorgen ervoor dat hun personeel:
a)
op de hoogte blijft van de ontwikkelingen op het betrokken bevoegdheidsterrein en daartoe periodiek bijscholing ontvangt, en
b)
regelmatig opleidingen volgt over de geharmoniseerde interpretatie en toepassing van de bij of op grond van deze verordening vastgestelde regels.
2. De Commissie organiseert op gezette tijden en ten minste eenmaal per jaar gezamenlijke opleidingsevenementen voor het personeel van markttoezichtautoriteiten, productcontactpunten voor de bouw, aanwijzende autoriteiten, aanmeldende autoriteiten en aangemelde instanties. De Commissie organiseert die opleidingsevenementen in samenwerking met de lidstaten.
De opleidingsevenementen staan open voor deelname van het personeel van de uit hoofde van artikel 25, lid 1, van Verordening (EU) 2019/1020 aangewezen autoriteiten, de uit hoofde van artikel 10, lid 3, van Verordening (EU) 2019/1020 aangewezen verbindingsbureaus en, indien passend, van andere autoriteiten van de lidstaten die betrokken zijn bij de uitvoering of handhaving van deze verordening.
3. De Commissie kan in samenwerking met de lidstaten programma’s organiseren voor de uitwisseling van personeel tussen de markttoezichtautoriteiten, de aanmeldende autoriteiten en de aangemelde instanties van twee of meer lidstaten.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce, lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce, lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-ai-act-regulation-2024-1689 p-9ec2b25be323a5c69b79e1f6 (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 10
Data en datagovernance
▼M1
1.
AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt.
▼B
2.
Datasets voor training, validatie en tests worden onderworpen aan praktijken op het gebied van databeheer die stroken met het beoogde doel van het AI-systeem met een hoog risico. Deze praktijken hebben in het bijzonder betrekking op:
a)
de relevante ontwerpkeuzes;
b)
processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;
c)
relevante verwerkingsactiviteiten voor datavoorbereiding, zoals annotatie, labelen, opschoning, actualisatie, verrijking en aggregatie;
d)
het opstellen van aannames, met name met betrekking tot de informatie die de data moeten meten en vertegenwoordigen;
e)
een beoordeling van de beschikbaarheid, kwantiteit en geschiktheid van de datasets die nodig zijn;
f)
een beoordeling met het oog op mogelijke vooringenomenheid die waarschijnlijk gevolgen heeft voor de gezondheid en de veiligheid van personen, nadelige effecten heeft op de grondrechten, of leidt tot discriminatie die op grond van het Unierecht verboden is, vooral wanneer data-outputs invloed hebben op inputs voor toekomstige operaties;
```

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
g)
en passende maatregelen om mogelijke overeenkomstig punt f) vastgestelde vertekeningen op te sporen, te voorkomen en te beperken;
h)
het identificeren van relevante leemten of tekortkomingen in de data die naleving van deze verordening in de weg staan, en de manier waarop deze leemten en tekortkomingen kunnen worden aangepakt.
3.
Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel. De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt. Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt.
4.
Ten aanzien van datasets wordt, voor zover vereist gezien het beoogde doel hiervan, rekening gehouden met de eigenschappen of elementen die specifiek zijn voor een bepaalde geografische, contextuele, functionele of gedragsomgeving waarin het AI-systeem met een hoog risico moet worden gebruikt.
▼M1 —————
▼M1
6.
Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests.
▼B
```

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 11
Technische documentatie
1.
De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd.
▼M1
Die technische documentatie wordt op zodanige wijze opgesteld dat wordt aangetoond dat het AI-systeem met een hoog risico in overeenstemming is met de eisen van deze afdeling en dat nationale bevoegde autoriteiten en aangemelde instanties over de noodzakelijke, op heldere en begrijpelijke wijze gestelde informatie beschikken om de overeenstemming van het AI-systeem met deze voorschriften te kunnen beoordelen. De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken. Daartoe stelt de Commissie een vereenvoudigd formulier voor technische documentatie op dat is afgestemd op de behoeften van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen. Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden het formulier met het oog op de conformiteitsbeoordeling.
▼B
2.
Wanneer een AI-systeem met een hoog risico dat verband houdt met een product dat valt onder de in bijlage I, afdeling A, opgenomen harmonisatiewetgeving van de Unie in de handel wordt gebracht of in gebruik wordt gesteld, wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen.
3.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om, waar nodig, bijlage IV te wijzigen om, in het licht van de technische vooruitgang, te waarborgen dat in de technische documentatie alle noodzakelijke informatie wordt verstrekt om de overeenstemming van het systeem met de eisen van deze afdeling te kunnen beoordelen.
```

### eu-ai-act-regulation-2024-1689 p-d2d279a1ace58a9a1f4728e4 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Bij het vaststellen van de passendste risicobeheersmaatregelen wordt het volgende gewaarborgd:
a)
uitsluiting of beperking van op grond van lid 2 vastgestelde en geëvalueerde risico’s voor zover technisch haalbaar door middel van een adequaat ontwerp en ontwikkeling van het AI-systeem met een hoog risico;
b)
waar passend worden adequate maatregelen voor beperking en controle genomen voor het aanpakken van risico’s die niet kunnen worden uitgesloten;
c)
verstrekking van op grond van artikel 13 vereiste informatie en waar passend opleiding voor gebruiksverantwoordelijken.
Teneinde de risico’s in verband met het gebruik van het AI-systeem met een hoog risico weg te nemen of te beperken, wordt naar behoren aandacht besteed aan de te verwachten technische kennis, ervaring, scholing en opleiding van de gebruiksverantwoordelijke en de vermoedelijke context waarin het systeem dient te worden gebruikt.
6.
AI-systemen met een hoog risico worden getest met het oog op het vaststellen van de passendste en gerichte risicobeheersmaatregelen. De tests zorgen ervoor dat AI-systemen met een hoog risico consistent presteren ten aanzien van het beoogde doel ervan en in overeenstemming zijn met de eisen van deze afdeling.
7.
De testprocedures kunnen onder meer bestaan in testen onder reële omstandigheden overeenkomstig artikel 60.
8.
Het testen van AI-systemen met een hoog risico vindt, zoals passend, in de loop van het ontwikkelingsproces plaats en in ieder geval voordat het systeem in de handel wordt gebracht of in gebruik wordt gesteld. Er wordt getest aan de hand van vooraf vastgestelde beoordelingsmaatstaven en probabilistische drempels die passend zijn voor het beoogde doel van het AI-systeem met een hoog risico.
9.
Bij de uitvoering van het in de leden 1 tot en met 7 bepaalde systeem voor risicobeheer houden aanbieders rekening met de vraag of het beoogde doel van het AI-systeem met een hoog risico waarschijnlijk negatieve gevolgen zal hebben voor personen jonger dan 18 jaar en, in voorkomend geval, voor andere kwetsbare groepen.
10.
Voor aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan eisen met betrekking tot interne risicobeheerprocessen uit hoofde van andere relevante bepalingen van het Unierecht, kunnen de in de leden 1 tot en met 9 bepaalde aspecten deel uitmaken van of gecombineerd worden met de op grond van dat recht vastgestelde risicobeheerprocedures.
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op:
a)
aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;
b)
gebruiksverantwoordelijken van AI-systemen die in de Unie zijn gevestigd of er zich bevinden;
c)
aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;
d)
importeurs en distributeurs van AI-systemen;
e)
fabrikanten van producten die samen met hun product en onder hun eigen naam of merk een AI-systeem in de handel brengen of in gebruik stellen;
f)
gemachtigden van aanbieders die niet in de Unie gevestigd zijn;
g)
getroffen personen die zich in de Unie bevinden.
▼M1
2.
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-construction-products-regulation-2024-3110 p-896480c431fec6334b315ba4 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008)

```text
naam;
b)
postadres;
c)
telefoonnummer;
d)
e-mailadres;
e)
website, indien beschikbaar.
1.4.
Indien anders dan punt 1.3, contactgegevens van de fabrikant of gemachtigde die zich bezighoudt met:
a)
informatie over installatie, onderhoud, gebruik, ontmanteling en sloop;
b)
informatie over de risico’s;
c)
kennisgeving in geval van productgebreken.
1.5.
Contactgegevens van het productcontactpunt voor de bouw in de lidstaat waar het product op de markt wordt aangeboden.
2. Gebruiksaanwijzingen en veiligheidsinformatie
```

### eu-construction-products-regulation-2024-3110 p-4165880951fa00a7df63522f (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
2.1.
Veiligheid tijdens het vervoer, de installatie, de de-installatie, het onderhoud, de ontmanteling en de sloop:
a)
de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;
b)
aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;
c)
aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;
d)
indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;
e)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.2.
Compatibiliteit en integratie in systemen of kits:
a)
de compatibiliteit met andere materialen of producten, ongeacht of die onder deze verordening vallen;
b)
de elektrische en elektromagnetische compatibiliteit;
c)
de compatibiliteit van de software;
```

### eu-construction-products-regulation-2024-3110 p-5236589dc87ccf647c690b31 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
d)
de integratie in systemen of kits.
2.3.
Onderhoudsbehoeften met het oog op het behoud van de prestaties van het product gedurende de levensduur ervan:
a)
een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;
b)
het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.4.
Veiligheid tijdens het gebruik:
a)
aanwijzingen inzake de door de gebruiker te nemen beschermingsmaatregelen, waaronder, indien passend, de persoonlijke-beschermingsuitrusting waarin moet worden voorzien;
b)
aanwijzingen voor een veilig gebruik van het product, met inbegrip van de beschermingsmaatregelen die bij het gebruik ervan moeten worden getroffen;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen tijdens het gebruik ervan.
2.5.
Opleiding en andere vereisten waaraan noodzakelijkerwijs moet worden voldaan voor een veilig gebruik.
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 22
Verplichtingen van fabrikanten
1. Wanneer de fabrikant een product in de handel brengt, bepaalt hij het producttype, met inachtneming van de grenzen die daarvoor door de definitie in artikel 3, punt 27, zijn vastgesteld. De fabrikant zorgt ervoor dat de prestaties van het product worden beoordeeld, zowel met betrekking tot de verplichte essentiële kenmerken als met betrekking tot de essentiële kenmerken die moeten worden aangegeven. Indien het product onder productvereisten valt die zijn vastgesteld in gedelegeerde handelingen zoals bedoeld in artikel 7, lid 1, zorgt de fabrikant ervoor dat het product ook overeenkomstig die vereisten is ontworpen en vervaardigd.
Een natuurlijke of rechtspersoon die een product vervaardigt met gebruikmaking van 3D-printen, moet, wanneer hij het in de handel brengt, voldoen aan de verplichtingen die rusten op fabrikanten. De verplichtingen omvatten, maar zijn niet beperkt tot, het gebruik van passende 3D-datasets, het gebruik van materialen die in overeenstemming zijn met de toepasselijke procedures uit hoofde van deze verordening, en de verificatie van de compatibiliteit van de 3D-datasets, het printmateriaal en de printtechnologie die worden gebruikt.
2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel.
3. De fabrikant stelt, als basis voor de prestatie- en conformiteitsverklaring, technische documentatie op waarin hij het volgende vermeldt:
a)
het aangegeven gebruik, dat binnen de reikwijdte van het toepasselijke beoogde gebruik valt;
b)
alle relevante elementen die nodig zijn om de prestaties en conformiteit aan te tonen;
c)
informatie over de procedures die ingesteld zijn zoals bedoeld in lid 4 van dit artikel;
d)
informatie over het toepasselijke systeem of de toepasselijke systemen zoals vermeld in bijlage IX;
e)
indien relevant, informatie over de toepassing van vereenvoudigde procedures die worden toegepast overeenkomstig de artikelen 59 tot en met 61, en
f)
de berekening van de prestaties inzake ecologische duurzaamheid met betrekking tot essentiële kenmerken zoals bedoeld in artikel 15, lid 2.
4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure.
Indien dat voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties en van de conformiteit van een product passend wordt geacht, voert de fabrikant steekproeven uit op in de handel gebrachte of op de markt aangeboden producten en voert hij een onderzoek naar en houdt hij zo nodig een register bij van klachten, non-conforme producten en teruggeroepen producten, waarbij hij de importeurs en distributeurs daarvan op de hoogte houdt.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld.
De fabrikant vermeldt op dezelfde wijze als beschreven in de eerste alinea op het product “Alleen voor professioneel gebruik” indien het gebruik ervan deskundigheid vereist, en toont het etiket aan klanten voordat zij door een verkoopovereenkomst gebonden zijn, ook in het geval van verkoop op afstand. Producten die niet zijn voorzien van de vermelding “Alleen voor professioneel gebruik” worden geacht ook bestemd te zijn voor niet-professionele gebruikers en consumenten in de zin van deze verordening en Verordening (EU) 2023/988.
De fabrikant toont klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden vermeld, ook in het geval van verkoop op afstand.
6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen.
7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g).
8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden.
De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld.
Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis.
9. Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:
a)
het product wordt doorgaans door consumenten gekozen of gekocht, en
b)
het product heeft over zijn gehele levenscyclus geen significant verschillende algemene milieuprestaties afhankelijk van de installatie ervan.
De etikettering is gebaseerd op de prestaties van het product, zoals beoordeeld overeenkomstig artikel 5, lid 1, of artikel 6, lid 1, en bevat consumentvriendelijke informatie die voor niet-deskundigen begrijpelijk is.
10. In de in lid 9 bedoelde gedelegeerde handelingen wordt bepaald hoe de fabrikant het etiket moet aanbrengen, door het volgende te specificeren:
a)
de inhoud van het etiket;
b)
de opmaak van het etiket, rekening houdend met de zichtbaarheid en leesbaarheid ervan;
c)
```

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-7722e71ec22463df2ae39136 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 19
Andere markeringen en prestatieclaims
1. Andere markeringen dan de CE-markering, met inbegrip van particuliere merktekens, mogen alleen op een product worden aangebracht indien zij niet aangeven dat de prestaties van het product met betrekking tot essentiële kenmerken die onder toepasselijke geharmoniseerde technische specificaties vallen, moesten worden beoordeeld op een andere wijze dan die welke in deze verordening is vastgesteld.
Op een product mogen officieel erkende EN ISO 14024-milieukeuren van type I worden aangebracht indien zij voldoen aan het vereiste van de eerste alinea.
2. Op een product mogen markeringen die zijn toegestaan overeenkomstig lid 1 en andere markeringen waarin de Uniewetgeving voorziet, worden aangebracht, mits die de zichtbaarheid, leesbaarheid en betekenis van de CE-markering niet schaden.
3. Wanneer een product onder een geharmoniseerde technische specificatie valt, moet een claim van een marktdeelnemer over de prestaties van het product die betrekking heeft op een essentieel kenmerk dat onder die geharmoniseerde technische specificatie valt, voldoen aan de beoordelingsmethode voor dat specifieke essentiële kenmerk zoals vastgelegd in de geharmoniseerde technische specificaties.
4. Wanneer een product onder geharmoniseerde technische specificaties valt, mogen claims over de prestaties ervan met betrekking tot de essentiële kenmerken die in die geharmoniseerde technische specificaties zijn vastgesteld, alleen elders dan in de prestatie- en conformiteitsverklaring bijkomend worden verstrekt indien zij al in de prestatie- en conformiteitsverklaring worden verstrekt.
De eerste alinea geldt niet voor situaties waarin overeenkomstig artikel 14 geen prestatie- en conformiteitsverklaring is opgesteld.
HOOFDSTUK III
VERPLICHTINGEN EN RECHTEN VAN MARKTDEELNEMERS
```

### eu-construction-products-regulation-2024-3110 p-03b40845f39c9fa6a288216c (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 20
Verplichtingen van alle marktdeelnemers
1. De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen.
2. Een marktdeelnemer neemt alle nodige maatregelen om te zorgen voor de voortdurende naleving van deze verordening. Wanneer de niet-naleving door de marktdeelnemer of non-conformiteit van een product is vastgesteld en een markttoezichtautoriteit overeenkomstig artikel 65, lid 1, om corrigerende maatregelen heeft verzocht, dient de marktdeelnemer bij die autoriteit voortgangsverslagen in totdat die autoriteit besluit dat de corrigerende maatregel kan worden beëindigd.
3. Op verzoek van een bevoegde nationale autoriteit maakt een marktdeelnemer aan die autoriteit elke marktdeelnemer of andere actor bekend:
a)
die aan die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of die aan hem een dienst heeft verleend die onder deze verordening valt;
b)
aan wie die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of aan wie hij een dienst heeft verleend die onder deze verordening valt.
Bij het bekendmaken van de in de eerste alinea bedoelde marktdeelnemers of andere actoren stelt een marktdeelnemer de bevoegde nationale autoriteit in kennis van minstens het volgende:
a)
de contactgegevens, met inbegrip van adressen en e-mailadressen, van die marktdeelnemers of actoren;
b)
de belasting- en bedrijfsregistratienummers van die marktdeelnemers of actoren.
4. Een marktdeelnemer houdt alle in dit hoofdstuk bedoelde documentatie en informatie ter beschikking van de bevoegde nationale autoriteiten gedurende een periode van tien jaar nadat de marktdeelnemer het product of de dienst in kwestie heeft geleverd dan wel tien jaar na de levering ervan aan hem, tenzij de documenten of informatie beschikbaar zijn gesteld via het in artikel 76 bedoelde digitale productpaspoort. Een marktdeelnemer legt de documentatie en informatie binnen tien dagen na ontvangst van het verzoek van een bevoegde nationale autoriteit over.
5. Een marktdeelnemer kan zich in zijn respectieve nationale systeem dat overeenkomstig artikel 71, lid 5, is opgezet, registreren.
Een marktdeelnemer stelt aan consumenten en gebruikers communicatiekanalen ter beschikking, met inbegrip van telefoonnummers, e-mailadressen of specifieke rubrieken van zijn website, waarmee zij elk ongeval, elk ander incident of elk veiligheidsprobleem dat zij met het product hebben ondervonden, kunnen melden.
6. Wanneer een marktdeelnemer van mening is dat een non-conform product een risico vormt voor de gezondheid en veiligheid van personen of voor het milieu, stelt hij de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk in kennis, waarbij hij met name de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig omschrijft. Een marktdeelnemer kan de bevoegde nationale autoriteiten in kennis stellen van elke andere waarschijnlijke inbreuk op deze verordening waarvan hij kennis krijgt, van de non-conformiteit en van alle genomen corrigerende maatregelen.
7. Een marktdeelnemer is aansprakelijk voor inbreuken op dit artikel of op de artikelen in dit hoofdstuk die betrekking hebben op zijn activiteiten, overeenkomstig het nationale recht inzake contractuele en niet-contractuele aansprakelijkheid.
```

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-a8ffc179d337468bf7e7e557 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 8
Gemeenschappelijke specificaties die een vermoeden van conformiteit verlenen
1. De Commissie kan uitvoeringshandelingen vaststellen tot vaststelling van gemeenschappelijke specificaties die een alternatief middel zijn om aan de overeenkomstig artikel 7, lid 1, vastgestelde productvereisten te voldoen.
Die uitvoeringshandelingen worden alleen vastgesteld indien aan de volgende voorwaarden is voldaan:
a)
de Commissie heeft op grond van artikel 7, lid 3, een of meer Europese normalisatieorganisaties verzocht een vrijwillige geharmoniseerde norm voor de productvereisten op te stellen en:
i)
het verzoek is niet aanvaard, of
ii)
de vrijwillige geharmoniseerde norm waarop dat verzoek betrekking heeft, wordt niet binnen de overeenkomstig artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 vastgestelde termijn geleverd, of
iii)
de vrijwillige geharmoniseerde norm voldoet niet aan het verzoek; alsook
b)
er is geen referentienummer van vrijwillige geharmoniseerde normen voor de productvereisten bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012 en een dergelijk referentienummer zal naar verwachting niet binnen een redelijke termijn worden bekendgemaakt.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
2. Alvorens een in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan.
3. Bij het opstellen van de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling houdt de Commissie rekening met de standpunten van de relevante instanties en van de deskundigengroep voor het acquis bouwproductenverordening en raadpleegt zij naar behoren alle relevante organisaties van belanghebbenden die financiering van de Unie ontvangen uit hoofde van Verordening (EU) nr. 1025/2012.
4. Een product dat overeenstemt met de gemeenschappelijke specificaties die zijn vastgesteld bij de in lid 1 van dit artikel bedoelde uitvoeringshandelingen, of delen daarvan, wordt geacht in overeenstemming te zijn met de productvereisten die zijn vastgesteld in de in artikel 7, lid 1, bedoelde gedelegeerde handelingen die onder die gemeenschappelijke specificaties of delen daarvan vallen.
5. De Commissie trekt de in lid 1 van dit artikel bedoelde uitvoeringshandelingen of delen daarvan in die betrekking hebben op dezelfde productvereisten als die welke vallen onder een vrijwillige geharmoniseerde norm waarvan het referentienummer overeenkomstig artikel 7, lid 5 of lid 6, in het Publicatieblad van de Europese Unie is bekendgemaakt.
6. Wanneer een lidstaat of het Europees Parlement van oordeel is dat een gemeenschappelijke specificatie niet volledig voldoet aan de productvereisten die zijn vastgesteld in de in artikel 7, lid 1, bedoelde gedelegeerde handelingen, stelt die lidstaat of het Parlement de Commissie daarvan in kennis, met een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan de uitvoeringshandeling tot vaststelling van de gemeenschappelijke specificatie in kwestie indien nodig wijzigen.
```

### eu-construction-products-regulation-2024-3110 p-95fbf393b2ba41d0552d96a8 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 9
Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie
1. Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie worden verstrekt met betrekking tot bouwproducten die onder een geharmoniseerde technische specificatie of een Europese technische beoordeling vallen. De inhoud van de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie is opgenomen in bijlage IV.
2. In het kader van het in artikel 5, lid 2, bedoelde normalisatieverzoek kan de Commissie de Europese normalisatieorganisatie ook verzoeken richtsnoeren, met inbegrip van technische details, uit te vaardigen die nodig zijn voor het opstellen van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie overeenkomstig bijlage IV.
3. Indien de Commissie van oordeel is dat de richtsnoeren die de Europese normalisatieorganisatie op grond van lid 2 van dit artikel voor een specifieke productfamilie of -categorie heeft uitgevaardigd, geen adequate en homogene uitvoering van lid 1 van dit artikel waarborgen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door regels vast te stellen voor de verstrekking van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie voor de respectieve productfamilie of -categorie.
4. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IV teneinde die aan te passen aan de technische vooruitgang en nieuwe informatiebehoeften.
```

### eu-construction-products-regulation-2024-3110 p-473e6802876bd2bc83f6a2d1 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 10
Beoordelings- en verificatiesystemen
1. De beoordeling en verificatie van de prestaties van een product met betrekking tot de essentiële kenmerken ervan, zoals beschreven in de geharmoniseerde technische specificaties die zijn vastgesteld overeenkomstig de artikelen 5 en 6 of in de in artikel 31 bedoelde Europese beoordelingsdocumenten, of van de conformiteit van het product met de overeenkomstig artikel 7 vastgestelde productvereisten, worden uitgevoerd overeenkomstig een of meer van de in bijlage IX opgenomen systemen.
2. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor elke productfamilie of -categorie het toepasselijke beoordelings- en verificatiesysteem vast te stellen uit de in bijlage IX bedoelde systemen. In die gedelegeerde handelingen kunnen verschillende beoordelings- en verificatiesystemen worden vastgesteld binnen dezelfde productfamilie of -categorie, waarbij onderscheid wordt gemaakt naar essentiële kenmerken of productvereisten. De beoordelings- en verificatiesystemen worden vastgesteld voordat de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten van toepassing worden.
3. In de overeenkomstig lid 2 vastgestelde gedelegeerde handelingen wordt rekening gehouden met de beoogde gebruiken, de potentiële schade als gevolg van productgebreken, de gevoeligheid van het product voor prestatievariaties volgens de productieomstandigheden, de waarschijnlijkheid van fouten tijdens de vervaardiging ervan en de mogelijkheid om fabricagefouten gemakkelijk op te sporen. Die gedelegeerde handelingen worden afgestemd op de respectieve productfamilies of -categorieën en minimaliseren de lasten voor de fabrikanten, waarbij een hoog niveau van bescherming van de gezondheid en de veiligheid van personen en een hoog niveau van bescherming van het milieu worden gewaarborgd.
4. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IX om:
a)
aanvullende beoordelings- en verificatiesystemen in te voeren waar dat nodig is om zich aan te passen aan de technische vooruitgang, of
b)
de bestaande beoordelings- en verificatiesystemen te wijzigen om systematische niet-naleving door aangemelde instanties of fabrikanten tegen te gaan en de toepassing van de daarin vervatte vereisten of verplichtingen te harmoniseren, zonder dat een in een systeem omschreven taak wordt toegevoegd of geschrapt.
Bij de vaststelling van gedelegeerde handelingen uit hoofde van punt a) mag de Commissie geen aanvullende systemen invoeren die strengere verplichtingen voor marktdeelnemers inhouden dan die van systeem 1+. Bovendien kan de Commissie dergelijke aanvullende systemen alleen invoeren wanneer duidelijk is dat de richtsnoeren voor de toepassing van de bestaande systemen ontoereikend zijn gebleken.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-0feb32dcce5dee00c22c0c53 (context by lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
2.6.
Risicobeperkingsmogelijkheden die verder gaan dan de punten 2.1 tot en met 2.5.
2.7.
Aanbevelingen voor:
a)
de reparatie van een product;
b)
de de-installatie van een product;
c)
het hergebruik van een product;
d)
de herproductie van een product;
e)
de recycling van een product;
f)
het veilig storten van een product.
2.8.
Indien toepasselijk, informatie over de prestaties van het product, gemeten aan de hand van de “gevolgen voor de klimaatverandering — totaal”, zoals bedoeld in bijlage II, punt a), en “toxiciteit voor de mens, kanker”, zoals bedoeld in bijlage II, punt q).
3.
De over de in punt 2 genoemde elementen verstrekte informatie volstaat, zowel kwantitatief als kwalitatief, om ervoor te zorgen dat potentiële kopers met kennis van zaken beslissingen kunnen nemen alvorens tot aankoop over te gaan, en omvat onder meer informatie over de benodigde hoeveelheid, de installatie, het gebruik, het onderhoud, de demontage, het hergebruik en de recycling van het desbetreffende product. De informatie kan alle tekeningen, diagrammen, beschrijvingen en toelichtingen bevatten die nodig zijn om de informatie te begrijpen.
```

### eu-ai-act-regulation-2024-1689 p-d1598328f41fd4dd23bbbe33 (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd.
HOOFDSTUK IV
TRANSPARANTIEVERPLICHTINGEN VOOR AANBIEDERS EN GEBRUIKSVERANTWOORDELIJKEN VAN BEPAALDE AI-SYSTEMEN
```

### eu-ai-act-regulation-2024-1689 p-aec36169b0562a76aa9daf1f (cited by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 50
Transparantieverplichtingen voor aanbieders en gebruiksverantwoordelijken van bepaalde AI-systemen
1.
Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext. Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden.
2.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren, zorgen ervoor dat de outputs van het AI-systeem worden gemarkeerd in een machineleesbaar formaat en detecteerbaar zijn als kunstmatig gegenereerd of gemanipuleerd. Aanbieders zorgen ervoor dat hun technische oplossingen doeltreffend, interoperabel, robuust en betrouwbaar zijn voor zover dat technisch haalbaar is, rekening houdend met de specifieke kenmerken en beperkingen van de verschillende soorten content, de uitvoeringskosten en de algemeen erkende stand van de techniek, zoals tot uiting kan komen in relevante technische normen. Deze verplichting is niet van toepassing voor zover de AI-systemen een ondersteunende functie voor standaardbewerking vervullen of de door de gebruiksverantwoordelijke of de semantiek daarvan verstrekte inputdata niet substantieel wijzigen, of wanneer het bij wet is toegestaan strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen.
3.
Gebruiksverantwoordelijken van een systeem voor het herkennen van emoties of een systeem voor biometrische categorisering informeren de daaraan blootgestelde natuurlijke personen over de werking van het systeem en verwerken de persoonsgegevens in overeenstemming met Verordening (EU) 2016/679, Verordening (EU) 2018/1725 en Richtlijn (EU) 2016/680, indien van toepassing. Deze verplichting is niet van toepassing op voor biometrische categorisering en emotieherkenning gebruikte AI-systemen, die bij wet zijn toegestaan om strafbare feiten op te sporen, te voorkomen of te onderzoeken, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden en overeenkomstig het Unierecht.
4.
Gebruiksverantwoordelijken van een AI-systeem dat beeld-, audio- of videocontent genereert of bewerkt die een deepfake vormt, maken bekend dat de content kunstmatig is gegenereerd of gemanipuleerd. Deze verplichting geldt niet wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen. Wanneer de content deel uitmaakt van een kennelijk artistiek, creatief, satirisch, fictief of analoog werk of programma, zijn de transparantieverplichtingen van dit lid beperkt tot de openbaarmaking van het bestaan van dergelijke gegenereerde of bewerkte content op een passende wijze die de weergave of het genot van het werk niet belemmert.
Gebruiksverantwoordelijken van een AI-systeem dat tekst genereert of bewerkt die wordt gepubliceerd om het publiek te informeren over aangelegenheden van algemeen belang, maken bekend dat de tekst kunstmatig is gegenereerd of bewerkt. Deze verplichting is echter niet van toepassing wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen of wanneer de door AI gegenereerde content een proces van menselijke toetsing of redactionele controle heeft ondergaan en wanneer een natuurlijke of rechtspersoon redactionele verantwoordelijkheid draagt voor de bekendmaking van de content.
5.
De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt. De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen.
6.
De leden 1 tot en met 4 laten de voorschriften en verplichtingen van hoofdstuk III onverlet en doen geen afbreuk aan andere transparantieverplichtingen die zijn vastgelegd in het Unierecht of het nationale recht voor gebruiksverantwoordelijken van AI-systemen.
▼M1
7.
De Commissie stimuleert en faciliteert de opstelling van praktijkcodes op het niveau van de Unie om de doeltreffende uitvoering van de verplichtingen met betrekking tot het opsporen, markeren en labelen van kunstmatig gegenereerde of gemanipuleerde content te vergemakkelijken. De Commissie, die zoveel mogelijk rekening houdt met het advies van de AI-board, beoordeelt of de naleving van die praktijkcodes toereikend is om te voldoen aan de in de leden 2 en 4 van dit artikel bedoelde verplichtingen, overeenkomstig de in artikel 56, lid 6, uiteengezette procedure. Indien zij de praktijkcode ontoereikend acht, kan de Commissie overeenkomstig de onderzoeksprocedure van artikel 98, lid 2, een uitvoeringshandeling vaststellen waarin gemeenschappelijke regels voor de uitvoering van die verplichtingen worden gespecificeerd.
▼B
HOOFDSTUK V
```

### eu-ai-act-regulation-2024-1689 p-518476543e71a9381f1ab7f2 (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
AI-MODELLEN VOOR ALGEMENE DOELEINDEN
AFDELING 1
Classificatieregels
```

### eu-ai-act-regulation-2024-1689 p-986d5b3c00a1ccb5f2c614c3 (context by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
Artikel 5
Verboden AI-praktijken
1.
De volgende AI-praktijken zijn verboden:
a)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat subliminale technieken waarvan personen zich niet bewust zijn of doelbewust manipulatieve of misleidende technieken gebruikt, met als doel of effect het gedrag van personen of een groep personen wezenlijk te verstoren door hun vermogen om een geïnformeerd besluit te nemen merkbaar te belemmeren, waardoor zij een besluit nemen dat zij anders niet hadden genomen, op een wijze die ertoe leidt of er redelijkerwijs waarschijnlijk toe zal leiden dat deze of andere personen, of een groep personen, aanzienlijke schade oplopen;
b)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat gebruikmaakt van de kwetsbaarheden van een natuurlijke persoon of specifieke groep personen als gevolg van hun leeftijd, handicap of een specifieke sociale of economische omstandigheid, met als doel of met als gevolg het gedrag van die persoon of personen die tot deze groep behoren, wezenlijk te verstoren op een wijze die ertoe leidt of waarvan redelijkerwijze te verwachten is dat deze ertoe zal leiden dat deze of andere personen aanzienlijke schade oplopen;
▼M1
b bis)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat realistische beelden, video’s, audio of soortgelijk materiaal genereert of manipuleert van de intieme delen van een identificeerbare natuurlijke persoon, of van een identificeerbare natuurlijke persoon die expliciete seksuele gedragingen verricht, zonder de vrijelijk gegeven, specifieke, geïnformeerde, ondubbelzinnige en uitdrukkelijke toestemming van die persoon voor die generatie of manipulatie;
b ter)
het in de handel brengen, in gebruik stellen of gebruiken van een AI-systeem dat materiaal of een voorstelling genereert of manipuleert in de zin van artikel 2, punten c) en e), van Richtlijn 2011/93/EU, behalve wanneer krachtens het nationale recht een „wederrechtelijke” verdediging van toepassing is;
▼B
c)
het in de handel brengen, het in gebruik stellen of het gebruiken van AI-systemen voor de evaluatie of classificatie van natuurlijke personen of groepen personen gedurende een bepaalde periode op basis van hun sociale gedrag of bekende, afgeleide of voorspelde persoonlijke of persoonlijkheidskenmerken, waarbij de sociale score een of beide van de volgende gevolgen heeft:
i)
de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen in een sociale context die geen verband houdt met de context waarin de data oorspronkelijk werden gegenereerd of verzameld;
ii)
de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen die ongerechtvaardigd of onevenredig met hun sociale gedrag of de ernst hiervan is;
```

### eu-ai-act-regulation-2024-1689 p-1cfbacdaedf6038df26a7167 (cited by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
d)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van een AI-systeem voor risicobeoordelingen van natuurlijke personen om het risico dat een natuurlijke persoon een strafbaar feit pleegt te beoordelen of te voorspellen, uitsluitend op basis van de profilering van een natuurlijke persoon of op basis van de beoordeling van diens persoonlijkheidseigenschappen en -kenmerken; dit verbod geldt niet voor AI-systemen die worden gebruikt ter ondersteuning van de menselijke beoordeling van de betrokkenheid van een persoon bij een criminele activiteit, die reeds op rechtstreeks met de criminele activiteit verband houdende objectieve en verifieerbare feiten is gebaseerd;
e)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen die databanken voor gezichtsherkenning aanleggen of aanvullen door ongerichte scraping van gezichtsafbeeldingen van internet of CCTV-beelden;
f)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen om emoties van een natuurlijke persoon op de werkplek en in het onderwijs uit af te leiden, behalve wanneer het gebruik van het AI-systeem is bedoeld om uit medische of veiligheidsoverwegingen te worden ingevoerd of in de handel te worden gebracht;
g)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van systemen voor biometrische categorisering die natuurlijke personen individueel in categorieën indelen op basis van biometrische gegevens om hun ras, politieke opvattingen, lidmaatschap van een vakbond, religieuze of levensbeschouwelijke overtuigingen, seksleven of seksuele gerichtheid af te leiden; dit verbod geldt niet voor het labelen of filteren van rechtmatig verkregen biometrische datasets, zoals afbeeldingen, op basis van biometrische gegevens of categorisering van biometrische gegevens op het gebied van rechtshandhaving;
h)
het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, tenzij en voor zover een dergelijk gebruik strikt noodzakelijk is voor een van de volgende doelstellingen:
i)
het gericht zoeken naar specifieke slachtoffers van ontvoering, mensenhandel of seksuele uitbuiting van mensen, alsook het zoeken naar vermiste personen;
ii)
het voorkomen van een specifieke, aanzienlijke en imminente dreiging voor het leven of de fysieke veiligheid van natuurlijke personen of een reële en actuele of reële en voorspelbare dreiging van een terroristische aanslag;
iii)
de lokalisatie of identificatie van een persoon die ervan wordt verdacht een strafbaar feit te hebben gepleegd, ten behoeve van een strafrechtelijk onderzoek of vervolging of tenuitvoerlegging van een straf voor in bijlage II genoemde strafbare feiten waarop in de betrokken lidstaat een vrijheidsstraf of een tot vrijheidsbeneming strekkende maatregel staat met een maximumduur van ten minste vier jaar.
Punt h) van de eerste alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 voor de verwerking van biometrische gegevens voor andere doeleinden dan rechtshandhaving.
▼M1
1 bis.
Voor de toepassing van lid 1, eerste alinea, punten b bis) en b ter), is:
```

### eu-ai-act-regulation-2024-1689 p-76f0f39f5e9b62b0e4050c27 (context by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
a)
het in lid 1, eerste alinea, punt b bis) of b ter), bedoelde in de handel brengen of in gebruik stellen van een AI-systeem dat het materiaal of de voorstelling genereert of manipuleert, alleen verboden indien:
i)
die generatie of manipulatie het beoogde doel van het AI-systeem is; of
ii)
het ontwerp, de training, de architectuur, de capaciteiten of de gebruikersgerichte functionaliteiten van het systeem maken dat het genereren of manipuleren een redelijkerwijs te voorzien en reproduceerbaar resultaat oplevert, zonder dat daarvoor aanzienlijke technische wijzigingen nodig zijn, en het systeem niet beschikt over redelijke en adequate technische veiligheidsmaatregelen en andere waarborgen om het genereren of manipuleren op betrouwbare wijze te voorkomen, rekening houdend met redelijkerwijs te voorzien misbruik, en om waargenomen of gemeld misbruik te corrigeren;
b)
het in lid 1, eerste alinea, punten b bis) en b ter, bedoelde gebruik van een AI-systeem dat het materiaal of de voorstelling genereert of manipuleert, alleen verboden wanneer de gebruiksverantwoordelijke het systeem gebruikt voor het genereren of manipuleren van dergelijk materiaal of een dergelijke voorstelling.
1 ter.
Voor de toepassing van lid 1, eerste alinea, punt b bis), vormt een AI-systeem dat materiaal zodanig manipuleert dat de blootstelling aan afgebeelde intieme delen niet toeneemt of dat de aard van afgebeelde seksueel expliciete gedragingen niet wordt gewijzigd, geen manipulatie.
▼B
2.
Het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving voor de in lid 1, eerste alinea, punt h), bedoelde doelstellingen wordt ingezet voor de in dat punt bedoelde doeleinden, uitsluitend om de identiteit van de specifiek beoogde persoon te bevestigen en daarbij wordt rekening gehouden met het volgende:
a)
de aard van de situatie die aanleiding geeft tot het mogelijke gebruik van het systeem, met inbegrip van de ernst, waarschijnlijkheid en omvang van de schade die zonder het gebruik van het systeem zou worden veroorzaakt;
b)
de gevolgen van het gebruik van het systeem voor de rechten en vrijheden van alle betrokken personen, en met name de ernst, waarschijnlijkheid en omvang van deze gevolgen.
Daarnaast moet het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving voor de in lid 1, eerste alinea, punt h), genoemde doelstellingen in overeenstemming zijn met noodzakelijke en evenredige waarborgen en voorwaarden in verband met het gebruik in overeenstemming met het nationale recht dat het gebruik ervan toelaat, en met name ten aanzien van de beperking in de tijd en de geografische en persoonlijke beperkingen. Het gebruik van het systeem voor biometrische identificatie op afstand in real time in openbare ruimten wordt alleen toegestaan indien de rechtshandhavingsinstantie een in artikel 27 voorziene effectbeoordeling op het gebied van de grondrechten heeft uitgevoerd en het systeem volgens artikel 49 in de EU-databank heeft geregistreerd. In naar behoren gemotiveerde spoedeisende gevallen kan echter met het gebruik van dergelijke systemen worden begonnen zonder de systemen in de EU-databank te registreren, op voorwaarde dat die registratie zonder onnodige vertraging wordt voltooid.
3.
Voor de toepassing van lid 1, eerste alinea, punt h), en lid 2, wordt elk gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving afhankelijk gesteld van een voorafgaande toestemming die wordt verleend door een gerechtelijke instantie of een onafhankelijke administratieve instantie, waarvan het besluit bindend is, van de lidstaat waarin het gebruik moet plaatsvinden en die wordt gegeven op verzoek en in overeenstemming met de gedetailleerde regels van het nationale recht als bedoeld in lid 5. In een naar behoren gemotiveerde spoedeisende situatie kan echter zonder toestemming met het gebruik van een dergelijk systeem worden begonnen, op voorwaarde dat een dergelijke toestemming zonder onnodige vertraging en ten minste binnen 24 uur wordt aangevraagd. Bij weigering van die toestemming wordt het gebruik onmiddellijk gestaakt en worden alle gegevens, resultaten en outputs van dat gebruik onmiddellijk verwijderd en gewist.
```

