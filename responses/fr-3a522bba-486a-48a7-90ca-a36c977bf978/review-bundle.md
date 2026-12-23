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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005

- inputSha256: `482452a94eebb6279e8fc1057b8c1546e98e4b04803d2a50b765c40c19c38058`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-e2d13af7fe20b9a96a8b174a (cited), eu-machinery-directive-2006-42/p-b78515acd07960f416cee06f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005","kind":"exception","title":"Machinery nonconforming demonstration conditions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e2d13af7fe20b9a96a8b174a","quote":"De lidstaten beletten niet dat op jaarbeurzen, tentoonstellingen, bij demonstraties enzovoort machines en niet voltooide machines die niet met deze richtlijn in overeenstemming zijn, worden tentoongesteld, mits duidelijk zichtbaar is aangegeven dat zij niet met de richtlijn in overeenstemming zijn en niet te verkrijgen zijn voordat zij met de richtlijn in overeenstemming zijn gebracht."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e2d13af7fe20b9a96a8b174a","quote":"Bij het demonstreren van dergelijke machines of niet voltooide machines die niet met de richtlijn in overeenstemming zijn gebracht, moeten bovendien toereikende veiligheidsmaatregelen worden genomen om de bescherming van personen te waarborgen."}],"actor":{"text":"Member State (non-prevention obligation) and persons responsible for the exhibition or demonstration (conditions and safety measures).","evidenceIds":["e1","e2"]},"action":{"text":"Member States must not prevent exhibition of nonconforming machinery or partly completed machinery at trade fairs or comparable events when nonconformity and unavailability until conformity are visibly indicated. Demonstrations require adequate safety measures protecting persons.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Exhibition or demonstration at a trade fair, exhibition or similar event, not ordinary placing on the market or use in construction works. Nonconformity and unavailability must be visibly indicated; adequate protective measures must be taken when demonstrating.","evidenceIds":["e1","e2"]}],"limitations":["Conditional relevance: a Belgian construction-equipment or field-service undertaking may actually exhibit or demonstrate machinery, including at a trade fair. This is not a permission to sell nonconforming machinery or operate it on an ordinary construction site. Verify Belgian transposition and workplace safety duties separately.","Directive 2006/42/EC Article 6(3), https://eur-lex.europa.eu/eli/dir/2006/42/oj. Directive repealed from 20 January 2027 under Regulation (EU) 2023/1230, which provides a successor display rule. Verify Article 52 transitional provisions and successor rule separately; do not use this record for post-transition advice. The Belgian implementing decree and successor instrument were not quoted as evidence in this revision. Independent review required."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-e2d13af7fe20b9a96a8b174a (cited by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 6
Vrij verkeer
1.
De lidstaten mogen op hun grondgebied het in de handel brengen en/of in bedrijf stellen van machines die aan deze richtlijn voldoen niet verbieden, beperken of verhinderen.
2.
De lidstaten mogen het in de handel brengen van niet voltooide machines die volgens de in bijlage II, deel 1, onder B, bedoelde inbouwverklaring van de fabrikant of diens gemachtigde bestemd zijn om in een machine te worden ingebouwd of met andere niet voltooide machines tot een machine te worden samengebouwd, niet verbieden, beperken of verhinderen.
3.
De lidstaten beletten niet dat op jaarbeurzen, tentoonstellingen, bij demonstraties enzovoort machines en niet voltooide machines die niet met deze richtlijn in overeenstemming zijn, worden tentoongesteld, mits duidelijk zichtbaar is aangegeven dat zij niet met de richtlijn in overeenstemming zijn en niet te verkrijgen zijn voordat zij met de richtlijn in overeenstemming zijn gebracht. Bij het demonstreren van dergelijke machines of niet voltooide machines die niet met de richtlijn in overeenstemming zijn gebracht, moeten bovendien toereikende veiligheidsmaatregelen worden genomen om de bescherming van personen te waarborgen.
```

### eu-machinery-directive-2006-42 p-b78515acd07960f416cee06f (context by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 7
Vermoeden van overeenstemming en geharmoniseerde normen
1.
Machines die van de CE-markering zijn voorzien en vergezeld gaan van de EG-verklaring van overeenstemming, als beschreven in bijlage II, deel 1, onder A, worden door de lidstaten beschouwd aan deze richtlijn te voldoen.
2.
Machines gebouwd overeenkomstig een geharmoniseerde norm waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, worden geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen waarop deze geharmoniseerde norm betrekking heeft.
3.
De Commissie maakt de referenties van de geharmoniseerde normen in het Publicatieblad van de Europese Unie bekend.
4.
De lidstaten nemen passende maatregelen om de sociale partners in staat te stellen op nationaal niveau invloed op de opstelling en de bijwerking van en het toezicht op de geharmoniseerde normen uit te oefenen.
▼M1
```

