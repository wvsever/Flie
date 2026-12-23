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
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 }
]
```

## lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a

- inputSha256: `a860ac1f60ddddf8d464a584e9ba14976575b86665d4d36136419fbf9d17cfeb`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-e2effd20b5787ca8a03789d9 (context), eu-construction-products-regulation-305-2011/p-14f1576c7bf586a06a2c96fe (cited), eu-construction-products-regulation-305-2011/p-b43477c1003a671fe14de012 (context), eu-construction-products-regulation-305-2011/p-bb28bd9c6c22d854474604c8 (context), eu-construction-products-regulation-305-2011/p-132c33e1951d9c7e51a577ba (cited), eu-construction-products-regulation-305-2011/p-0ecc13c86707b7afdf25a327 (context), eu-construction-products-regulation-305-2011/p-2cded81e6f95a7d0fdb0b6fe (cited), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a","kind":"obligation","title":"Regulation 305/2011, Annex V point 1.5: under AVCP system 4 the manufacturer itself assesses performance and carries out factory production control, without a notified body (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Systeem 4"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"een beoordeling van de prestaties van het bouwproduct op basis van tests, berekening, getabelleerde waarden of een beschrijvende documentatie van dat product;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"de productiecontrole in de fabriek."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Er zijn geen taken waarvoor een beroep moet worden gedaan op aangemelde instanties."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-132c33e1951d9c7e51a577ba","quote":"De beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgevoerd volgens een van de in bijlage V beschreven systemen."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-132c33e1951d9c7e51a577ba","quote":"De Commissie stelt bij gedelegeerde handelingen overeenkomstig artikel 60 en rekening houdend met in het bijzonder de gevolgen voor de gezondheid en de veiligheid van de mens en voor het milieu, vast welk systeem of welke systemen op een bepaald bouwproduct of bepaalde familie van bouwproducten, of op een bepaalde essentieel kenmerk van toepassing zijn, en kan deze herzien."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt,"},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e12","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Aangemelde instanties die taken in het kader van de systemen 1+, 1, 3 en 3+ uitvoeren, alsook fabrikanten die taken in het kader van de systemen 2+ en 4 uitvoeren, moeten de voor het bouwproduct in kwestie afgegeven Europese technische beoordeling beschouwen als de beoordeling van de prestaties van dat product."},{"id":"e13","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Aangemelde instanties en fabrikanten voeren bijgevolg niet de taken uit die zijn vermeld in respectievelijk punt 1.1, b), i), punt 1.2, b), i), punt 1.3, a), i), punt 1.4, b), punt 1.4 bis), a), i), en punt 1.5, a), i)."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer of a construction product to which system 4 of Annex V applies","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must itself (i) assess the performance of the product on the basis of tests, calculation, tabulated values or descriptive documentation of the product, and (ii) carry out factory production control. System 4 has no tasks for which a notified body is needed.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"System 4 applies to the product, the product family or the essential characteristic concerned. The Commission determines the applicable system by delegated act under Article 28(2).","evidenceIds":["e1","e5","e6"]},{"text":"System 4 can also apply by choice of the manufacturer: a micro-enterprise that makes a product covered by a harmonised standard may treat a system 3 product under the system 4 provisions. It must then show with specific technical documentation that the product meets the applicable requirements and that its procedures are equivalent to those in the harmonised standards (Article 37).","evidenceIds":["e7","e8"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 28, through which Annex V applies, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Where a European technical assessment has been issued for the product, the manufacturer must treat it as the assessment of the performance of the product and does not carry out the assessment in point 1.5(a)(i). Factory production control under point 1.5(a)(ii) remains (Annex V point 1.6).","evidenceIds":["e12","e13","e3"]}],"timing":[{"text":"Annex V is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e14"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e11"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (the assessment and verification systems of its Annex IX). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The Commission acts that assign systems to product families under Article 28(2) were not read, so which products have system 4 is not stated here.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex V is limited to legacy products follows from its use through Article 28.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000

- inputSha256: `ceadca9cf01414a5210180bceb9d2b268e781ded3e42bdd7dee3fb4334902814`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d40528407bac64826ed4123e (context), eu-construction-products-regulation-305-2011/p-660343a3d5673f67601c8d5e (cited), eu-construction-products-regulation-305-2011/p-8e1686134e6ec20da0b19ef3 (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-305-2011/p-fe63ab735fc3d03de8f81ddd (context), eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000","kind":"definition","title":"Regulation 305/2011, Article 2(1): definition of \"construction product\" for products still under the legacy regime","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-660343a3d5673f67601c8d5e","quote":"elk product of kit dat wordt vervaardigd en in de handel wordt gebracht om blijvend te worden verwerkt in bouwwerken of delen ervan, en waarvan de prestaties gevolgen hebben voor de prestaties van het bouwwerk met betrekking tot de fundamentele eisen voor bouwwerken;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-660343a3d5673f67601c8d5e","quote":"„kit” : een bouwproduct dat door één fabrikant in de handel wordt gebracht met ten minste twee afzonderlijke componenten die gecombineerd moeten worden om in het bouwwerk te worden verwerkt;"},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-660343a3d5673f67601c8d5e","quote":"„bouwwerken” : bouwkundige en civieltechnische werken;"},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-8e1686134e6ec20da0b19ef3","quote":"„in de handel brengen” : het voor het eerst op de uniale markt aanbieden van een bouwproduct;"},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;"},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Product or kit","evidenceIds":["e1"]},"action":{"text":"\"Construction product\" means any product or kit that is manufactured and placed on the market to be permanently incorporated in construction works or parts of them, and whose performance affects the performance of the construction works with respect to the basic requirements for construction works.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 2, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e2","e3","e4"]},{"text":"Terms used: a \"kit\" is a construction product placed on the market by one manufacturer with at least two separate components that have to be put together to be incorporated in the works (Article 2(2)); \"construction works\" are buildings and civil engineering works (Article 2(3)); \"placing on the market\" is the first making available of a construction product on the Union market (Article 2(17)).","evidenceIds":["e5","e6","e7"]},{"text":"For products governed by Regulation (EU) 2024/3110 this definition is not used. Article 3(1) of that Regulation has its own definition: any formed or formless physical item, including 3D-printed products, or kit that is placed on the market, including by supply to the construction site, for permanent incorporation in construction works or parts of them, except items that must first be integrated in a kit or another construction product.","evidenceIds":["e8"]}],"timing":[{"text":"Article 2 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e9"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e4"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The basic requirements for construction works were in Annex I of Regulation 305/2011. Article 94 of Regulation 2024/3110 does not keep that annex and the archived consolidation no longer contains it, so its former text was not read. Article 94 says that references to the repealed Regulation are read according to the correlation table in Annex XI of Regulation 2024/3110; how the term is to be read for a legacy product was not established.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002

- inputSha256: `6201d328377c0311922d34b2f564d0dbcc07aa9b140c9b4f60f4922b40fa1f4f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-305-2011/p-1977f3824c7beae5273a959d (cited), eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002","kind":"exception","title":"Regulation 305/2011, Article 5(c): no declaration of performance needed for a product made traditionally or for heritage conservation in a non-industrial process for the adequate renovation of officially protected construction works (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1977f3824c7beae5273a959d","quote":"Als een prestatieverklaring door de fabrikant niet overeenkomstig de artikelen 4 en 6 is opgesteld, mag de CE-markering niet worden aangebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from Article 4(1), refrain from drawing up a declaration of performance when placing on the market a product made traditionally or for heritage conservation for the renovation of officially protected construction works. Without a declaration of performance the CE marking may not be affixed (Article 8(2)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"All conditions below must be met together.","evidenceIds":["e1","e2"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 5, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e4","e5"]},{"text":"No Union or national provision requires the essential characteristics to be declared where the products are to be used.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard.","evidenceIds":["e1"]},{"text":"The product was manufactured in a traditional manner, or with a view to heritage conservation, in a non-industrial process.","evidenceIds":["e2"]},{"text":"The product was manufactured for the adequate (\"deugdelijke\") renovation of construction works.","evidenceIds":["e2"]},{"text":"Those construction works are officially protected under the applicable national rules, on one of two grounds: as part of a designated area, OR because of their special architectural or historic merit.","evidenceIds":["e2"]}],"timing":[{"text":"Article 5 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 14(b) is the matching derogation, with narrower wording: made in a way suitable only for heritage conservation, in a non-series process). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Belgian or regional provisions that require essential characteristics to be declared, and the regional heritage rules that decide when works are officially protected, were not checked; the derogation depends on them.","The Dutch wording does not make clear whether \"in a non-industrial process\" qualifies only the manufacture with a view to heritage conservation or also the traditional manner: UNKNOWN on the archived text.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000

- inputSha256: `254164384cb39e10001ab149ed98ac335d8c646f3673966a5943b1510aff356b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-305-2011/p-1977f3824c7beae5273a959d (cited), eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000","kind":"exception","title":"Regulation 305/2011, Article 5(a): no declaration of performance needed for an individually made or custom-made product that the manufacturer itself installs in one identified construction work (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1977f3824c7beae5273a959d","quote":"Als een prestatieverklaring door de fabrikant niet overeenkomstig de artikelen 4 en 6 is opgesteld, mag de CE-markering niet worden aangebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from Article 4(1), refrain from drawing up a declaration of performance when placing on the market a product that was individually manufactured or custom-made and that the manufacturer installs in one single identified construction work. Without a declaration of performance the CE marking may not be affixed (Article 8(2)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"All conditions below must be met together.","evidenceIds":["e1","e2"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 5, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e4","e5"]},{"text":"No Union or national provision requires the essential characteristics to be declared where the products are to be used.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard.","evidenceIds":["e1"]},{"text":"The product was individually manufactured or custom-made in a non-series process in response to a specific order.","evidenceIds":["e2"]},{"text":"The product is installed in one single identified construction work by a manufacturer who is responsible for the safe incorporation of the product in the works. A manufacturer that only supplies the product for another party to install does not meet this condition.","evidenceIds":["e2"]},{"text":"This takes place in accordance with the applicable national rules and under the responsibility of the persons designated under those rules as responsible for the safe execution of the works.","evidenceIds":["e2"]}],"timing":[{"text":"Article 5 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 14(a) is the matching derogation, with its own conditions). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Belgian or regional provisions that require essential characteristics to be declared, or that designate who is responsible for the safe execution of the works, were not identified; the derogation depends on them.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006

- inputSha256: `ccf165c97b4b0d63252a82548efa975f28e362aa09e7efefd14c54ef2db0c426`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (context), eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (context), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (cited), eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006","kind":"obligation","title":"Regulation 305/2011, Annex III, instructions for points 6a and 6b: the declaration of performance must contain and complete only one of the two bases, the harmonised standard (6a) or the European technical assessment issued for the product (6b) (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Aangezien een fabrikant een prestatieverklaring alleen kan opstellen op basis van hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, moeten deze twee opties onder punt 6a en 6b als alternatief worden gezien, waarvan er slechts één in de prestatieverklaring wordt opgenomen en ingevuld."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Indien punt 6a van toepassing is en de prestatieverklaring dus gebaseerd is op een geharmoniseerde norm, vermeld dan alle onderstaande informatie:\na) referentienummer en datum van afgifte (referentiedatum) van de geharmoniseerde norm, en\nb) identificatienummer van de aangemelde instantie(s)."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Indien punt 6b van toepassing is en de prestatieverklaring dus gebaseerd is op een voor het product afgegeven Europese technische beoordeling, vermeld dan alle onderstaande informatie:\na) nummer en datum van afgifte van het Europees beoordelingsdocument;\nb) nummer en datum van afgifte van de Europese technische beoordeling;\nc) naam van de technische beoordelingsinstantie, en\nd) identificatienummer van de aangemelde instantie(s)."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance","evidenceIds":["e1","e2"]},"action":{"text":"Must include and complete only one of these points in the declaration of performance: point 6a where the declaration is based on a harmonised standard, or point 6b where it is based on a European technical assessment issued for the product.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The basis is not always a free choice. From the end date of the coexistence period the harmonised standard is the only means of drawing up a declaration of performance for a product covered by that standard, without prejudice to Articles 36 to 38 (Article 17(5)).","evidenceIds":["e5"]},{"text":"Under point 6a the declaration must give the reference number and date of issue of the harmonised standard, and the identification number of the notified body or bodies.","evidenceIds":["e3"]},{"text":"Under point 6b the declaration must give the number and date of issue of the European assessment document, the number and date of issue of the European technical assessment, the name of the technical assessment body, and the identification number of the notified body or bodies.","evidenceIds":["e4"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e6"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e10"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e9"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The coexistence rule of Article 17(5) has its own record (lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001 and any successors). The coexistence dates differ per standard and are not stated here.","Article 95(4), second sentence, and Article 95(5) of Regulation 2024/3110 set further limits on placing products on the market on the basis of European technical assessments. They bear on point 6b and are not worked out here; see lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67 for Article 95(4).","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771

- inputSha256: `979190829b899f20fce08a0bd31af96d10f0fabc767bd3b189f2559cc843a045`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (cited), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (cited), eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-305-2011/p-f75f403bf8766fdac31b6d2a (context), eu-32026d0284-nl-original/p-4caf5d6600b0e7fe0009b0bb (cited), eu-32026d0284-nl-original/p-7bab6a0adf3ffd3dd9588eeb (context), eu-32026d0284-nl-original/p-0bbd34437fd40b6eaf4159d9 (context), eu-32026d0284-nl-original/p-75c638d60c421fae3afddfe9 (cited), eu-32026d0284-nl-original/p-b48186828c2f845fabb0e62a (cited), eu-32026d0284-nl-original/p-d8c1b14ed5c0312d77b8fdb6 (cited), eu-32026d0284-nl-original/p-9ac1d4dbf47abcc1e3ac5dcf (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771","kind":"obligation","title":"Regulation 305/2011, Article 17(5): from the end of the coexistence period the harmonised standard is the only means of drawing up a declaration of performance for a product it covers","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7525164ddf25a8189a7df9b1","quote":"Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:"},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"einddatum van de co-existentieperiode."},{"id":"e6","sourceId":"eu-32026d0284-nl-original","passageId":"p-4caf5d6600b0e7fe0009b0bb","quote":"9.2.2026"},{"id":"e7","sourceId":"eu-32026d0284-nl-original","passageId":"p-75c638d60c421fae3afddfe9","quote":"Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit."},{"id":"e8","sourceId":"eu-32026d0284-nl-original","passageId":"p-b48186828c2f845fabb0e62a","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e9","sourceId":"eu-32026d0284-nl-original","passageId":"p-d8c1b14ed5c0312d77b8fdb6","quote":"“13.\nEN 1-2:2025\nHuishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998\nMet olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998/A1:2007\n9.2.2026\n9.2.2027"},{"id":"e10","sourceId":"eu-32026d0284-nl-original","passageId":"p-9ac1d4dbf47abcc1e3ac5dcf","quote":"17.\nEN 17235:2024\nVaste verankeringsvoorzieningen en veiligheidshaken\n9.2.2026\n9.8.2027”"},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance for a construction product covered by the harmonised standard","evidenceIds":["e1"]},"action":{"text":"Must use the harmonised standard: from the end date of its coexistence period it is the only means of drawing up a declaration of performance for a product covered by it.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by the harmonised standard.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 17, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The rule is without prejudice to Articles 36 to 38: use of appropriate technical documentation, simplified procedures for micro-enterprises and other simplified procedures. Their own conditions are not worked out here.","evidenceIds":["e1"]}],"timing":[{"text":"From the end date of the coexistence period, which the Commission publishes for each standard in the list in the Official Journal (Article 17(5)(c)).","evidenceIds":["e1","e4","e5"]},{"text":"Example of published dates: Implementing Decision (EU) 2026/284, in force on the day of its publication (9 February 2026), added EN 1-2:2025 with a coexistence period from 9 February 2026 to 9 February 2027 and EN 17235:2024 (permanent anchor devices and safety hooks) with a period from 9 February 2026 to 9 August 2027.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Article 17 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e11"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The start and end dates differ per standard. They must be read in the Article 17(5) list; only the entries named above are archived. In the archived Dutch text of Decision 2019/451 several dates are unfilled placeholders (\"xx.yy.2019\").","During the coexistence period the harmonised standard may be used but is not yet the only means: see lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001","evidenceIds":["e1"],"note":"Exclusive method from the end of the coexistence period, split from the composite record."}]}
```

## lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004

- inputSha256: `dc1c3982e42cc1f8033f1ca14b9a77bfb4b17051cd094729e69168e2f3205a0c`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-fc423f2178b9677ffdab8c7d (context), eu-construction-products-regulation-305-2011/p-0d619f982065a3bb9535f9dd (cited), eu-construction-products-regulation-305-2011/p-fe1406cbad7490704ea03d0c (context), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (context), eu-construction-products-regulation-305-2011/p-3fae0e2843764e1bc65203aa (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004","kind":"exception","title":"Regulation 305/2011, Article 38 quater(6): declarations of performance for products placed on the market in accordance with crisis standards or common specifications stay valid after the implementing act or the emergency phase ends, unless there is sufficient reason to suspect a risk or underperformance (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende bouwproducten heeft vastgesteld."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing op bouwproducten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"The provision names no actor. It concerns the validity of the declarations of performance, and so matters to the manufacturer that drew them up and to anyone who relies on them (inference).","evidenceIds":["e1"]},"action":{"text":"Declarations of performance for construction products placed on the market in accordance with the standards or common specifications referred to in Article 38 quater(1) remain valid after the implementing act expires or is withdrawn and after the internal market emergency expires or is deactivated. This derogates from Article 38 bis(3), under which Articles 38 ter to 38 quinquies apply only during the emergency phase.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The product was placed on the market in accordance with the standards or common specifications in a Commission implementing act under Article 38 quater(1). A declaration for a product that was not placed on the market does not meet this wording.","evidenceIds":["e1"]},{"text":"The Commission has adopted an implementing act on the basis of Article 28 of Regulation (EU) 2024/2747 for construction products covered by Regulation 305/2011 (Article 38 bis(1)).","evidenceIds":["e3"]},{"text":"The product has been designated as a crisis-relevant good under Article 18(4) of Regulation (EU) 2024/2747 (Article 38 bis(2)).","evidenceIds":["e4"]},{"text":"This concerns existing declarations only. From the day after the emergency phase expires or is deactivated, no new declarations may be drawn up on the basis of those standards or common specifications (Article 38 quater(5)).","evidenceIds":["e5"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Articles 36 to 40, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"The declarations do not stay valid on this basis if there is sufficient reason to believe that products covered by those standards or common specifications present a risk to the health or safety of persons or do not deliver the declared performance.","evidenceIds":["e1"]}],"timing":[{"text":"After the implementing act expires or is withdrawn, and after the internal market emergency expires or is deactivated.","evidenceIds":["e1"]},{"text":"Article 38 quater is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e9"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e8"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 87(6) is its continuity rule). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The cut-off for new declarations in Article 38 quater(5) has its own record (lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003). Paragraph 6 stands beside it and derogates from Article 38 bis(3), not from paragraph 5.","The text does not say by when the product must have been placed on the market, for example where a declaration was drawn up during the emergency phase and the product was placed on the market only afterwards: UNKNOWN.","No implementing act under Article 38 quater(1) and no activation of an emergency phase was found in the archive; whether one exists is UNKNOWN. Regulation (EU) 2024/2747 is not archived.","Article 38 quater(1)(a) also provides for products for which no harmonised standard has been published. How that fits the limit of Article 95(8) to products covered by legacy standards or assessment documents is not explained in the archived texts.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Regulation (EU) No 305/2011, Article 38 bis(3)","sourceId":"eu-construction-products-regulation-305-2011","evidenceIds":["e1"],"note":"Paragraph 6 derogates expressly from Article 38 bis(3). There is no separate record on that paragraph; it is quoted here."}]}
```

## lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001

- inputSha256: `696cb1c7c1b7dd01289c3d19cab00fb47a4854fcd95e522da62b9ccefabe3494`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-305-2011/p-1977f3824c7beae5273a959d (cited), eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001","kind":"exception","title":"Regulation 305/2011, Article 5(b): no declaration of performance needed for a product manufactured on the construction site for incorporation in the works concerned (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1977f3824c7beae5273a959d","quote":"Als een prestatieverklaring door de fabrikant niet overeenkomstig de artikelen 4 en 6 is opgesteld, mag de CE-markering niet worden aangebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from Article 4(1), refrain from drawing up a declaration of performance when placing on the market a product that was manufactured on the construction site to be incorporated in the construction works concerned. Without a declaration of performance the CE marking may not be affixed (Article 8(2)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"All conditions below must be met together.","evidenceIds":["e1","e2"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 5, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e4","e5"]},{"text":"No Union or national provision requires the essential characteristics to be declared where the products are to be used.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard.","evidenceIds":["e1"]},{"text":"The product was manufactured on the construction site to be incorporated in the construction works concerned.","evidenceIds":["e2"]},{"text":"This takes place in accordance with the applicable national rules and under the responsibility of the persons designated under those rules as responsible for the safe execution of the works.","evidenceIds":["e2"]}],"timing":[{"text":"Article 5 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Belgian or regional provisions that require essential characteristics to be declared, or that designate who is responsible for the safe execution of the works, were not identified; the derogation depends on them.","Article 14 of Regulation 2024/3110 lists derogations for custom-made and heritage products and has no separate ground for products manufactured on site. This derogation must not be carried over to products governed by that Regulation.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f029db62-e25a-4b13-8c40-8df9b31c0001

- inputSha256: `887f2e3f6640a779c8b23e78a71f00ee7909b3ba700a075686953892c7485bc1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f029db62-e25a-4b13-8c40-8df9b31c0001","kind":"obligation","title":"Regulation 305/2011, Article 11(4): the manufacturer must ensure that its products bear a type, batch or serial number or another means of identification (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten zorgen ervoor dat op hun bouwproducten een type-, partij- of serienummer, dan wel een ander identificatiemiddel wordt aangebracht of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het bouwproduct gevoegd document wordt vermeld."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Must ensure that its construction products bear a type, batch or serial number or another means of identification.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 11, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Where the size or nature of the product makes this impossible, the required information must be given on the packaging or in a document accompanying the product. This is another place for the same information, not a release from the duty.","evidenceIds":["e1"]}],"timing":[{"text":"Article 11 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e5"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e4"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 22(5) has its own identification duty). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a

- inputSha256: `1bca8f8397ddb37bd27189851a1b456c0fff0299ded74102dd940ee9e3e730d7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-6e90ffcb715feae6d942a0e0 (context), eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (cited), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a","kind":"obligation","title":"Regulation 305/2011, Annex III section 2: a manufacturer that uses one declaration of performance for several product types must state at least the declaration number, the identification code and the declared performance separately and clearly for each product variant (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-94c50eb987d20c318053d11b","quote":"Als een fabrikant één enkele prestatieverklaring voor verschillende producttypen wil indienen, moeten minimaal de volgende onderdelen voor iedere productvariant apart en duidelijk worden vermeld: het nummer van de prestatieverklaring, de identificatiecode onder punt 1 en de aangegeven prestatie(s) onder punt 7."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer that wants to use one declaration of performance for several product types","evidenceIds":["e1"]},"action":{"text":"Must state at least the following separately and clearly for each product variant: the number of the declaration of performance, the identification code under point 1 and the declared performance under point 7. The text sets this as a minimum, not as a complete list.","evidenceIds":["e1"]},"conditions":[{"text":"The manufacturer chooses to use one single declaration of performance for different product types.","evidenceIds":["e1"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e2"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e5"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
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

### eu-construction-products-regulation-305-2011 p-bb28bd9c6c22d854474604c8 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 27
Prestatieniveaus of -klassen
1.
De Commissie kan gedelegeerde handelingen overeenkomstig artikel 60 aannemen om prestatieklassen vast te stellen met betrekking tot de essentiële kenmerken van bouwproducten.
2.
Indien de Commissie prestatieklassen met betrekking tot de essentiële kenmerken van bouwproducten heeft vastgesteld, gebruiken de Europese normalisatie-instellingen deze klassen in geharmoniseerde normen. De organisatie van TBI’s gebruikt deze klassen waar relevant in de Europese beoordelingsdocumenten.
Indien de prestatieklassen met betrekking tot de essentiële kenmerken van bouwproducten niet door de Commissie worden vastgesteld, kunnen zij door de Europese normalisatie-instellingen op basis van een herzien mandaat in geharmoniseerde normen worden vastgesteld.
3.
Voor zover zulks in de betrokken mandaten is bepaald, stellen de Europese normalisatie-instellingen in geharmoniseerde normen drempelniveaus vast voor de essentiële kenmerken en, indien van toepassing, voor de beoogde gebruiken, waaraan bouwproducten in de lidstaten moeten voldoen.
4.
Indien de Europese normalisatie-instellingen in een geharmoniseerde norm prestatieklassen hebben vastgesteld, gebruikt de organisatie van TBI’s deze klassen in de Europese beoordelingsdocumenten, indien zij op het bouwproduct van toepassing zijn.
Indien dit passend wordt geacht, kan de organisatie van TBI’s met instemming van de Commissie en na raadpleging van het permanent comité voor de bouw, in het Europees beoordelingsdocument prestatieklassen en drempelniveaus vaststellen voor de essentiële kenmerken van het bouwproduct in het kader van het door de fabrikant bepaalde voorziene gebruik.
5.
De Commissie kan gedelegeerde handelingen overeenkomstig artikel 60 aannemen om vast te stellen onder welke voorwaarden een bouwproduct geacht wordt zonder tests of verdere tests aan een bepaald prestatieniveau of een bepaalde prestatieklasse te voldoen.
Indien de Commissie niet zulke voorwaarden vaststelt, kunnen zij op basis van een herzien mandaat in geharmoniseerde normen door de Europese normalisatie-instellingen worden vastgesteld.
6.
Indien de Commissie classificatiesystemen heeft vastgesteld overeenkomstig lid 1, kunnen de lidstaten de prestatieniveaus of -klassen waaraan bouwproducten met betrekking tot hun essentiële kenmerken moeten voldoen, alleen overeenkomstig die classificatiesystemen vaststellen.
7.
De Europese normalisatie-instellingen en de organisatie van TBI’s houden rekening met de regelgevingsbehoeften van de lidstaten wanneer zij drempelniveaus of prestatieklassen vaststellen.
```

### eu-construction-products-regulation-305-2011 p-132c33e1951d9c7e51a577ba (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 28
Beoordeling en verificatie van de prestatiebestendigheid
1.
De beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgevoerd volgens een van de in bijlage V beschreven systemen.
2.
De Commissie stelt bij gedelegeerde handelingen overeenkomstig artikel 60 en rekening houdend met in het bijzonder de gevolgen voor de gezondheid en de veiligheid van de mens en voor het milieu, vast welk systeem of welke systemen op een bepaald bouwproduct of bepaalde familie van bouwproducten, of op een bepaalde essentieel kenmerk van toepassing zijn, en kan deze herzien. De Commissie houdt daarbij ook rekening met de gedocumenteerde ervaring die de nationale markttoezichtautoriteiten doen toekomen.
De Commissie kiest het of de minst bezwarende systemen die verenigbaar zijn met de naleving van de fundamentele eisen voor bouwwerken.
3.
Het of de zo gekozen systemen worden vermeld in de mandaten voor geharmoniseerde normen en in de geharmoniseerde technische specificaties.
HOOFDSTUK V
TECHNISCHE BEOORDELINGSINSTANTIES
▼M6 —————
▼B
HOOFDSTUK VI
VEREENVOUDIGDE PROCEDURES
```

### eu-construction-products-regulation-305-2011 p-0ecc13c86707b7afdf25a327 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 36
Gebruik van geëigende technische documentatie
1.
Bij het bepalen van het producttype mag de fabrikant het typeonderzoek of de typeberekening vervangen door een geëigende technische documentatie waaruit blijkt dat:
a)
voor een of meer essentiële kenmerken van het bouwproduct dat de fabrikant in de handel brengt, dat product geacht wordt een bepaald prestatieniveau of een bepaalde prestatieklasse te halen zonder tests of berekening of zonder verdere tests of berekening, overeenkomstig de voorwaarden die in de betrokken geharmoniseerde technische specificatie of in een besluit van de Commissie zijn vastgesteld;
b)
het bouwproduct dat onder een geharmoniseerde norm valt en dat de fabrikant in de handel brengt, in overeenstemming is met het producttype van een ander bouwproduct dat door een andere fabrikant is vervaardigd en al overeenkomstig de betrokken geharmoniseerde norm is getest. Indien deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de testresultaten van dat andere product. De fabrikant kan de door een andere fabrikant verkregen testresultaten pas gebruiken als hij daarvoor de toestemming heeft gekregen van die andere fabrikant, die verantwoordelijk blijft voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten; of
c)
het bouwproduct dat onder een geharmoniseerde technische specificatie valt en dat de fabrikant in de handel brengt, een samenstel is van componenten die de fabrikant naar behoren samenvoegt volgens nauwkeurige instructies van de leverancier van dat samenstel of component ervan, die dat samenstel of die component al overeenkomstig de relevante geharmoniseerde technische specificatie op een of meer essentiële kenmerken heeft getest. Wanneer deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de hem verstrekte testresultaten voor het samenstel of de component. De fabrikant kan de door een andere fabrikant of leverancier van het samenstel verkregen testresultaten pas gebruiken als hij daarvoor van die andere fabrikant of leverancier van het samenstel de toestemming heeft gekregen; deze laatste blijft verantwoordelijk voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten.
2.
Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V wordt uitgevoerd, wordt de in lid 1 bedoelde geëigende technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V.
```

### eu-construction-products-regulation-305-2011 p-2cded81e6f95a7d0fdb0b6fe (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 37
Gebruik van vereenvoudigde procedures door micro-ondernemingen
Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm. Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
```

### eu-construction-products-regulation-305-2011 p-ec8a77e04073ce27ced9c91a (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004)

```text
Artikel 38
Andere vereenvoudigde procedures
1.
In verband met bouwproducten die onder een geharmoniseerde norm vallen en die afzonderlijk of als maatwerk worden vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk worden geïnstalleerd, kan de fabrikant de in bijlage V bedoelde prestatiebeoordeling van het toepasselijke systeem vervangen door specifieke technische documentatie waaruit blijkt dat het product aan de toepasselijke voorschriften voldoet en dat de gebruikte procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
2.
Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V is, wordt de specifieke technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V.
▼M5
HOOFDSTUK VI bis
NOODPROCEDURES
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000, lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771, lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000, lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771, lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000, lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771, lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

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

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000, lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771, lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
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

### eu-construction-products-regulation-305-2011 p-8e1686134e6ec20da0b19ef3 (cited by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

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

### eu-construction-products-regulation-305-2011 p-fe63ab735fc3d03de8f81ddd (context by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
„fabrikant” : een natuurlijke of rechtspersoon die een bouwproduct vervaardigt of laat ontwerpen of vervaardigen, en dat product onder zijn naam of merknaam verhandelt;
20.
„distributeur” : een natuurlijke of rechtspersoon in de toeleveringsketen, anders dan de fabrikant of de importeur, die een bouwproduct op de markt aanbiedt;
21.
„importeur” : een in de Unie gevestigde natuurlijke of rechtspersoon die een bouwproduct uit een derde land op de uniale markt in de handel brengt;
22.
„gemachtigde” : een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem op te treden met betrekking tot bepaalde taken;
23.
„uit de handel nemen” : maatregel waarmee wordt beoogd te voorkomen dat een bouwproduct dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
24.
„terugroepen” : maatregel waarmee wordt beoogd een bouwproduct dat al aan de eindgebruiker ter beschikking is gesteld, te doen terugkeren;
25.
„accreditatie” : heeft de betekenis als in Verordening (EG) nr. 765/2008;
26.
„productiecontrole in de fabriek” : de gedocumenteerde permanente interne productiecontrole in een fabriek, overeenkomstig de toepasselijke geharmoniseerde technische specificaties;
27.
„micro-onderneming” : een micro-onderneming zoals gedefinieerd in de aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 1 );
28.
„levenscyclus” : de opeenvolgende en onderling gerelateerde fasen van de levensduur van een bouwproduct, vanaf de aanschaf van de grondstof of de winning uit natuurlijke hulpbronnen tot de definitieve verwijdering;
▼M5
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:
a)
belangrijke onderdelen van producten; alsook
b)
onderdelen of materialen die bestemd zijn om te worden gebruikt voor onder deze verordening vallende producten, indien de fabrikant van die onderdelen of materialen daarom verzoekt.
2. Deze verordening is niet van toepassing op:
a)
liften die het voorwerp zijn van Richtlijn 2014/33/EU van het Europees Parlement en de Raad (21), roltrappen of componenten daarvan;
b)
vereisten of prestatiebeoordeling die onder Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (22) vallen en die onder de in artikel 11, lid 8, van die richtlijn bedoelde gedelegeerde handelingen van de Commissie vallen.
3. De lidstaten kunnen binnen het toepassingsgebied van deze verordening vallende producten die in de handel worden gebracht in de ultraperifere gebieden van de Unie in de zin van artikel 349 VWEU, vrijstellen van de toepassing van deze verordening. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de nationale wettelijke en bestuursrechtelijke bepalingen waarbij dergelijke vrijstellingen worden verleend. Zij zorgen ervoor dat vrijgestelde producten niet voorzien zijn van de in artikel 17 bedoelde CE-markering. Producten die op basis van die vrijstelling in de handel worden gebracht, worden niet geacht in de Unie in de handel te zijn gebracht in de zin van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;
2)
“product”: een bouwproduct of ander item dat binnen het toepassingsgebied van deze verordening valt, zoals bepaald in artikel 2;
3)
“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;
4)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;
5)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;
6)
“prestaties”: de mate waarin een product bepaalde schaalbare essentiële kenmerken heeft;
7)
“essentiële kenmerken”: de kenmerken van het product die betrekking hebben op de in bijlage I vermelde fundamentele eisen voor bouwwerken, en de kenmerken die zijn opgenomen in de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II;
8)
“productvereiste”: een kenmerk zoals opgenomen in bijlage III dat een product moet hebben voordat het in de handel kan worden gebracht;
9)
```

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (context by lk-827a904b-0c9d-4ad2-91b5-ade8b4e10000)

```text
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke of rechtspersoon die onder deze verordening valt met betrekking tot de vervaardiging of herproductie van producten, met inbegrip van te hergebruiken producten, of het op de markt aanbieden van die producten, overeenkomstig deze verordening;
10)
“fabrikant”: een fabrikant zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2019/1020;
11)
“3D-dataset”: een reeks numerieke gegevens die de vorm van een object beschrijven aan de hand van de buitenafmetingen en de holten ervan;
12)
“bouwwerken”: gebouwen en civieltechnische werken die zich boven of in de grond of het water kunnen bevinden, met inbegrip van, maar niet beperkt tot, wegen, bruggen, tunnels, masten en andere voorzieningen voor het transport van elektriciteit, communicatiekabels, pijpleidingen, aquaducten, dammen, luchthavens, havens, waterwegen en installaties die de basis vormen voor spoorwegrails;
13)
“niveau”: het resultaat van de prestatiebeoordeling van een product, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
14)
“klasse”: een reeks niveaus voor de prestaties van een product, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
15)
“drempelniveau”: een minimum- of maximumprestatieniveau van een product met betrekking tot een bepaald essentieel kenmerk;
16)
“belangrijk onderdeel”: een onderdeel dat wordt gebruikt als component of reserveonderdeel van een product en dat in een geharmoniseerde technische specificatie is gespecificeerd als essentieel voor de karakterisering, veiligheid of prestaties van een product;
17)
“kit”: een product dat door één marktdeelnemer in de handel wordt gebracht als een set van ten minste twee afzonderlijke items, die op zichzelf geen product hoeven te zijn, en die bedoeld zijn om samen in het bouwwerk te worden verwerkt;
18)
“Europees beoordelingsdocument” of “EBD”: een document dat door de organisatie van technischebeoordelingsinstanties is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
19)
```

### eu-construction-products-regulation-305-2011 p-a39c7382efb235c5d9cb52a5 (cited by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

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

### eu-construction-products-regulation-305-2011 p-207cc40094fed988e22b6f34 (cited by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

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

### eu-construction-products-regulation-305-2011 p-87108e84f0fba0e0bceb9d31 (context by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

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

### eu-construction-products-regulation-305-2011 p-bbdf6f0e1d06c809a7d446a6 (context by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

```text
Artikel 7
Verstrekking van de prestatieverklaring
1.
Van elk product dat op de markt wordt aangeboden, wordt op papier of in elektronische vorm een exemplaar van de prestatieverklaring verstrekt.
Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag deze vergezeld gaan van één enkel exemplaar van de prestatieverklaring op papier of in elektronische vorm.
2.
Indien de ontvanger dat wenst, wordt een exemplaar van de prestatieverklaring op papier verstrekt.
3.
In afwijking van de leden 1 en 2 mag het exemplaar van de prestatieverklaring onder de door de Commissie bij gedelegeerde handelingen overeenkomstig artikel 60 vast te stellen voorwaarden op een website ter beschikking worden gesteld. Deze voorwaarden garanderen onder meer dat de prestatieverklaring ten minste voor de in artikel 11, lid 2, bedoelde periode beschikbaar blijft.
4.
De prestatieverklaring wordt verstrekt in de taal of talen die de lidstaat waar het product op de markt wordt aangeboden, voorschrijft.
```

### eu-construction-products-regulation-305-2011 p-1977f3824c7beae5273a959d (cited by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

```text
Artikel 8
Algemene beginselen en gebruik van de CE-markering
1.
De algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008 zijn op de CE-markering van toepassing.
2.
De CE-markering wordt aangebracht op bouwproducten waarvoor de fabrikant een prestatieverklaring overeenkomstig de artikelen 4 en 6 heeft opgesteld.
Als een prestatieverklaring door de fabrikant niet overeenkomstig de artikelen 4 en 6 is opgesteld, mag de CE-markering niet worden aangebracht.
Door de CE-markering aan te brengen of te laten aanbrengen, geven de fabrikanten te kennen dat zij de verantwoordelijkheid op zich nemen voor de conformiteit van het product met de aangegeven prestaties en de naleving van alle eisen die zijn vastgelegd in deze verordening en in andere relevante uniale harmonisatiewetgeving waarin het aanbrengen van een markering wordt voorgeschreven.
Dit lid laat de voorschriften inzake het aanbrengen van de CE-markering waarin andere relevante uniale harmonisatiewetgeving voorziet, onverlet.
3.
Voor een bouwproduct dat onder een geharmoniseerde norm valt of waarvoor een Europese technische beoordeling is afgegeven, is de CE-markering het enige merkteken dat verklaart dat het bouwproduct in overeenstemming is met de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder die geharmoniseerde norm of Europese technische beoordeling vallen.
De lidstaten verwijzen in dat verband in hun nationale maatregelen alleen naar de CE-markering en schrappen verwijzingen naar andere merktekens die de conformiteit attesteren van de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder een geharmoniseerde norm vallen.
4.
De lidstaten mogen, op hun grondgebied of onder hun verantwoordelijkheid, het op de markt aanbieden of het gebruik van bouwproducten met de CE-markering niet verbieden of belemmeren wanneer de aangegeven prestaties overeenstemmen met de voorschriften voor dat gebruik in die lidstaat.
5.
De lidstaten zorgen ervoor dat het gebruik van bouwproducten met de CE-markering niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of particuliere instellingen die als overheidsbedrijf of op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden, wanneer de aangegeven prestaties overeenstemmen met de voorschriften voor dat gebruik in die lidstaat.
6.
De methoden die de lidstaten in hun eisen voor bouwwerken toepassen, en ook alle andere nationale voorschriften met betrekking tot de essentiële kenmerken van bouwproducten, zijn in overeenstemming met de geharmoniseerde normen.
```

### eu-construction-products-regulation-305-2011 p-d4fef4314664ab4e5830bc4b (context by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002, lk-bb3fa720-a8d1-42b7-9c3e-ace8f13b0000, lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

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

### eu-construction-products-regulation-305-2011 p-94c50eb987d20c318053d11b (cited by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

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

### eu-construction-products-regulation-305-2011 p-60e46085affd611f54d758d4 (cited by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

```text
Aangezien een fabrikant een prestatieverklaring alleen kan opstellen op basis van hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, moeten deze twee opties onder punt 6a en 6b als alternatief worden gezien, waarvan er slechts één in de prestatieverklaring wordt opgenomen en ingevuld.
Indien punt 6a van toepassing is en de prestatieverklaring dus gebaseerd is op een geharmoniseerde norm, vermeld dan alle onderstaande informatie:
a) referentienummer en datum van afgifte (referentiedatum) van de geharmoniseerde norm, en
b) identificatienummer van de aangemelde instantie(s).
De naam van de aangemelde instantie(s) moet in de originele taal worden vermeld en dient niet vertaald te worden.
Indien punt 6b van toepassing is en de prestatieverklaring dus gebaseerd is op een voor het product afgegeven Europese technische beoordeling, vermeld dan alle onderstaande informatie:
a) nummer en datum van afgifte van het Europees beoordelingsdocument;
b) nummer en datum van afgifte van de Europese technische beoordeling;
c) naam van de technische beoordelingsinstantie, en
d) identificatienummer van de aangemelde instantie(s).
Punt 7
Dit punt van de prestatieverklaring moet de volgende informatie bevatten:
a) de lijst van essentiële kenmerken die voor het/de onder punt 2 aangegeven beoogde gebruik(en) in de geharmoniseerde technische specificatie zijn bepaald, en
b) de aangegeven prestatie voor elk essentieel kenmerk vermeld in niveaus, klassen of in een beschrijving met betrekking tot deze kenmerken. Voor kenmerken waar geen prestatie voor is aangegeven, moeten de letters „NPD” (No Performance Determined — geen prestatie bepaald) worden vermeld.
Onder dit punt kan een tabel worden ingevoerd waarin de verbanden worden aangegeven tussen de geharmoniseerde technische specificaties en de systemen voor beoordeling en verificatie van de prestatiebestendigheid die respectievelijk op ieder essentieel kenmerk van het product worden toegepast, alsook de prestatie van ieder essentieel kenmerk.
De prestatie moet op duidelijke en expliciete wijze worden aangegeven. Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast. Voorts moeten de in de referentiedocumenten aangegeven prestatieniveaus of -klassen in de eigenlijke prestatieverklaring worden weergegeven; deze mogen in de prestatieverklaring bijgevolg niet uitsluitend worden weergegeven door simpele verwijzingen naar die documenten.
De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp. In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd.
Punt 8
Dit punt hoeft slechts toegevoegd en ingevuld te worden als er geëigende technische documentatie en/of specifieke technische documentatie is gebruikt overeenkomstig de artikelen 36 tot en met 38 van Verordening (EU) nr. 305/2011 om de eisen aan te geven waaraan het product voldoet.
In dat geval moet de prestatieverklaring onder dit punt de volgende informatie bevatten:
```

### eu-construction-products-regulation-305-2011 p-7af5ab6bd41d10bc9f74ef15 (context by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006)

```text
a) het referentienummer van de gebruikte specifieke of geëigende technische documentatie, en
b) de eisen waaraan het product voldoet.
Handtekening
Vervang de tekstvakken tussen de vierkante haken met de gevraagde informatie en een handtekening.
▼M6 —————
▼M1
BIJLAGE V
BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
1. SYSTEMEN VOOR BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
De fabrikant stelt de prestatieverklaring op en bepaalt het producttype op basis van de beoordelingen en verificaties van de prestatiebestendigheid die in het kader van de volgende systemen zijn uitgevoerd:
1.1. Systeem 1+
a)
De fabrikant voert het volgende uit:
i)
de productiecontrole in de fabriek;
ii)
verdere tests van door de fabrikant in de productie-installatie genomen monsters volgens het voorgeschreven testprogramma.
b)
De aangemelde productcertificatie-instantie beslist over de afgifte, de beperking, de schorsing of de intrekking van het certificaat van bestendigheid van de prestaties van het bouwproduct op basis van de resultaten van de volgende door die instantie uitgevoerde beoordelingen en verificaties:
i)
```

### eu-construction-products-regulation-305-2011 p-c3910e0e3fb94c43ea34a5e4 (context by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006)

```text
29.
“crisisrelevante goederen” : crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6, van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad ( 2 );
30.
“noodfase voor de interne markt” : noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3, van Verordening (EU) 2024/2747.
▼M6 —————
▼B
HOOFDSTUK II
PRESTATIEVERKLARING EN CE-MARKERING
```

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (cited by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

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

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (cited by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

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

### eu-construction-products-regulation-305-2011 p-2457267a355bf37f9d3170d7 (cited by lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

```text
c)
de prestaties van minstens één essentieel kenmerk van het bouwproduct dat relevant is voor het(de) aangegeven beoogde gebruik(en);
d)
in voorkomend geval, de prestaties van het bouwproduct in niveaus of klassen of in een beschrijving, indien nodig op grond van een berekening met betrekking tot de essentiële kenmerken, die overeenkomstig artikel 3, lid 3, zijn bepaald;
e)
de prestaties van die essentiële kenmerken van het bouwproduct die verband houden met het beoogde gebruik of de beoogde gebruiksvormen, met inoverwegingneming van de bepalingen met betrekking tot het beoogde gebruik of de beoogde gebruiksvormen waar de fabrikant voornemens is het product op de markt aan te bieden;
f)
de in de lijst vermelde essentiële kenmerken waarvoor geen prestaties zijn aangegeven, de letters „NPD” (No Performance Determined — geen prestatie bepaald);
g)
indien voor dat product een Europese technische beoordeling is verstrekt, de prestaties van het bouwproduct in niveaus of klassen, of in een beschrijving, met betrekking tot alle essentiële kenmerken die in de betrokken Europese technische beoordeling zijn aangegeven.
4.
De prestatieverklaring wordt opgesteld volgens het model in bijlage III.
5.
De informatie als bedoeld in artikel 31 of in voorkomend geval in artikel 33 van Verordening (EG) nr. 1907/2006 wordt verstrekt samen met de prestatieverklaring.
```

### eu-construction-products-regulation-305-2011 p-f75f403bf8766fdac31b6d2a (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 16
Identificatie van marktdeelnemers
Gedurende de in artikel 11, lid 2, bedoelde termijn delen marktdeelnemers markttoezichtautoriteiten op verzoek het volgende mee:
a)
welke marktdeelnemer hun een product heeft verstrekt;
b)
aan welke marktdeelnemer zij een product hebben verstrekt.
HOOFDSTUK IV
GEHARMONISEERDE TECHNISCHE SPECIFICATIES
```

