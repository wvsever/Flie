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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 0637158d7b2c83cfe7be5f9dd87273089224b170"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 0637158d7b2c83cfe7be5f9dd87273089224b170"
 }
]
```

## lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5

- inputSha256: `2ac17ef9ee706b3645bc082bce31acb66e351e8fc8af865d78d11bd33bb4e309`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (cited), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-d09b8586d756ea2887470eff (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5","kind":"obligation","title":"AI Act Annex IV point 1: technical documentation system identity","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e3","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e4","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e5","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e6","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e7","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e8","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e9","passageId":"p-1c95c6f70291caf1e55973c9","quote":"Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e10","passageId":"p-1c95c6f70291caf1e55973c9","quote":"Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier."},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e11","passageId":"p-5c22ea4e81264bdd1b658ec2","quote":"De technische documentatie als bedoeld in artikel 11, lid 1, bevat ten minste de volgende informatie, zoals van toepassing op het betreffende AI-systeem:"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e12","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e13","passageId":"p-4c42de263b20eef7e80a0c15","quote":"21. Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e14","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:\na)\nzorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"sourceId":"eu-ai-act-regulation-2024-1689","id":"e15","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"}],"actor":{"text":"Provider of a high-risk AI system preparing the technical documentation under Article 11(1).","evidenceIds":["e1","e2","e8","e14"]},"action":{"text":"Include intended purpose, provider name, system version and relationship to earlier versions, software or firmware versions and applicable update requirements.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The AI system is a high-risk AI system; the technical documentation is drawn up before the system is placed on the market or put into service and is kept up to date (Article 11(1)).","evidenceIds":["e8"]},{"text":"Not for AI systems classified as high-risk under Article 6(1) that relate to products covered by the Union harmonisation legislation listed in Annex I, Section B: to those systems only Article 6(1), Article 60a and Articles 102 to 112 apply (Article 2(2)), so Article 11 and Annex IV do not. Annex I, Section B, point 21, lists Regulation (EU) 2023/1230 on machinery. The record therefore covers high-risk AI systems under Article 6(2) and Annex III and Article 6(1) systems related to Annex I, Section A legislation.","evidenceIds":["e12","e13"]},{"text":"The Annex IV elements are required as applicable to the AI system concerned (Annex IV, introductory wording).","evidenceIds":["e11"]},{"text":"For a high-risk AI system (other than the Article 111(1) large-scale IT system components) placed on the market or put into service before the Article 113 application date for Chapter III, the Regulation applies to its operators only if the system undergoes significant changes in its design from that date (Article 111(2)).","evidenceIds":["e6"]}],"exceptions":[{"text":"SMEs, including start-ups, and small mid-cap enterprises may provide the Annex IV elements in a simplified manner; if they choose to do so they use the simplified technical documentation form referred to in Article 11(1).","evidenceIds":["e9","e10"]},{"evidenceIds":["e15"],"text":"For high-risk AI systems under Article 6(1), Article 2(13) allows the application of Articles 9 to 15 (including Article 11) to be limited where the Annex I, Section A legislation sets equivalent or higher protection and the overall level of protection is not affected; the Commission adopts delegated acts specifying the scope by 2 August 2027. No such delegated act is archived; whether and how Article 11 or Annex IV is limited for a given system is unknown."}],"timing":[{"text":"Chapter III, Sections 1 to 3 (Article 11 and Annex IV are in Section 2) apply from 2 December 2027 for AI systems classified as high-risk under Article 6(2) and Annex III (Article 113, third paragraph, point (c)(i), as replaced by Regulation (EU) 2026/1744).","evidenceIds":["e3","e4"]},{"text":"They apply from 2 August 2028 for AI systems classified as high-risk under Article 6(1) and Annex I (Article 113, third paragraph, point (c)(ii)); for this obligation that concerns only systems related to Annex I, Section A legislation, because Article 2(2) excludes Annex I, Section B systems from Article 11.","evidenceIds":["e3","e5","e12"]},{"text":"Providers and deployers of high-risk AI systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 in any case (Article 111(2), second sentence).","evidenceIds":["e7"]}],"limitations":["Partial Annex IV documentation requirements; read complete Annex IV and Article 11.","Archived consolidated text 02024R1689 (NL, 27.07.2026), which incorporates Regulation (EU) 2026/1744 (M1) and states that it is not legally binding; the Official Journal texts were not read separately. Empty arrays are not proof of absence. No executable rule.","Article 11(2) (a single technical document for a high-risk AI system related to a product covered by the Union harmonisation legislation in Annex I, Section A) is not stated as a claim here.","LR5 improvement 2026-12-26: application dates of Article 113, third paragraph, point (c), the Article 111(2) rules for high-risk systems already on the market and for public-authority systems, the high-risk and \"as applicable\" conditions and the simplified SME/small mid-cap form of Article 11(1) added; actor limited to providers of high-risk AI systems."]}
```

## lk-24d89a52-88a2-406f-ab59-2d93e33fc126

- inputSha256: `9ed6f87eff15303cb49590da90f33cf8e6cc00070fa39ad4ea64d3f19a44e6e8`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24d89a52-88a2-406f-ab59-2d93e33fc126","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 11(7), first and second sentences: the manufacturer ensures that partly completed machinery is accompanied by the Annex XI assembly instructions, which may be provided in digital format","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Ensure that the partly completed machinery is accompanied by the assembly instructions set out in Annex XI. The manufacturer may provide the assembly instructions in digital format.","evidenceIds":["e1","e2"]},"limitations":["Article 11(7), first and second sentences, only. The other rules of Article 11(7) are in lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9. The content requirements of Annex XI are not stated here.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text 02023R1230, NL, 27.07.2026, which states that it is not legally binding; the Official Journal text was not read separately). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f8a5daea-330a-4301-839b-06503ff3697c","evidenceIds":["e1","e2"],"note":"Atomic successor: base duty of Article 11(7), first and second sentences."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 11(7), first and second sentences) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows Article 11 as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567

- inputSha256: `3ceb420b5ec6363021a9284bf7e65719653175ac8a22eb15ffa8dc589546444e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (cited), eu-machinery-regulation-2023-1230/p-407b990c209ca3cb527e7000 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 11(7): if the person incorporating the partly completed machinery into machinery so requests at the time of purchase, the manufacturer supplies the assembly instructions on paper free of charge within one month","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e3"]},"action":{"text":"Supply the assembly instructions on paper, free of charge, within one month.","evidenceIds":["e3"]},"conditions":[{"text":"The person incorporating the partly completed machinery into machinery requests the paper assembly instructions at the time of purchase.","evidenceIds":["e3"]},{"text":"The sentence follows the duties for assembly instructions provided in digital format, which Article 11(7) permits, and is introduced by 'echter' (however); the archived text does not otherwise state its scope.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 11(7), sentence after point (c), only. The other rules of Article 11(7) are in lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9. The one-month period is stated without a starting point in the archived text; its start is unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text 02023R1230, NL, 27.07.2026, which states that it is not legally binding; the Official Journal text was not read separately). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f8a5daea-330a-4301-839b-06503ff3697c","evidenceIds":["e3"],"note":"Atomic successor: paper copy on request at purchase."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 11(7), sentence after point (c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows Article 11 as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9

- inputSha256: `e31f712dcfb32fff02d89a029c2b3963f84247fde6059777e15129911662912f`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (cited), eu-machinery-regulation-2023-1230/p-407b990c209ca3cb527e7000 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 11(7), last sentence: the assembly instructions of partly completed machinery are drawn up in a language easily understood by the person incorporating it into machinery, as determined by the Member State concerned, and are clear, understandable and legible","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Draw up the assembly instructions in a language which can be easily understood by the person incorporating the partly completed machinery into machinery, as determined by the Member State concerned, and make them clear, understandable and legible.","evidenceIds":["e1"]},"limitations":["Article 11(7), last sentence, only. The other rules of Article 11(7) are in lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567. The language determined by Belgium is not recorded here and remains unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text 02023R1230, NL, 27.07.2026, which states that it is not legally binding; the Official Journal text was not read separately). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f8a5daea-330a-4301-839b-06503ff3697c","evidenceIds":["e1"],"note":"Atomic successor: language, clarity and legibility rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 11(7), last sentence) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows Article 11 as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019

- inputSha256: `c3ade82a1fb46ab60e6baeba6c03f553dff1db7a2b29634faa595f798a639047`
- dependencyDigests: `{"lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a": "46c50f6266974235772966f831a3999bc5f84e2cbd4c66336f9c8f8a9f7f6033"}`
- passages: eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (context), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (cited), eu-clp-regulation-1272-2008/p-b859f2b7816a2246894d8802 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019","kind":"exception","title":"CLP Annex II 2.8: EUH208 may be left off the label for the substance concerned when the mixture is labelled under point 2.4 or 2.5","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:"}],"actor":{"text":"Supplier responsible for mixture labels.","evidenceIds":["e1"]},"action":{"text":"May leave statement EUH208 off the label for the substance concerned when the mixture is labelled under point 2.4 or point 2.5 of Annex II; a permission, not a duty.","evidenceIds":["e1"]},"limitations":["Not a general omission of sensitiser warnings: it qualifies only the EUH208 statement of point 2.8, first paragraph (e2), for the substance concerned, and only when the mixture is labelled under point 2.4 or 2.5.","The EUH208 duty that this permission qualifies, and its other exceptions, are stated in lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a","evidenceIds":["e1","e2"],"note":"The last paragraph of Annex II, point 2.8, lets EUH208 be left off for the substance concerned where the mixture is labelled under point 2.4 or 2.5; it qualifies the EUH208 label duty of the first paragraph of point 2.8, stated in the target."}]}
```

## lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027

- inputSha256: `a48cc1c0e018e39c47eacb3dab8d52b0e119879677abbdead0a18a8cd8a9bdfe`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7087a1f822f460abb6f42631 (context), eu-clp-regulation-1272-2008/p-a0b3355eee7dfeec6b5a7846 (cited), eu-clp-regulation-1272-2008/p-b61c16bc80b24b5b2bcc4854 (context), eu-clp-regulation-1272-2008/p-0ed5aebb58b9c497af03b6fc (context), eu-clp-regulation-1272-2008/p-6bc7e291cf9ca9767e659e84 (cited), eu-clp-regulation-1272-2008/p-6ddde2d322ae7d5e9a70d0ff (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (context), eu-clp-regulation-1272-2008/p-3511dbd00ad5bf8f8be37f67 (cited), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (cited), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027","kind":"reference","title":"CLP Annex IV: P314 response statement for STOT RE categories 1 and 2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0b3355eee7dfeec6b5a7846","quote":"Bij onwel voelen een arts raadplegen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0b3355eee7dfeec6b5a7846","quote":"P314 | Bij onwel voelen een arts raadplegen. | Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6bc7e291cf9ca9767e659e84","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6bc7e291cf9ca9767e659e84","quote":"Voorzorgsmaatregelen i.v.m. reactie | P314 | P314"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"1.5.2.1.1. De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"15) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2, indien de stof of het mengsel niet aan het publiek wordt aangeboden;"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;"},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e20","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."}],"actor":{"text":"Supplier who labels a substance or mixture classified as hazardous before placing it on the market (CLP art. 4(4)).","evidenceIds":["e5"]},"action":{"text":"Include P314 \"Bij onwel voelen een arts raadplegen.\" among the applicable precautionary statements on the label, chosen per Annex IV, Part 1, table 6.3 and Annex I, table 3.9.5 (CLP art. 22(1) and (3)).","evidenceIds":["e1","e2","e4","e6","e7"]},"conditions":[{"text":"The substance or mixture is classified for specific target organ toxicity after repeated exposure (Annex I, section 3.9), category 1 or 2.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A precautionary statement that is clearly superfluous or clearly unnecessary for the substance, mixture or packaging concerned is not put on the label (CLP art. 28(1)).","evidenceIds":["e8"]},{"text":"The label carries no more than six precautionary statements unless more are needed to show the nature and severity of the hazards (CLP art. 28(3)).","evidenceIds":["e9"]},{"text":"Packaging of at most 125 ml, as part of the limited labelling that art. 29(2) allows when not all information can be given on the label as art. 29(1) states: for a substance or mixture classified for specific target organ toxicity after repeated exposure, category 2, that is not supplied to the general public, the art. 17 requirements on the hazard statements and precautionary statements linked to that category, and so P314, need not be met (Annex I, point 1.5.2.1.1(a) and (b)(15)). Category 1 is not listed there.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Inner packaging of at most 10 ml, under the same art. 29(2): the label elements of art. 17, and so P314, need not be on the inner packaging where the substance or mixture is placed on the market for supply to a distributor or downstream user for scientific research and development or quality-control analysis and the inner packaging sits in an outer packaging that meets art. 17 (Annex I, point 1.5.2.4.1(a)). Cases (b) and (c) of that point do not cover a product classified for specific target organ toxicity after repeated exposure, which point (b)(iii) lists for all categories. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (point 1.5.2.4.2). Point 1.5.2.4 does not apply to substances or mixtures under Regulations (EC) No 1107/2009 or (EU) No 528/2012 (point 1.5.2.5).","evidenceIds":["e10","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"Substances and mixtures labelled under art. 29 and Annex I, point 1.5.2.4.1, as they applied on 9 December 2024, and placed on the market before 1 July 2026, need not be labelled under the text as amended by Regulation (EU) 2024/2865 until 1 July 2028 (art. 61(7)).","evidenceIds":["e20"]}],"limitations":["Not a diagnosis or substitute for emergency medical advice.","The labelling duty rests on the supplier. For a company that only uses labelled products, P314 is label wording to recognise and record from supplier labels and safety data sheets; this record states no duty for that company.","Label wording may deviate slightly from the Annex IV text (for example spelling variants or synonyms) where this aids communication and does not weaken the safety advice (Annex IV introduction).","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e9d96173-cb8b-4940-aab2-874164cdfbfb

- inputSha256: `a557f1544df9489016db6e2bd187ee3481a419e96dc88e6781795472fdf6c2e6`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (cited), eu-machinery-regulation-2023-1230/p-407b990c209ca3cb527e7000 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9d96173-cb8b-4940-aab2-874164cdfbfb","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 11(7), points (a) to (c): where the assembly instructions of partly completed machinery are provided in digital format, the manufacturer indicates how to access them, makes them printable, downloadable and storable, and keeps them online for at least ten years","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e2"]},"action":{"text":"(a) Indicate on the partly completed machinery or, where that is not possible, on its packaging or in an accompanying document how the digital assembly instructions can be accessed; (b) make them available in a format that enables the person incorporating the partly completed machinery into machinery to print, download and save the assembly instructions on an electronic device so that they can be consulted at any time, in particular during a failure of the partly completed machinery, also where the assembly instructions are integrated in its software; (c) make the assembly instructions accessible online for at least ten years after the partly completed machinery is placed on the market.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies where the manufacturer provides the assembly instructions in digital format, which Article 11(7), second sentence, permits.","evidenceIds":["e1","e2"]}],"limitations":["Article 11(7), points (a) to (c), only. The other rules of Article 11(7) are in lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9. Point (b) of the Dutch text names the \"gebruiksaanwijzing\" (instructions for use) as what is made available, while the rest of the point refers to the assembly instructions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text 02023R1230, NL, 27.07.2026, which states that it is not legally binding; the Official Journal text was not read separately). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f8a5daea-330a-4301-839b-06503ff3697c","evidenceIds":["e2","e3","e4","e5"],"note":"Atomic successor: duties of the digital-format route, Article 11(7) points (a) to (c)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 11(7), points (a) to (c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows Article 11 as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100

- inputSha256: `aebf3b3128341780e288b3c80083186e9a54bc365a10ed3c66efb7d32d020ff7`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 1(b), (d) and (e): the technical documentation of a high-risk AI system describes its interaction with outside hardware and software, the forms in which it is placed on the market or put into service, and the hardware it runs on (applies from 2 December 2027 to Annex III systems or from 2 August 2028 to art. 6(1) systems under Annex I Section A; not to art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen."}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e4"]},"action":{"text":"Document applicable external hardware/software interactions, forms of market placement or putting into service, and execution hardware.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e4"]},{"text":"For a high-risk system related to a product covered by the Union harmonisation legislation in Annex I Section A, one single technical document is drawn up that holds the information of art. 11(1) and the information that legislation requires (art. 11(2)).","evidenceIds":["e13"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e5"]},{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 11 and Annex IV. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e9","e10","e11"]},{"text":"For systems that are high-risk under art. 6(1), the requirements of arts. 9 to 15, art. 11 included, may be limited where and in so far as the Annex I Section A legislation sets requirements with an equivalent or higher level of protection and the limitation does not affect the general level of protection; the Commission specifies this in delegated acts (art. 2(13)). No such delegated act is archived, so whether art. 11 is limited for a given system is unknown.","evidenceIds":["e12"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e6","e9"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e7"]}],"limitations":["Read Article 11 and full Annex IV; not a blanket documentation duty for all software.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e8","e6","e9"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 11 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101

- inputSha256: `d206f06164f4d994cd5a80eea9131f6bcb182b8ed89f0d1642495596dff9a9c6`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 1(g) and (h): the technical documentation of a high-risk AI system holds a basic description of the user interface and the instructions for use for the deployer (applies from 2 December 2027 to Annex III systems or from 2 August 2028 to art. 6(1) systems under Annex I Section A; not to art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen."}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e3"]},"action":{"text":"Include the specified interface description and applicable instructions for the deployer.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e3"]},{"text":"For a high-risk system related to a product covered by the Union harmonisation legislation in Annex I Section A, one single technical document is drawn up that holds the information of art. 11(1) and the information that legislation requires (art. 11(2)).","evidenceIds":["e12"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e4"]},{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 11 and Annex IV. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e8","e9","e10"]},{"text":"For systems that are high-risk under art. 6(1), the requirements of arts. 9 to 15, art. 11 included, may be limited where and in so far as the Annex I Section A legislation sets requirements with an equivalent or higher level of protection and the limitation does not affect the general level of protection; the Commission specifies this in delegated acts (art. 2(13)). No such delegated act is archived, so whether art. 11 is limited for a given system is unknown.","evidenceIds":["e11"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e5","e8"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e6"]}],"limitations":["Read Article 11 and Annex IV scope; distinguish documentation from delivery of instructions under other provisions.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e7","e5","e8"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 11 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102

- inputSha256: `2358b24b33239f0e024c766ec85a46c19572192512f88708f5854b05f2cfe27b`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 2(a): the technical documentation of a high-risk AI system describes the methods and steps of its development, including the use of pre-trained systems or tools of third parties (applies from 2 December 2027 to Annex III systems or from 2 August 2028 to art. 6(1) systems under Annex I Section A; not to art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen."}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e2"]},"action":{"text":"Document development methods and steps, including relevant use, integration or adaptation of third-party pretrained systems or tools.","evidenceIds":["e1"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e2"]},{"text":"For a high-risk system related to a product covered by the Union harmonisation legislation in Annex I Section A, one single technical document is drawn up that holds the information of art. 11(1) and the information that legislation requires (art. 11(2)).","evidenceIds":["e11"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e3"]},{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 11 and Annex IV. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e7","e8","e9"]},{"text":"For systems that are high-risk under art. 6(1), the requirements of arts. 9 to 15, art. 11 included, may be limited where and in so far as the Annex I Section A legislation sets requirements with an equivalent or higher level of protection and the limitation does not affect the general level of protection; the Commission specifies this in delegated acts (art. 2(13)). No such delegated act is archived, so whether art. 11 is limited for a given system is unknown.","evidenceIds":["e10"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e4","e7"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e5"]}],"limitations":["Read complete Annex IV point 2 and applicability; not a claim that every tool requires third-party disclosure.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e6","e4","e7"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 11 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f8a5daea-330a-4301-839b-06503ff3697c

- inputSha256: `c51cd860235cf049945de86dc7cf04d3e235fc59dc8725922fef54bd88464d2b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (cited), eu-machinery-regulation-2023-1230/p-407b990c209ca3cb527e7000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8a5daea-330a-4301-839b-06503ff3697c","kind":"obligation","title":"Partly completed machinery assembly instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat."},{"sourceId":"eu-machinery-regulation-2023-1230","id":"e3","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"sourceId":"eu-machinery-regulation-2023-1230","id":"e4","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;"},{"sourceId":"eu-machinery-regulation-2023-1230","id":"e5","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;"},{"sourceId":"eu-machinery-regulation-2023-1230","id":"e6","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht."},{"sourceId":"eu-machinery-regulation-2023-1230","id":"e7","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1","e2"]},"action":{"text":"Supply the Annex XI assembly instructions with the partly completed machinery; a digital format is permitted subject to the conditions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the instructions are supplied in digital format, the manufacturer indicates on the partly completed machinery or, where that is not possible, on its packaging or in an accompanying document how the digital assembly instructions can be accessed (Article 11(7)(a)).","evidenceIds":["e3","e4"]},{"text":"If supplied in digital format, they are made available in a format that allows the person incorporating the partly completed machinery into machinery to print, download and save them on an electronic device so they can be consulted at all times, in particular during a breakdown, also where they are embedded in the software (Article 11(7)(b)).","evidenceIds":["e3","e5"]},{"text":"If supplied in digital format, they are kept accessible online for at least ten years after the partly completed machinery is placed on the market (Article 11(7)(c)).","evidenceIds":["e3","e6"]},{"text":"Where the person incorporating the partly completed machinery into machinery so requests at the time of purchase, the manufacturer supplies the assembly instructions on paper free of charge within one month.","evidenceIds":["e7"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Article 11(7), last subparagraph, separately requires the assembly instructions to be in a language easily understood by the person incorporating the partly completed machinery into machinery, as determined by the Member State concerned, and to be clear, understandable and legible; that requirement is not stated as a claim here. Point (b) of the Dutch text names the \"gebruiksaanwijzing\" (instructions for use) as what is made available, while the rest of the point refers to the assembly instructions.","LR5 improvement 2026-12-26: the Article 11(7) conditions for digital assembly instructions (points (a) to (c)) and the free paper copy on request at the time of purchase added.","Split by rule: Article 11(7) sets four rules with their own triggers: the base duty to supply the Annex XI assembly instructions, which may be digital (lk-24d89a52-88a2-406f-ab59-2d93e33fc126), the digital-format duties (a) to (c) (lk-e9d96173-cb8b-4940-aab2-874164cdfbfb), paper assembly instructions on request at purchase (lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567) and the language, clarity and legibility rule (lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9). The original text is kept for history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: Article 11(7) of Regulation (EU) 2023/1230 sets independently amendable rules with their own triggers (base supply duty with the digital-format permission, digital-format duties (a) to (c), paper on request at purchase, language). Original meaning and history are kept.","successorIds":["lk-24d89a52-88a2-406f-ab59-2d93e33fc126","lk-e9d96173-cb8b-4940-aab2-874164cdfbfb","lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567","lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-5c22ea4e81264bdd1b658ec2 (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
a)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt als leugendetector of soortgelijke hulpmiddelen;
b)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om risico’s te beoordelen, waaronder een veiligheidsrisico, een risico op illegale migratie of een gezondheidsrisico, uitgaat van een natuurlijke persoon die voornemens is het grondgebied van een lidstaat te betreden of dat heeft gedaan;
c)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om bevoegde overheidsinstanties bij te staan bij de behandeling van aanvragen voor asiel, visa of verblijfsvergunningen en bij de behandeling van aanverwante klachten in verband met het al dan niet in aanmerking komen van de natuurlijke personen die een aanvraag voor een status indienen, met inbegrip van hieraan gerelateerde beoordelingen van de betrouwbaarheid van bewijsmateriaal;
d)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties, of door instellingen, organen of instanties van de Unie, te worden gebruikt in het kader van migratie-, asiel- of grenstoezichtsbeheer, met het oog op het opsporen, herkennen of identificeren van natuurlijke personen, met uitzondering van de verificatie van reisdocumenten.
8.
Rechtsbedeling en democratische processen:
a)
AI-systemen die bedoeld zijn om door of namens een gerechtelijke instantie te worden gebruikt om een gerechtelijke instantie te ondersteunen bij het onderzoeken en uitleggen van feiten of de wet en bij de toepassing van het recht op een concrete reeks feiten of om te worden gebruikt op soortgelijke wijze in het kader van alternatieve geschillenbeslechting;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beïnvloeden van de uitslag van een verkiezing of referendum of van het stemgedrag van natuurlijke personen bij de uitoefening van hun stemrecht bij verkiezingen of referenda. Dit geldt niet voor AI-systemen aan de output waarvan natuurlijke personen niet rechtstreeks worden blootgesteld, zoals instrumenten die worden gebruikt om politieke campagnes te organiseren, te optimaliseren of te structureren vanuit administratief of logistiek oogpunt.
BIJLAGE IV
Technische documentatie als bedoeld in artikel 11, lid 1
De technische documentatie als bedoeld in artikel 11, lid 1, bevat ten minste de volgende informatie, zoals van toepassing op het betreffende AI-systeem:
1.
Een algemene beschrijving van het AI-systeem, met daarin:
a)
```

### eu-ai-act-regulation-2024-1689 p-3f0e0d41ab3f9df350ba1d6f (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;
b)
hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;
c)
de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;
d)
de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;
e)
de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;
f)
indien het AI-systeem een component vormt van producten, foto’s of illustraties: de externe kenmerken, markeringen en interne lay-out van die producten;
g)
een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;
h)
gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing.
2.
Een gedetailleerde beschrijving van de elementen van het AI-systeem en van het proces voor de ontwikkeling ervan, waaronder:
a)
de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;
b)
```

### eu-ai-act-regulation-2024-1689 p-6f6e358da9727b6542d06099 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
de ontwerpspecificaties van het systeem, met name de algemene logica van het AI-systeem en van de algoritmen; de belangrijkste ontwerpkeuzen, waaronder de motivering en de gedane aannamen, ook met betrekking tot personen of groepen personen ten aanzien van wie het systeem bedoeld is om te worden gebruikt; de belangrijkste classificatiekeuzen; voor welke optimalisatie het systeem is ontworpen en de relevantie van de verschillende parameters; de beschrijving van de verwachte output en outputkwaliteit van het systeem; de beslissingen ten aanzien van eventuele afwegingen met betrekking tot technische oplossingen die zijn vastgesteld om te voldoen aan de eisen van hoofdstuk III, afdeling 2;
c)
de beschrijving van de systeemarchitectuur met een toelichting bij hoe softwarecomponenten op elkaar voortbouwen of elkaar informatie aanleveren en hoe de integratie in de algemene verwerking plaatsvindt; de rekenhulpmiddelen die zijn gebruikt voor het ontwikkelen, trainen, testen en valideren van het AI-systeem;
d)
indien relevant, de datavereisten voor de informatiebladen waarop de trainingsmethoden en -technieken zijn beschreven en de gebruikte reeksen trainingsdata, met inbegrip van een algemene beschrijving van deze datasets en informatie over de herkomst, reikwijdte en belangrijkste kenmerken ervan; hoe de data zijn verkregen en geselecteerd; labelingprocedures (bv. voor gecontroleerd leren), methoden voor dataopschoning (bv. opsporing van uitschieters);
e)
een beoordeling van de in overeenstemming met artikel 14 benodigde maatregelen op het gebied van menselijk toezicht, waaronder een beoordeling van de benodigde technische maatregelen voor de vereenvoudiging van de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken, in overeenstemming met artikel 13, lid 3, punt d);
f)
indien van toepassing, een gedetailleerde beschrijving van vooraf bepaalde wijzigingen in het AI-systeem en de prestaties ervan, samen met alle relevante informatie die verband houdt met de technische oplossingen die zijn ingevoerd om de voortdurende naleving door het AI-systeem van de relevante eisen van hoofdstuk III, afdeling 2, te waarborgen;
g)
de gebruikte validatie- en testprocedures, waaronder informatie over de gebruikte validatie- en testdata en de belangrijkste kenmerken ervan; de statistieken die worden gebruikt voor het meten van de nauwkeurigheid, robuustheid, en naleving van andere relevante eisen van hoofdstuk III, afdeling 2, evenals mogelijk discriminerende gevolgen; logbestanden over en alle verslagen van tests die zijn gedateerd en ondertekend door de verantwoordelijken, waaronder met betrekking tot vooraf vastgestelde wijzigingen als bedoeld in punt f);
h)
gehanteerde cyberbeveiligingsmaatregelen.
3.
Gedetailleerde informatie over de monitoring, werking en controle van het AI-systeem, meer bepaald met betrekking tot: de mogelijkheden en beperkingen op het gebied van de prestaties van het systeem, waaronder de verschillende maten van nauwkeurigheid voor specifieke personen of groepen personen waarvoor het systeem bedoeld is om te worden gebruikt en het totale verwachte nauwkeurigheidsniveau in verhouding tot het beoogde doel; de voorzienbare onbedoelde resultaten en risicobronnen voor de gezondheid en veiligheid, de grondrechten en discriminatie gelet op het beoogde doel van het AI-systeem; de in overeenstemming met artikel 14 benodigde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken te vergemakkelijken; specificaties over inputdata, indien van toepassing.
4.
Een beschrijving van de geschiktheid van de prestatiestatistieken voor het specifieke AI-systeem.
5.
Een gedetailleerde beschrijving van het systeem voor risicobeheer overeenkomstig artikel 9.
6.
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-6c983c5fcebdc0481d942c94 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 12
Registratie
1.
AI-systemen met een hoog risico zijn dusdanig technisch vormgegeven dat gebeurtenissen gedurende de levenscyclus van het systeem automatisch worden geregistreerd („logs”).
2.
Teneinde ervoor te zorgen dat de werking van het AI-systeem met een hoog risico een niveau van traceerbaarheid heeft dat passend is voor het beoogde doel van het systeem, maken loggingfuncties het mogelijk om gebeurtenissen te registreren die relevant zijn ter:
a)
identificatie van situaties die ertoe kunnen leiden dat het AI-systeem met een hoog risico een risico vormt in de zin van artikel 79, lid 1, of dat er een substantiële wijziging optreedt;
b)
facilitering van de in artikel 72 bedoelde monitoring na het in de handel brengen, en
c)
monitoring van de werking van in artikel 26, lid 5, bedoelde AI-systemen met een hoog risico.
3.
Voor AI-systemen met een hoog risico als bedoeld in punt 1, a), van bijlage III voorzien de loggingcapaciteiten ten minste in:
a)
de registratie van de duur van elk gebruik van het systeem (begindatum en -tijd en einddatum en -tijd van elk gebruik);
b)
de referentiedatabank aan de hand waarvan de inputdata zijn gecontroleerd door het systeem;
c)
de inputdata ten aanzien waarvan de zoekopdracht een match heeft opgeleverd;
```

