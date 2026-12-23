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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a

- inputSha256: `3b3fee7d17cfa3efae7582a7797490bf57c24b7ca6b7e0e8071b34b456c5505b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-e2effd20b5787ca8a03789d9 (context), eu-construction-products-regulation-305-2011/p-14f1576c7bf586a06a2c96fe (cited), eu-construction-products-regulation-305-2011/p-b43477c1003a671fe14de012 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a","kind":"obligation","title":"Construction product AVCP system 4 manufacturer tasks","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Systeem 4"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"een beoordeling van de prestaties van het bouwproduct op basis van tests, berekening, getabelleerde waarden of een beschrijvende documentatie van dat product;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"de productiecontrole in de fabriek."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Er zijn geen taken waarvoor een beroep moet worden gedaan op aangemelde instanties."}],"actor":{"text":"Manufacturer of product assigned system 4","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Assess product performance using tests, calculation, tabulated values or descriptive documentation and perform factory production control; no tasks require notified bodies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"System 4 applicable; consider Annex V point 1.6 where a European technical assessment exists.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003

- inputSha256: `d384d68b1ff5f69d8f5a3b6b53368a69cd23524c07d81f794a7e16b08e423071`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-fc423f2178b9677ffdab8c7d (context), eu-construction-products-regulation-305-2011/p-0d619f982065a3bb9535f9dd (cited), eu-construction-products-regulation-305-2011/p-fe1406cbad7490704ea03d0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003","kind":"prohibition","title":"Crisis construction product declaration cut-off","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen."}],"actor":{"text":"Manufacturer using Article 38 quater alternative standards or specifications","evidenceIds":["e1"]},"action":{"text":"Stop drawing up declarations based on the crisis implementing act standards or common specifications from day after internal market emergency phase expires or is deactivated.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and actual crisis-related implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000

- inputSha256: `9c12486409287d47d0e61915389b0018b272632267e722c81bd6c307eaedec80`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d40528407bac64826ed4123e (context), eu-construction-products-regulation-305-2011/p-660343a3d5673f67601c8d5e (cited), eu-construction-products-regulation-305-2011/p-8e1686134e6ec20da0b19ef3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000","kind":"definition","title":"Construction product scope definition","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-660343a3d5673f67601c8d5e","quote":"elk product of kit dat wordt vervaardigd en in de handel wordt gebracht om blijvend te worden verwerkt in bouwwerken of delen ervan, en waarvan de prestaties gevolgen hebben voor de prestaties van het bouwwerk met betrekking tot de fundamentele eisen voor bouwwerken;"}],"actor":{"text":"Product or kit","evidenceIds":["e1"]},"action":{"text":"A construction product is manufactured and marketed for permanent incorporation in works or parts of works, with performance affecting fundamental works requirements.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000

- inputSha256: `1f7cb3594d349097d2cdb64ba7a5ad4a27699089badcd5546375e94ee9253ca1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000","kind":"obligation","title":"Construction product technical record retention","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten bewaren de technische documentatie en de prestatieverklaring tot 10 jaar nadat het bouwproduct in de handel is gebracht."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"De Commissie kan bij gedelegeerde handelingen overeenkomstig artikel 60, waar passend, voor elke familie van bouwproducten deze periode wijzigen"}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Retain technical documentation and declaration of performance for ten years after placing the product on the market.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Commission may modify period by delegated act for specific product families.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Ten years from placing on market.","evidenceIds":["e1","e2"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and any delegated modification of retention period.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000

- inputSha256: `204fb5e46bbc051003f90432e80d2d0bf4bb9766f5342482c6d4ba60ad0a29e2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000","kind":"exception","title":"Construction product custom non-series declaration derogation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May omit declaration of performance for specified custom non-series product.","evidenceIds":["e1","e2"]},"conditions":[{"text":"No EU or national obligation to declare essential characteristics where used; harmonised standard; specific order, non-series manufacture, installation in single identified work and safe incorporation under national rules.","evidenceIds":["e1","e2"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001

- inputSha256: `06012633dc460aec5f039cc7aba815621d60be2513b8ecfaf60259acbaeb74e2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (context), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (cited), eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001","kind":"obligation","title":"Construction product declaration harmonised standard coexistence","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May use a harmonised standard for declarations from the beginning of coexistence; after the end it is the sole means for covered products, without prejudice to Articles 36 to 38.","evidenceIds":["e1","e2"]},"limitations":["Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009

- inputSha256: `0c6fa4335126ffb345edd7125782ed777fa63d28138cbc7300f9a51a1dca1109`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-91b6952c001441ff45b093f6 (context), eu-construction-products-regulation-305-2011/p-6e90ffcb715feae6d942a0e0 (cited), eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009","kind":"exception","title":"Construction product declaration layout flexibility","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"Op voorwaarde dat de verplichte informatie op grond van artikel 6 van Verordening (EU) nr. 305/2011 bij het opstellen van een prestatieverklaring op duidelijke, volledige en coherente wijze wordt verstrekt, is het mogelijk om:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"een andere opmaak dan in het model aan te houden;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"punten in het model samen te voegen en deze gebundeld te presenteren;"},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"de punten in het model in een andere volgorde te presenteren of gebruik te maken van één of meer tabellen;"},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"punten die niet relevant zijn voor het product waar een prestatieverklaring voor wordt opgesteld, weg te laten."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"de punten ongenummerd in te dienen."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May use a different layout, combine or reorder points, use tables, omit irrelevant points, or omit numbering if Article 6 mandatory information remains clear, complete and coherent.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001

