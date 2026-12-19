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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 }
]
```

## lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240

- inputSha256: `2cdf863b06282f622ebcfc2e903d38a748ea9bcbbb48d127bbedc30ce3e5602e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ad1a4287a700fd2664f73198 (context), eu-construction-products-regulation-2024-3110/p-1e4b2a9fa920e1cc462ede42 (cited), eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240","kind":"obligation","title":"CPR Article 78: product passport interoperability and access","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"digitale productpaspoorten zijn volledig interoperabel met andere digitale productpaspoorten wat betreft de technische, semantische en organisatorische aspecten van end-to-end-communicatie en gegevensoverdracht;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"een ontvanger van het digitale productpaspoort heeft gemakkelijk en kosteloos toegang tot het paspoort op basis van zijn respectieve rechten op toegang tot het systeem van digitale productpaspoorten voor de bouw;"}],"actor":{"text":"Construction digital product passport system participants","evidenceIds":["e1","e2"]},"action":{"text":"Ensure interoperability and easy, free access according to the recipient's access rights.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-ad1a4287a700fd2664f73198 (context by lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240)

```text
3. De fabrikant die het product in de handel brengt, verstrekt actoren die het product online of via andere middelen van verkoop op afstand in de handel brengen een digitale kopie van de gegevensdrager en het productidentificatiemiddel, zodat zij die ter beschikking van klanten kunnen stellen indien die geen fysieke toegang hebben tot het product. De marktdeelnemer verstrekt die digitale kopie of een link naar een webpagina kosteloos en binnen vijf werkdagen na ontvangst van het verzoek.
```

### eu-construction-products-regulation-2024-3110 p-1e4b2a9fa920e1cc462ede42 (cited by lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240)

```text
Artikel 78
Technisch ontwerp en werking van het digitale productpaspoort
Het technisch ontwerp en de werking van het digitale productpaspoort voldoen aan de volgende essentiële vereisten:
a)
digitale productpaspoorten zijn volledig interoperabel met andere digitale productpaspoorten wat betreft de technische, semantische en organisatorische aspecten van end-to-end-communicatie en gegevensoverdracht;
b)
een ontvanger van het digitale productpaspoort heeft gemakkelijk en kosteloos toegang tot het paspoort op basis van zijn respectieve rechten op toegang tot het systeem van digitale productpaspoorten voor de bouw;
c)
de in het digitale productpaspoort opgenomen gegevens worden opgeslagen zoals gespecificeerd in het in artikel 75 bedoelde systeem van digitale productpaspoorten voor de bouw;
d)
indien de in het digitale productpaspoort opgenomen gegevens worden bewaard door geautoriseerde deelnemers of dienstverleners op het gebied van digitale productpaspoorten, mogen zij die gegevens niet — hetzij in hun geheel, hetzij in delen — verkopen, hergebruiken of verwerken voor andere doeleinden dan hetgeen noodzakelijk is voor het verlenen van de desbetreffende bewaar- of verwerkingsdiensten, tenzij daarover expliciet overeenstemming is bereikt met de marktdeelnemer die het product in de handel brengt;
e)
het digitale productpaspoort blijft beschikbaar gedurende de in artikel 76, lid 2, punt h), gespecificeerde periode, ook na een insolventie, liquidatie of beëindiging van de activiteiten in de Unie van de marktdeelnemer die het digitale productpaspoort heeft aangemaakt, en voldoet aan de overeenkomstig artikel 75, lid 2, punt f), vastgestelde voorwaarden met betrekking tot de verplichting om een back-upsysteem op te zetten;
f)
het recht op toegang en het recht om de informatie in het digitale productpaspoort op te nemen, te wijzigen of bij te werken zijn beperkt tot de toegangsrechten die gespecificeerd zijn in het systeem van digitale productpaspoorten voor de bouw;
g)
de bescherming van gegevens die bedrijfsgeheimen in de zin van artikel 2, lid 1, van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad (31) of intellectuele-eigendomsrechten vormen, wordt gewaarborgd;
h)
de authenticatie, betrouwbaarheid en integriteit van de gegevens worden gewaarborgd;
i)
```

### eu-construction-products-regulation-2024-3110 p-837bd4e773f8dbb4470ac5e7 (context by lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240)

```text
digitale productpaspoorten worden ontworpen en gebruikt om een hoog niveau van beveiliging en privacy te waarborgen en fraude te voorkomen.
```