### eu-ai-act-regulation-2024-1689 p-d09b8586d756ea2887470eff (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

```text
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beoordelen van de kredietwaardigheid van natuurlijke personen of voor het vaststellen van hun kredietscore, met uitzondering van AI-systemen die gebruikt worden om financiële fraude op te sporen;
c)
AI-systemen die bedoeld zijn om te worden gebruikt voor risicobeoordeling en prijsstelling met betrekking tot natuurlijke personen in het geval van levens- en ziektekostenverzekeringen;
d)
AI-systemen die bedoeld zijn om noodoproepen van natuurlijke personen te evalueren en te classificeren of om te worden gebruikt voor het inzetten of het bepalen van prioriteiten voor de inzet van hulpdiensten, onder meer van politie, brandweer en ambulance, alsook van systemen voor de triage van patiënten die dringend medische zorg behoeven.
6.
Rechtshandhaving, voor zover het gebruik ervan is toegestaan op grond van het toepasselijke Unierecht of nationale recht:
a)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties, of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties of namens hen, te worden gebruikt om het risico te beoordelen dat een natuurlijke persoon het slachtoffer wordt van strafbare feiten;
b)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt als leugendetector of soortgelijke instrumenten;
c)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt om de betrouwbaarheid van bewijsmateriaal tijdens het onderzoek naar of de vervolging van strafbare feiten te beoordelen;
d)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt om te beoordelen hoe groot het risico is dat een natuurlijke persoon (opnieuw) een strafbaar feit zal plegen, niet uitsluitend op basis van profilering van natuurlijke personen als bedoeld in artikel 3, punt 4, van Richtlijn (EU) 2016/680, of om persoonlijkheidskenmerken en eigenschappen of eerder crimineel gedrag van natuurlijke personen of groepen te beoordelen;
e)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen en instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt om natuurlijke personen te profileren als bedoeld in artikel 3, punt 4, van Richtlijn (EU) 2016/680, tijdens het opsporen, onderzoeken of vervolgen van strafbare feiten.
7.
Migratie-, asiel- en grenstoezichtsbeheer, voor zover het gebruik ervan is toegestaan op grond van het toepasselijke Unierecht of nationale recht:
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-4c42de263b20eef7e80a0c15 (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
13. Verordening (EG) nr. 300/2008 van het Europees Parlement en de Raad van 11 maart 2008 inzake gemeenschappelijke regels op het gebied van de beveiliging van de burgerluchtvaart en tot intrekking van Verordening (EG) nr. 2320/2002 (PB L 97 van 9.4.2008, blz. 72)
14. Verordening (EU) nr. 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers (PB L 60 van 2.3.2013, blz. 52)
15. Verordening (EU) nr. 167/2013 van het Europees Parlement en de Raad van 5 februari 2013 inzake de goedkeuring van en het markttoezicht op landbouw- en bosbouwvoertuigen (PB L 60 van 2.3.2013, blz. 1)
16. Richtlijn 2014/90/EU van het Europees Parlement en de Raad van 23 juli 2014 inzake uitrusting van zeeschepen en tot intrekking van Richtlijn 96/98/EG van de Raad (PB L 257 van 28.8.2014, blz. 146)
17. Richtlijn (EU) 2016/797 van het Europees Parlement en de Raad van 11 mei 2016 betreffende de interoperabiliteit van het spoorwegsysteem in de Europese Unie (PB L 138 van 26.5.2016, blz. 44)
18. Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG (PB L 151 van 14.6.2018, blz. 1)
19. Verordening (EU) 2019/2144 van het Europees Parlement en de Raad van 27 november 2019 betreffende de voorschriften voor de typegoedkeuring van motorvoertuigen en aanhangwagens daarvan en van systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd wat de algemene veiligheid ervan en de bescherming van de inzittenden van voertuigen en kwetsbare weggebruikers betreft, tot wijziging van Verordening (EU) 2018/858 van het Europees Parlement en de Raad en tot intrekking van de Verordeningen (EG) nr. 78/2009, (EG) nr. 79/2009 en (EG) nr. 661/2009 van het Europees Parlement en de Raad en de Verordeningen (EG) nr. 631/2009, (EU) nr. 406/2010, (EU) nr. 672/2010, (EU) nr. 1003/2010, (EU) nr. 1005/2010, (EU) nr. 1008/2010, (EU) nr. 1009/2010, (EU) nr. 19/2011, (EU) nr. 109/2011, (EU) nr. 458/2011, (EU) nr. 65/2012, (EU) nr. 130/2012, (EU) nr. 347/2012, (EU) nr. 351/2012, (EU) nr. 1230/2012 en (EU) 2015/166 van de Commissie (PB L 325 van 16.12.2019, blz. 1)
20. Verordening (EU) 2018/1139 van het Europees Parlement en de Raad van 4 juli 2018 inzake gemeenschappelijke regels op het gebied van burgerluchtvaart en tot oprichting van een Agentschap van de Europese Unie voor de veiligheid van de luchtvaart, en tot wijziging van de Verordeningen (EG) nr. 2111/2005, (EG) nr. 1008/2008, (EU) nr. 996/2010, (EU) nr. 376/2014 en de Richtlijnen 2014/30/EU en 2014/53/EU van het Europees Parlement en de Raad, en tot intrekking van de Verordeningen (EG) nr. 552/2004 en (EG) nr. 216/2008 van het Europees Parlement en de Raad en Verordening (EEG) nr. 3922/91 van de Raad (PB L 212 van 22.8.2018, blz. 1), voor zover het gaat om het ontwerp, de productie en het in de handel brengen van luchtvaartuigen als bedoeld in artikel 2, lid 1, punten a) en b), wat betreft onbemande luchtvaartuigen, en hun motoren, propellers, onderdelen en apparatuur om het luchtvaartuig op afstand te besturen.
▼M1
21. Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad (PB L 165 van 29.6.2023, blz. 1, ELI: http://data.europa.eu/eli/reg/2023/1230/oj).
▼B
BIJLAGE II
Lijst van in artikel 5, lid 1, eerste alinea, punt h), iii), bedoelde strafbare feiten
Strafbare feiten als bedoeld in artikel 5, lid 1, eerste alinea, punt e), iii):
—
terrorisme,
—
mensenhandel,
—
seksuele uitbuiting van kinderen en kinderpornografie,
```

