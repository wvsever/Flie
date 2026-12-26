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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 87711119d5b3e6f78cd2331af0c441a4a5d1b7d1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 87711119d5b3e6f78cd2331af0c441a4a5d1b7d1"
 }
]
```

## lk-17e89d2c-949a-442a-87e8-bd46f07a93a0

- inputSha256: `874b516f9eb05505612c7155dc9e4f5135a56dc531e9092ff25cc60c021a14d1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17e89d2c-949a-442a-87e8-bd46f07a93a0","kind":"obligation","title":"Directive: stop market placement if EC type-examination not renewed","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Stop placing the machinery concerned on the market if EC type-examination certificate validity is not extended.","evidenceIds":["e1"]},"conditions":[{"text":"EC type-examination validity not extended.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2

- inputSha256: `195c85a539e3ccede03f64fc66e09e3753449e1e2172b0dc17ab3c6dc1a73f81`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (context), eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (cited), eu-machinery-directive-2006-42/p-7363ea3b486eefc7ab840cc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2","kind":"deadline","title":"Full quality assurance: periodic audit coverage","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cc26a72ec76df1a44e5dd6e6","quote":"De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd."}],"actor":{"text":"Notified body supervising an approved quality system.","evidenceIds":["e1"]},"action":{"text":"Plan periodic audits to cover all elements in each three-year period.","evidenceIds":["e1"]},"timing":[{"text":"All elements audited in each three-year period.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008

- inputSha256: `802baa6226df3b015cabd5fc0642b97757f57f60052cc8142e214944215bad9c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-6b1fd6ad44b2d4c889616bde (context), eu-machinery-directive-2006-42/p-fdab5a15d9427fe6aed3af34 (cited), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008","kind":"obligation","title":"Machinery directive national penalties","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-fdab5a15d9427fe6aed3af34","quote":"De lidstaten stellen de regels vast inzake de sancties die van toepassing zijn op overtredingen van de ter uitvoering van deze richtlijn vastgestelde nationale bepalingen en nemen de nodige maatregelen om de toepassing van die sancties te verzekeren."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-fdab5a15d9427fe6aed3af34","quote":"De sancties moeten doeltreffend, evenredig en afschrikkend zijn."}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Establish and enforce effective, proportionate and dissuasive penalties for breaches of national implementing provisions.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a11d26e2-13c4-4d58-ae64-a22fec451169

- inputSha256: `f245e4f4800cd76ecf9d70fef5be003f5cb6ef7559d07ef5be9a2bb6d07d34ff`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context), eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (cited), eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a11d26e2-13c4-4d58-ae64-a22fec451169","kind":"obligation","title":"Full quality assurance: proposed quality-system changes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a2b5050195980d2ad1e7507b","quote":"De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem."}],"actor":{"text":"Manufacturer or authorised representative under the full quality assurance procedure.","evidenceIds":["e1"]},"action":{"text":"Notify the notified body that approved the quality system of each proposed change to it.","evidenceIds":["e1"]},"conditions":[{"text":"The quality system was approved by that notified body.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002

- inputSha256: `6620bc051639b06661b1cae5d87f881296df49fba7b1bacb096a9e5fd3815757`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (context), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (cited), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002","kind":"exception","title":"Machinery temporary laboratory research exclusion","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-03a902515415f41c171e2c06","quote":"machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;"}],"actor":{"text":"Manufacturer or user of research machinery","evidenceIds":["e1"]},"action":{"text":"Article 1(2)(h) excludes machinery specifically designed and constructed for research purposes for temporary laboratory use.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014

- inputSha256: `b609cfeb8e691ff580c107c082119f1f34c4d5032b2efac97aa2067ca720d734`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","kind":"obligation","title":"Machinery conformity documentation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"overeenkomstig artikel 16 de CE-markering aanbrengen."}],"actor":{"text":"Machinery manufacturer or authorised representative","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Before placing machinery on market or putting into service, ensure safety compliance, technical file, instructions, conformity assessment, EC declaration and CE marking.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Before placing on market and/or putting into service.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Check Belgian implementation and Regulation 2023/1230 transition (general application 20 January 2027, subject to exceptions); product design obligations are not automatically employer inspection duties. https://eur-lex.europa.eu/eli/reg/2023/1230/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: split into lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c (point (a)), lk-b667c243-da9f-400b-806b-92787bd0c5db (point (b)), lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf (point (c)), lk-265b2972-c840-4904-8b19-20c4f3e15792 (point (d)), lk-58454ee9-6088-44fb-be9a-3a2ee249375a (point (e)), lk-6ad58e63-c959-46b1-b29d-82b11158daa9 (point (f)), one record for each duty of Article 5(1) of Directive 2006/42/EC. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the six separate duties of Article 5(1)(a) to (f) of Directive 2006/42/EC; review claude-20261223-b29-rv3 asked for a split. Original meaning and history are kept.","successorIds":["lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c","lk-b667c243-da9f-400b-806b-92787bd0c5db","lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf","lk-265b2972-c840-4904-8b19-20c4f3e15792","lk-58454ee9-6088-44fb-be9a-3a2ee249375a","lk-6ad58e63-c959-46b1-b29d-82b11158daa9"]}}
```

## lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce

- inputSha256: `6ffdc6c759751452f24bd59697ffb3ab08c52d1eda2cf3e4aee6fff4bbdd0f57`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce","kind":"deadline","title":"Directive: EC type-examination five-year review","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren."}],"actor":{"text":"Manufacturer holding EC type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Request the notified body to review certificate validity every five years.","evidenceIds":["e1"]},"timing":[{"text":"Every five years.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-d847f682-d00d-4c44-849b-4b89ef732c61

- inputSha256: `5d05963a2c04b589044aba89b2b3ad8c563c60c8c4861fac66aacda4e1d3c674`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (cited), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d847f682-d00d-4c44-849b-4b89ef732c61","kind":"obligation","title":"Fixed landing machinery: stationary carrier during access","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen."}],"actor":{"text":"Manufacturer designing fixed-landing machinery.","evidenceIds":["e1"]},"action":{"text":"Design the machinery so that its carrier stays stationary while people have access, particularly during loading and unloading.","evidenceIds":["e1"]},"conditions":[{"text":"People have access to the carrier.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-e095b416-c2d8-41cd-a41e-40f393291799

- inputSha256: `e3272ece1c2db6b7c1fa43fe9d3e4b564419ff4ddd51ac9a88102b0373da0071`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context), eu-machinery-directive-2006-42/p-165a0960e5787b5dfc9dbb52 (cited), eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e095b416-c2d8-41cd-a41e-40f393291799","kind":"deadline","title":"Directive: technical file availability","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-165a0960e5787b5dfc9dbb52","quote":"Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten."}],"actor":{"text":"Manufacturer responsible for the Annex VII technical file.","evidenceIds":["e1"]},"action":{"text":"Keep the technical file available to competent Member State authorities for at least ten years after manufacture or, for series production, the last unit produced.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after manufacture or the last unit produced in a series.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3

