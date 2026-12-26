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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 2ca5bc36998c046ce7ae207e32947e7712764304"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 2ca5bc36998c046ce7ae207e32947e7712764304"
 }
]
```

## lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39

- inputSha256: `400979020a261e71a44fec5b7ec872bd70ca91b8cf37c22754a66d43a19bb4c0`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c15c353d745fdc07e27fd082 (context), eu-machinery-regulation-2023-1230/p-cccdbacd32882910694754a1 (cited), eu-machinery-regulation-2023-1230/p-3c627a2ccb59779ce245ddb9 (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (context), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (cited), eu-machinery-regulation-2023-1230/p-4f462fe5560cb7231bccf53f (cited), eu-machinery-regulation-2023-1230/p-ea6e049386eec56992ca7ab2 (cited), eu-machinery-regulation-2023-1230/p-9a18a603c35e4e8000788c41 (cited), eu-machinery-regulation-2023-1230/p-f918dfc73ca602fb10df4708 (context), eu-machinery-regulation-2023-1230/p-c6eb612e62971498c4bd4cbf (context), eu-machinery-regulation-2023-1230/p-7f2386768b3b0e08a11cdd0e (cited), eu-machinery-regulation-2023-1230/p-df437e3373b26629916c80a3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (cited), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-7bd05e5c5d9f711d8c389e48 (context), eu-machinery-regulation-2023-1230/p-2f7bfe7e2f4d3ad7ad45c1be (cited), eu-machinery-regulation-2023-1230/p-5f2591dbf07fcf6afe0a8565 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39","kind":"reference","title":"Regulation (EU) 2023/1230, Art. 6(1) and 25: conformity assessment procedures for the machinery categories of Annex I Part A and Part B (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-cccdbacd32882910694754a1","quote":"Voor machines en verwante producten die in de in bijlage I, deel A, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 2, genoemde conformiteitsbeoordelingsprocedures en voor machines en verwante producten die in de in bijlage I, deel B, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 3, genoemde conformiteitsbeoordelingsprocedures."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-204768b46726578da6f94b94","quote":"Fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen passen een van de in de leden 2, 3 en 4 genoemde conformiteitsbeoordelingsprocedures toe."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4f462fe5560cb7231bccf53f","quote":"Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9a18a603c35e4e8000788c41","quote":"Artikel 25 quater, lid 7, van deze verordening is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7f2386768b3b0e08a11cdd0e","quote":"In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-db41a88cfdc049dcde96a703","quote":"►M1\nVERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2f7bfe7e2f4d3ad7ad45c1be","quote":"Niet-professionele gebruikers die hun machine of verwant product substantieel wijzigen voor eigen gebruik, worden voor de toepassing van deze verordening niet als fabrikant beschouwd en zijn niet onderworpen aan de in artikel 10 vastgestelde verplichtingen van de fabrikant."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-db41a88cfdc049dcde96a703","quote":"02023R1230 — NL — 27.07.2026 — 002.001"}],"actor":{"text":"Manufacturer, or a natural or legal person referred to in Article 18 (who substantially modifies machinery or a related product), assessing the conformity assessment procedure","evidenceIds":["e1","e2"]},"action":{"text":"Use the specific Article 25(2) procedures for Annex I Part A and Article 25(3) procedures for Part B.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part B: internal production control (module A) is available only where the machinery or related product was made in accordance with harmonised standards or common specifications covering all relevant essential health and safety requirements for that category; otherwise the procedure of Article 25(3)(b), (c) or (d) must be used.","evidenceIds":["e4"]}],"exceptions":[{"text":"The emergency procedures of Articles 25 ter to 25 sexies (including the Article 25 quater derogation from procedures that require a notified body) apply only during an internal market emergency phase activated under Article 18 of Regulation (EU) 2024/2747 (Article 25 bis(3)); Article 25 bis(1) and (2) also require a Commission implementing act and designation as crisis-relevant goods. Article 25 quater(7), under which products so authorised do not bear the CE marking and do not benefit from free movement under Article 4, also applies after that phase ends (Article 25 bis(3), second paragraph). These articles were inserted by Regulation (EU) 2024/2748, which is not archived, so their own start date is not proved; any activation was not checked.","evidenceIds":["e3","e5","e6","e7"]},{"text":"Non-professional users who substantially modify their machinery or related product for their own use are not considered manufacturers (Article 18, third paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e12"]}],"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor extended to the Article 18 person named in Article 25(1)-(3); the Article 25 bis limit on the emergency procedures added as an exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e9","e13","e14","e15","e10","e16","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 6(1) with Article 25(1) to (3)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. The exception on Articles 25 bis to 25 sexies is a later insertion (Regulation (EU) 2024/2748, marker M1). That act is not archived, so its own start date is not proved, but the inserted articles are in the archived consolidation of 27 July 2026, before the date given here. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ea2b1591-2682-4971-9af0-46b468fd748c

- inputSha256: `ead88a948160bc32e0e39c599c862602f359e463075acf435031bc2801f12341`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (context), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (cited), eu-machinery-regulation-2023-1230/p-59a6ba579520b939290b93d4 (context), eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (cited), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea2b1591-2682-4971-9af0-46b468fd748c","kind":"definition","title":"Regulation (EU) 2023/1230, Art. 3, point 13: definition of putting into service of machinery and related products (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3df66fcf0df5610ae4acf6b","quote":"“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"“bediener”: persoon die een machine of een verwant product installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Anyone applying the Regulation, such as manufacturers, importers, distributors and authorities; not only the \"operator\" of Annex III, who installs, runs, adjusts, maintains, cleans, repairs or moves the machinery. The definition by itself imposes no duty.","evidenceIds":["e1","e2"]},"action":{"text":"Treat the first use in the Union of machinery or a related product, in accordance with its intended purpose, as putting into service (Article 3, point 13).","evidenceIds":["e1"]},"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e3","e4","e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: action now covers related products as well as machinery, as the definition states."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e7","e8","e9","e4"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 3, point 13) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645

- inputSha256: `9663e7f9c6a39a9dfb2e276bcc044450253d3fef307000a25a22474a87739c0e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (cited), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III chapter 3: additional requirements for machinery and related products presenting hazards due to their mobility (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-1647c3661d5181b098282cca","quote":"machines of verwante producten waarvan de werking hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties vereist; of"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-1647c3661d5181b098282cca","quote":"machines of verwante producten die zonder verplaatsing werken, maar die voorzien kunnen zijn van middelen om ze gemakkelijker te verplaatsen van de ene plaats naar de andere;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"Het eerste hoofdstuk heeft een algemene werkingssfeer en is van toepassing op alle machines en verwante producten."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"Bij het ontwerpen van een machine of een verwant product worden de eisen van het eerste hoofdstuk en de eisen van één of meer andere hoofdstukken in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling uitgevoerd overeenkomstig punt 1 van deze algemene beginselen."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products presenting mobility risks.","evidenceIds":["e1"]},"action":{"text":"Meet the additional essential health and safety requirements in Annex III chapter 3.","evidenceIds":["e1"]},"conditions":[{"text":"The machinery or related product presents hazards due to its mobility. Annex III point 3.1.1(a) defines this: (i) its operation requires either mobility while working or continuous or semi-continuous movement along a series of fixed working locations; or (ii) it works without being moved, but may be equipped with means to move it more easily from one place to another.","evidenceIds":["e1","e4","e5"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]},{"text":"The chapter 3 requirements come on top of chapter 1, which applies to all machinery and related products; which chapters matter for a design follows from the risk assessment (Annex III Part B point 4).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e8","e9","e10"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e11"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e8","e12","e13","e14","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III chapter 3, introduction, with point 3.1.1(a)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-c15c353d745fdc07e27fd082 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 5
Bescherming van personen tijdens de installatie of het gebruik van machines of verwante producten
De lidstaten kunnen eisen vaststellen om de bescherming van personen, onder wie werknemers, te waarborgen bij de installatie of het gebruik van machines of verwante producten, mits machines of verwante producten op grond van dergelijke voorschriften niet kunnen worden gewijzigd op een manier die niet in overeenstemming is met deze verordening.
```

### eu-machinery-regulation-2023-1230 p-cccdbacd32882910694754a1 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 6
In bijlage I vermelde categorieën machines en verwante producten waarvoor specifieke conformiteitsbeoordelingsprocedures gelden
1.
Voor machines en verwante producten die in de in bijlage I, deel A, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 2, genoemde conformiteitsbeoordelingsprocedures en voor machines en verwante producten die in de in bijlage I, deel B, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 3, genoemde conformiteitsbeoordelingsprocedures.
2.
Overeenkomstig artikel 47 is de Commissie bevoegd, na raadpleging van de betrokken belanghebbenden, gedelegeerde handelingen vast te stellen om bijlage I, in het licht van technische vooruitgang, nieuwe kennis of nieuw wetenschappelijk bewijs en overeenkomstig de in de leden 4, 5 en 7 van dit artikel genoemde criteria en procedures, te wijzigen door een nieuwe categorie machines of verwante producten aan de lijst van categorieën machines of verwante producten in bijlage I toe te voegen of een bestaande categorie machines of verwante producten van die lijst te schrappen, of een categorie machines of verwante producten van een deel van bijlage I naar een ander deel van die bijlage te verplaatsen.
3.
Alvorens een gedelegeerde handeling vast te stellen, wint de Commissie overeenkomstig artikel 47, lid 4, het advies in van deskundigen in de relevante deskundigengroep.
4.
De Commissie beoordeelt de ernst van het intrinsieke potentiële risico dat een categorie machines of verwante producten oplevert om te bepalen of die categorie machines of verwante producten aan bijlage I moet worden toegevoegd dan wel of die categorie machines of verwante producten uit bijlage I moet worden geschrapt. Die beoordeling wordt uitgevoerd op basis van een combinatie van de kans op schade en de ernst van die schade.
Bij het bepalen van de kans op schade en de ernst daarvan wordt in voorkomend geval rekening gehouden met de volgende criteria:
a)
de aard van het gevaar dat intrinsiek is aan de functie van de categorie machines of verwante producten, rekening houdend met het beoogde gebruik en enig redelijkerwijs voorzienbaar verkeerd gebruik;
b)
de ernst van de schade die een persoon zou lijden, met inbegrip van de mate waarin die schade omkeerbaar is;
c)
het aantal potentieel door de schade getroffen personen;
d)
de frequentie en de duur van de blootstelling aan het gevaar waaraan een persoon bij het beoogde gebruik of elk redelijkerwijs voorzienbaar verkeerd gebruik van de categorie machines of verwante producten zou worden blootgesteld;
e)
```

### eu-machinery-regulation-2023-1230 p-3c627a2ccb59779ce245ddb9 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
de mogelijkheden om schade te voorkomen of te beperken;
f)
in het geval van veiligheidscomponenten, de waarschijnlijkheid van ernstige gevolgen voor de veiligheid van de aan schade blootgestelde personen ingeval de veiligheidscomponenten uitvallen.
5.
Bij het uitvoeren van de in lid 4 bedoelde beoordeling houdt de Commissie rekening met de volgende elementen:
a)
vermeldingen van in het verleden veroorzaakte schade door machines of verwante producten die werden gebruikt voor hun beoogde doel of als gevolg van een redelijkerwijs voorzienbaar verkeerd gebruik;
b)
informatie over veiligheidsgebreken die tijdens het markttoezicht aan het licht zijn gekomen, en materiaal dat mogelijk beschikbaar is in de door de Commissie beheerde informatiesystemen;
c)
informatie over bekende ongevallen en ernstige bijna-ongevallen (“close calls”), met inbegrip van de kenmerken van die ongevallen of bijna-ongevallen;
d)
gegevens over door de machine of het verwante product veroorzaakte ongelukken of schade aan de gezondheid voor minimum de voorgaande vier jaar, met name informatie verkregen uit onder meer het informatie- en communicatiesysteem voor markttoezicht (Information and Communication System on Market Surveillance - ICSMS), vrijwaringsclausules, het systeem voor snelle waarschuwingen Safety Gate, de Europese letseldatabank (European Injury Database - EU-IDB), de Europese statistieken over arbeidsongevallen (European Statistics on Accidents at Work - ESAW) van Eurostat en de groep voor administratieve samenwerking inzake machines (Machinery Administrative Cooperation Group - AdCo).
Naast de punten a) tot en met d) van dit lid houdt de Commissie rekening met alle andere beschikbare informatie die relevant is voor de in lid 4 bedoelde beoordeling.
6.
De in lid 5, punten a) tot en met d), bedoelde gegevens en informatie worden door de lidstaten verstrekt overeenkomstig lid 9.
7.
Een categorie machines of verwante producten wordt opgenomen in bijlage I, deel A, indien deze volgens de in lid 4 bedoelde beoordeling en rekening houdend met de beschikbare informatie, met inbegrip van de in lid 5 bedoelde gegevens, een ernstig intrinsiek potentieel risico oplevert en indien aan een of meer van de volgende voorwaarden is voldaan:
a)
er is een gebrek aan geharmoniseerde normen of gemeenschappelijke specificaties met betrekking tot de relevante essentiële gezondheids- en veiligheidseisen;
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 24
Voorschriften voor het aanbrengen van de CE-markering op machines en verwante producten
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine of het verwante product aangebracht. Indien dit door de aard van de machine of het verwante product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking en in de documenten die de machine of het verwante product vergezellen.
2.
De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt.
3.
Wanneer de conformiteit van een machine of verwant product wordt beoordeeld volgens de conformiteitsbeoordelingsprocedure als bedoeld in artikel 25, lid 2, punten a), b) en c), en artikel 25, lid 3, punten b), c) en d), wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die bij die procedure betrokken is.
Het identificatienummer van die aangemelde instantie wordt aangebracht door die instantie zelf, dan wel door de fabrikant of diens gemachtigde overeenkomstig de instructies van de aangemelde instantie.
4.
Na de CE-markering en in voorkomend geval het identificatienummer van de aangemelde instantie, kan een pictogram of een ander teken dat een bijzonder risico of gebruik aanduidt, worden aangebracht.
5.
De lidstaten bouwen voort op bestaande mechanismen om te zorgen voor een juiste toepassing van de voorschriften inzake de CE-markering en nemen passende maatregelen tegen oneigenlijk gebruik van die markering.
HOOFDSTUK IV
CONFORMITEITSBEOORDELING
```

### eu-machinery-regulation-2023-1230 p-204768b46726578da6f94b94 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25
Conformiteitsbeoordelingsprocedures voor machines en verwante producten
1.
Fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen passen een van de in de leden 2, 3 en 4 genoemde conformiteitsbeoordelingsprocedures toe.
2.
Als de categorie machines of verwante producten in bijlage I, deel A, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
b)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
c)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
3.
Als de machine of het verwante product in bijlage I, deel B, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
interne productiecontrole (module A) als vastgesteld in bijlage VI;
b)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
c)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
```