### eu-ai-act-regulation-2024-1689 p-a6f60ca74e8f210cb43997ed (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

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

### eu-ai-act-regulation-2024-1689 p-82ba88da3531e9da3a7030a8 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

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

### eu-ai-act-regulation-2024-1689 p-9c31354c79407ae58bee5cbb (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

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

### eu-ai-act-regulation-2024-1689 p-1aaf89203c2be396e0ded12f (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

```text
leven de registratieverplichtingen als bedoeld in artikel 49, lid 1, na;
j)
nemen de noodzakelijke corrigerende maatregelen en verstrekken de uit hoofde van artikel 20 vereiste informatie;
k)
tonen op een met redenen omkleed verzoek van een nationale bevoegde autoriteit de overeenstemming aan van het AI-systeem met een hoog risico met de eisen van afdeling 2;
l)
zorgen ervoor dat het AI-systeem met een hoog risico voldoet aan de toegankelijkheidseisen overeenkomstig de Richtlijnen (EU) 2016/2102 en (EU) 2019/882.
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5, lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
„AI-systeem”: een op een machine gebaseerd systeem dat is ontworpen om met verschillende niveaus van autonomie te werken en dat na het inzetten ervan aanpassingsvermogen kan vertonen, en dat, voor expliciete of impliciete doelstellingen, uit de ontvangen input afleidt hoe output te genereren zoals voorspellingen, inhoud, aanbevelingen of beslissingen die van invloed kunnen zijn op fysieke of virtuele omgevingen;
2)
„risico”: de combinatie van de kans op schade en de ernst van die schade;
3)
„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;
4)
„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;
5)
„gemachtigde”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een schriftelijke machtiging heeft gekregen en aanvaard van een aanbieder van een AI-systeem of een AI-model voor algemene doeleinden om namens die aanbieder de verplichtingen en procedures van deze verordening respectievelijk na te komen en uit te voeren;
6)
„importeur”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een AI-systeem in de handel brengt dat de naam of het merk van een in een derde land gevestigde natuurlijke of rechtspersoon draagt;
7)
„distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de aanbieder of de importeur, die een AI-systeem in de Unie op de markt aanbiedt;
8)
„operator”: een aanbieder, productfabrikant, gebruiksverantwoordelijke, gemachtigde, importeur of distributeur;
9)
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ .
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CATEGORIEËN VAN MACHINES EN VERWANTE PRODUCTEN WAARVOOR EEN VAN DE IN ARTIKEL 25, LEDEN 2 EN 3, BEDOELDE PROCEDURES MOET WORDEN GEVOLGD
DEEL A
Categorieën machines en verwante producten waarvoor een procedure als bedoeld in artikel 25, lid 2, moet worden gevolgd
1.
Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
2.
Afschermingen voor verwijderbare mechanische overbrengingssystemen.
3.
Hefbruggen voor voertuigen.
4.
Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
5.
Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
6.
Machines met geïntegreerde, niet onafhankelijk in de handel gebrachte systemen met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen, enkel met betrekking tot die systemen.
DEEL B
Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-24d89a52-88a2-406f-ab59-2d93e33fc126, lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb)

```text
1.
De volgende types cirkelzagen (eenbladig of meerbladig) voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2.
Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3.
Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4.
De volgende types lintzagen, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
```

### eu-machinery-regulation-2023-1230 p-407b990c209ca3cb527e7000 (context by lk-ca50a473-2cd7-4b7a-a2a4-6b62f6d5e567, lk-de4a60f1-f05d-4474-92ad-ee198b5f6ca9, lk-e9d96173-cb8b-4940-aab2-874164cdfbfb, lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
Artikel 12
Gemachtigden
1.
Een fabrikant kan van een product dat binnen het toepassingsgebied van deze verordening valt, kan via een schriftelijk mandaat een gemachtigde aanstellen.
De verplichtingen uit hoofde van artikel 10, lid 1, en artikel 11, lid 1, en de verplichting om de in bijlage IV beschreven technische documentatie op te stellen, maken geen deel uit van het mandaat van de gemachtigde.
2.
Een gemachtigde voert de taken uit die gespecificeerd zijn in het van de fabrikant ontvangen mandaat. De gemachtigde mag uit hoofde van het mandaat ten minste de volgende taken verrichten:
a)
de technische documentatie en de EU-conformiteitsverklaring van machines en verwante producten of de EU-inbouwverklaring van niet voltooide machines gedurende ten minste tien jaar nadat het product in de handel is gebracht ter beschikking van de nationale markttoezichtautoriteiten houden;
b)
een bevoegde nationale autoriteit alle informatie en documentatie verstrekken die nodig zijn om de conformiteit van het product dat binnen het toepassingsgebied van deze verordening valt, aan te tonen, op papier of in digitaal formaat, indien die autoriteit daar een met redenen omkleed verzoek toe doet;
c)
op verzoek van de bevoegde nationale autoriteiten medewerking verlenen aan eventuele getroffen maatregelen om de risico’s van producten die binnen het toepassingsgebied van deze verordening vallen, die onder het mandaat van de gemachtigde vallen weg te nemen.
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (context by lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (cited by lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context by lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019)

```text
Op het etiket van mengsels die niet als gevaarlijk zijn ingedeeld maar die de volgende stoffen bevatten:
▼M2
— ≥ 0,1 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1 of 1B, inhalatieallergeen van categorie 1 of 1B of kankerverwekkende stof van categorie 2, of
— ≥ 0,01 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1A of inhalatieallergeen van categorie 1A, of
▼M19
— ≥ een tiende van de specifieke concentratiegrens voor een stof die is ingedeeld als huidallergeen of inhalatieallergeen met een specifieke concentratiegrens, of
▼B
— 0,1 % of meer van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie; of
— een of meer stoffen in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en van ≥ 0,2 volumeprocent voor gasvormige mengsels die
— zijn ingedeeld wegens andere gevaren voor de gezondheid of het milieu; of
— waarvoor in de Gemeenschap grenswaarden voor beroepsmatige blootstelling zijn vastgesteld.
▼M32
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2; of
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor het milieu van categorie 2.
▼B
wordt de volgende vermelding aangebracht:
EUH210 — „Veiligheidsinformatieblad op verzoek verkrijgbaar”.
2.11. Aerosolen
Opgemerkt zij dat aerosolen ook onderworpen zijn aan de bepalingen voor het kenmerken overeenkomstig punt 2.2 en punt 2.3 van de bijlage bij Richtlijn 75/324/EEG.
▼M22
```

### eu-clp-regulation-1272-2008 p-7087a1f822f460abb6f42631 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
▼M4
P310 | Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (sectie 3.1) | 1, 2
Acute toxiciteit bij inademing (sectie 3.1) | 1, 2
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (punt 3.3) | 1
Aspiratiegevaar (sectie 3.10) | 1
P311 | Een ANTIGIFCENTRUM/arts/… raadplegen | Acute toxiciteit bij inademing (sectie 3.1) | 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M12
P312 | Bij onwel voelen een ANTIGIFCENTRUM/arts/… raadplegen. | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 4 | …De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (afdeling 3.1) | 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 4
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼M2
P313 | Een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2, 3
Oogirritatie (afdeling 3.3) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
```