### eu-32026d0284-nl-original p-4caf5d6600b0e7fe0009b0bb (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/284
9.2.2026
UITVOERINGSBESLUIT (EU) 2026/284 VAN DE COMMISSIE
van 6 februari 2026
tot wijziging van Uitvoeringsbesluit (EU) 2019/451 inzake de geharmoniseerde normen voor bouwproducten die zijn opgesteld ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad
(Voor de EER relevante tekst)
DE EUROPESE COMMISSIE,
Gezien het Verdrag betreffende de werking van de Europese Unie,
Gezien Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (1), en met name artikel 17, lid 5,
Overwegende hetgeen volgt:
(1)
Overeenkomstig Verordening (EU) nr. 305/2011 moeten fabrikanten de methoden en criteria van de geharmoniseerde normen waarvan de referentienummers zijn bekendgemaakt in het Publicatieblad van de Europese Unie, gebruiken om de prestaties van de onder die normen vallende bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
(2)
De Commissie heeft het Europees Comité voor Normalisatie (CEN) bij Uitvoeringsbesluit C(2021) 5359 van de Commissie (2), zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455 van de Commissie (3), verzocht om geharmoniseerde normen ter ondersteuning van Verordening (EU) nr. 305/2011 met betrekking tot voorzieningen voor ruimteverwarming op te stellen en te herzien.
(3)
Op basis van het verzoek in Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, heeft het CEN de volgende geharmoniseerde normen herzien: EN 1:1998/A1:2007 en EN 1:1998 — Met olie gestookte ovens met verdampingsbranders; EN 15250:2007 — Accumulerende toestellen gestookt met vaste brandstof — Eisen en beproevingsmethoden; en EN 15821:2010 — Met houtblokken gestookte saunakachels — Eisen en beproevingsmethoden. De referentienummers van die normen worden bekendgemaakt in de C-reeks van het Publicatieblad van de Europese Unie (4).
```

### eu-32026d0284-nl-original p-7bab6a0adf3ffd3dd9588eeb (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
(4)
De herziening van die normen heeft geleid tot de vaststelling van de herziene geharmoniseerde normen EN 1-2:2025 — Huishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting; EN 16510-2-5:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-5: Apparaten met langzame warmteafgifte; en EN 16510-2-10:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-10: Meervoudige saunakachels gestookt met natuurhoutblokken.
(5)
Op basis van het verzoek in Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, heeft het CEN nieuwe geharmoniseerde norm EN 16510-2-7:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-7: Toestellen die gecombineerd met houtblokken en pellets worden gestookt, vastgesteld.
(6)
De Commissie is nagegaan of de drie herziene geharmoniseerde normen en de nieuwe door het CEN vastgestelde geharmoniseerde norm beantwoorden aan het in Uitvoeringsbesluit C(2021) 5359 geformuleerde verzoek en aan Verordening (EU) nr. 305/2011.
(7)
De drie herziene geharmoniseerde normen en de nieuwe door het CEN vastgestelde geharmoniseerde norm zijn in overeenstemming met Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, en met Verordening (EU) nr. 305/2011. Daarom moeten de referentienummers van die normen worden bekendgemaakt in het Publicatieblad van de Europese Unie.
(8)
Aangezien Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Toestellen die gecombineerd met houtblokken en pellets worden gestookt onder het toepassingsgebied van twee normen vallen, EN 13240:2001 — Met vaste brandstof gestookte ruimteverwarmingen — Eisen en beproevingsmethoden (met inbegrip van de wijzigingen daarvan) en EN 14785:2006 — Huishoudelijke ruimteverwarmingstoestellen gestookt met geperst hout — Eisen en beproevingsmethoden, en aangezien zij overeenkomstig beide zijn voorzien van een CE-markering, moet worden verduidelijkt dat deze geharmoniseerde normen van toepassing blijven op deze producten tot het einde van de co-existentieperiode van EN 16510-2-7:2025 wat betreft de verplichtingen uit hoofde van Verordening (EU) nr. 305/2011.
(9)
Bij brief M/122 van 6 juli 1998 heeft de Commissie het Europees Comité voor Normalisatie (CEN) verzocht geharmoniseerde normen op te stellen ter ondersteuning van Richtlijn 89/106/EEG van de Raad (5) (“het mandaat”). Het mandaat maakt het mogelijk geharmoniseerde normen vast te stellen die op basis daarvan zijn opgesteld, met name voor permanente verankeringsvoorzieningen en veiligheidshaken.
(10)
Op basis van het mandaat heeft het CEN een nieuwe geharmoniseerde norm EN 17235:2024 voor vaste verankeringsvoorzieningen en veiligheidshaken opgesteld.
(11)
Bij Gedelegeerde Verordening (EU) 2025/695 van de Commissie (6) zijn de drempelniveaus en prestatieklassen voor permanente verankeringsvoorzieningen en veiligheidshaken vastgesteld die van toepassing zijn op producten die vallen onder EN 17235:2024 — Vaste verankeringsvoorzieningen en veiligheidshaken.
(12)
De Commissie heeft beoordeeld of EN 17235:2024 in overeenstemming is met het mandaat, Gedelegeerde Verordening (EU) 2025/695 en Verordening (EU) nr. 305/2011.
(13)
De door het CEN vastgestelde geharmoniseerde norm EN 17235:2024 is in overeenstemming met het mandaat, Gedelegeerde Verordening (EU) 2025/695 en Verordening (EU) nr. 305/2011. Daarom moet de referentie van die norm worden bekendgemaakt in het Publicatieblad van de Europese Unie.
```