- inputSha256: `236c97b1af51855e0993034aeaec8987269ee9a87389e255d5799dc86fcc996f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001","kind":"exception","title":"Construction product manufactured on site declaration derogation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May omit declaration of performance for specified on-site manufacture.","evidenceIds":["e1","e2"]},"conditions":[{"text":"No EU or national obligation to declare essential characteristics where used; harmonised standard; made on site for incorporation in relevant works under national rules and designated responsibility.","evidenceIds":["e1","e2"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002

- inputSha256: `004fbe13de14b58ab16ac6d3b36523139f20a0503787b389e8e9dc6db4240374`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002","kind":"obligation","title":"Construction product safety instructions","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal, zoals bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Ensure products offered on the market are accompanied by instructions and safety information in the language determined by the Member State and easily understood by users.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and any delegated modification of retention period.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f029db62-e25a-4b13-8c40-8df9b31c0001

- inputSha256: `92c0fb75ff2839667588f84535ea77d9a7e7e2521673479f2c9762bd0da8cceb`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f029db62-e25a-4b13-8c40-8df9b31c0001","kind":"obligation","title":"Construction product traceability marking","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten zorgen ervoor dat op hun bouwproducten een type-, partij- of serienummer, dan wel een ander identificatiemiddel wordt aangebracht of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het bouwproduct gevoegd document wordt vermeld."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Ensure products carry type, batch, serial number or other identifying means.","evidenceIds":["e1"]},"exceptions":[{"text":"Packaging or accompanying document where product size or nature prevents marking.","evidenceIds":["e1"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and any delegated modification of retention period.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-305-2011 p-e2effd20b5787ca8a03789d9 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
b)
Het aangemelde laboratorium beoordeelt de prestaties op basis van tests (op basis van bemonstering door de fabrikant), berekening, getabelleerde waarden of een beschrijvende documentatie van het bouwproduct.
▼M4
1.4 bis. Systeem 3+
a)
de fabrikant voert het volgende uit:
i)
de beoordeling van de prestaties van het product op basis van gegevensverzameling voor inputwaarden, aannamen en modellen;
ii)
de productiecontrole in de fabriek;
b)
de aangemelde instantie voor de validering van beoordelingen beslist over de afgifte, de beperking, de schorsing of de intrekking van het valideringsverslag van de prestatiebestendigheid van het bouwproduct op basis van de resultaten van de volgende door die instantie uitgevoerde beoordelingen en verificaties:
i)
de validering van de inputwaarden, de gemaakte aannamen en de naleving van de toepasselijke generieke of productcategoriespecifieke voorschriften;
ii)
de validering van de beoordeling van de fabrikant;
iii)
de validering van het bij de totstandbrenging van die beoordeling gehanteerde proces;
iv)
de validering van het correcte gebruik van software die geschikt is voor de beoordeling;
```