### eu-clp-regulation-1272-2008 p-a0b3355eee7dfeec6b5a7846 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P314 | Bij onwel voelen een arts raadplegen. | Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
P315 | Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12
P320 | Specifieke behandeling dringend vereist (zie … op dit etiket). | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
P321 | Specifieke behandeling vereist (zie … op dit etiket). | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 1, 2, 3 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — indien aangeraden wordt onmiddellijk maatregelen te nemen, bijvoorbeeld een specifiek reinigingsmiddel te gebruiken. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute toxiciteit bij inademing (afdeling 3.1) | 3 | — indien onmiddellijk specifieke maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C | … Verwijzen naar aanvullende eerstehulpmaatregel. De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren.
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1 | — indien onmiddellijk maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
▼M4 —————
▼B
P330 | De mond spoelen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b61c16bc80b24b5b2bcc4854 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
P331 | GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
▼M19
P332 | Bij huidirritatie: | Huidirritatie (afdeling 3.2) | 2 | mag weggelaten worden als P333 op het etiket staat.
▼M2
P333 | Bij huidirritatie of uitslag: | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P334 | In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vloeistoffen en pyrofore vaste stoffen
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | Alleen „in koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
▼B
P335 | Losse deeltjes van de huid afvegen. | Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
P336 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P337 | Bij aanhoudende oogirritatie: | Oogirritatie (afdeling 3.3) | 2
P338 | Contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M4
P340 | De persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-0ed5aebb58b9c497af03b6fc (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
3.9.2.9.8. De in de punten 3.9.2.9.6 en 3.9.2.9.7 vermelde richtwaarden zijn uitsluitend bedoeld als leidraad, dat wil zeggen om te worden gebruikt bij het bepalen van de bewijskracht en om het nemen van een beslissing over de indeling te vergemakkelijken. Zij zijn niet bedoeld als strikte grenswaarden.
▼M4
3.9.2.9.9. Het is bijgevolg denkbaar dat een specifiek toxiciteitsprofiel in dierproeven met herhaalde blootstelling zich voordoet bij een dosis/concentratie onder de richtwaarde, bijvoorbeeld < 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, maar dat vanwege de aard van het effect, bijvoorbeeld nefrotoxiciteit die alleen bij mannetjesratten van een bepaalde, voor dit effect vatbare stam is waargenomen, toch besloten wordt de stof niet in te delen. Anderzijds kan een specifiek toxiciteitsprofiel bij dierproeven worden waargenomen bij of boven een richtwaarde, bijvoorbeeld ≥ 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, terwijl aanvullende informatie uit andere bronnen, bijvoorbeeld andere studies met langdurige toediening of ervaringen bij mensen, de conclusie rechtvaardigt dat de stof in het licht van de bewijskracht voorzichtigheidshalve moet worden ingedeeld.
▼B
3.9.2.10. Andere overwegingen
3.9.2.10.1. Wanneer een stof uitsluitend op grond van gegevens over dieren wordt getypeerd (dit is de normale situatie voor nieuwe stoffen, maar het geldt ook voor veel bestaande stoffen), wordt bij de indeling verwezen naar richtwaarden voor doses/concentraties als een van de elementen die bijdragen tot de bepaling van de bewijskracht.
3.9.2.10.2. Wanneer goed onderbouwde gegevens over de mens beschikbaar zijn waaruit specifieke doelorgaantoxiciteit blijkt die met zekerheid kan worden toegeschreven aan een herhaalde of langdurige blootstelling aan een stof, wordt die stof normaliter ingedeeld. Positieve gegevens over de mens prevaleren, ongeacht de waarschijnlijke dosis, boven gegevens over dieren. Dit betekent dat wanneer een stof niet is ingedeeld omdat bij of onder de richtwaarde voor de dosis/concentratie voor dierproeven geen specifieke doelorgaantoxiciteit is waargenomen en later gegevens over incidenten bij mensen beschikbaar komen waaruit een specifieke doelorgaantoxiciteit blijkt, de stof wordt ingedeeld.
3.9.2.10.3. Een stof die niet op specifieke doelorgaantoxiciteit is getest, kan, wanneer dit passend is, ingedeeld worden op grond van gegevens van een gevalideerde structuur-activiteitsrelatie en extrapolatie, op basis van de mening van deskundigen, van een eerder ingedeelde stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten.
3.9.2.10.4. De verzadigde dampconcentratie wordt, wanneer dit passend is, als aanvullend element gebruikt om specifieke gezondheids- en veiligheidsmaatregelen te nemen.
3.9.3. Indelingscriteria voor mengsels
3.9.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling.
3.9.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.9.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen (zie punt 1.1.1.4), dan wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens. Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.9.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.9.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.9.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
3.9.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij herhaalde blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (herhaalde blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.9.4 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
Tabel 3.9.4.
```

### eu-clp-regulation-1272-2008 p-6bc7e291cf9ca9767e659e84 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.9.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling zijn van toepassing op stoffen die bij herhaalde blootstelling toxisch zijn voor specifieke doelorganen.
3.9.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
3.9.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.9.4. Voorlichting over de gevaren
3.9.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt.
Tabel 3.9.5
Etiketteringselementen voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaarlijk | Waarschuwing
Gevarenaanduiding | H372: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is). | H373: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is).
Voorzorgsmaatregelen i.v.m. reactie | P260 P264 P270 | P260
Voorzorgsmaatregelen i.v.m. reactie | P314 | P314
```

### eu-clp-regulation-1272-2008 p-6ddde2d322ae7d5e9a70d0ff (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie | P501 | P501
3.10. Aspiratiegevaar
3.10.1. Definities en algemene bepalingen
3.10.1.1. Aan de hand van deze criteria kunnen stoffen of mengsels worden ingedeeld die wegens aspiratietoxiciteit mogelijk een gevaar voor mensen vormen.
3.10.1.2. Onder „aspiratie” wordt verstaan het in de luchtpijp en de onderste luchtwegen binnendringen van vloeibare of vaste stoffen of mengsels, hetzij rechtstreeks via de mond- of neusholte, hetzij indirect door braken.
▼M19
3.10.1.3. Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel.
▼B
3.10.1.4. De aspiratie begint op het moment van inademing, in de tijd die nodig is om één keer adem te halen, wanneer het veroorzakende materiaal zich in de laryngofaryngale zone bevindt ter hoogte van het punt waar de bovenste luchtwegen op het spijsverteringskanaal aansluiten.
3.10.1.5. Een stof of mengsel kan worden geaspireerd bij braken na opname door de mond. Dit heeft gevolgen voor de etikettering, in het bijzonder wanneer in verband met acute toxiciteit wordt overwogen aan te bevelen na opname door de mond braken op te wekken. Als de stof of het mengsel echter tevens wegens aspiratietoxiciteit een gevaar vormt, wordt de aanbeveling om braken op te wekken gewijzigd.
3.10.1.6. Specifieke overwegingen
3.10.1.6.1. Uit de medische literatuur over chemische aspiratie blijkt dat sommige koolwaterstoffen (aardoliedestillaten) en bepaalde chloorkoolwaterstoffen een aspiratiegevaar voor mensen vormen.
3.10.1.6.2. In de indelingscriteria wordt verwezen naar kinematische viscositeit. Met de volgende formule kan dynamische viscositeit worden omgerekend naar kinematische viscositeit:
[image: image]
▼M2
3.10.1.6.2 bis. Hoewel het binnendringen van vaste stoffen in de luchtwegen onder de definitie van aspiratie in punt 3.10.1.2 valt, geldt de indeling overeenkomstig punt b) in tabel 3.10.1 voor categorie 1 alleen voor vloeibare stoffen en mengsels.
▼B
3.10.1.6.3. Indeling van producten in aerosol- of nevelvorm
Aerosol- en nevelvormen van stoffen of mengsels (producten) worden gewoonlijk gedistribueerd in houders zoals houders onder constante druk en trekker- en pompspuitbussen. Het belangrijkste indelingscriterium voor deze producten vormt de vraag of zich in de mond een vloeibare productmassa kan vormen, die vervolgens kan worden geaspireerd. Als de nevel of de aerosol uit een houder onder druk fijn is, kan zich geen vloeibare massa vormen. Als de houder onder druk het product echter in een stroom vrijgeeft, kan zich wel een vloeibare massa vormen, die vervolgens kan worden geaspireerd. Trekker- en pompspuitbussen produceren gewoonlijk een grove nevel, waardoor zich een vloeibare massa kan vormen, die vervolgens kan worden geaspireerd. Wanneer het pompmechanisme kan worden verwijderd en de inhoud door de mond kan worden opgenomen, dan moet worden overwogen de stof of het mengsel in te delen.
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
▼B
1.4. Verzoek tot gebruik van een andere chemische naam
1.4.1. Verzoeken tot gebruik van een andere chemische naam uit hoofde van artikel 24 kunnen alleen worden ingewilligd wanneer
I) voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld en
II) de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen, en aan de eis dat de risico's die uit de verwerking van het mengsel voortvloeien, kunnen worden beheerst; en tevens
III) de stof uitsluitend in een of meerdere van de volgende gevarencategorieën is ingedeeld:
a) een van de gevarencategorieën vermeld in deel 2 van deze bijlage;
b) acute toxiciteit, categorie 4;
c) huidcorrosie/-irritatie, categorie 2;
d) ernstig oogletsel/oogirritatie, categorie 2;
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3;
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2;
g) gevaar voor het aquatisch milieu, chronisch, categorie 3 of 4.
1.4.2. De keuze van de chemische naam (namen) voor mengsels die voor de geur- of reukstoffensector zijn bestemd
Voor stoffen die in de natuur voorkomen, kan een chemische naam of kunnen chemische namen van het type „etherische olie van …” of „extract van …” worden gebruikt in plaats van de chemische namen van de bestanddelen van die etherische olie of dat extract bedoeld in artikel 18, lid 3, onder b).
1.5. Vrijstelling van de etiketterings- en verpakkingsvoorschriften
▼M37
1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1
1.5.1.1. Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.
1.5.1.2. Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.
```

### eu-clp-regulation-1272-2008 p-3511dbd00ad5bf8f8be37f67 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2
▼B
1.5.2.1. Etikettering van pakketten met een totale inhoud van ten hoogste 125 ml
1.5.2.1.1. De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) oxiderende gassen van categorie 1;
2) gassen onder druk
3) ontvlambare vloeistoffen van categorie 2 of 3;
4) ontvlambare vaste stoffen van categorie 1 of 2;
5) zelfontledende stof of mengsel, type C tot en met F;
6) voor zelfverhitting vatbare stof of mengsel van categorie 2
7) stoffen en mengsels die in contact met water ontvlambare gassen van categorie 1, 2 of 3 ontwikkelt;
8) oxiderende vloeistoffen van categorie 2 of 3;
9) oxiderende vaste stoffen van categorie 2 of 3;
10) organische peroxiden, types C tot en met F;
11) acuut toxische stoffen van categorie 4, indien de stoffen of mengsels niet aan het publiek worden aangeboden;
12) irriterend voor de huid, categorie 2;
13) irriterend voor de ogen, categorie 2;
14) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
```