- inputSha256: `8cefff7652f8c7a3045e0ea650796f3e6ab1b251926a67ee627765b7b15de05b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (cited), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3","kind":"obligation","title":"Directive: pesticide machinery calibration and maintenance instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e3a40ed350dc690956c1f770","quote":"specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;"}],"actor":{"text":"Manufacturer of pesticide application machinery","evidenceIds":["e1"]},"action":{"text":"Specify calibration, daily maintenance, winter preparation and other checks necessary for correct operation in the instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9

- inputSha256: `b53e67d42083d732c70a8afebeb41c064646b58583a15e9d543db1425d2da517`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (cited), eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9","kind":"deadline","title":"Directive: original incorporation declaration retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-682550577e12b75390a5819a","quote":"De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine."}],"actor":{"text":"Manufacturer or authorised representative of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Retain the original EC declaration of incorporation for at least ten years after the last manufacturing date.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after the last manufacturing date.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-ab43fd43555fe8f7b0e3a9bf (context by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce)

```text
3. De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn.
BIJLAGE IX
EG-typeonderzoek
EG-typeonderzoek: de handeling waarbij een aangemelde instantie vaststelt en verklaart dat een representatief model van de in bijlage IV bedoelde machine (hierna „het type” genoemd) aan de bepalingen van deze richtlijn voldoet.
1. Voor ieder type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder A, samen.
2. Voor ieder type vraagt de fabrikant of diens gemachtigde bij een aangemelde instantie van zijn keuze een EG-typeonderzoek aan.
De aanvraag omvat:
—
naam en adres van de fabrikant en, in voorkomend geval, van diens gemachtigde,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend,
—
het technische dossier.
Bovendien stelt de aanvrager een exemplaar van het type ter beschikking van de aangemelde instantie. De aangemelde instantie kan om meer exemplaren verzoeken indien dit nodig is voor het keuringsprogramma.
3. De aangemelde instantie verricht de volgende handelingen:
3.1.
onderzoekt het technische dossier, controleert of het type in overeenstemming hiermee is vervaardigd en identificeert de onderdelen die zijn ontworpen overeenkomstig de toepasselijke bepalingen van de in artikel 7, lid 2, bedoelde normen, alsook de onderdelen die zijn ontworpen zonder dat de desbetreffende bepalingen van die normen in acht werden genomen;
3.2.
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om na te gaan of de door de fabrikant gekozen oplossingen aan de essentiële gezondheids- en veiligheidseisen van de richtlijn voldoen ingeval de in artikel 7, lid 2, bedoelde normen niet zijn toegepast;
3.3.
```

### eu-machinery-directive-2006-42 p-6e01967bb1a7c01ea9cb11ff (cited by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce)

```text
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om, indien de in artikel 7, lid 2, bedoelde geharmoniseerde normen zijn gehanteerd, na te gaan of deze ook daadwerkelijk zijn toegepast;
3.4.
stelt in overleg met de aanvrager de plaats vast waar wordt gecontroleerd of het type gebouwd is in overeenstemming met het betrokken technische dossier en waar de noodzakelijke onderzoeken, metingen en proeven zullen worden verricht.
4. Indien het type aan de bepalingen van deze richtlijn voldoet, verstrekt de aangemelde instantie een verklaring van EG-typeonderzoek aan de aanvrager. Op de verklaring staan de naam en het adres van de fabrikant en diens gemachtigde, de nodige gegevens ter identificatie van het goedgekeurde type, de controlebevindingen en de eventuele voorwaarden waaronder de verklaring geldig is.
De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten.
5. Indien het type niet aan de bepalingen van deze richtlijn voldoet, weigert de aangemelde instantie de aanvrager een verklaring van EG-typeonderzoek te verstrekken en motiveert zij de weigering uitvoerig. Zij stelt de aanvrager, de overige aangemelde instanties en de lidstaat die haar heeft aangemeld in kennis. Er moet in een beroepsprocedure worden voorzien.
6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen.
7. De Commissie, de lidstaten en de overige aangemelde instanties kunnen desgewenst een afschrift van de verklaringen van EG-typeonderzoek krijgen. Als zij hiertoe een met redenen omkleed verzoek indienen, kunnen de Commissie en de lidstaten ook een afschrift van het technische dossier en van de resultaten van door de aangemelde instantie uitgevoerde onderzoeken krijgen.
8. De dossiers en de briefwisseling betreffende de EG-typeonderzoeksprocedures worden opgesteld in de officiële Gemeenschapstaal/talen van de lidstaat waar de aangemelde instantie gevestigd is, dan wel in een door deze instantie geaccepteerde officiële Gemeenschapstaal.
9. Geldigheid van de verklaring van EG-typeonderzoek
9.1. De aangemelde instantie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de verklaring van EG-typeonderzoek geldig blijft. Zij brengt de fabrikant op de hoogte van elke belangrijke wijziging die gevolgen kan hebben voor de geldigheid van de verklaring. De aangemelde instantie trekt verklaringen die niet meer geldig zijn in.
9.2. De fabrikant van de machine in kwestie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de betrokken machine aan de desbetreffende stand van de techniek voldoet.
9.3. De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren.
Indien de aangemelde instantie oordeelt dat, rekening houdend met de stand van de techniek, de verklaring geldig blijft, verlengt zij de geldigheidsduur van de verklaring voor een nieuwe periode van vijf jaar.
De fabrikant en de aangemelde instantie bewaren een afschrift van deze verklaring, van het technische dossier en van alle desbetreffende documenten voor een periode van 15 jaar na de datum waarop de verklaring is afgegeven.
9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine.
BIJLAGE X
Volledige kwaliteitsborging
Deze bijlage beschrijft de beoordeling van de overeenstemming van de in bijlage IV bedoelde machines door middel van een systeem voor volledige kwaliteitsborging. Het beschrijft de procedure op grond waarvan een aangemelde instantie het kwaliteitssysteem evalueert en goedkeurt, en toeziet op de toepassing ervan.
1. De fabrikant hanteert een goedgekeurd kwaliteitssysteem voor ontwerp, fabricage, eindcontrole en testen als omschreven in punt 2 en is onderworpen aan het in punt 3 omschreven toezicht.
```

### eu-machinery-directive-2006-42 p-02d6bc769327c8c4a8ac2767 (context by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-a11d26e2-13c4-4d58-ae64-a22fec451169, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce)

```text
2. Kwaliteitssysteem
2.1. De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan.
Deze aanvraag bevat de volgende gegevens:
—
naam en adres van de fabrikant en, in voorkomend geval, diens gemachtigde,
—
de plaatsen van ontwerp, fabricage, inspectie, testen en opslag van de machines,
—
het in bijlage VII, onder A, beschreven technisch dossier voor één model van elke van de in bijlage IV opgesomde categorieën machines die hij wil gaan fabriceren,
—
de documentatie over het kwaliteitssysteem,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.2. Het kwaliteitssysteem moet waarborgen dat de machines in overeenstemming zijn met de bepalingen van deze richtlijn. Alle door de fabrikant gevolgde beginselen, eisen en bepalingen moeten systematisch en ordelijk worden aangegeven in een documentatie van schriftelijk vastgelegde maatregelen, procedures en instructies. De documentatie over het kwaliteitssysteem moet ervoor zorgen dat de kwaliteits- en proceduremaatregelen, zoals kwaliteitsprogramma's, -plannen, -handleidingen en -rapporten, door iedereen op dezelfde manier kunnen worden geïnterpreteerd.
De documentatie bevat met name een deugdelijke beschrijving van:
—
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot het ontwerp en de kwaliteit van de machines,
—
de technische specificaties van het ontwerp, met inbegrip van de normen die zullen worden toegepast en, indien de in artikel 7, lid 2, bedoelde normen niet volledig worden toegepast, de middelen die worden aangewend om te waarborgen dat aan de essentiële gezondheids- en veiligheidseisen van deze richtlijn wordt voldaan,
—
```

### eu-machinery-directive-2006-42 p-a2b5050195980d2ad1e7507b (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-a11d26e2-13c4-4d58-ae64-a22fec451169)

```text
de controle- en keuringstechnieken voor het ontwerp, de procédés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machines waarop deze richtlijn betrekking heeft,
—
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procédés, alsmede de in dat verband systematisch toe te passen maatregelen,
—
de onderzoeken en testen die voor, tijdens en na de fabricage zullen worden verricht en de frequentie waarmee dat gebeurt,
—
de kwaliteitsrapporten, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.,
—
de middelen om controle uit te oefenen op het bereiken van de vereiste ontwerp- en productkwaliteit van de machine en de doeltreffende werking van het kwaliteitssysteem.
2.3. De aangemelde instantie evalueert het kwaliteitssysteem om na te gaan of dit aan de in punt 2.2 bedoelde eisen voldoet.
Onderdelen van het kwaliteitssysteem die overeenkomen met de desbetreffende geharmoniseerde norm, worden geacht te voldoen aan de desbetreffende in punt 2.2 bedoelde eisen.
Ten minste één lid van het beoordelingsteam moet ervaring hebben met het evalueren van de technologie van de machines. De evaluatieprocedure omvat een inspectiebezoek aan de installaties van de fabrikant. Bij de evaluatie verricht het beoordelingsteam een onderzoek naar de technische dossiers als bedoeld in punt 2.1, tweede alinea, derde streepje, waarbij wordt nagegaan of zij voldoen aan de relevante gezondheids- en veiligheidseisen.
De fabrikant of diens gemachtigde wordt van de beslissing in kennis gesteld. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit. Er moet in een beroepsprocedure worden voorzien.
2.4. De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en te zorgen dat het passend en doeltreffend blijft.
De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem nog steeds aan de in punt 2.2, bedoelde eisen voldoet dan wel of een nieuwe evaluatie noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit.
3. Toezicht onder verantwoordelijkheid van de aangemelde instantie
3.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
3.2. De fabrikant verleent de aangemelde instantie voor inspectiedoeleinden toegang tot de ontwerp-, fabricage-, controle-, test- en opslagruimten en verstrekt haar alle nodige informatie, met name:
```

### eu-machinery-directive-2006-42 p-cc26a72ec76df1a44e5dd6e6 (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-a11d26e2-13c4-4d58-ae64-a22fec451169)

```text
—
de documentatie over het kwaliteitssysteem,
—
kwaliteitsrapporten die volgens het aan ontwerpen gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals resultaten van analysen, berekeningen, testen enz.,
—
kwaliteitsrapporten die volgens het aan de fabricage gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.
3.3. De aangemelde instantie verricht periodieke controles om erop toe te zien dat de fabrikant het kwaliteitssysteem handhaaft en toepast; hij verstrekt een controleverslag aan de fabrikant. De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd.
3.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken brengen aan de fabrikant. Over de noodzaak en frequentie van dergelijke extra bezoeken beslist de aangemelde instantie op basis van een door haar gehanteerd bezoekcontrolesysteem. Hierbij wordt in het bijzonder gelet op:
—
de resultaten van vorige controlebezoeken,
—
de noodzaak erop toe te zien dat corrigerende maatregelen ook daadwerkelijk worden uitgevoerd,
—
in voorkomend geval, aan de goedkeuring van het systeem verbonden speciale voorwaarden,
—
belangrijke wijzigingen in de productieorganisatie, -maatregelen of -technieken.
Bij die bezoeken kan de aangemelde instantie zo nodig testen verrichten of laten verrichten om zich van de goede werking van het kwaliteitssysteem te vergewissen. Zij verstrekt de fabrikant een verslag van het bezoek en, voorzover van toepassing, een testrapport.
4. De fabrikant of zijn gemachtigde houdt gedurende een periode van tien jaar na de laatste fabricagedatum de volgende gegevens ter beschikking van de nationale autoriteiten:
—
de in punt 2.1 bedoelde documentatie,
```

### eu-machinery-directive-2006-42 p-7363ea3b486eefc7ab840cc3 (context by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2)

```text
—
de in punt 2.4, derde en vierde alinea, en in de punten 3.3 en 3.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
BIJLAGE XI
Door de lidstaten in acht te nemen minimumcriteria voor de aanmelding van instanties
1. De keuringsinstantie, de directeur ervan en het met de keuring belaste personeel mogen niet de ontwerper, de fabrikant, de leverancier of de installateur zijn van de machines die zij keuren, noch de gemachtigde van een der genoemde personen. Zij mogen bij het ontwerp, de bouw, de verkoop of het onderhoud van deze machines noch rechtstreeks, noch als gemachtigden van de betrokken partijen optreden. Een eventuele uitwisseling van technische informatie tussen fabrikant en keuringsinstantie wordt door deze bepaling niet uitgesloten.
2. De keuringsinstantie en het personeel voeren de keuring met de grootste mate van beroepsintegriteit en technische bekwaamheid uit; zij moeten vrij zijn van elke pressie en beïnvloeding, met name van financiële aard, die hun beoordeling of de uitslagen van hun keuring kan beïnvloeden, inzonderheid van personen of groepen van personen die belang hebben bij de resultaten van de keuring.
3. De keuringsinstantie moet voor iedere categorie machines waarvoor zij is aangemeld, over personeel met toereikende en relevante technische kennis en ervaring beschikken om de beoordeling van de overstemming te kunnen verrichten. Zij moet de nodige middelen hebben om de met de uitvoering van de keuringen verbonden technische en administratieve taken op passende wijze te vervullen; tevens moet zij toegang hebben tot het nodige materieel voor bijzondere keuringen.
4. Het met keuringen belaste personeel moet:
—
een goede technische en beroepsopleiding hebben genoten,
—
een behoorlijke kennis bezitten van de voorschriften betreffende de keuringen die het verricht en voldoende ervaring met deze keuringen hebben,
—
de vereiste bekwaamheid bezitten om op grond van de verrichte keuringen verklaringen, processen-verbaal en rapporten op te stellen.
5. De onafhankelijkheid van het personeel dat met de keuringen is belast, moet zijn gewaarborgd. De bezoldiging van een functionaris mag niet afhangen van het aantal keuringen dat hij verricht, noch van de uitslag van deze keuringen.
6. De keuringsinstantie moet een aansprakelijkheidsverzekering afsluiten, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de staat wordt gedekt of de keuringen rechtstreeks door de lidstaat worden verricht.
7. Het personeel van de keuringsinstantie is gebonden aan het beroepsgeheim ten aanzien van al hetgeen het bij de uitoefening van zijn taak in het kader van de richtlijn of van de bepalingen van nationaal recht die daaraan uitvoering geven, ter kennis is gekomen (behalve tegenover de ter zake bevoegde overheidsinstanties van de staat waarin de keuringsinstantie haar werkzaamheden uitoefent).
8. De aangemelde instanties nemen deel aan de coördinerende werkzaamheden. Zij nemen ook rechtstreeks deel aan of zijn vertegenwoordigd in het overleg betreffende de Europese normalisatie, of zorgen ervoor dat zij van de toepasselijke normen op de hoogte zijn.
9. De lidstaten kunnen alle maatregelen treffen die zij noodzakelijk achten om ervoor te zorgen dat, wanneer de activiteiten van een aangemelde instantie worden beëindigd, de dossiers van de cliënten van die instantie aan een andere instantie worden overgedragen of ter beschikking worden gesteld van de lidstaat die de instantie heeft aangemeld.
BIJLAGE XII
```

### eu-machinery-directive-2006-42 p-6b1fd6ad44b2d4c889616bde (context by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 22
Comité
1.
De Commissie wordt bijgestaan door een comité, hierna „het comité” genoemd.
2.
Wanneer naar dit lid wordt verwezen, zijn de artikelen 3 en 7 van Besluit 1999/468/EG van toepassing, met inachtneming van artikel 8 van dat besluit.
▼M5
3.
Indien naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad ( 9 ) van toepassing.
▼M6
4.
Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 daarvan, van toepassing.
▼M1 —————
▼B
```