### eu-machinery-regulation-2023-1230 p-4f462fe5560cb7231bccf53f (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
d)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
Indien fabrikanten de in punt a) bedoelde procedure voor interne productiecontrole toepassen, ontwerpen en bouwen zij de machine of het verwante product overeenkomstig de voor die categorie machines of verwante producten specifieke geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen bestrijken.
Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe.
4.
Als de categorie machines of verwante producten niet in bijlage I opgenomen is, passen fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, de in bijlage VI vastgestelde procedure voor interne productiecontrole (module A) toe.
5.
De aangemelde instanties houden bij het vaststellen van de tarieven voor conformiteitsbeoordelingen rekening met de specifieke belangen en behoeften van kleine en middelgrote ondernemingen.
▼M1
Hoofdstuk IV bis
Noodprocedures
```

### eu-machinery-regulation-2023-1230 p-ea6e049386eec56992ca7ab2 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25 bis
Toepassing van noodprocedures
1.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende machines en verwante producten heeft vastgesteld.
2.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing op machines en verwante producten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-regulation-2023-1230 p-9a18a603c35e4e8000788c41 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25 quater, lid 7, van deze verordening is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines en verwante producten die, overeenkomstig artikel 25 quater en artikel 25 quinquies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-regulation-2023-1230 p-f918dfc73ca602fb10df4708 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25 ter
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines en verwante producten
1.
Dit artikel is van toepassing op alle soorten machines en verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor conformiteitsbeoordeling van machines en verwante producten als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 25 bis zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines en verwante producten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines en verwante producten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-regulation-2023-1230 p-c6eb612e62971498c4bd4cbf (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25 quater
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning gedurende een beperkte periode tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machine of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure.
Op de machines of verwante producten waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat zij als “crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 48, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines of van verwante producten waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines of verwante producten in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machine en het verwante product in kwestie;
c)
```