### eu-clp-regulation-1272-2008 p-c859798c1e2c414a4bada513 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
15) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
16) acuut gevaar voor het aquatisch milieu, categorie 1;
17) chronisch gevaar voor het aquatisch milieu, categorie 1 of 2.
De vrijstellingen van Richtlijn 75/324/EEG, op grond waarvan kleine pakketten van aërosolen niet als ontvlambaar hoeven te worden geëtiketteerd, is van toepassing op spuitbussen.
1.5.2.1.2. De voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën mogen uit de bij artikel 17 voorgeschreven etiketteringselementen worden weggelaten:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) ontvlambare gassen van categorie 2;
2) giftig voor de voortplanting; effecten op of via lactatie.
3) chronisch gevaar voor het aquatisch milieu, categorie 3 of 4.
1.5.2.1.3. ►M2 De pictogrammen, signaalwoorden, gevarenaanduidingen en voorzorgsmaatregelen die aan de volgende gevarencategorieën verbonden zijn, mogen uit de krachtens artikel 17 vereiste etiketteringselementen worden weggelaten: ◄
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) bijtend voor metalen.
1.5.2.2. Etikettering van oplosbare verpakkingen voor eenmalig gebruik
De bij artikel 17 voorgeschreven etiketteringselementen mogen van oplosbare verpakkingen voor eenmalig gebruik worden weggelaten:
a) bij oplosbare verpakkingen met een inhoud van ten hoogste 25 ml;
▼M2
b) wanneer de inhoud van de oplosbare verpakking in uitsluitend een of meer van de bij punt 1.5.2.1.1, onder b), 1.5.2.1.2, onder b), of 1.5.2.1.3, onder b), vermelde gevarencategorieën is ingedeeld, en
▼B
```

### eu-clp-regulation-1272-2008 p-c106d4462bde3b3b7daf2d45 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
c) wanneer de oplosbare verpakkingen in een buitenverpakking zit die volledig aan de eisen van artikel 17 voldoet.
1.5.2.3. Punt 1.5.2.2 is niet van toepassing op stoffen of mengsels die onder Richtlijn 91/414/EEG of Richtlijn 98/8/EG vallen.
▼M4
1.5.2.4. Etikettering van binnenverpakkingen met een totale inhoud van ten hoogste 10 ml
▼M37
1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b) de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) aspiratiegevaar;
viii) mutageniteit in geslachtscellen, alle categorieën;
ix) kankerverwekkendheid, alle categorieën;
x) voortplantingstoxiciteit, alle categorieën;
xi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.
```