### eu-construction-products-regulation-305-2011 p-14f1576c7bf586a06a2c96fe (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
v)
de initiële inspectie van de productie-installatie ter validering van eventuele bedrijfsspecifieke gegevens.
▼M1
1.5. Systeem 4
a)
De fabrikant voert het volgende uit:
i)
een beoordeling van de prestaties van het bouwproduct op basis van tests, berekening, getabelleerde waarden of een beschrijvende documentatie van dat product;
ii)
de productiecontrole in de fabriek.
b)
Er zijn geen taken waarvoor een beroep moet worden gedaan op aangemelde instanties.
▼M4
1.6. Bouwproducten waarvoor een Europese technische beoordeling is afgegeven
Aangemelde instanties die taken in het kader van de systemen 1+, 1, 3 en 3+ uitvoeren, alsook fabrikanten die taken in het kader van de systemen 2+ en 4 uitvoeren, moeten de voor het bouwproduct in kwestie afgegeven Europese technische beoordeling beschouwen als de beoordeling van de prestaties van dat product. Aangemelde instanties en fabrikanten voeren bijgevolg niet de taken uit die zijn vermeld in respectievelijk punt 1.1, b), i), punt 1.2, b), i), punt 1.3, a), i), punt 1.4, b), punt 1.4 bis), a), i), en punt 1.5, a), i).
▼M1
2. INSTANTIES DIE BETROKKEN ZIJN BIJ DE BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
De aangemelde instanties die bij de beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten betrokken zijn, kunnen op grond van hun taken als volgt worden ingedeeld:
1.
productcertificatie-instantie: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de prestatiebestendigheid te certificeren;
```

### eu-construction-products-regulation-305-2011 p-b43477c1003a671fe14de012 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
2.
certificatie-instantie voor productiecontrole in de fabriek: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de productiecontrole in de fabriek te certificeren;
3.
laboratorium: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de prestaties van bouwproducten te meten, te onderzoeken, te testen, te berekenen of op andere wijze te beoordelen;
▼M4
4.
instantie voor de validering van beoordelingen: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de beoordeling van de prestaties van bouwproducten te valideren.
▼M1
3. HORIZONTALE AANMELDINGEN: GEVALLEN VAN ESSENTIËLE KENMERKEN WAARIN NIET NAAR EEN TOEPASSELIJKE GEHARMONISEERDE TECHNISCHE SPECIFICATIE HOEFT TE WORDEN VERWEZEN
1.
Brandgedrag.
2.
Brandwerendheid.
3.
Gedrag bij een brand vanaf de buitenzijde.
4.
Akoestische prestaties.
5.
Gevaren door emissie van gevaarlijke stoffen.
▼M4
```

