# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 428d3dfb431cd3dfb30352b24a25cee702f1438b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 428d3dfb431cd3dfb30352b24a25cee702f1438b"
 }
]
```

## lk-21b62d3e-632a-4720-b77b-756b21a8f3a5

- inputSha256: `d8add5f93868a8162ce2efcff0995e7eb9036d88b0f841b2d00d0a28aeaa1a5f`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (cited), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-21b62d3e-632a-4720-b77b-756b21a8f3a5","kind":"obligation","title":"Regulation: internal production control CE marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet."}],"actor":{"text":"Manufacturer applying internal production control.","evidenceIds":["e1"]},"action":{"text":"Affix CE marking to each individual unit of machinery or related product meeting applicable regulatory requirements.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4

- inputSha256: `b934e24bc7bdb331aa26a6d87f255b7d72f242dc5598a2c24c0b47ffd37f1ece`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (cited), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4","kind":"obligation","title":"Regulation: manufacturer continuing type conformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-edb65e5d714e93ece1711b83","quote":"De fabrikant moet ervoor zorgen dat de machine of het verwante product blijft voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in het licht van de stand van de techniek."}],"actor":{"text":"Manufacturer with an approved type.","evidenceIds":["e1"]},"action":{"text":"Ensure machinery or related product continues to meet applicable essential health and safety requirements in light of the state of the art.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e

- inputSha256: `8f6a82a4869a81c8e939cc80010cfe6f12066e6f7d82afd3218c3149b3585ebd`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-c3866b07ceaa4a20d95d95b5 (cited), eu-machinery-regulation-2023-1230/p-554cb1fd2c55719410786eea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e","kind":"reference","title":"Annex I category of specified cold-metal presses","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3866b07ceaa4a20d95d95b5","quote":"Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s."}],"actor":{"text":"Manufacturer assessing Annex I category","evidenceIds":["e1"]},"action":{"text":"Identify the listed cold-metal presses including bending machines with manual feeding or removal and moving tool travel greater than 6 mm and speed greater than 30 mm/s.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063

- inputSha256: `be4b3933a78dc7b4ff4f163873c50d39b17effff8c486c4b6bd30772db3ca6d3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (cited), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063","kind":"obligation","title":"Regulation: declaration copy to authorities","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken."}],"actor":{"text":"Manufacturer applying internal production control.","evidenceIds":["e1"]},"action":{"text":"Provide a copy of the EU declaration of conformity to competent authorities on request.","evidenceIds":["e1"]},"conditions":[{"text":"Request from competent authorities.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d

- inputSha256: `141f97d55099a8db8b9e2436c29f2e6233a6bc1f0436c8b03b587b480cf21e71`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context), eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (cited), eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d","kind":"obligation","title":"Regulation: module C CE marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-884d0621335bbbbec8db80b3","quote":"De fabrikant moet de CE-markering aanbrengen op elke machine die of elk verwant product dat conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening."}],"actor":{"text":"Manufacturer using conformity to type based on internal production control","evidenceIds":["e1"]},"action":{"text":"Affix CE marking to each machine or related product conforming to approved type and applicable regulation requirements.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f

- inputSha256: `0cc0dc0002c17d8b3d5bd797e1fa87fbed20520a0283a7c6d2adefca5b87c8c7`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (context), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (cited), eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f","kind":"deadline","title":"Regulation: EU type-examination certificate retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e9733704d0f33a86c6bef379","quote":"De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten."}],"actor":{"text":"Manufacturer holding EU type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Keep certificate copy, annexes, supplements and technical documentation available to national authorities for at least ten years after placing on market or putting into service.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after market placement or putting into service.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9

- inputSha256: `e89639beb05d8b697dbdcf7882e28cff66b8603f4af1235be6a9e7a41fd5bd1c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (cited), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9","kind":"obligation","title":"Regulation: Module H CE marking and notified body identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5784f793e5a2863ad21b4ec6","quote":"5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Affix required CE marking and, under responsibility of notified body referred to in point 3.1, its identification number to each individual product satisfying applicable Regulation requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Full quality assurance module H; product satisfies applicable requirements.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82

- inputSha256: `f8a293ecaf8f48d3db23fb4d9c7670cfad21495018c3496cdbe008bdf39d787b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (context), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (cited), eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82","kind":"obligation","title":"EU type-examination application exclusivity declaration","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-974808e79cb20f74b05ec169","quote":"een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;"}],"actor":{"text":"Manufacturer applying for EU type-examination","evidenceIds":["e1"]},"action":{"text":"Include written declaration that the same application has not been submitted to another notified body.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-bc823ca4-fd31-4cf1-bb22-74f395640beb