### eu-clp-regulation-1272-2008 p-a2526581a2cfc5e15500786a (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
▼M4
1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan. Indien meer dan twee pictogrammen zijn toegewezen, krijgen „GHS06” en „GHS08” voorrang op „GHS01” en „GHS05”.
1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen.
▼M37
1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.
▼B
2. DEEL 2: FYSISCHE GEVAREN
2.1. Ontplofbare stoffen
2.1.1. Definities
2.1.1.1. Onder de klasse ontplofbare stoffen vallen:
a) ontplofbare stoffen en mengsels;
b) ontplofbare voorwerpen, met uitzondering van apparatuur die ontplofbare stoffen of mengsels in zodanige hoeveelheid of van zodanige aard bevat dat onopzettelijke of accidentele ontsteking of inleiding ervan geen effecten buiten die apparatuur teweegbrengt door scherfwerking, brand, rook, warmte of lawaai; en tevens
▼M19
c) niet onder a) en b) hierboven vermelde stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
▼B
2.1.1.2. Voor de toepassing van deze verordening wordt verstaan onder:
„ontplofbare stoffen of mengsels”: vaste of vloeibare stoffen of mengsels van stoffen die als zodanig door een chemische reactie gassen kunnen ontwikkelen met een zodanige temperatuur en druk, en met zodanige snelheid dat schade aan de omgeving wordt toegebracht. Hieronder vallen ook pyrotechnische stoffen die geen gassen ontwikkelen;
„pyrotechnische stoffen of mengsels”: stoffen of mengsels van stoffen bestemd om als gevolg van niet-detonatieve, zichzelf onderhoudende exotherme chemische reacties een effect te veroorzaken in de vorm van warmte, licht, geluid, gas of rook of een combinatie daarvan;
„instabiele ontplofbare stoffen”: ontplofbare stoffen of mengsels die thermisch instabiel zijn en/of te gevoelig zijn om normaal te worden behandeld, vervoerd en gebruikt;
```

### eu-clp-regulation-1272-2008 p-af061e7486246415e5db77f0 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
„ontplofbare voorwerpen”: voorwerpen die een of meer ontplofbare stoffen of mengsels bevatten;
„pyrotechnische voorwerpen”: voorwerpen die een of meer pyrotechnische stoffen of mengsels bevatten;
„intentionele ontplofbare stoffen”: stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
2.1.2. Indelingscriteria
2.1.2.1. Stoffen, mengsels en voorwerpen van deze klasse worden als instabiele ontplofbare stoffen ingedeeld op basis van de flowchart in figuur 2.1.2. ►M4 De testmethoden staan beschreven in deel I van de UN RTDG, Manual of Tests and Criteria. ◄
2.1.2.2. Stoffen, mengsels en voorwerpen van deze klasse die niet als instabiele ontplofbare stof zijn ingedeeld, worden aan de hand van het soort gevaar dat zij opleveren in een van de volgende subklassen ingedeeld:
a) Subklasse 1.1 stoffen, mengsels en voorwerpen met gevaar voor massa-explosie (een massa-explosie is een explosie die vrijwel onmiddellijk nagenoeg de volledige aanwezige hoeveelheid treft);
b) Subklasse 1.2 stoffen, mengsels en voorwerpen met gevaar voor scherfwerking, maar zonder gevaar voor massa-explosie;
c) Subklasse 1.3 stoffen, mengsels en voorwerpen met gevaar voor brand en hetzij een gering gevaar voor luchtdrukwerking, hetzij een gering gevaar voor scherfwerking, of beide, maar zonder gevaar voor massa-explosie:
i) waarvan de verbranding aanzienlijke warmtestraling oplevert; of
ii) die een voor een uitbranden, waarbij een geringe luchtdruk- of scherfwerking, of beide, optreden;
d) Subklasse 1.4 stoffen, mengsels en voorwerpen die geen groot gevaar opleveren:
— stoffen, mengsels en voorwerpen die slechts een gering gevaar opleveren bij ontsteking of inleiding. De gevolgen blijven in hoofdzaak beperkt tot de verpakking en er valt geen scherfwerking van enige omvang of reikwijdte te verwachten. Een van buitenaf inwerkende brand mag niet leiden tot een vrijwel onmiddellijke ontploffing van nagenoeg de gehele inhoud van de verpakking;
e) Subklasse 1.5 zeer weinig gevoelige stoffen of mengsels met gevaar voor massa-explosie:
— stoffen en mengsels met gevaar voor massa-explosie, maar die zo weinig gevoelig zijn dat er onder normale omstandigheden een zeer geringe kans bestaat op inleiding of op de overgang van verbranding naar detonatie;
▼M19
f) Subklasse 1.6 extreem weinig gevoelige voorwerpen zonder gevaar voor massa-explosie:
— voorwerpen die voornamelijk extreem weinig gevoelige stoffen of mengsels bevatten;
— en een verwaarloosbare kans op een onbedoelde inleiding of voortplanting vertonen.
▼B
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