### eu-machinery-regulation-2023-1230 p-7f2386768b3b0e08a11cdd0e (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines en de verwante producten in kwestie te waarborgen;
e)
maatregelen die moeten worden genomen na het verstrijken of deactiveren van de noodfase voor de interne markt met betrekking tot de machines of verwante producten in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om op nationaal niveau met betrekking tot dergelijke machines en verwante producten alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 en deze verordening is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 25 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-regulation-2023-1230 p-df437e3373b26629916c80a3 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25 quinquies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines of verwante producten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines of verwante producten teneinde de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 is bekendgemaakt in het Publicatieblad van de Europese Unie voor de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 20 worden machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 25 bis, lid 3, eerste alinea, worden de in de handel gebrachte of in bedrijf gestelde machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder die normen of gemeenschappelijke specificaties vallende machines en verwante producten een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-7bd05e5c5d9f711d8c389e48 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 17
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
Importeurs of distributeurs worden voor de toepassing van deze verordening als fabrikant beschouwd en moeten aan de in de artikelen 10 en 11 vastgestelde verplichtingen van de fabrikant voldoen wanneer die importeurs of distributeurs een product dat binnen het toepassingsgebied van deze verordening valt, onder hun eigen naam of merk in de handel brengen of een reeds in de handel gebracht product zodanig wijzigen dat de conformiteit met de toepasselijke eisen in het gedrang kan komen.
```

### eu-machinery-regulation-2023-1230 p-2f7bfe7e2f4d3ad7ad45c1be (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 18
Andere gevallen waarin de verplichtingen van fabrikanten van toepassing zijn
Een natuurlijke persoon of een rechtspersoon die een machine of een verwant product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en is onderworpen aan de in artikel 10 vastgestelde verplichtingen van de fabrikant voor die machine of dat verwante product of, indien de substantiële wijziging alleen van invloed is op de veiligheid van een machine die of een verwant product dat deel uitmaakt van een samenstel van machines, voor de machine of het verwante product in kwestie, zoals aangetoond in de risicobeoordeling.
De persoon die de substantiële wijziging uitvoert, zorgt er met name, maar onverminderd andere verplichtingen van artikel 10, voor dat de machine of het verwante product in kwestie in overeenstemming is met de toepasselijke eisen van deze verordening, verklaart op eigen verantwoordelijkheid dat dit het geval is en past de desbetreffende conformiteitsbeoordelingsprocedure van artikel 25, leden 2, 3 en 4, van deze verordening toe.
Niet-professionele gebruikers die hun machine of verwant product substantieel wijzigen voor eigen gebruik, worden voor de toepassing van deze verordening niet als fabrikant beschouwd en zijn niet onderworpen aan de in artikel 10 vastgestelde verplichtingen van de fabrikant.
```

