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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 }
]
```

## lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008

- inputSha256: `958e3955a104c3b384bdac21959f2fce18bc2db2359419d1efbfaede385d3e8f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008","kind":"prohibition","title":"Declaration of performance formula-only restriction","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie moet op duidelijke en expliciete wijze worden aangegeven."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"State performance clearly and explicitly; do not describe performance solely by formula that recipients must apply.","evidenceIds":["e1","e2"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002

- inputSha256: `6cfc0af1a4281ae120aac270546e1145f58512e24372a6843b04f5b1620d243b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002","kind":"exception","title":"Heritage construction product declaration derogation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May omit declaration of performance for specified non-industrial heritage renovation product.","evidenceIds":["e1","e2"]},"conditions":[{"text":"No EU or national obligation to declare essential characteristics where used; harmonised standard; traditional or conservation non-industrial production for renovation of officially protected works.","evidenceIds":["e1","e2"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003

- inputSha256: `11d5060e76a86ae103e6eadc2a55657b472de4ec317d436184cdb911916bcab4`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-70201ad3917d77b3225f5446 (context), eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (cited), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003","kind":"obligation","title":"CRA CE marking for software products","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"Voor producten met digitale elementen in de vorm van software wordt de CE-markering aangebracht hetzij op de in artikel 28 bedoelde EU-conformiteitsverklaring, hetzij op de website die bij het softwareproduct hoort."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"In het laatste geval is het relevante gedeelte van de website eenvoudig en rechtstreeks toegankelijk voor consumenten."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"De CE-markering wordt aangebracht voordat het product met digitale elementen in de handel wordt gebracht."}],"actor":{"text":"Manufacturer of covered software product","evidenceIds":["e1","e2","e3"]},"action":{"text":"Affix CE marking on EU declaration of conformity or associated website; relevant website section must be easily and directly accessible to consumers.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Before placing on market.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006

- inputSha256: `ce73e3d686467c01c71e8026c0dd1da3f276ca0c61a9177ecb914e44fdd57e56`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006","kind":"obligation","title":"Declaration of performance alternative technical bases","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Aangezien een fabrikant een prestatieverklaring alleen kan opstellen op basis van hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, moeten deze twee opties onder punt 6a en 6b als alternatief worden gezien, waarvan er slechts één in de prestatieverklaring wordt opgenomen en ingevuld."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Include and complete only one of point 6a harmonised standard or point 6b European technical assessment in declaration.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000

- inputSha256: `cbc9523afa15c9b4bf5104a81da0625443f3fed93d81a1dc112e5bf8994dbe2f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (context), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (cited), eu-construction-products-regulation-305-2011/p-1977f3824c7beae5273a959d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000","kind":"obligation","title":"Supply declaration of performance","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"Van elk product dat op de markt wordt aangeboden, wordt op papier of in elektronische vorm een exemplaar van de prestatieverklaring verstrekt."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag deze vergezeld gaan van één enkel exemplaar van de prestatieverklaring op papier of in elektronische vorm."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"Indien de ontvanger dat wenst, wordt een exemplaar van de prestatieverklaring op papier verstrekt."}],"actor":{"text":"Supplier of construction products offered on the market","evidenceIds":["e1","e2","e3"]},"action":{"text":"Supply a paper or electronic copy of the declaration of performance.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Single copy for batch of same product supplied to one user; paper copy on recipient request. Check website alternative under Article 7(3).","evidenceIds":["e1","e2","e3"]}],"limitations":["Check Regulation 2024/3110 arts 94–95 and product-specific transition/harmonised specification before applying retained provisions of 305/2011. https://eur-lex.europa.eu/eli/reg/2024/3110/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004

- inputSha256: `0b56d18f88d47e3c1638acb2851e00b5aee25c93f18f671e002dfd635eafdebc`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-fc423f2178b9677ffdab8c7d (context), eu-construction-products-regulation-305-2011/p-0d619f982065a3bb9535f9dd (cited), eu-construction-products-regulation-305-2011/p-fe1406cbad7490704ea03d0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c9d2a17e-a37b-4ce2-9d81-b6c21f3a0004","kind":"exception","title":"Crisis construction product existing declarations validity","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren."}],"actor":{"text":"Manufacturer or recipient of product marketed under Article 38 quater standards or common specifications","evidenceIds":["e1"]},"action":{"text":"Existing declarations remain valid after expiry or withdrawal of implementing act and expiry or deactivation of emergency phase, subject to health, safety and performance exception.","evidenceIds":["e1"]},"exceptions":[{"text":"Sufficient reasons to believe products pose risk to human health or safety or fail declared performance.","evidenceIds":["e1"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110 and actual crisis-related implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001