### eu-construction-products-regulation-305-2011 p-fc423f2178b9677ffdab8c7d (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 ter
Prioritering van de beoordeling en verificatie van de prestatiebestendigheid van als crisisrelevante goederen aangemerkte bouwproducten
1.
Dit artikel is van toepassing op bouwproducten die zijn opgenomen in de in artikel 38 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan taken van derden van aangemelde instanties in verband met de beoordeling en verificatie van de prestatiebestendigheid overeenkomstig artikel 28, lid 1.
2.
De aangemelde instanties stellen alles in het werk om verzoeken om taken van derden in verband met de beoordeling en verificatie van de prestatiebestendigheid van in lid 1 bedoelde bouwproducten met voorrang te behandelen, ongeacht of die verzoeken voor of na de activering van de noodprocedures op grond van artikel 38 bis zijn ingediend.
3.
De prioritering van verzoeken om taken van derden in verband met de beoordeling en verificatie van de prestatiebestendigheid van bouwproducten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die verzoeken hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun respectieve beoordelings- en verificatiecapaciteiten te vergroten met betrekking tot in lid 1 bedoelde bouwproducten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-construction-products-regulation-305-2011 p-0d619f982065a3bb9535f9dd (cited by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 quater
Beoordeling van de prestaties en prestatieverklaring op basis van normen en gemeenschappelijke specificaties
1.
Wanneer bouwproducten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald teneinde de methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken te bestrijken:
a)
wanneer er in het Publicatieblad van de Europese Unie geen referentie overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 3 ) is bekendgemaakt van geharmoniseerde normen die voorzien in de relevante methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot het activeren van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die in de relevante methoden en criteria voorzien voor de beoordeling van de prestatie van die producten met betrekking tot hun essentiële kenmerken, en waarvan de referenties reeds overeenkomstig Verordening (EU) nr. 1025/2012 in het Publicatieblad van de Europese Unie zijn bekendgemaakt.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgesteld voor het verstrekken van prestatiebeoordelingen en prestatieverklaringen overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 64, lid 2 bis, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd de artikelen 4 en 6 kunnen de methoden en criteria die zijn voorzien in de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geheel of gedeeltelijk worden gebruikt voor het beoordelen en aangeven van de prestaties van de onder die normen of gemeenschappelijke specificaties vallende bouwproducten met betrekking tot hun essentiële kenmerken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen.
6.
In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie onjuist is wat de methoden en criteria voor de beoordeling van de prestaties met betrekking tot essentiële kenmerken betreft, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-construction-products-regulation-305-2011 p-fe1406cbad7490704ea03d0c (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 quinquies
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1.
De lidstaten geven voorrang aan markttoezichtactiviteiten voor bouwproducten die zijn opgenomen in de in artikel 38 bis, lid 1, van deze verordening bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 4 ) ingestelde Unienetwerk voor productconformiteit.
2.
De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodsituatie op de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor bouwproducten die in de uitvoeringshandeling van artikel 38 bis, lid 1, zijn opgenomen.
▼B
HOOFDSTUK VII
AANMELDENDE AUTORITEITENEN AANGEMELDE INSTANTIES
```

### eu-construction-products-regulation-305-2011 p-d40528407bac64826ed4123e (context by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
L 3110
1
18.12.2024
Gerectificeerd bij:
C1
Rectificatie, PB L 103, 12.4.2013, blz. 10 (305/2011)
►C2
Rectificatie, PB L 295, 11.10.2014, blz. 86 (305/2011)
▼B
VERORDENING (EU) Nr. 305/2011 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 9 maart 2011
tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
▼M6 —————
▼B
```

### eu-construction-products-regulation-305-2011 p-660343a3d5673f67601c8d5e (cited by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1.
„bouwproduct” : elk product of kit dat wordt vervaardigd en in de handel wordt gebracht om blijvend te worden verwerkt in bouwwerken of delen ervan, en waarvan de prestaties gevolgen hebben voor de prestaties van het bouwwerk met betrekking tot de fundamentele eisen voor bouwwerken;
2.
„kit” : een bouwproduct dat door één fabrikant in de handel wordt gebracht met ten minste twee afzonderlijke componenten die gecombineerd moeten worden om in het bouwwerk te worden verwerkt;
3.
„bouwwerken” : bouwkundige en civieltechnische werken;
4.
„essentiële kenmerken” : kenmerken van het bouwproduct die verband houden met de fundamentele eisen voor bouwwerken;
5.
„prestaties van een bouwproduct” : de prestaties met betrekking tot de essentiële kenmerken, uitgedrukt in niveau of klasse of op beschrijvende wijze;
6.
„niveau” : het resultaat van de prestatiebeoordeling van een bouwproduct, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
7.
„klasse” : een reeks niveaus voor de prestaties van een bouwproduct, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
8.
„drempelniveau” : een minimum- of maximumprestatieniveau van een essentieel kenmerk van een bouwproduct;
9.
```

### eu-construction-products-regulation-305-2011 p-8e1686134e6ec20da0b19ef3 (context by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
„producttype” : de reeks representatieve klassen of niveaus van de prestaties van een bouwproduct met betrekking tot de essentiële kenmerken ervan, dat is vervaardigd met een bepaalde combinatie van grondstoffen of andere elementen in een specifiek productieproces;
10.
„geharmoniseerde technische specificaties” : geharmoniseerde normen en Europese beoordelingsdocumenten;
11.
„geharmoniseerde norm” : een norm die door een van de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen is vastgesteld op grond van een verzoek dat door de Commissie overeenkomstig artikel 6 van die richtlijn is ingediend;
12.
„Europees beoordelingsdocument” : een document dat door de organisatie van TBI’s is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
13.
„Europese technische beoordeling” : de gedocumenteerde beoordeling van de prestaties van een bouwproduct, met betrekking tot de essentiële kenmerken daarvan, overeenkomstig het desbetreffende Europese beoordelingsdocument;
14.
„beoogd gebruik” : het beoogde gebruik van het bouwproduct dat is omschreven in de toepasselijke geharmoniseerde technische specificatie;
15.
„specifieke technische documentatie” : documentatie die aantoont dat methoden in het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid vervangen zijn door andere methoden, op voorwaarde dat de resultaten van die andere methoden gelijkwaardig zijn met die van de testmethoden van de betrokken geharmoniseerde norm;
16.
„het op de markt aanbieden” : het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een bouwproduct met het oog op distributie of gebruik op de uniale markt;
17.
„in de handel brengen” : het voor het eerst op de uniale markt aanbieden van een bouwproduct;
18.
„marktdeelnemer” : de fabrikant, de importeur, de distributeur of de gemachtigde;
19.
```