### eu-machinery-regulation-2023-1230 p-5f2591dbf07fcf6afe0a8565 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 19
Identificatie van marktdeelnemers
1.
Marktdeelnemers delen, op verzoek, aan de markttoezichtautoriteiten mee:
a)
welke marktdeelnemers een binnen het toepassingsgebied van deze verordening vallend product aan hen hebben geleverd;
b)
aan welke marktdeelnemers zij een binnen het toepassingsgebied van deze verordening vallend product hebben geleverd.
2.
Om aan de verplichting van lid 1 te kunnen voldoen, bewaren marktdeelnemers de in dat lid bedoelde informatie gedurende ten minste tien jaar nadat zij de binnen het toepassingsgebied van deze verordening vallende producten hebben geleverd of ontvangen.
HOOFDSTUK III
CONFORMITEIT VAN BINNEN HET TOEPASSINGSGEBIED VAN DEZE VERORDENING VALLENDE PRODUCTEN
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39, lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (context by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht, waarvan het niet of verkeerd functioneren de veiligheid van personen in gevaar brengt, maar die niet nodig is voor de werking van dat product, of die door gewone componenten kan worden vervangen om dat product te doen werken;
4)
“veiligheidsfunctie”: functie van een beschermende maatregel die ontworpen is om een risico weg te nemen of, indien dat niet mogelijk is, te verminderen, en die, indien zij uitvalt, tot een toename van dat risico zou kunnen leiden;
5)
“hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last dat tussen de machine en de last of op de last zelf wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken en dat afzonderlijk in de handel wordt gebracht, met inbegrip van stroppen en componenten daarvan;
6)
“kettingen”: kettingen die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
7)
“kabels”: kabels die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
8)
“banden”: banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
9)
“verwijderbare mechanische overbrengingsinrichting”: een verwijderbare component voor krachtoverbrenging tussen een machine met eigen aandrijving of een trekker en een andere machine of een verwant product door ze te verbinden bij de eerste vaste aslager; wanneer de inrichting samen met een afscherming in de handel wordt gebracht, moeten de inrichting en de afscherming als één product worden beschouwd;
10)
“niet voltooide machine”: samenstel dat nog geen machine vormt, aangezien het niet zelfstandig een bepaalde toepassing kan realiseren, en dat slechts is bedoeld om te worden ingebouwd in of te worden samengebouwd met andere, al dan niet voltooide, machines of uitrusting om een machine te vormen;
11)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product dat binnen het toepassingsgebied van deze verordening valt, met het oog op distributie of gebruik op de markt van de Unie;
12)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product dat binnen het toepassingsgebied van deze verordening valt;
13)
```

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (cited by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;
14)
“essentiële gezondheids- en veiligheidseisen”: de in bijlage III opgenomen bindende bepalingen betreffende het ontwerp en de bouw van producten die binnen het toepassingsgebied van deze verordening vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, van het milieu;
15)
“harmonisatiewetgeving van de Unie”: alle wetgeving van de Unie die de voorwaarden voor het verhandelen van producten harmoniseert;
16)
“substantiële wijziging”: niet door de fabrikant voorziene of geplande wijziging van een machine of verwant product met fysieke of digitale middelen nadat die machine of dat verwante product in de handel is gebracht of in bedrijf is gesteld, die gevolgen heeft voor de veiligheid van die machine of dat verwante product, door een nieuw gevaar te creëren of een bestaand risico te vergroten, zodat het volgende vereist is:
a)
de toevoeging van afschermingen of beveiligingsinrichtingen aan die machine of dat verwante product waarvan de realisatie een wijziging vereist van het bestaande veiligheidscontrolesysteem, of
b)
de vaststelling van aanvullende beschermingsmaatregelen om de stabiliteit of de mechanische sterkte van de machine of dat verwante product te waarborgen;
17)
“gebruiksaanwijzing”: door de fabrikant bij het in de handel brengen of in bedrijf stellen van de machine of het verwante product verstrekte informatie om de gebruiker van de machine of het verwante product op de hoogte te brengen van het beoogde en juiste gebruik van die machine of dat verwante product, alsook informatie over bij het gebruik of de installatie van de machine of het verwante product te nemen voorzorgsmaatregelen, met inbegrip van informatie over de veiligheidsaspecten en over de wijze waarop ervoor moet worden gezorgd dat die machine of dat verwante product veilig blijft en gedurende zijn hele levensduur berekend blijft op zijn taak;
18)
“fabrikant”: elke natuurlijke of rechtspersoon die:
a)
producten die binnen het toepassingsgebied van deze verordening vallen, vervaardigt of deze producten laat ontwerpen of vervaardigen, en die die producten onder zijn of haar eigen naam of merk in de handel brengt; of
b)
producten die binnen het toepassingsgebied van deze verordening vallen, voor eigen gebruik vervaardigt en in bedrijf stelt;
19)
```