### eu-machinery-directive-2006-42 p-fdab5a15d9427fe6aed3af34 (cited by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 23
Sancties
De lidstaten stellen de regels vast inzake de sancties die van toepassing zijn op overtredingen van de ter uitvoering van deze richtlijn vastgestelde nationale bepalingen en nemen de nodige maatregelen om de toepassing van die sancties te verzekeren. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten delen deze bepalingen uiterlijk op 29 juni 2008 en latere wijzigingen zo spoedig mogelijk aan de Commissie mee.
▼M4 —————
▼B
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (context by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
a)
veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;
b)
specifiek voor kermissen en/of amusementsparken bestemd materieel;
c)
machines die speciaal zijn ontworpen of in bedrijf zijn gesteld voor nucleaire doeleinden en waarvan een defect uitstoot van radioactiviteit tot gevolg kan hebben;
d)
wapens, met inbegrip van vuurwapens;
e)
de volgende vervoermiddelen:
▼M3
—
landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,
▼B
—
motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
voertuigen die vallen onder Richtlijn 2002/24/EG van het Europees Parlement en de Raad van 18 maart 2002 betreffende de goedkeuring van twee- of driewielige motorvoertuigen ( 2 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden, en
```

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (cited by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
—
vervoermiddelen voor het vervoer door de lucht, over het water en over spoornetten met uitzondering van daarop aangebrachte machines;
f)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen en/of eenheden zijn geïnstalleerd;
g)
machines die specifiek voor militaire of politiële doeleinden zijn ontworpen en geproduceerd;
h)
machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;
i)
mijnliften;
j)
machines voor het verplaatsen van kunstenaars tijdens een optreden;
k)
elektrische en elektronische apparatuur binnen volgende gebieden, voorzover deze vallen onder Richtlijn 73/23/EEG van de Raad van 19 februari 1973 betreffende de onderlinge aanpassing van de wettelijke voorschriften der lidstaten inzake elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen ( 3 ):
—
huishoudelijke apparaten die voor privégebruik zijn bestemd,
—
audio- en videoapparatuur,
—
apparatuur die wordt gebruikt in de informatietechnologie,
```

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
—
gewone kantoormachines,
—
schakelmaterieel en besturingsapparatuur voor laagspanning,
—
elektromotoren;
l)
de volgende hoogspanningsinstallaties:
—
schakelmaterieel en besturingsapparatuur,
—
transformators.
```

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014)

```text
Artikel 4
Markttoezicht
▼M2
1.
De lidstaten treffen alle dienstige maatregelen om te waarborgen dat machines uitsluitend in de handel gebracht en/of in bedrijf gesteld kunnen worden indien zij voldoen aan de erop van toepassing zijnde bepalingen van de richtlijn en geen gevaar opleveren voor de veiligheid en de gezondheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, het milieu, wanneer zij op passende wijze worden geïnstalleerd en onderhouden en overeenkomstig hun bestemming of in redelijkerwijze voorzienbare omstandigheden worden gebruikt.
▼B
2.
De lidstaten treffen alle dienstige maatregelen om ervoor te zorgen dat niet voltooide machines uitsluitend in de handel kunnen worden gebracht indien zij voldoen aan de erop van toepassing zijnde bepalingen van deze richtlijn.
3.
Door de lidstaten worden autoriteiten gecreëerd of aangewezen die bevoegd zijn om te controleren of machines en niet voltooide machines met de leden 1 en 2 in overeenstemming zijn.
4.
De lidstaten stellen de taken, organisatie en bevoegdheden van de in lid 3 bedoelde bevoegde autoriteiten vast en stellen de Commissie en de andere lidstaten hiervan en van eventuele latere wijzigingen in kennis.
```

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014)

```text
Artikel 5
In de handel brengen en in bedrijf stellen
1.
De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:
a)
zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;
b)
zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;
c)
inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;
d)
de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;
e)
de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;
f)
overeenkomstig artikel 16 de CE-markering aanbrengen.
2.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld.
3.
De fabrikant of diens gemachtigde moet, ten behoeve van de in artikel 12 bedoelde procedure, beschikken over of toegang hebben tot de middelen die nodig zijn om zich ervan te vergewissen dat de machine voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage I.
```

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

```text
de gebruikscoëfficiënt van kabels of stroppen van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor de beoogde gebruiksomstandigheden. Indien dit niet het geval is, wordt de coëfficiënt in de regel op een hogere waarde vastgelegd om een gelijkwaardig veiligheidsniveau te bieden. Kabels of stroppen van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van de zwakste draad, het aantal draden en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk van de onder a), b), c) en d) genoemde typen onderdelen de passende proeven verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine waarop zij zijn aangebracht veilig blijft.
a)
De machine moet zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van haar componenten binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
De machine moet zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken wanneer de krachtbron geheel of gedeeltelijk uitvalt of zelfs wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen bij de behandeling van lasten
```

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (cited by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

```text
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de bedienende stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico's in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, geplet kunnen worden tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of van mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
Risico's in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Deze afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting bediend door de positie van de drager, ter voorkoming van:
—
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn,
—
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
```

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

```text
4.1.3. Geschiktheid voor het beoogde gebruik
De fabrikant of diens gemachtigde moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van een hijs- of hefmachine of van een hijs- of hefgereedschap alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare hijs- of hefmachine of het bedrijfsklare hijs- of hefgereedschap, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische beproevingen moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines.
Wanneer de hijs- of hefmachine niet kan worden gemonteerd in de lokalen van de fabrikant of van diens gemachtigde, moeten de nodige maatregelen worden genomen op de plaats van gebruik. In het andere geval mogen de nodige maatregelen worden genomen in de lokalen van de fabrikant of op de plaats van gebruik.
4.2. EISEN VOOR ANDERE DAN MET MANKRACHT AANGEDREVEN MACHINES
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of de uitrusting ervan worden bestuurd, moeten van het „hold-to-run”-type (besturing, waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
—
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
—
overschrijding van het kantelmoment.
4.2.3. Door kabels geleide installaties
Draag-, trek- of draag-trekkabels moeten worden gespannen door een tegengewicht of door een inrichting waarmee permanent de spanning kan worden geregeld.
4.3. INFORMATIE EN MERKTEKENS
4.3.1. Kettingen, kabels en banden
Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel, moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant of diens gemachtigde, alsmede de identificatie van de desbetreffende verklaring.
De hierboven genoemde verklaring moet de volgende minimumgegevens bevatten:
a)
```

### eu-machinery-directive-2006-42 p-cbc1b5ad6526b973ee4cc019 (context by lk-e095b416-c2d8-41cd-a41e-40f393291799)

```text
een algemene beschrijving van de machine;
—
het overzichtsplan van de machine, en de tekeningen van de besturingsschakelingen alsmede ter zake dienende beschrijvingen en toelichtingen om de werking van de machine te kunnen begrijpen;
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, verklaringen enz., aan de hand waarvan kan worden nagegaan of de machine aan de essentiële gezondheids- en veiligheidseisen voldoet;
—
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de betrokken machine van toepassing zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's in verband met de machine;
—
normen en overige toegepaste technische specificaties, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen;
—
technische verslagen waarin de uitkomsten van de proeven zijn opgenomen die door de fabrikant dan wel door een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht;
—
een exemplaar van de gebruiksaanwijzing van de machine;
—
in voorkomend geval, de inbouwverklaring en de instructies voor inbouw betreffende zo ingebouwde niet voltooide machines;
—
```

### eu-machinery-directive-2006-42 p-165a0960e5787b5dfc9dbb52 (cited by lk-e095b416-c2d8-41cd-a41e-40f393291799)

```text
in voorkomend geval, afschriften van de EG-verklaring van overeenstemming van de machine of van overige in de machine ingebouwde producten;
—
een afschrift van de EG-verklaring van overeenstemming;
b)
in geval van serieproductie, de interne bepalingen die zullen worden toegepast ter waarborging dat de machines in overeenstemming blijven met de bepalingen van deze richtlijn.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de gehele machine om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en in bedrijf gesteld kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
2. Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten.
Het technische dossier hoeft zich niet op het grondgebied van de Gemeenschap te bevinden en hoeft ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de onderdelen van het dossier door de in de EG-verklaring van overeenstemming aangewezen persoon binnen een tijd die met de complexiteit ervan overeenkomt, kunnen worden bijeengebracht en beschikbaar gesteld.
Het technische dossier behoeft geen gedetailleerde tekeningen of andere specifieke informatie over de voor de fabricage van de machines gebruikte onderdelen te bevatten, behalve indien kennis daarvan voor de controle van de overeenstemming met de essentiële gezondheids- en veiligheidseisen onontbeerlijk is.
3. Het niet-overleggen van het technische dossier na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de overeenstemming van de in dit technische dossier bedoelde machine met de essentiële gezondheids- en veiligheidseisen van deze richtlijn.
B. Relevante technische documenten voor niet voltooide machines
Dit deel beschrijft de procedure voor het samenstellen van de relevante technische documenten. Deze documenten moeten aantonen welke eisen van de richtlijn zijn toegepast en vervuld. Deze documenten moeten inzicht verschaffen in het ontwerp, de fabricage en de werking van de niet voltooide machine, voorzover dat nodig is voor de beoordeling van de overeenstemming met de toepasselijke essentiële gezondheids- en veiligheidseisen. Deze documenten moeten worden opgesteld in één van de officiële Gemeenschapstalen.
Het dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
het overzichtsplan van de niet voltooide machine, alsmede de tekeningen van de besturingsschakelingen,
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, certificaten enz., aan de hand waarvan kan worden nagegaan of de niet voltooide machine aan de toegepaste essentiële gezondheids- en veiligheidseisen voldoet,
—
```

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (context by lk-e095b416-c2d8-41cd-a41e-40f393291799)

```text
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
de essentiële gezondheids- en veiligheidseisen van deze richtlijn die van toepassing en vervuld zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's,
iii)
de normen en overige toegepaste technische specificaties die zijn toegepast, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen,
iv)
technische verslagen met de resultaten van de proeven die door de fabrikant dan wel een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht,
v)
kopie van de montagehandleiding van de niet voltooide machine;
b)
in geval van serieproductie, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
De betrokken technische informatie moet ten minste tot tien jaar na de bouwdatum van de niet voltooide machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan beschikbaar zijn en desgevraagd aan de bevoegde autoriteiten van de lidstaten worden voorgelegd. Deze documenten hoeven zich niet op het grondgebied van de Gemeenschap te bevinden en hoeven ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de documenten door de in de inbouwverklaring aangewezen persoon bijeengebracht en aan de bevoegde autoriteit overgelegd kunnen worden.
Het niet-overleggen van de betrokken technische documenten na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de verklaarde overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen.
BIJLAGE VIII
Beoordeling van de overeenstemming met interne controle van de bouw van een machine
1. Deze bijlage beschrijft de procedure volgens welke de fabrikant of diens gemachtigde die de in de punten 2 en 3 bedoelde verplichtingen moet nakomen, garandeert en verklaart dat de betrokken machine aan de desbetreffende eisen van deze richtlijn voldoet.
2. Voor ieder van de serie in kwestie representatief type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder a samen.
```

### eu-machinery-directive-2006-42 p-34ccaa1c6d3a6e580c6718e7 (context by lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.5. Toepassing van pesticiden
2.4.5.1. Dosering
De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld.
2.4.5.2. Verspreiding, afzetting en drift van pesticiden
De machines moeten zodanig ontworpen en gebouwd zijn dat de pesticiden worden verspreid over de doelgebieden, zodat verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om na te gaan of de relevante onderdelen van de machines beantwoorden aan de in de punten 2.4.5.1 en 2.4.5.2 vermelde vereisten, moet de fabrikant of diens gemachtigde voor elk betrokken type machine passende tests uitvoeren of laten uitvoeren.
2.4.5.4. Verliezen tijdens stilstand
De machines moeten zodanig zijn ontworpen en gebouwd dat verlies van pesticide bij uitgeschakelde spuitfunctie wordt voorkomen.
2.4.6. Onderhoud
2.4.6.1. Schoonmaken
De machines moeten zodanig zijn ontworpen en gebouwd dat zij eenvoudig en grondig kunnen worden schoongemaakt zonder het milieu te verontreinigen.
2.4.6.2. Onderhoudsbeurten
De machines moeten zodanig zijn ontworpen en gebouwd dat de vervanging van versleten onderdelen wordt vergemakkelijkt, zonder het milieu te verontreinigen.
2.4.7. Controles
De nodige meetinstrumenten moeten op eenvoudige wijze op de machines kunnen worden bevestigd om de goede werking van de machine te kunnen controleren.
2.4.8. Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat het type en de maat ervan duidelijk kunnen worden vastgesteld.
2.4.9. Aanduiding van gebruikt pesticide
In voorkomend geval moeten de machines uitgerust zijn met een specifieke plaats waar de bediener de naam van het pesticide dat op dat moment in de machine zit, kan bevestigen.
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (cited by lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (context by lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (context by lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
10.
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
B. INBOUWVERKLARING BETREFFENDE NIET VOLTOOIDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters
De inbouwverklaring moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant van de niet voltooide machine en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is de relevante technische documenten samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de niet voltooide machine, waaronder: de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin om te verklaren welke essentiële eisen van deze richtlijn toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage VII, onder B, zijn opgesteld, alsmede in voorkomend geval een verklaring van overeenstemming van de niet voltooide machine met andere toepasselijke Europese richtlijnen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;
6.
in voorkomend geval een verklaring dat de niet voltooide machine niet in bedrijf mag worden genomen voordat voor de afgewerkte machine waarin zij zal worden ingebouwd, een verklaring van overeenstemming met de bepalingen van deze richtlijn voorhanden is;
7.
plaats en datum van opstelling van de verklaring;
8.
```