- inputSha256: `837d8bbc3925247519d3189118c7d193dba2bea6244bb418dc3256be5de8b6f6`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (cited), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc823ca4-fd31-4cf1-bb22-74f395640beb","kind":"obligation","title":"EU type-examination: notification and supplementary approval of changes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-edb65e5d714e93ece1711b83","quote":"De fabrikant moet de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart, op de hoogte brengen van elke wijziging van het goedgekeurde type en van elke wijziging van de technische documentatie die van invloed kunnen zijn op de conformiteit van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen of de voorwaarden voor de geldigheid van dat certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek."}],"actor":{"text":"Manufacturer holding EU type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Notify the notified body retaining the technical documentation of changes to the approved type or technical documentation that can affect conformity or certificate validity conditions; obtain supplementary approval in the form of a supplement to the original certificate.","evidenceIds":["e1"]},"conditions":[{"text":"Changes potentially affecting conformity or certificate validity conditions.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d

- inputSha256: `5783d13817aa2422922cbbf287533775d1139a8965eea0cfcd573acdc96647cf`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (context), eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (cited), eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d","kind":"obligation","title":"Regulation: module H quality system assessment application","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e83bd70844cf17bdb683702","quote":"De fabrikant moet voor de betrokken machine of het verwante product bij een aangemelde instantie van zijn of haar keuze een aanvraag tot beoordeling van zijn of haar kwaliteitssysteem indienen."}],"actor":{"text":"Manufacturer using full quality assurance","evidenceIds":["e1"]},"action":{"text":"Apply to a notified body of choice for assessment of its quality system for the relevant machinery or related product.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063)

```text
Een verbintenis om de relevante informatie over deze niet voltooide machine door te geven indien de nationale autoriteiten daar een met redenen omkleed verzoek toe doen. Deze verbintenis moet ook een vermelding bevatten van de wijze van doorgifte en moet de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet laten.
8.
Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard.
9.
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
INTERNE PRODUCTIECONTROLE
(Module A)
1.
Met “interne productiecontrole” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 4 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product in kwestie voldoet aan de toepasselijke eisen van deze verordening.
2.
Technische documentatie
De fabrikant moet de technische documentatie opstellen die is beschreven in bijlage IV, deel A.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het vervaardigde verwante product conform is met de in punt 2 bedoelde technische documentatie en met de toepasselijke eisen van deze verordening.
4.
```

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82)

```text
CE-markering en EU-conformiteitsverklaring
4.1. De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet.
4.2. De fabrikant moet overeenkomstig artikel 21 voor elk model van machine of verwant product een EU-conformiteitsverklaring opstellen en moet deze verklaring, samen met de technische documentatie, tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking houden van de nationale autoriteiten. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
5.
Gemachtigde
De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE VII
EU-TYPEONDERZOEK
(Module B)
1.
Met “EU-typeonderzoek” wordt dat gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de aangemelde instantie het technisch ontwerp van een machine of verwant product onderzoekt om te controleren of de machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet, en zulks attesteert.
2.
Het EU-typeonderzoek moet worden verricht door middel van een beoordeling van de geschiktheid van het technisch ontwerp van de machine of het verwante product via een onderzoek van de technische documentatie, plus een onderzoek van een voor de betrokken productie representatief monster van de machine of het verwante product (productietype).
3.
Aanvraag voor het EU-typeonderzoek
De fabrikant moet een aanvraag voor het EU-typeonderzoek indienen bij een aangemelde instantie van zijn of haar keuze.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
```

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5, lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82)