### eu-32026d0284-nl-original p-0bbd34437fd40b6eaf4159d9 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
(14)
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 van de Commissie (7) bevat de referentienummers van de ter ondersteuning van Verordening (EU) nr. 305/2011 opgestelde geharmoniseerde normen. Om ervoor te zorgen dat de referentienummers van die normen in één handeling worden vermeld, moeten de referentienummers van de geharmoniseerde normen EN 1-2:2025; EN 16510-2-10:2025; EN 16510-2-5:2025; EN 16510-2-7:2025 en EN 17235:2024 in die bijlage worden opgenomen.
(15)
Overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 moet voor elke geharmoniseerde norm die een andere geharmoniseerde norm vervangt een co-existentieperiode worden vermeld.
(16)
Uitvoeringsbesluit (EU) 2019/451 moet daarom dienovereenkomstig worden gewijzigd.
(17)
Om de fabrikanten in staat te stellen de herziene geharmoniseerde norm zo spoedig mogelijk toe te passen, moet dit besluit in werking treden op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie,
HEEFT HET VOLGENDE BESLUIT VASTGESTELD:
```

### eu-32026d0284-nl-original p-75c638d60c421fae3afddfe9 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 1
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit.
```

### eu-32026d0284-nl-original p-b48186828c2f845fabb0e62a (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 2
Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Gedaan te Brussel, 6 februari 2026.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L 88 van 4.4.2011, blz. 5, ELI: http://data.europa.eu/eli/reg/2011/305/oj.
(2) Uitvoeringsbesluit C(2021) 5359 van de Commissie van 29 juli 2021 betreffende een normalisatieverzoek aan het Europees Comité voor Normalisatie met betrekking tot voorzieningen voor ruimteverwarming ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad.
(3) Uitvoeringsbesluit C(2025) 455 van de Commissie van 28 januari 2025 tot wijziging van Uitvoeringsbesluit C(2021) 5359 wat betreft geharmoniseerde normen voor voorzieningen voor ruimteverwarming en de termijnen voor de vaststelling van die normen.
(4) Mededeling van de Commissie in het kader van de uitvoering van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (Bekendmaking van titels en referentienummers van geharmoniseerde normen in het kader van de harmonisatiewetgeving van de Unie) Verordening (EU) nr. 305/2011 heeft voorrang op alle daarmee strijdige bepalingen in de geharmoniseerde normen (PB C 92 van 9.3.2018, blz. 139).
(5) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12, ELI: http://data.europa.eu/eli/dir/1989/106/oj).
(6) Gedelegeerde Verordening (EU) 2025/695 van de Commissie van 9 april 2025 tot aanvulling van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad door de vaststelling van drempelniveaus en prestatieklassen voor permanente verankeringsvoorzieningen en veiligheidshaken (PB L, 2025/695, 22.7.2025, ELI: http://data.europa.eu/eli/reg_del/2025/695/oj).
(7) Uitvoeringsbesluit (EU) 2019/451 van de Commissie van 19 maart 2019 inzake de geharmoniseerde normen voor bouwproducten die zijn opgesteld ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad (PB L 77 van 20.3.2019, blz. 80, ELI: http://data.europa.eu/eli/dec_impl/2019/451/oj).
BIJLAGE
In bijlage I bij Uitvoeringsbesluit (EU) 2019/451 worden de volgende vermeldingen toegevoegd:
Nr.
Referentie van de norm
Referentie van de vervangen norm
Begindatum van de co-existentieperiode (dd.mm.jjjj.)
Einddatum van de co-existentieperiode (dd.mm.jjjj.)
```

### eu-32026d0284-nl-original p-d8c1b14ed5c0312d77b8fdb6 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
“13.
EN 1-2:2025
Huishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting
EN 1:1998
Met olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting
EN 1:1998/A1:2007
9.2.2026
9.2.2027
14.
EN 16510-2-5:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-5: Apparaten met langzame warmteafgifte
EN 15250:2007
Accumulerende toestellen gestookt met vaste brandstof — Eisen en beproevingsmethoden
9.2.2026
9.2.2027
15.
EN 16510-2-7:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-7: Toestellen die gecombineerd met houtblokken en pellets worden gestookt
Tijdens de co-existentieperiode zijn EN 13240:2001 en EN 14785:2006 van toepassing op toestellen die gecombineerd met houtblokken en pellets worden gestookt.
9.2.2026
```

### eu-32026d0284-nl-original p-9ac1d4dbf47abcc1e3ac5dcf (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
9.2.2027
16.
EN 16510-2-10:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-10: Meervoudige saunakachels gestookt met natuurhoutblokken
EN 15821:2010
Met houtblokken gestookte saunakachels — Eisen en beproevingsmethoden
9.2.2026
9.2.2027
17.
EN 17235:2024
Vaste verankeringsvoorzieningen en veiligheidshaken
9.2.2026
9.8.2027”
ELI: http://data.europa.eu/eli/dec_impl/2026/284/oj
ISSN 1977-0758 (electronic edition)
```

### eu-construction-products-regulation-305-2011 p-fc423f2178b9677ffdab8c7d (context by lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004)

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

### eu-construction-products-regulation-305-2011 p-0d619f982065a3bb9535f9dd (cited by lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004)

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

### eu-construction-products-regulation-305-2011 p-fe1406cbad7490704ea03d0c (context by lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004)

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

### eu-construction-products-regulation-305-2011 p-3fae0e2843764e1bc65203aa (cited by lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004)

```text
Artikel 38 bis
Toepassing van noodprocedures
1.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende bouwproducten heeft vastgesteld.
2.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing op bouwproducten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van bouwproducten die overeenkomstig artikel 38 ter en artikel 38 quater in de handel zijn gebracht. Die uitvoeringshandelingen worden volgens de in artikel 64, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-construction-products-regulation-305-2011 p-dcb68ae8096fae7c27cef5cb (cited by lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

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

### eu-construction-products-regulation-305-2011 p-621816e026078526076cc968 (context by lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

```text
Fabrikanten verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het bouwproduct conform de prestatieverklaring is en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle genomen maatregelen ter uitschakeling van de risico’s van de door hen in de handel gebrachte bouwproducten.
```

### eu-construction-products-regulation-305-2011 p-6e90ffcb715feae6d942a0e0 (context by lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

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