### eu-machinery-directive-2006-42 p-682550577e12b75390a5819a (cited by lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
2. BEWARING
De fabrikant van de machine of diens gemachtigde bewaart de originele EG-verklaring van overeenstemming tot ten minste tien jaar na de laatste fabricagedatum van de machine.
De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine.
BIJLAGE III
CE-markering
De CE-markering van overeenstemming bestaat uit de letters „CE” in de volgende grafische vorm:
Bij vergroting of verkleining van de CE-markering moeten de verhoudingen van de bovenstaande afbeelding behouden blijven.
De onderdelen van de CE-markering moeten ongeveer dezelfde hoogte hebben, namelijk minimaal 5 mm. Bij machines van geringe grootte mag van deze minimumafmeting worden afgeweken.
De CE-markering moet worden aangebracht in de onmiddellijke nabijheid van de naam van de fabrikant of diens gemachtigde, met gebruikmaking van dezelfde techniek.
Wanneer de volledige kwaliteitsborgingsprocedure als bedoeld in artikel 12, lid 3, onder c), en lid 4, onder b), is toegepast, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie.
BIJLAGE IV
Categorieën machines waarvoor een van de in artikel 12, leden 3 en 4, bedoelde procedures moet worden gevolgd
1. Cirkelzagen (eenbladig en meerbladig), voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
```

### eu-machinery-directive-2006-42 p-9013f8c77a19a98c1a4d2aba (context by lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2. Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3. Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4. Lintzagen van het volgende type, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
5. Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6. Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7. Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8. Draagbare kettingzaagmachines voor houtbewerking.
9. Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10. Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11. Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12. Machines voor ondergrondse werkzaamheden van de volgende typen:
12.1.
locomotieven en remwagens;
12.2.
```