- inputSha256: `b944d5cf37d97b2ae40b30fe878d55fda9473f5b64000236f80801a8d4a17918`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-0ecc13c86707b7afdf25a327 (context), eu-construction-products-regulation-305-2011/p-2cded81e6f95a7d0fdb0b6fe (cited), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001","kind":"exception","title":"Micro-enterprise simplified construction product assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."}],"actor":{"text":"Micro-enterprise manufacturing a product covered by a harmonised standard","evidenceIds":["e1","e2","e3"]},"action":{"text":"May use alternative methods for type determination under systems 3 and 4 and may treat system 3 products under system 4.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Specific technical documentation must demonstrate compliance and procedural equivalence.","evidenceIds":["e1","e2","e3"]}],"limitations":["Check Regulation 2024/3110 arts 94–95 and product-specific transition/harmonised specification before applying retained provisions of 305/2011. https://eur-lex.europa.eu/eli/reg/2024/3110/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009

- inputSha256: `de2daee8a9b486f1c0da5a5ee11d53be77205c73afb320e621346528c2503a2f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009","kind":"obligation","title":"Declaration structural performance supporting documents","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Attach relevant product documents or structural design calculations when expressing performance by reference to those documents.","evidenceIds":["e1","e2"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a

- inputSha256: `de2d56ef3b9be0565061024bc5debd5ab015ab6e7a2522948bde8e39f997dee8`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-6e90ffcb715feae6d942a0e0 (context), eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (cited), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a","kind":"obligation","title":"Single declaration for multiple construction product variants","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-94c50eb987d20c318053d11b","quote":"Als een fabrikant één enkele prestatieverklaring voor verschillende producttypen wil indienen, moeten minimaal de volgende onderdelen voor iedere productvariant apart en duidelijk worden vermeld: het nummer van de prestatieverklaring, de identificatiecode onder punt 1 en de aangegeven prestatie(s) onder punt 7."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"When using one declaration of performance for different product types, state declaration number, point 1 identification code and point 7 declared performance separately and clearly for each variant.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007

- inputSha256: `aa3606bf9ac4be9269ddc2f5d8d3e65fec885fce1fa4dcb958571266aac133a4`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007","kind":"obligation","title":"Declaration of performance NPD indication","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"de lijst van essentiële kenmerken die voor het/de onder punt 2 aangegeven beoogde gebruik(en) in de geharmoniseerde technische specificatie zijn bepaald, en"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"de aangegeven prestatie voor elk essentieel kenmerk vermeld in niveaus, klassen of in een beschrijving met betrekking tot deze kenmerken."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Voor kenmerken waar geen prestatie voor is aangegeven, moeten de letters „NPD” (No Performance Determined — geen prestatie bepaald) worden vermeld."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"List essential characteristics for intended use and declared performance; indicate NPD for characteristics without declared performance.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify product-specific transition under Regulation 2024/3110 and applicable national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-305-2011 p-94c50eb987d20c318053d11b (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-60e46085affd611f54d758d4 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-7af5ab6bd41d10bc9f74ef15 (context by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c13e5b7d-c48a-49e1-8d72-b7c1a6e20006, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-a39c7382efb235c5d9cb52a5 (context by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002)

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

### eu-construction-products-regulation-305-2011 p-207cc40094fed988e22b6f34 (cited by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002)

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

### eu-construction-products-regulation-305-2011 p-87108e84f0fba0e0bceb9d31 (context by lk-ad601e83-a8d1-42b7-9c3e-ace8f13b0002)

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

### eu-cyber-resilience-act-2024-2847 p-70201ad3917d77b3225f5446 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 29
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-cyber-resilience-act-2024-2847 p-f35a479a4a1a4154b9473965 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 30
Regels en voorwaarden voor het aanbrengen van de CE-markering
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op het product met digitale elementen aangebracht. Wanneer dat gezien de aard van het product met digitale elementen niet mogelijk of gerechtvaardigd is, wordt de markering aangebracht op de verpakking en op de in artikel 28 bedoelde EU-conformiteitsverklaring die het product met digitale elementen vergezelt. Voor producten met digitale elementen in de vorm van software wordt de CE-markering aangebracht hetzij op de in artikel 28 bedoelde EU-conformiteitsverklaring, hetzij op de website die bij het softwareproduct hoort. In het laatste geval is het relevante gedeelte van de website eenvoudig en rechtstreeks toegankelijk voor consumenten.
2.
Gezien de aard van het product met digitale elementen mag de hoogte van de CE-markering die op het product met digitale elementen wordt aangebracht, minder dan 5 mm bedragen, mits de markering zichtbaar en leesbaar blijft.
3.
De CE-markering wordt aangebracht voordat het product met digitale elementen in de handel wordt gebracht. Zij kan worden gevolgd door een pictogram of een ander merkteken dat wijst op een bijzonder cyberbeveiligingsrisico of gebruik, zoals bepaald in de in lid 6 bedoelde uitvoeringshandelingen.
4.
De CE-markering wordt gevolgd door het identificatienummer van de aangemelde instantie, indien die instantie betrokken is bij de in artikel 32 bedoelde conformiteitsbeoordelingsprocedure op basis van volledige kwaliteitsborging (op basis van module H).
Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de fabrikant of de gemachtigde vertegenwoordiger van de fabrikant.
5.
De lidstaten bouwen voort op bestaande mechanismen om de correcte toepassing van de regeling inzake de CE-markering te waarborgen en nemen passende maatregelen in geval van oneigenlijk gebruik van die markering. Indien het product met digitale elementen onderworpen is aan andere harmonisatiewetgeving van de Unie dan deze verordening, die ook voorziet in het aanbrengen van de CE-markering, geeft de CE-markering aan dat het product ook aan de vereisten van dergelijke andere harmonisatiewetgeving van de Unie voldoet.
6.
De Commissie kan door middel van uitvoeringshandelingen technische specificaties vaststellen voor etiketten, pictogrammen of andere merktekens die verband houden met de beveiliging van producten met digitale elementen, de ondersteuningsperioden ervan alsook mechanismen om het gebruik ervan te bevorderen en het publieke bewustzijn omtrent de veiligheid van producten met digitale elementen te vergroten. Bij het opstellen van de ontwerpuitvoeringshandelingen raadpleegt de Commissie de relevante belanghebbenden en, indien die reeds is opgericht op grond van artikel 52, lid 15, de ADCO. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-18602c49d135914bb55807d3 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 31
Technische documentatie
1.
De technische documentatie bevat alle relevante gegevens of bijzonderheden over de middelen die de fabrikant gebruikt om ervoor te zorgen dat het product met digitale elementen en de door de fabrikant ingestelde processen aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen. De technische documentatie bevat ten minste de in bijlage VII vermelde elementen.
2.
De technische documentatie wordt opgesteld voordat het product met digitale elementen in de handel wordt gebracht en wordt indien passend voortdurend bijgewerkt, in ieder geval tijdens de ondersteuningsperiode.
3.
Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen die in technische documentatie voorzien, wordt één set van technische documentatie opgesteld die de in bijlage VII bedoelde informatie en de bij die rechtshandelingen van de Unie vereiste informatie bevat.
4.
De technische documentatie en de correspondentie met betrekking tot een conformiteitsbeoordelingsprocedure worden gesteld in een officiële taal van de lidstaat waar de aangemelde instantie is gevestigd of in een voor die instantie aanvaardbare taal.
5.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door elementen toe te voegen die moeten worden opgenomen in de in bijlage VII vermelde technische documentatie, teneinde rekening te houden met technologische ontwikkelingen en ontwikkelingen die zich tijdens het uitvoeringsproces van deze verordening voordoen. Daartoe streeft de Commissie ernaar ervoor te zorgen dat de administratieve lasten voor micro-ondernemingen en kleine en middelgrote ondernemingen evenredig zijn.
```

### eu-construction-products-regulation-305-2011 p-2457267a355bf37f9d3170d7 (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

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

### eu-construction-products-regulation-305-2011 p-bbdf6f0e1d06c809a7d446a6 (cited by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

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

### eu-construction-products-regulation-305-2011 p-1977f3824c7beae5273a959d (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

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

### eu-construction-products-regulation-305-2011 p-0ecc13c86707b7afdf25a327 (context by lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001)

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

### eu-construction-products-regulation-305-2011 p-2cded81e6f95a7d0fdb0b6fe (cited by lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001)

```text
Artikel 37
Gebruik van vereenvoudigde procedures door micro-ondernemingen
Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm. Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
```

### eu-construction-products-regulation-305-2011 p-ec8a77e04073ce27ced9c91a (context by lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001)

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