```text
b)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;
c)
de technische documentatie zoals beschreven in bijlage IV, deel A;
d)
toegang tot de voor de geplande productie representatieve monsters van de machine of het verwante product. De aangemelde instantie kan meer exemplaren verlangen als dit voor het testprogramma nodig is. Voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, moeten monsters worden verstrekt die representatief zijn voor het hele gamma van verschillende gebruikers, terwijl voor machines en verwante producten die individueel zijn vervaardigd om te voldoen aan de bijzondere behoeften van een individuele gebruiker, een basismodel moet worden verstrekt.
4.
EU-typeonderzoek
De aangemelde instantie moet de volgende handelingen verrichten:
a)
de technische documentatie onderzoeken om te beoordelen of het technisch ontwerp van de machine of het verwante product geschikt is. Bij dat onderzoek hoeft geen rekening te worden gehouden met bijlage IV, deel A, tweede alinea, punten h) en l);
b)
voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, de beschrijving van de maatregelen onderzoeken om te beoordelen of zij toereikend zijn;
c)
controleren of de monsters in overeenstemming met de technische documentatie zijn vervaardigd en vaststellen welke elementen overeenkomstig de toepasselijke bepalingen van de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties zijn ontworpen, alsook welke elementen zijn ontworpen overeenkomstig andere technische specificaties;
d)
de nodige onderzoeken en tests verrichten of laten verrichten om, wanneer de fabrikant ervoor heeft gekozen de oplossingen uit de desbetreffende geharmoniseerde normen of de gemeenschappelijke specificaties die de Commissie overeenkomstig artikel 20, lid 3, heeft vastgesteld, toe te passen, te controleren of deze op de juiste wijze zijn toegepast;
e)
de nodige onderzoeken en tests verrichten of laten verrichten om, ingeval de oplossingen uit de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet zijn toegepast, te controleren of de door de fabrikant gekozen oplossingen, met inbegrip van oplossingen uit andere technische specificaties, aan de desbetreffende essentiële gezondheids- en veiligheidseisen voldoen en correct zijn toegepast.
5.
```

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (context by lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-bc823ca4-fd31-4cf1-bb22-74f395640beb)

```text
Evaluatieverslag
De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken.
6.
Certificaat van EU-typeonderzoek
6.1. Indien het type voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen, moet de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek verstrekken.
De geldigheidsduur van een nieuw certificaat en, in voorkomend geval, van een verlengd certificaat, mag niet meer dan vijf jaar bedragen.
6.2. In het certificaat van EU-typeonderzoek moeten ten minste de volgende gegevens worden opgenomen:
a)
naam, adres en identificatienummer van de aangemelde instantie;
b)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
c)
identificatie van de machine of het verwante product waarop het certificaat betrekking heeft (typenummer);
d)
een verklaring dat het type machine of verwant product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen;
e)
als de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties volledig of gedeeltelijk zijn toegepast, de referenties van die normen of gemeenschappelijke specificaties of delen daarvan;
f)
als andere technische specificaties zijn toegepast, de referenties van die technische specificaties;
g)
```

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (cited by lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4, lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f, lk-bc823ca4-fd31-4cf1-bb22-74f395640beb)

```text
de datum van afgifte, de vervaldatum en, in voorkomend geval, de datum (data) van verlenging;
h)
alle voorwaarden die aan de afgifte van het certificaat verbonden zijn.
6.3. Het certificaat van EU-typeonderzoek kan vergezeld gaan van een of meer bijlagen.
6.4. Wanneer het type niet aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, weigert de aangemelde instantie een certificaat van EU-typeonderzoek te verstrekken en brengt zij de aanvrager hiervan op de hoogte met vermelding van de precieze redenen voor de weigering.
7.
Evaluatie van het certificaat van EU-typeonderzoek
7.1. De aangemelde instantie moet zich op de hoogte houden van elke verandering in de algemeen erkende stand van de techniek; indien het goedgekeurde type vanwege deze veranderingen mogelijk niet langer aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, moet zij beoordelen of nader onderzoek nodig is. Als dit het geval is, brengt de aangemelde instantie de fabrikant daarvan op de hoogte.
7.2. De fabrikant moet de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart, op de hoogte brengen van elke wijziging van het goedgekeurde type en van elke wijziging van de technische documentatie die van invloed kunnen zijn op de conformiteit van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen of de voorwaarden voor de geldigheid van dat certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek.
7.3. De fabrikant moet ervoor zorgen dat de machine of het verwante product blijft voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in het licht van de stand van de techniek.
7.4. De fabrikant moet de aangemelde instantie verzoeken om het certificaat van EU-typeonderzoek te herzien:
a)
in geval van een wijziging van het goedgekeurde type als bedoeld in punt 7.2;
b)
in geval van een wijziging in de stand van de techniek als bedoeld in punt 7.3;
c)
uiterlijk vóór de datum waarop het certificaat verstrijkt.
In het in punt c) bedoelde geval mag de evaluatie slechts tot een vernieuwing van het certificaat van EU-typeonderzoek leiden als de fabrikant de aanvraag ten vroegste twaalf en ten laatste zes maanden vóór de vervaldatum van het certificaat van EU-typeonderzoek indient. Indien de fabrikant de bovengenoemde termijnen niet respecteert, kan de herziening alleen leiden tot een goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek en is de vervaldatum van het certificaat die van het oorspronkelijke certificaat.
7.5. De aangemelde instantie moet het type machine of verwant product onderzoeken en, indien dat nodig is in het licht van de aangebrachte wijzigingen, de relevante tests verrichten om te verifiëren dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen. Als de aangemelde instantie zich ervan heeft vergewist dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen, verlengt zij het certificaat van EU-typeonderzoek of geeft zij een aanvulling af op het oorspronkelijke certificaat van EU-typeonderzoek. De aangemelde instantie moet ervoor zorgen dat de evaluatieprocedure vóór de vervaldatum van het certificaat van EU-typeonderzoek afgerond is.
7.6. Indien de voorwaarden van punt 7.4, punten a) en b), niet vervuld zijn, moet een vereenvoudigde evaluatieprocedure worden toegepast. De fabrikant moet de aangemelde instantie het volgende verstrekken:
```

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (cited by lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4, lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d, lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f, lk-bc823ca4-fd31-4cf1-bb22-74f395640beb)