### eu-construction-products-regulation-305-2011 p-d4fef4314664ab4e5830bc4b (context by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

```text
Artikel 9
Voorschriften en voorwaarden voor het aanbrengen van de CE-markering
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op het bouwproduct of op een etiket daarvan aangebracht. Indien dit door de aard van het product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking of in de begeleidende documenten.
2.
De CE-markering wordt gevolgd door de laatste twee cijfers van het jaar waarin zij het eerst werd aangebracht, de naam en het geregistreerde adres van de fabrikant of het identificatiemerk aan de hand waarvan de naam en het adres van de fabrikant zich gemakkelijk en eenduidig laten identificeren, de unieke identificatiecode van het producttype, het referentienummer van de prestatieverklaring, de daarin in niveau of klasse aangegeven prestatie, de verwijzing naar de toegepaste geharmoniseerde technische specificatie, het identificatienummer van de aangemelde instantie, indien van toepassing, en het beoogde gebruik dat is vastgesteld in de toepasselijke geharmoniseerde technische specificatie.
3.
De CE-markering wordt aangebracht voordat het bouwproduct in de handel wordt gebracht. Zij kan worden gevolgd door een pictogram of een ander teken dat in het bijzonder naar een bijzonder risico of gebruik verwijst.
▼M6 —————
▼B
HOOFDSTUK III
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-construction-products-regulation-305-2011 p-dcb68ae8096fae7c27cef5cb (cited by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

```text
Artikel 11
Verplichtingen van fabrikanten
1.
Fabrikanten stellen de prestatieverklaring op overeenkomstig de artikelen 4 en 6 en brengen de CE-markering aan overeenkomstig de artikelen 8 en 9.
Fabrikanten stellen, als basis voor de prestatieverklaring, technische documentatie op waarin alle toepasselijke elementen met betrekking tot het vereiste beoordelingssysteem en verificatie van de prestatiebestendigheid worden omschreven.
2.
Fabrikanten bewaren de technische documentatie en de prestatieverklaring tot 10 jaar nadat het bouwproduct in de handel is gebracht.
De Commissie kan bij gedelegeerde handelingen overeenkomstig artikel 60, waar passend, voor elke familie van bouwproducten deze periode wijzigen op grond van de verwachte levensduur of het aandeel van het bouwproduct in de bouwwerken.
3.
Fabrikanten zorgen ervoor dat er procedures worden ingesteld om voor serieproductie de aangegeven prestaties te handhaven. Met veranderingen in het producttype en in de geharmoniseerde technische specificaties wordt op passende wijze rekening gehouden.
Indien dit voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties van een bouwproduct passend wordt geacht, voeren fabrikanten steekproeven uit op in de handel gebrachte of op de markt aangeboden bouwproducten, onderzoeken zij klachten, non-conforme producten en teruggeroepen producten en houden daarvan zo nodig een register bij, en houden zij de distributeurs op de hoogte van dat toezicht.
4.
Fabrikanten zorgen ervoor dat op hun bouwproducten een type-, partij- of serienummer, dan wel een ander identificatiemiddel wordt aangebracht of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het bouwproduct gevoegd document wordt vermeld.
5.
Fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun contactadres op het bouwproduct of, wanneer dit niet mogelijk is, op de verpakking of in een bij het bouwproduct gevoegd document. Het adres moet één enkele plaats aangeven waarop met de fabrikant contact kan worden gezocht.
6.
Fabrikanten zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal, zoals bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen.
7.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht bouwproduct niet in overeenstemming is met de prestatieverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om het product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Bovendien brengen fabrikanten, indien het product een risico vertoont, de bevoegde nationale autoriteiten van de lidstaten waar zij het bouwproduct op de markt hebben aangeboden hiervan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
8.
```

### eu-construction-products-regulation-305-2011 p-621816e026078526076cc968 (context by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

```text
Fabrikanten verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het bouwproduct conform de prestatieverklaring is en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle genomen maatregelen ter uitschakeling van de risico’s van de door hen in de handel gebrachte bouwproducten.
```

### eu-construction-products-regulation-305-2011 p-a39c7382efb235c5d9cb52a5 (context by lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

```text
Artikel 4
Prestatieverklaring
1.
Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht.
2.
Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, mag elke vorm van informatie over de prestaties met betrekking tot de essentiële kenmerken, vastgelegd in de toepasselijke geharmoniseerde technische specificatie, slechts ter beschikking gesteld worden indien zij in de prestatieverklaring is vermeld en gespecificeerd, behalve indien, in overeenstemming met artikel 5, geen prestatieverklaring is opgesteld.
3.
Met het opstellen van de prestatieverklaring neemt de fabrikant de verantwoordelijkheid op zich dat het bouwproduct overeenkomt met de daarin opgegeven prestaties. Zonder objectieve aanwijzingen voor het tegendeel, gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatieverklaring nauwkeurig en betrouwbaar is.
```

### eu-construction-products-regulation-305-2011 p-207cc40094fed988e22b6f34 (cited by lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

```text
Artikel 5
Afwijkingen van het opstellen van een prestatieverklaring
Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:
a)
het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;
b)
het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen; of
c)
het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn.
```

### eu-construction-products-regulation-305-2011 p-87108e84f0fba0e0bceb9d31 (context by lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

```text
Artikel 6
Inhoud van de prestatieverklaring
1.
De prestatieverklaring formuleert de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties.
2.
De prestatieverklaring bevat in het bijzonder de volgende gegevens:
a)
de referentie van het producttype waarvoor de prestatieverklaring is opgesteld;
b)
het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid van het bouwproduct, vermeld in bijlage V;
c)
het referentienummer en de datum van afgifte van de geharmoniseerde norm of het Europees beoordelingsdocument waarvan gebruik is gemaakt voor de beoordeling van elk essentieel kenmerk;
d)
in voorkomend geval, het referentienummer van de specifieke technische documentatie die is gebruikt en de vereisten waaraan het product volgens de fabrikant voldoet.
3.
Voorts bevat de prestatieverklaring de volgende gegevens:
a)
het beoogde gebruik van het bouwproduct overeenkomstig de toepasselijke geharmoniseerde technische specificatie;
b)
de lijst van essentiële kenmerken die voor het aangegeven beoogde gebruik in de geharmoniseerde technische specificatie zijn bepaald;
```

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (context by lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001)

```text
Artikel 17
Geharmoniseerde normen
1.
Geharmoniseerde normen worden vastgesteld door de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen, op grond van verzoeken (hierna „mandaten” genoemd) die de Commissie overeenkomstig artikel 6 van die richtlijn afgeeft, na raadpleging van het permanent comité voor de bouw bedoeld in artikel 64 van deze verordening (hierna „permanent comité voor de bouw” genoemd).
2.
Indien belanghebbenden betrokken zijn bij de ontwikkeling van geharmoniseerde normen in overeenstemming met dit artikel, moeten de Europese normalisatie-instellingen ervoor zorgen dat de verschillende categorieën belanghebbenden in alle stadia op een eerlijke en evenwichtige manier vertegenwoordigd zijn.
3.
Geharmoniseerde normen voorzien in de methoden en criteria om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
Indien zulks in het desbetreffende mandaat is bepaald, wordt in een geharmoniseerde norm het beoogd gebruik vermeld van de producten die eronder vallen.
Geharmoniseerde normen voorzien in voorkomend geval in minder belastende methoden dan de tests om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen, zonder dat daarbij de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang komen.
4.
De Europese normalisatie-instellingen leggen in geharmoniseerde normen de toepasselijke productiecontrole in de fabriek vast, rekening houdend met de specifieke omstandigheden van het fabricageproces van het betrokken bouwproduct.
De geharmoniseerde norm omvat de technische details die nodig zijn voor de toepassing van het systeem voor de beoordeling en verificatie van de prestatiebestendigheid.
5.
De Commissie beoordeelt de conformiteit van de door de Europese normalisatie-instellingen vastgestelde geharmoniseerde normen met de betrokken mandaten.
De Commissie maakt in het Publicatieblad van de Europese Unie de lijst bekend met de referentienummers van de geharmoniseerde normen die conform de betrokken mandaten zijn.
Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:
a)
in voorkomend geval, referentienummers van achterhaalde geharmoniseerde technische specificaties;
b)
```

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (cited by lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context by lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001)

```text
Artikel 18
Formeel bezwaar tegen geharmoniseerde normen
1.
Indien een lidstaat of de Commissie van mening is dat een geharmoniseerde norm niet geheel voldoet aan de in het desbetreffende mandaat beschreven eisen, legt de betrokken lidstaat of de Commissie, na raadpleging van het permanent comité voor de bouw, de aangelegenheid met vermelding van argumenten voor aan het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité. Dat comité brengt na overleg met de betrokken Europese normalisatie-instellingen onverwijld advies uit.
2.
Op basis van het advies van het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité beslist de Commissie of zij de referentienummers van de betrokken geharmoniseerde norm in het Publicatieblad van de Europese Unie bekendmaakt, niet bekendmaakt, met beperkingen bekendmaakt, handhaaft, met beperkingen handhaaft of intrekt.
3.
De Commissie brengt de betrokken Europese normalisatie-instelling op de hoogte van haar beslissing en verzoekt zo nodig om herziening van de geharmoniseerde norm in kwestie.
▼M6 —————
▼B
```

### eu-construction-products-regulation-305-2011 p-91b6952c001441ff45b093f6 (context by lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009)

```text
1. Unieke identificatiecode van het producttype:
2. Beoogd(e) gebruik(en):
3. Fabrikant:
4. Gemachtigde:
5. Het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid:
6a. Geharmoniseerde norm:
Aangemelde instantie(s):
6b. Europees beoordelingsdocument:
Europese technische beoordeling:
Technische beoordelingsinstantie:
Aangemelde instantie(s):
7. Aangegeven prestatie(s):
8. Geëigende technische documentatie en/of specifieke technische documentatie:
De prestaties van het hierboven omschreven product zijn conform de aangegeven prestaties. Deze prestatieverklaring wordt in overeenstemming met Verordening (EU) nr. 305/2011 onder de exclusieve verantwoordelijkheid van de hierboven vermelde fabrikant verstrekt.
Ondertekend voor en namens de fabrikant door:
[naam]
Te [plaats] op [datum van afgifte]
[handtekening]
Instructies voor het opstellen van een prestatieverklaring
1. ALGEMEEN
```

### eu-construction-products-regulation-305-2011 p-6e90ffcb715feae6d942a0e0 (cited by lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009)

```text
Deze instructies zijn bedoeld ter ondersteuning van fabrikanten bij het opstellen van een prestatieverklaring in overeenstemming met Verordening (EU) nr. 305/2011 volgens het model in deze bijlage (hierna „het model” genoemd).
Deze instructies maken geen deel uit van de door de fabrikanten verstrekte prestatieverklaringen en moeten niet bij deze prestatieverklaringen worden gevoegd.
Bij het opstellen van een prestatieverklaring moet de fabrikant:
1.
de teksten en koppen uit het model overnemen die niet tussen vierkante haken staan;
2.
de lege tekstvakken en vierkante haken vervangen door de benodigde informatie.
Fabrikanten mogen in de prestatieverklaring ook verwijzen naar de website waar de kopie van de prestatieverklaring ter beschikking wordt gesteld in overeenstemming met artikel 7, lid 3, van Verordening (EU) nr. 305/2011. Dit kan na punt 8 of onder een ander punt worden opgenomen, zolang het de leesbaarheid en duidelijkheid van de verplichte informatie niet schaadt.
2. FLEXIBILITEIT
Op voorwaarde dat de verplichte informatie op grond van artikel 6 van Verordening (EU) nr. 305/2011 bij het opstellen van een prestatieverklaring op duidelijke, volledige en coherente wijze wordt verstrekt, is het mogelijk om:
1.
een andere opmaak dan in het model aan te houden;
2.
punten in het model samen te voegen en deze gebundeld te presenteren;
3.
de punten in het model in een andere volgorde te presenteren of gebruik te maken van één of meer tabellen;
4.
punten die niet relevant zijn voor het product waar een prestatieverklaring voor wordt opgesteld, weg te laten. Dit is bijvoorbeeld het geval omdat de prestatieverklaring gebaseerd is op hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, waardoor de andere optie niet van toepassing is. Deze weglatingen gelden ook met betrekking tot de punten inzake de gemachtigde of het gebruik van de geëigende technische documentatie en de specifieke technische documentatie;
5.
de punten ongenummerd in te dienen.
```

### eu-construction-products-regulation-305-2011 p-94c50eb987d20c318053d11b (context by lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009)

```text
Als een fabrikant één enkele prestatieverklaring voor verschillende producttypen wil indienen, moeten minimaal de volgende onderdelen voor iedere productvariant apart en duidelijk worden vermeld: het nummer van de prestatieverklaring, de identificatiecode onder punt 1 en de aangegeven prestatie(s) onder punt 7.
3. INSTRUCTIES VOOR HET INVULLEN VAN HET FORMULIER
Punt in het model
Instructie
Nummer van de prestatieverklaring
Dit betreft het referentienummer van de prestatieverklaring als bedoeld in artikel 9, lid 2, van Verordening (EU) nr. 305/2011.
De fabrikant kan dit nummer zelf bepalen.
Dit mag hetzelfde nummer zijn als de unieke identificatiecode van het producttype vermeld onder punt 1 in het model.
Punt 1
Vermeld de unieke identificatiecode van het producttype waarnaar wordt verwezen in artikel 6, lid 2, onder a), van Verordening (EU) nr. 305/2011.
In artikel 9, lid 2, van Verordening (EU) nr. 305/2011 wordt de unieke identificatiecode die door de fabrikant is vastgesteld en die volgt op de CE-markering, gekoppeld aan het producttype en daarmee aan de reeks prestatieniveaus en -klassen van een bouwproduct, zoals naar voren komt uit de hiervoor opgestelde prestatieverklaring. Bovendien is het voor de ontvangers van bouwproducten en in het bijzonder voor hun eindgebruikers noodzakelijk om deze reeks prestatieniveaus en -klassen voor ieder willekeurig product te kunnen vaststellen. Daarom moet ieder bouwproduct waar een prestatieverklaring voor is opgesteld door zijn fabrikant zijn gekoppeld aan het respectieve producttype en een bepaalde reeks van prestatieniveaus en -klassen aan de hand van de unieke identificatiecode, die tevens als referentie dient zoals vermeld in artikel 6, lid 2, onder a), van Verordening (EU) nr. 305/2011.
Punt 2
Vermeld, indien van toepassing, de beoogde gebruiken van het bouwproduct, overeenkomstig de toepasselijke geharmoniseerde technische specificatie, zoals door de fabrikant bepaald.
Punt 3
Vermeld naam, geregistreerde handelsnaam of geregistreerd handelsmerk en contactadres van de fabrikant, zoals voorgeschreven in artikel 11, lid 5, van Verordening (EU) nr. 305/2011.
Punt 4
Dit punt hoeft alleen maar toegevoegd en ingevuld te worden indien er een gemachtigde is toegewezen. Vermeld in dat geval naam en contactadres van de gemachtigde wiens mandaat geldt voor de in artikel 12, lid 2, van Verordening (EU) nr. 305/2011 vermelde taken.
Punt 5
Vermeld het nummer van het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid van het bouwproduct zoals vermeld in bijlage V bij Verordening (EU) nr. 305/2011. Wanneer er sprake is van meerdere systemen, vermeld dan ieder systeem afzonderlijk.
Punt 6a en 6b
```