### eu-machinery-regulation-2023-1230 p-59a6ba579520b939290b93d4 (context by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“gemachtigde”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens de fabrikant specifieke taken te vervullen;
20)
“importeur”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product dat binnen het toepassingsgebied van deze verordening valt, uit een derde land in de Unie in de handel brengt;
21)
“distributeur”: andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product dat binnen het toepassingsgebied van deze verordening valt, op de markt aanbiedt;
22)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur of de distributeur;
23)
“technische specificaties”: document dat technische eisen voorschrijft waaraan producten die binnen het toepassingsgebied van deze verordening vallen, moeten voldoen;
24)
“geharmoniseerde norm”: geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
25)
“CE-markering”: markering waarmee de fabrikant aangeeft dat een machine of een verwant product in overeenstemming is met alle toepasselijke eisen van de harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
26)
“accreditatie”: accreditatie als gedefinieerd in artikel 2, punt 10, van Verordening (EG) nr. 765/2008;
27)
“nationale accreditatie-instantie”: nationale accreditatie-instantie zoals gedefinieerd in artikel 2, punt 11, van Verordening (EG) nr. 765/2008;
28)
“conformiteitsbeoordeling”: proces waarmee wordt aangetoond of machines of verwante producten voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in deze verordening;
29)
```

### eu-machinery-regulation-2023-1230 p-175441637636aa3749e2e1e0 (context by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
energieopnemende buffers, met niet-lineaire karakteristiek of met terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits en als vanginrichtingen gebruikt;
g)
veiligheidsschakelaars met elektronische componenten.
18. Software voor de werking van veiligheidsfuncties.
19. Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
20. Filtersystemen die bestemd zijn om in machinecabines te worden ingebouwd om bedieners of andere personen te beschermen tegen gevaarlijke materialen en stoffen waaronder gewasbeschermingsmiddelen, en filters voor dergelijke filtersystemen.
BIJLAGE III
ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN BETREFFENDE HET ONTWERP EN DE BOUW VAN MACHINES EN VERWANTE PRODUCTEN
DEEL A
Definities
Voor de toepassing van deze bijlage wordt verstaan onder:
a)
“gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
“gevarenzone”: zone in en/of rondom een machine of een verwant product waarin een persoon blootstaat aan gevaar voor zijn of haar veiligheid of gezondheid;
c)
```

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (cited by lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
“blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
“bediener”: persoon die een machine of een verwant product installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
“risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel dat of een aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
“afscherming”: een onderdeel van een machine of een verwant product dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
“beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
“beoogd gebruik”: gebruik van een machine of een verwant product overeenkomstig de informatie in de gebruiksaanwijzing;
i)
“redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine of een verwant product op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
DEEL B
Algemene beginselen
1. De fabrikant van een machine of een verwant product moet ervoor zorgen dat een risicobeoordeling wordt uitgevoerd om na te gaan welke essentiële veiligheids- en gezondheidseisen op die machine of op dat verwant product van toepassing zijn. Bij het ontwerpen en bouwen van de machine of het verwante product wordt vervolgens rekening gehouden met de resultaten van deze risicobeoordeling om gevaren weg te nemen of, indien dat niet mogelijk is, alle relevante risico’s tot een minimum te beperken.
Via het herhalen van in de eerste alinea bedoelde risicobeoordeling en -beperking moet de fabrikant:
a)
de grenzen van de machine of het verwante product bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan;
b)
```

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-ea2b1591-2682-4971-9af0-46b468fd748c, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
nagaan welke gevaren door de machine of het verwante product kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn;
c)
de risico’s inschatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat het letsel of de aantasting zich voordoet;
d)
de risico’s beoordelen teneinde, overeenkomstig de doelstelling van deze verordening, te bepalen of risicoreductie vereist is;
e)
de gevaren wegnemen of de aan deze gevaren verbonden risico’s verminderen door de toepassing van beschermingsmaatregelen in de in punt 1.1.2, b), vastgestelde volgorde.
De risicobeoordeling en de risicoreductie omvatten de gevaren die tijdens de levenscyclus van de machine of het verwante product zouden kunnen optreden en die, op het moment dat de machine of het verwante product in de handel wordt gebracht, voorzienbaar zijn, omdat het de beoogde ontwikkeling betreft van het volledig of gedeeltelijk zelfontwikkelende gedrag of de volledig of gedeeltelijk zelfontwikkelende logica van de machine of het verwante product dat ontworpen is om met variërende niveaus van autonomie te functioneren. De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d).
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid die zijn vastgesteld in punt 1.1.2 en de voorschriften inzake markering van machines en verwante producten als bedoeld in punt 1.7.3 en inzake de gebruiksaanwijzing als bedoeld in punt 1.7.4 gelden echter in alle gevallen.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd.
4. Deze bijlage bestaat uit zes hoofdstukken. Het eerste hoofdstuk heeft een algemene werkingssfeer en is van toepassing op alle machines en verwante producten. De andere hoofdstukken betreffen bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle relevante essentiële veiligheids- en gezondheidseisen is voldaan. Bij het ontwerpen van een machine of een verwant product worden de eisen van het eerste hoofdstuk en de eisen van één of meer andere hoofdstukken in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines of verwante producten als bedoeld in punt 2.4.
5. Deze algemene beginselen zijn van toepassing op de risicobeoordeling die door de fabrikant van niet voltooide machines wordt verricht.
1. ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN
1.1. Algemeen
1.1.1. Toepasbaarheid
De verplichtingen uit hoofde van de essentiële veiligheids- en gezondheidseisen zijn van toepassing op niet voltooide machines, voor zover die eisen relevant zijn.
De relevante eisen met betrekking tot niet voltooide machines hebben geen betrekking op de eisen waaraan alleen kan worden voldaan op het moment dat de niet voltooide machine wordt ingebouwd. De in punt 1.1.2 vastgestelde beginselen van geïntegreerde veiligheid zijn echter in alle gevallen van toepassing.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat zij geschikt zijn voor hun functie, en bediend, afgesteld en onderhouden kunnen worden zonder dat personen aan een risico worden blootgesteld, waarbij niet alleen rekening wordt gehouden met de omstandigheden tijdens het beoogde gebruik, maar ook met redelijkerwijs voorzienbaar verkeerd gebruik. De beschermingsmaatregelen zijn erop gericht elk risico gedurende de te verwachten levensduur van de machine of het verwante product, met inbegrip van de fasen van het vervoer, het monteren, het ontmantelen, de buitenbedrijfstelling en de sloop, uit te sluiten.
```

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (context by lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
2.4.7.
Inspecties
De nodige meetinstrumenten moeten gemakkelijk op de machines en verwante producten kunnen worden aangesloten om de correcte werking van de machines en verwante producten te controleren.
2.4.8.
Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat duidelijk is om welk type en om welke maat het gaat.
2.4.9.
Aanduiding van het gebruikte gewasbeschermingsmiddel
In voorkomend geval moeten de machines en verwante producten een specifieke plaats hebben waar de bediener de naam kan aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is.
2.4.10.
Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie bevatten:
a)
de voorzorgsmaatregelen die bij het mengen, laden, aanbrengen, legen en reinigen, alsook bij onderhoudsbeurten en vervoer moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en de vereiste afstelling om ervoor te zorgen dat het gewasbeschermingsmiddel wordt afgezet op de doelgebieden, dat verliezen op andere gebieden tot een minimum worden beperkt en dat drift van pesticiden in het milieu wordt voorkomen, en, in voorkomend geval, om te zorgen voor de gelijkmatige verspreiding en homogene afzetting van het gewasbeschermingsmiddel;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machine of het verwante product kunnen worden gebruikt;
d)
de frequentie van de controles van en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn, zoals spuitdoppen, zeven en filters, en de correcte werking van de machine of het verwante product kunnen beïnvloeden;
```

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (cited by lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
e)
de specificatie van de kalibratie, het dagelijks onderhoud, de voorbereiding voor de winter en andere controles die nodig zijn om de correcte werking van de machine of het verwante product te garanderen;
f)
de typen gewasbeschermingsmiddelen die kunnen leiden tot een incorrecte werking van de machine of het verwante product;
g)
de boodschap dat de bediener te allen tijde op de in punt 2.4.9 bedoelde specifieke plaats de naam moet aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren, en de noodzakelijke voorzorgsmaatregelen die getroffen moeten worden;
i)
de boodschap dat de machine of het verwante product onderworpen kan zijn aan nationale eisen betreffende regelmatige inspectie door bevoegde instanties, zoals is vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad ( 5 );
j)
de onderdelen van de machine of het verwante product die geïnspecteerd moeten worden om de correcte werking van de machine of het verwante product te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE RISICO’S IN VERBAND MET DE MOBILITEIT VAN MACHINES OF VERWANTE PRODUCTEN TE VERHELPEN
Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. Algemeen
3.1.1.
Voor de toepassing van dit punt wordt verstaan onder:
a)
```