```text
a)
zijn of haar naam en adres en de gegevens ter identificatie van het betrokken certificaat van EU-typeonderzoek;
b)
de bevestiging dat er geen wijzigingen zijn aangebracht aan het goedgekeurde type bedoeld in punt 7.2, met inbegrip van materialen, onderdelen en subassemblages, noch aan de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties of andere toegepaste technische specificaties;
c)
de bevestiging dat er geen verandering is geweest in de stand van de techniek bedoeld in punt 7.3; en
d)
indien nog niet verstrekt, kopieën van de huidige producttekeningen en -foto’s, de productmarkering en informatie.
Als de aangemelde instantie heeft bevestigd dat er geen wijziging is aangebracht aan het goedgekeurde type bedoeld in punt 7.2, en dat zich geen verandering heeft voorgedaan in de stand van de techniek bedoeld in punt 7.3, moet de vereenvoudigde evaluatieprocedure worden toegepast en worden de onderzoeken en tests bedoeld in punt 7.5 niet uitgevoerd. In dat geval moet de aangemelde instantie het certificaat van EU-typeonderzoek verlengen.
De kosten die aan de verlenging verbonden zijn, moeten in verhouding staan tot de administratieve lasten die de vereenvoudigde procedure met zich meebrengt.
Indien de aangemelde instantie oordeelt dat zich een verandering in de stand van de techniek bedoeld in punt 7.3 heeft voorgedaan, moet de procedure van punt 7.5 van toepassing zijn.
7.7. Indien de aangemelde instantie naar aanleiding van de evaluatie tot de conclusie komt dat het certificaat van EU-typeonderzoek niet langer geldig is, moet de instantie het certificaat intrekken en moet de fabrikant het in de handel brengen van de machine of het verwante product in kwestie stoppen.
8.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld, op de hoogte brengen van de door haar afgegeven of ingetrokken certificaten van EU-typeonderzoek en/of aanvullingen daarop, en moet de autoriteit die haar heeft aangemeld, op gezette tijden of op verzoek een lijst verstrekken van geweigerde, geschorste of anderszins beperkte certificaten en/of aanvullingen daarop.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, ingetrokken, geschorste of anderszins beperkte certificaten van EU-typeonderzoek en/of aanvullingen daarop alsmede, op verzoek, van de door haar verstrekte certificaten van EU-typeonderzoek en/of aanvullingen daarop.
De Commissie, de lidstaten en de andere aangemelde instanties kunnen op verzoek een kopie van de certificaten van EU-typeonderzoek en aanvullingen daarop ontvangen. De Commissie en de lidstaten kunnen op verzoek een kopie van de technische documentatie en de resultaten van het door de aangemelde instantie verrichte onderzoek ontvangen.
De aangemelde instantie moet een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, alsook het technisch dossier, met inbegrip van de door de fabrikant overgelegde documentatie, bewaren voor een periode van vijf jaar na het einde van de geldigheidsduur van dat certificaat.
9.
De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten.
10.
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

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

### eu-machinery-regulation-2023-1230 p-c3866b07ceaa4a20d95d95b5 (cited by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
5.
Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6.
Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7.
Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8.
Draagbare kettingzaagmachines voor houtbewerking.
9.
Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10.
Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11.
Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12.
De volgende types machines voor ondergrondse werkzaamheden:
12.1.
locomotieven en remwagens;
12.2.
hydraulische wandelondersteuningen.
```