### eu-machinery-regulation-2023-1230 p-1647c3661d5181b098282cca (cited by lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
“machines of verwante producten waaraan risico’s verbonden zijn in verband met de mobiliteit ervan”:
i)
machines of verwante producten waarvan de werking hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties vereist; of
ii)
machines of verwante producten die zonder verplaatsing werken, maar die voorzien kunnen zijn van middelen om ze gemakkelijker te verplaatsen van de ene plaats naar de andere;
b)
“bestuurder”: een bediener die belast is met het verplaatsen van een machine of verwant product, die hetzij door de machine wordt meegevoerd, hetzij de machine te voet begeleidt, hetzij de machine op afstand bedient;
c)
“autonome mobiele machine”: een mobiele machine met een autonome modus waarin alle essentiële veiligheidsfuncties van de mobiele machine in het bewegings- en werkgebied ervan zijn gewaarborgd zonder permanente interactie van een bediener;
d)
“toezichthouder”: een persoon die verantwoordelijk is voor het toezicht op autonome mobiele machines;
e)
“toezichtfunctie”: niet-permanente bewaking op afstand van autonome mobiele machines door middel van een inrichting waarmee informatie of waarschuwingen kunnen worden ontvangen en beperkte opdrachten aan deze machines kunnen worden gegeven.
3.2. Werkplekken
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine of het verwante product met de gereedschappen daarvan in de redelijkerwijs voorzienbare werkomstandigheden veilig kan laten werken zonder dat de bediener of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico’s wegens ontoereikend direct zicht met behulp van passende middelen worden weggenomen.
De machine of het verwante product waarop de bestuurder wordt meegevoerd, moet zo zijn ontworpen en gebouwd dat er vanaf de bestuurdersplaats geen risico bestaat dat de bestuurder onopzettelijk met de wielen of rupsbanden in aanraking komt.
Indien de afmetingen dit toelaten en dit de risico’s niet vergroot, moet de bestuurdersplaats van een met de machine meegevoerde bestuurder zodanig zijn ontworpen en gebouwd dat zij met een cabine kan worden uitgerust. De cabine moet een ruimte bevatten waar de gebruiksaanwijzing voor de bestuurder kan worden opgeborgen.
3.2.2. Zitplaatsen
Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan bekneld kunnen raken tussen de delen van de machine en de omgeving, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4:
```

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (context by lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant de volgende beginselen toepassen, in de aangeduide volgorde:
i)
de gevaren wegnemen, of, indien dat niet mogelijk is, de risico’s tot een minimum beperken (veiligheid in het ontwerp en de bouw van de machine of het verwante product integreren);
ii)
de noodzakelijke beschermingsmaatregelen treffen voor risico’s die niet kunnen worden uitgesloten;
iii)
de gebruikers informeren over de restrisico’s ten gevolge van een tekortkoming van de getroffen beschermingsmaatregelen, aangeven of een bijzondere opleiding vereist is en aangeven of en wanneer het nodig is om persoonlijke beschermingsmiddelen te verstrekken.
c)
Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden. De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt.
d)
Bij ontwerp en bouw van machines of verwante producten moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of voorzienbaar gebruik van persoonlijke beschermingsmiddelen.
e)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat de gebruiker de veiligheidsfuncties in voorkomend geval kan testen. De machine of het verwante product moet worden geleverd met alle speciale uitrusting en toebehoren en, in voorkomend geval, met een beschrijving van specifieke functionele testprocedures die essentieel zijn om die machine of dat product veilig te kunnen testen, afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen die zijn gebruikt om een machine of een verwant product te bouwen of producten die zijn gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de gezondheid of de veiligheid van personen opleveren. Met name bij het gebruik van fluïda moeten machines en verwante producten ontworpen en gebouwd zijn om risico’s als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
Machines en verwante producten moeten worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
Een machine of een verwant product moet zodanig ontworpen en gebouwd zijn dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde onderdelen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting voorzien zijn; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
```

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (context by lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
a)
moet de machine voorzien zijn van of uitgerust worden met een beveiligingssysteem dat de personen op hun zitplaats of in de beschermende structuur houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren;
als er een aanzienlijk risico bestaat op kantelen of omslaan en het beveiligingssysteem van de machine niet wordt gebruikt, mag de machine niet kunnen bewegen;
dergelijke beveiligingssystemen moeten rekening houden met ergonomische beginselen en mogen niet geplaatst worden als daardoor het risico wordt vergroot;
b)
moet op de bestuurdersplaats worden voorzien in een visueel en akoestisch signaal dat de bestuurder waarschuwt wanneer de bestuurder zich op de bestuurdersplaats bevindt en het beveiligingssysteem niet gebruikt.
3.2.3. Plaatsen voor andere personen
Indien in verband met de gebruiksomstandigheden voorzien wordt dat af en toe of regelmatig ook andere personen dan de bestuurder op de machine meegevoerd zullen worden of ermee werken, moeten daarvoor passende plaatsen worden voorzien die het vervoer of het werk zonder risico mogelijk maken.
De tweede en derde alinea van punt 3.2.1 zijn ook van toepassing op plaatsen voorzien voor andere personen dan de bestuurder.
3.2.4. Toezichtfunctie
In voorkomend geval moeten autonome mobiele machines of verwante producten over een voor de autonome modus specifieke toezichtfunctie beschikken. Met deze functie moet de toezichthouder op afstand informatie van de machine kunnen ontvangen. De toezichtfunctie staat alleen handelingen toe om de machine op afstand te stoppen en in werking te stellen of om de machine of het verwante product naar een veilige positie te verplaatsen of in een veilige toestand te krijgen om andere risico’s te voorkomen. De functie moet zodanig zijn ontworpen en ontwikkeld dat deze handelingen alleen mogelijk zijn wanneer de toezichthouder direct of indirect het bewegings- en werkgebied van de machine kan zien en de beveiligingsinrichtingen in werking zijn.
De informatie die de toezichthouder van de machine ontvangt wanneer de toezichtfunctie actief is, moet de toezichthouder in staat stellen een volledig en juist beeld te krijgen van de werking, beweging en veilige positie van de machine in het verplaatsings- en werkgebied.
Deze informatie moet de toezichthouder waarschuwen voor onvoorziene of bestaande of dreigende gevaarlijke situaties die de interventie van de toezichthouder vereisen.
Indien de toezichtfunctie niet actief is, mag de machine niet kunnen functioneren.
3.3. Besturingssystemen
Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen.
Bij bediening op afstand moet op iedere besturingsinrichting duidelijk zijn aangegeven welke machine of welk verwant product vanaf die besturingsinrichting wordt bediend.
Het systeem voor besturing op afstand moet zo zijn ontworpen en gebouwd dat het alleen uitwerking heeft op:
a)
de machine of het verwante product in kwestie;
```