### eu-machinery-regulation-2023-1230 p-554cb1fd2c55719410786eea (context by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

```text
13.
Met de hand geladen vuilniswagens met perssysteem.
14.
Hijs- en hefwerktuigen voor het heffen van personen of van personen en goederen waarbij een gevaar voor een vrije val van meer dan drie meter bestaat.
15.
Beveiligingsinrichtingen voor de detectie van personen.
16.
Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van dit deel bedoelde machines.
17.
Logische eenheden ter verzekering van veiligheidsfuncties.
18.
Kantelbeveiligingsinrichtingen (ROPS).
19.
Constructies ter bescherming tegen vallende voorwerpen (FOPS).
BIJLAGE II
INDICATIEVE LIJST VAN VEILIGHEIDSCOMPONENTEN
1. Afschermingen voor verwijderbare mechanische overbrengingssystemen.
2. Beveiligingsinrichtingen voor de detectie van personen.
3. Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van deel B van bijlage I bedoelde machines.
4. Logische eenheden ter verzekering van veiligheidsfuncties.
```

### eu-machinery-regulation-2023-1230 p-884d0621335bbbbec8db80b3 (cited by lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d, lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
De gemachtigde van de fabrikant kan de in punt 3 bedoelde aanvraag indienen en de in de punten 7.2, 7.4 en 9 vermelde verplichtingen vervullen, op voorwaarde dat deze in het mandaat worden gespecificeerd.
BIJLAGE VIII
CONFORMITEIT MET HET TYPE OP BASIS VAN INTERNE PRODUCTIECONTROLE
(Module C)
1.
Met “conformiteit met het type op basis van interne productiecontrole” wordt het gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de fabrikant de verplichtingen van de punten 2 en 3 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening.
2.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het verwante product conform is met het type als beschreven in het certificaat van EU-typeonderzoek en met de toepasselijke eisen van deze verordening.
3.
CE-markering en EU-conformiteitsverklaring
3.1. De fabrikant moet de CE-markering aanbrengen op elke machine die of elk verwant product dat conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening.
3.2. De fabrikant moet voor een model van machine of verwant product een EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
4.
Gemachtigde
De in punt 3 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE IX
CONFORMITEIT OP BASIS VAN VOLLEDIGE KWALITEITSBORGING
(Module H)
```

### eu-machinery-regulation-2023-1230 p-3e83bd70844cf17bdb683702 (cited by lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
1.
Met “conformiteit op basis van volledige kwaliteitsborging” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet.
2.
Fabricage
De fabrikant moet op het ontwerp, het vervaardigen, de eindproductcontrole en de test van de betrokken machine of het verwante product een goedgekeurd kwaliteitssysteem als bedoeld in punt 3 toepassen, waarop overeenkomstig punt 4 toezicht wordt uitgeoefend.
3.
Kwaliteitssysteem
3.1. De fabrikant moet voor de betrokken machine of het verwante product bij een aangemelde instantie van zijn of haar keuze een aanvraag tot beoordeling van zijn of haar kwaliteitssysteem indienen.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie als omschreven in bijlage IV, deel A, punten a) tot en met g), i) tot en met k), m) en o), voor één model van elke categorie te vervaardigen machines of verwante producten.
c)
de documentatie over het kwaliteitssysteem; en
d)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
3.2. Het kwaliteitssysteem moet waarborgen dat de machines of verwante producten in overeenstemming zijn met de toepasselijke eisen van deze verordening.
Alle door de fabrikant vastgestelde gegevens, eisen en bepalingen moeten systematisch en geordend worden gebundeld in een document met schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies. Aan de hand van deze documentatie van het kwaliteitssysteem moeten de kwaliteitsprogramma’s, -plannen, -handboeken en -dossiers eenduidig kunnen worden geïnterpreteerd.
De documentatie moet met name een behoorlijke beschrijving bevatten van:
```

### eu-machinery-regulation-2023-1230 p-3248d79f6f4f2145d3f103c4 (context by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
a)
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot ontwerp- en productkwaliteit;
b)
de specificaties van het technisch ontwerp, met inbegrip van normen, die worden toegepast en, indien de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet volledig worden toegepast, de middelen, inclusief andere technische specificaties waarmee wordt gewaarborgd dat aan de essentiële gezondheids- en veiligheidseisen van deze verordening die op de machine of het verwante product van toepassing zijn, wordt voldaan;
c)
de controle- en keuringstechnieken voor het ontwerp, de procedés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machine of het verwante product;
d)
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procedés, alsmede de in dat verband systematisch toe te passen maatregelen;
e)
de onderzoeken en tests die vóór, tijdens en na het vervaardigen worden verricht en de frequentie waarmee dat zal gebeuren;
f)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.;
g)
de middelen om toezicht te houden op het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem.
3.3. De aangemelde instantie moet het kwaliteitssysteem beoordelen om te controleren of het aan de in punt 3.2 bedoelde eisen voldoet.
Zij moet veronderstellen dat aan deze eisen wordt voldaan indien de elementen van het kwaliteitssysteem voldoen aan de desbetreffende specificaties van de relevante geharmoniseerde norm.
Het auditteam moet ervaring hebben met kwaliteitsmanagementsystemen; bovendien moet ten minste één lid van het team ervaring hebben met beoordelingen op het gebied van de betrokken machine of het verwante product en de betrokken technologie en op de hoogte zijn van de essentiële gezondheids- en veiligheidseisen in bijlage III. De audit moet een inspectiebezoek aan de fabrikant omvatten. Het auditteam moet de in punt 3.1, b), bedoelde technische documentatie evalueren om te controleren of de fabrikant zich bewust is van de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III en het vereiste onderzoek kan verrichten om te waarborgen dat de machine of het verwante product aan die eisen voldoet.
De fabrikant of de gemachtigde van de fabrikant moet van de beslissing in kennis worden gesteld.
In deze kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4. De fabrikant moet zich ertoe verbinden de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
```

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (cited by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
3.5. De fabrikant moet de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte brengen van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie moet de voorgestelde wijzigingen beoordelen en beslissen of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde eisen dan wel of een nieuwe beoordeling noodzakelijk is.
Zij moet de fabrikant van haar besluit in kennis stellen. De kennisgeving moet de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit bevatten.
4.
Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2. De fabrikant moet de aangemelde instantie voor beoordelingsdoeleinden toegang verlenen tot de ontwerp-, fabricage-, inspectie-, test- en opslagruimten en haar alle nodige informatie verstrekken, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen, tests enz.;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens, rapporten betreffende de kwalificaties van het betrokken personeel enz.
4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken.
4.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken aan de fabrikant brengen. Bij die bezoeken kan de aangemelde instantie zo nodig producttests verrichten of laten verrichten om te controleren of het kwaliteitssysteem goed functioneert. Zij moet de fabrikant een verslag van het bezoek en, indien tests zijn verricht, een testverslag verstrekken.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet.
5.2. De fabrikant moet voor elk model van machine of verwant product een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
```

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (context by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
6.
De fabrikant moet gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld de volgende gegevens ter beschikking van de nationale autoriteiten houden:
a)
de in punt 3.1, b), bedoelde technische documentatie;
b)
de in punt 3.1, c), bedoelde documentatie over het kwaliteitssysteem;
c)
de informatie over de in punt 3.5 bedoelde wijzigingen zoals deze zijn goedgekeurd;
d)
de in de punten 3.5, 4.3 en 4.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
7.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld op de hoogte brengen van de besluiten betreffende verleende of ingetrokken goedkeuringen voor kwaliteitssystemen en deze autoriteit op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte besluiten tot goedkeuring van kwaliteitssystemen verstrekken.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, geschorste of ingetrokken besluiten tot goedkeuring van kwaliteitssystemen alsmede, op verzoek, van de door haar verleende besluiten tot goedkeuring van kwaliteitssystemen.
8.
Gemachtigde
De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn.
BIJLAGE X
CONFORMITEIT OP BASIS VAN EENHEIDSKEURING
(Module G)
1.
```

