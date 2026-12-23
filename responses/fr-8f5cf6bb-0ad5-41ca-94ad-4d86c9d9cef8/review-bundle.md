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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 171f8385e07c9edd7e4f00654f79729857311c1b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 171f8385e07c9edd7e4f00654f79729857311c1b"
 }
]
```

## lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40

- inputSha256: `ba3c3a09359dc7b973d1f9a116c6147314391a565e91e2f9650b40febc4a822e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (context), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (cited), eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (cited), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40","kind":"obligation","title":"CLP Annex IV: a supplier that uses P378 (\"Use … to extinguish\") on the label must specify suitable extinguishing media","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f0820b479ce8cfc03bd5bf42","quote":"P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f0820b479ce8cfc03bd5bf42","quote":"Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2\nZelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F\nPyrofore vloeistoffen (afdeling 2.9) | 1\nPyrofore vaste stoffen (afdeling 2.10) | 1\nStoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3\nOxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3\nOxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7e8df47803097d7a4dbd92c","quote":"Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"[Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify suitable extinguishing media at the three dots of P378.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Annex IV lists P378 for flammable liquids (section 2.6) category 1, 2 or 3; flammable solids (2.7) category 1 or 2; self-reactive substances and mixtures (2.8) types B, C, D, E and F; pyrophoric liquids (2.9) category 1; pyrophoric solids (2.10) category 1; substances and mixtures which in contact with water emit flammable gases (2.12) category 1, 2 or 3; oxidising liquids (2.13) category 1, 2 or 3; oxidising solids (2.14) category 1, 2 or 3; and organic peroxides (2.15) types B, C, D, E and F.","evidenceIds":["e1","e5","e6"]},{"text":"The entry also carries the condition for use \"if water increases the risk\". UNKNOWN: whether this condition concerns only flammable liquids or every class listed for the statement. The archived plain-text copy prints it once, on the flammable-liquids row, in the same cell as the duty to specify suitable media, and does not show how many table rows that cell covers.","evidenceIds":["e1","e5"]},{"text":"For self-reactive substances and mixtures of type B, the combined statement P370 + P380 + P375 [+ P378] says expressly that the P378 part is used if water increases the risk.","evidenceIds":["e7"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P378 is used.","evidenceIds":["e8","e9"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Missing source: the original layout (row spans) of Annex IV table 6.3, entry P378, in Regulation (EU) 2016/918 or in the consolidated HTML or PDF. Until it is read, do not apply the water condition to flammable liquids alone, and do not apply it to the other classes as if this were settled.","In the archived Annex I label tables, P378 was found only inside combined statements (P370 + P378, and P370 + P380 + P375 [+ P378] for type B). The combined statement P370 + P378 has its own record, lk-bf284f5c-2b18-45f1-bf56-000000000003.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the complete entry was quoted, the classes were listed as conditions, and the reach of the water condition was recorded as unknown instead of being tied to the flammable-liquid row. Not yet independently reviewed."]}
```

## lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002

- inputSha256: `0d40011da06061f21d5afd250bb64a47ef330d68b0cd839af64033519b279e02`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3127a5830a523b22f2b56ef4 (context), eu-cyber-resilience-act-2024-2847/p-c8c6a2a7b7f4ca0d2a5813e5 (cited), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3f5232460b4b6502c519b6e4 (context), eu-gpsr-regulation-2023-988/p-6e4ee6ae619c3255f475cb79 (cited), eu-gpsr-regulation-2023-988/p-7669e636baf40268e7dd5617 (context), eu-gpsr-regulation-2023-988/p-005c1a1c3ca9acc66a49ff2b (context), eu-gpsr-regulation-2023-988/p-810fdaa040c5f111c8b93982 (cited), eu-gpsr-regulation-2023-988/p-c2e9f8fe119fe684b2f99420 (context), eu-gpsr-regulation-2023-988/p-b9cfbf89a61001fe9ccd490d (context), eu-gpsr-regulation-2023-988/p-9797ebe4ab52c529f4c0f0bc (cited), eu-gpsr-regulation-2023-988/p-c23b3cb256a017316d951f13 (context), eu-gpsr-regulation-2023-988/p-ed6b30a10d4e51cd434de69a (context), eu-gpsr-regulation-2023-988/p-0a2750c0987d3ded74abc714 (cited), eu-gpsr-regulation-2023-988/p-5d7bc542a02856808fe2e175 (context), eu-gpsr-regulation-2023-988/p-07edfd88e344f10e7d5daf5c (cited), eu-gpsr-regulation-2023-988/p-899e4908bb1c9ee7f98cb5ea (context), eu-gpsr-regulation-2023-988/p-58b8ae4b1d37f759172aff1f (context), eu-gpsr-regulation-2023-988/p-5bad7717db48338aaf5c2266 (cited), eu-gpsr-regulation-2023-988/p-87d193059049c0031564b071 (context), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002","kind":"reference","title":"Cyber Resilience Act Article 11: parts of the General Product Safety Regulation (EU) 2023/988 apply to products with digital elements for risks the Act does not cover, if no specific safety requirements of other Union harmonisation legislation apply; from 11 December 2027","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c8c6a2a7b7f4ca0d2a5813e5","quote":"In afwijking van artikel 2, lid 1, derde alinea, punt b), van Verordening (EU) 2023/988 zijn hoofdstuk III, punt 1, de hoofdstukken V en VII, en de hoofdstukken IX, X en XI van die verordening van toepassing op producten met digitale elementen met betrekking tot aspecten en risico’s of risicocategorieën die niet onder deze verordening vallen indien voor die producten geen specifieke veiligheidsvereisten gelden die zijn vastgesteld in andere “harmonisatiewetgeving van de Unie” zoals gedefinieerd in artikel 3, punt 27, van Verordening (EU) 2023/988."},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-6e4ee6ae619c3255f475cb79","quote":"VERPLICHTINGEN VAN MARKTDEELNEMERS"},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-810fdaa040c5f111c8b93982","quote":"MARKTTOEZICHT EN UITVOERING"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-9797ebe4ab52c529f4c0f0bc","quote":"ROL VAN DE COMMISSIE EN COÖRDINATIE VAN DE HANDHAVING"},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-0a2750c0987d3ded74abc714","quote":"INTERNATIONALE SAMENWERKING"},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-07edfd88e344f10e7d5daf5c","quote":"FINANCIËLE BEPALINGEN"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-5bad7717db48338aaf5c2266","quote":"SLOTBEPALINGEN"},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;"},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Products with digital elements, for the aspects and risks or risk categories that the Cyber Resilience Act does not cover. Article 11 names no person with a duty; the duty holders follow from Regulation (EU) 2023/988.","evidenceIds":["e1"]},"action":{"text":"By derogation from Article 2(1), third subparagraph, point (b), of Regulation (EU) 2023/988, these parts of that Regulation apply: Chapter III, section 1 (obligations of economic operators), Chapter V (market surveillance and implementation), Chapter VII (role of the Commission and coordination of enforcement), Chapter IX (international cooperation), Chapter X (financial provisions) and Chapter XI (final provisions).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The aspect, risk or risk category is not covered by the Cyber Resilience Act.","evidenceIds":["e1"]},{"text":"No specific safety requirements laid down in other Union harmonisation legislation apply to the product. The term is defined in Article 3(27) of Regulation (EU) 2023/988: the legislation listed in Annex I to Regulation (EU) 2019/1020 and any other Union legislation harmonising the conditions for marketing products to which that Regulation applies.","evidenceIds":["e1","e10"]}],"timing":[{"text":"Article 11 applies from 11 December 2027, the general application date; it is not among the provisions that apply earlier (Article 71(2)).","evidenceIds":["e11","e12"]},{"text":"For products placed on the market before 11 December 2027, the requirements of the Act apply only if the product is substantially modified from that date (Article 69(2)).","evidenceIds":["e13"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read. Regulation (EU) 2023/988 was read in the archived Dutch text as published (source eu-gpsr-regulation-2023-988); later changes were not examined.","The Dutch text of Article 11 says \"hoofdstuk III, punt 1\"; this is read as Chapter III, section 1 (afdeling 1), the wording of the provision it derogates from.","UNKNOWN: whether Article 11 extends these chapters to products that are not consumer products. Article 3(1) of Regulation (EU) 2023/988 defines a product as an item intended for consumers or that consumers can reasonably be expected to use; Article 11 does not mention this. UNKNOWN: how Article 69(2) affects Article 11 for earlier products, because Article 11 is a rule on the scope of another Regulation.","Article 11 does not name Chapter II (general safety requirement) or the other chapters of Regulation (EU) 2023/988. Their application follows from that Regulation itself and is not decided here. The duties inside the listed chapters are not restated.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the subject was changed from an operator to the products, the chapters were named with the archived Regulation (EU) 2023/988, the conditions, application date and transition were added, and the kind was changed from obligation to reference. Not yet independently reviewed."]}
```

## lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005

- inputSha256: `1a0ceaf1c0be512385ae563c97f4d126075b0fbff39fd683fa3ce6fa1b7910f8`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (cited), eu-cyber-resilience-act-2024-2847/p-53a46caedf7d5db92c1c4d9f (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005","kind":"obligation","title":"Cyber Resilience Act Annex I, part II, point 8: available security updates must be distributed without delay, free of charge (unless otherwise agreed with a business user for a tailor-made product) and with advice to users; from 11 December 2027","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: the person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, for payment, through monetisation or free of charge.","evidenceIds":["e4"]},"action":{"text":"Must ensure that available security updates that address identified security issues are distributed without delay and free of charge, accompanied by advisory messages with the relevant information for users, including on any action to be taken.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Security updates are available to address identified security issues.","evidenceIds":["e1","e5"]},{"text":"The manufacturer must meet the vulnerability-handling requirements of Annex I, part II, when placing the product on the market and during the support period (Article 13(8)).","evidenceIds":["e6"]}],"exceptions":[{"text":"Only to \"free of charge\": a manufacturer and a business user may agree otherwise for a tailor-made product with digital elements. The clause stands between \"without delay\" and \"free of charge\"; the duties to distribute without delay and to add advice are not affected.","evidenceIds":["e3","e5"]}],"timing":[{"text":"Without delay (onverwijld) once the updates are available; the text gives no number of days.","evidenceIds":["e1","e5"]},{"text":"Applies from 11 December 2027, the general application date; this requirement is not among the provisions that apply earlier (Article 71(2)).","evidenceIds":["e7","e8"]},{"text":"For products placed on the market before 11 December 2027, the requirements apply only if the product is substantially modified from that date (Article 69(2)).","evidenceIds":["e9"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read.","The length of the support period and the period during which issued updates must remain available (Article 13(8) and (9)) are not restated.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): point 8 was quoted as one continuous passage, the agreement with a business user was limited to \"free of charge\", and the application date and transition were added. Not yet independently reviewed."]}
```

## lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003

- inputSha256: `2958fa81b90d108181c2af2d486193a3e626d2f856c3d0bb8eeefeda67f3d011`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (cited), eu-cyber-resilience-act-2024-2847/p-b399a48edea1fba954bcc93e (cited), eu-cyber-resilience-act-2024-2847/p-d9a2c1519d91f97512bc7eb3 (cited), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (context), eu-cyber-resilience-act-2024-2847/p-50de55d9825793d0320e6190 (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003","kind":"deadline","title":"Cyber Resilience Act Article 14(3) to (5): a manufacturer must report a severe incident affecting product security with an early warning within 24 hours, an incident notification within 72 hours and a final report within one month after that notification; applies since 11 September 2026","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"een vroegtijdige waarschuwing over een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"tenzij de relevante informatie reeds is verstrekt, een incidentmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van het incident"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"tenzij de relevante informatie reeds is verstrekt, binnen één maand na de indiening van de incidentmelding uit hoofde van punt b), een eindverslag"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elk ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van dat incident melding via het op grond van artikel 16 opgerichte centrale meldingsplatform."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d9a2c1519d91f97512bc7eb3","quote":"De melding wordt ingediend met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT van de lidstaat waar de fabrikanten hun hoofdvestiging in de Unie hebben, en is tegelijkertijd toegankelijk voor Enisa."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"Voor de toepassing van lid 3 wordt een incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen als ernstig beschouwd wanneer:"},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"het negatieve gevolgen heeft of negatieve gevolgen kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gevoelige of belangrijke gegevens of functies te beschermen, of"},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"het heeft geleid of kan leiden tot de invoering of uitvoering van kwaadwillige code in een product met digitale elementen of in de netwerk- en informatiesystemen van een gebruiker van het product met digitale elementen."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"waarin ten minste wordt vermeld of het incident vermoedelijk door onwettige of kwaadwillige handelingen is veroorzaakt, en waarin, in voorkomend geval, ook de lidstaten worden vermeld op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;"},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over de aard van het incident, een eerste beoordeling van het incident, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;"},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"een gedetailleerde beschrijving van het incident, inclusief de ernst en de gevolgen ervan;"},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"het soort bedreiging of de grondoorzaak die waarschijnlijk tot het incident heeft geleid;"},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"toegepaste en lopende beperkende maatregelen."},{"id":"e15","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e16","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e17","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer: the person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, for payment, through monetisation or free of charge.","evidenceIds":["e4"]},"action":{"text":"Must report every severe incident that affects the security of the product with digital elements and of which it becomes aware, at the same time to the CSIRT designated as coordinator and to ENISA, through the single reporting platform: an early warning, an incident notification and a final report.","evidenceIds":["e5","e1","e2","e3","e6"]},"conditions":[{"text":"The incident is severe (Article 14(5)): (a) it negatively affects, or can negatively affect, the ability of the product to protect the availability, authenticity, integrity or confidentiality of sensitive or important data or functions; or (b) it has led, or can lead, to the introduction or execution of malicious code in the product or in the network and information systems of a user of the product.","evidenceIds":["e7","e8","e9"]},{"text":"The manufacturer has become aware of the incident.","evidenceIds":["e5","e1","e2"]},{"text":"The report is made through the electronic endpoint of the coordinating CSIRT of the Member State where the manufacturer has its main establishment in the Union, and is at the same time accessible to ENISA.","evidenceIds":["e6"]}],"exceptions":[{"text":"The incident notification and the final report are not required where the relevant information has already been provided. This exception is not worded for the early warning.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Early warning: without undue delay and in any event within 24 hours after the manufacturer becomes aware. It states at least whether the incident is suspected of being caused by unlawful or malicious acts and, where applicable, the Member States where the manufacturer knows the product has been made available.","evidenceIds":["e1","e10"]},{"text":"Incident notification: without undue delay and in any event within 72 hours after the manufacturer becomes aware (not after the early warning). It gives available general information on the nature of the incident, an initial assessment, measures taken and measures users can take and, where applicable, how sensitive the manufacturer considers the information.","evidenceIds":["e2","e11"]},{"text":"Final report: within one month after the incident notification was submitted. It contains at least a detailed description of the incident with its severity and impact, the type of threat or root cause that is likely to have triggered it, and applied and ongoing mitigation measures.","evidenceIds":["e3","e12","e13","e14"]},{"text":"Article 14 applies from 11 September 2026, earlier than the general date of 11 December 2027 (Article 71(2)).","evidenceIds":["e15","e16"]},{"text":"The Article 14 duties also apply to all products within the scope of the Regulation that were placed on the market before 11 December 2027 (Article 69(3)).","evidenceIds":["e17"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read.","Separate rules that are not restated: actively exploited vulnerabilities (Article 14(1) and (2)), intermediate reports on request (14(6)), the order for manufacturers without a main establishment in the Union (14(7)), information to users (14(8)), and the limited application to open-source software stewards (Article 24(3)). Whether the reporting platform is in operation was not checked.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the application date, the extension to earlier products, the recipients and channel, the definition of a severe incident, \"without undue delay\" and the required contents were added with quotations. Not yet independently reviewed."]}
```

## lk-e19307e4-c795-49e3-9436-524d9eb01b78

- inputSha256: `4d22226c4be4c41e986371ab9582b2e7f56bb5562295c5597f71e1a7aac664be`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (context), eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (cited), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (cited), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e19307e4-c795-49e3-9436-524d9eb01b78","kind":"obligation","title":"CLP Annex IV: a supplier that uses P501 (\"Dispose of contents/container to …\") on the label must specify disposal in accordance with the applicable rules and whether it concerns the contents, the container or both","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-12d41c9d7b0c551719a8df73","quote":"P501 | Inhoud/verpakking afvoeren naar … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | … overeenkomstig de plaatselijke/regionale/nationale/internationale voorschriften (specificeren). De fabrikant/leverancier moet specificeren of verwijderingsverplichtingen van toepassing zijn op inhoud, container of beide."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5)."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-12d41c9d7b0c551719a8df73","quote":"Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F\nStoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3\nOxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3\nOxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3\nOrganische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4\nAcute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4\nAcute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4\nAcute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fdde5280676a246e50af76aa","quote":"Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C\nSensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B\nHuidsensibilisatie (afdeling 3.4) | 1, 1A, 1B\nMutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2\nKankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2\nVoortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2\nSpecifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2\nSpecifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3\nSpecifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3\nSpecifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2\nAspiratiegevaar (afdeling 3.10) | 1\nGevaar voor het aquatisch milieu, acuut aquatisch gevaar (afdeling 4.1) | 1\nGevaar voor het aquatisch milieu, chronisch aquatisch gevaar (afdeling 4.1) | 1, 2, 3, 4"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must complete P501 at the three dots in accordance with local, regional, national or international regulations (to be specified), and must specify whether disposal requirements apply to the contents, the container or both.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Annex IV lists P501 for these physical hazards: flammable liquids (section 2.6) category 1, 2 or 3; self-reactive substances and mixtures (2.8) types A to F; substances and mixtures which in contact with water emit flammable gases (2.12) category 1, 2 or 3; oxidising liquids (2.13) and oxidising solids (2.14) category 1, 2 or 3; organic peroxides (2.15) types A to F; and desensitised explosives (2.17) category 1, 2, 3 or 4.","evidenceIds":["e1","e6"]},{"text":"Annex IV lists P501 for these health hazards: acute oral and dermal toxicity (3.1) category 1, 2, 3 or 4, and by inhalation category 1, 2 or 3; skin corrosion (3.2) category 1, 1A, 1B or 1C; respiratory and skin sensitisation (3.4) category 1, 1A or 1B; germ cell mutagenicity (3.5), carcinogenicity (3.6) and reproductive toxicity (3.7) category 1A, 1B or 2; specific target organ toxicity after single exposure (3.8) category 1 or 2, and category 3 for respiratory tract irritation or narcotic effects; after repeated exposure (3.9) category 1 or 2; and aspiration hazard (3.10) category 1.","evidenceIds":["e6","e7"]},{"text":"Annex IV lists P501 for these environmental hazards: hazardous to the aquatic environment (4.1), acute category 1 and chronic category 1, 2, 3 or 4.","evidenceIds":["e7"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P501 is used.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Supplied to the general public: the label carries one precautionary statement on disposal of the substance or mixture and on disposal of the packaging, unless this is not required under Article 22 (Art. 28(2), first subparagraph).","evidenceIds":["e10"]},{"text":"In all other cases, disposal statements are not required when it is clear that disposal of the substance, the mixture or the packaging presents no hazard to human health or the environment (Art. 28(2), second subparagraph).","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archived plain-text copy prints the column 5 instruction once, on the first row of the entry. It is read as covering every class listed, because it completes the three dots and the choice \"contents/container\" in the wording of the statement itself. The original table layout was not read.","Which local, regional, national or international disposal rules apply must be determined separately; Belgian regional waste rules were not analysed here. The record does not tell a user of the product how to dispose of it.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the complete entry was quoted and the hazard classes were listed as conditions, Art. 28(2) was added as an exception, and the working note that stood as a condition was moved to the limitations. Not yet independently reviewed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-4858eb448e92a5557dd8b977 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P372 | Ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P373 | NIET blussen wanneer het vuur de ontplofbare stoffen bereikt. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
▼M19
P375 | Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Type B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P376 | Het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M19
P377 | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼M12
P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F
▼M19
P380 | Evacueren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A, B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
P381 | In geval van lekkage alle ontstekingsbronnen wegnemen. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼B
P390 | Gelekte/gemorste stof opnemen om materiële schade te vermijden. | Voor metalen bijtend (afdeling 2.16) | 1
P391 | Gelekte/gemorste stof opruimen. | Gevaar voor het aquatisch milieu — acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu — ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2
▼M4
P301 + P310 | NA INSLIKKEN: Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen. | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Aspiratiegevaar (sectie 3.10) | 1
▼M19
P301 + P312 | NA INSLIKKEN: bij onwel voelen een ANTIGIFCENTRUM/arts/…raadplegen. | Acute orale toxiciteit (afdeling 3.1) | 4 | De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren
▼M12 —————
▼M12
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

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

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
| EN | To avoid risks to human health and the environment, comply with the instructions for use.
| FR | Respectez les instructions d’utilisation pour éviter les risques pour la santé humaine et l’environnement.
| GA | Chun contúirtí do shláinte an duine agus don timpeallacht a sheachaint, clóigh leis na treoracha maidir le húsáid.
▼M5
| HR | Da bi se izbjegli rizici za zdravlje ljudi i okoliš, treba se pridržavati uputa za uporabu.
▼B
| IT | Per evitare rischi per la salute umana e per l'ambiente, seguire le istruzioni per l'uso.
| LT | Siekiant išvengti neigiamo poveikio žmonių sveikatai ir aplinkai, laikytis naudojimo instrukcijų.
| LV | Lai izvairītos no riska cilvēku veselībai un videi, ievērojiet lietošanas pamācību.
| HU | Az emberi egészség és a környezet veszélyeztetésének elkerülése érdekében be kell tartani a használati utasítás előírásait.
| MT | Biex jiġu evitati r-riskji għal saħħet il-bniedem u għall-ambjent, ħares l-istruzzjonijiet dwar l-użu.
| NL | Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen.
| PL | W celu uniknięcia zagrożeń dla zdrowia ludzi i środowiska, należy stosować się do instrukcji użycia.
| PT | Para evitar riscos para a saúde humana e para o ambiente, respeitar as instruções de utilização.
| RO | Pentru a evita riscurile pentru sănătatea umană și mediul înconjurător, respectați instrucțiunile de utilizare.
| SK | Dodržiavajte návod na používanie, aby ste zabránili vzniku rizík pre ľudské zdravie a životné prostredie.
| SL | Da bi se izognili tveganjem za ljudi in okolje, ravnajte v skladu z navodili za uporabo.
| FI | Noudata käyttöohjeita ihmisen terveydelle ja ympäristölle aiheutuvien vaarojen välttämiseksi.
| SV | För att undvika risker för människors hälsa och för miljön, följ bruksanvisningen.
BIJLAGE IV
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
LIJST VAN VOORZORGSMAATREGELEN
▼M19
In deze bijlage wordt een matrix uiteengezet met daarin de aanbevolen veiligheidsaanbevelingen voor elke gevarenklasse en gevarencategorie per type veiligheidsaanbeveling. De matrix dient als leidraad om passende veiligheidsaanbevelingen te kiezen en bevat elementen voor alle categorieën veiligheidsaanbeveling. Alle specifieke elementen die verband houden met een bepaalde gevarenklasse, moeten worden gebruikt. Daarnaast worden zo nodig ook algemene, niet aan een specifieke gevarenklasse of -categorie verbonden veiligheidsaanbevelingen gebruikt.
Om bij de toepassing van veiligheidsaanbevelingen voor flexibiliteit te zorgen, wordt het combineren of consolideren van veiligheidsaanbevelingen aanbevolen om op het etiket ruimte te sparen en de leesbaarheid te verhogen. De matrix en de tabellen in deel 1 van deze bijlage bevatten een aantal gecombineerde veiligheidsaanbevelingen. Dit zijn echter slechts voorbeelden; leveranciers mogen de teksten van veiligheidsaanbevelingen verder combineren en consolideren daar waar dit de helderheid en begrijpelijkheid van informatie op etiketten verhoogt, overeenkomstig artikel 22 en artikel 28, lid 3.
Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt. Hierbij zijn inbegrepen spellingsvarianten, synoniemen en andere equivalente termen die passend zijn in de regio waar het product wordt geleverd en gebruikt.
▼M4
In de veiligheidsaanbevelingen worden vierkante haakjes […] gebruikt om aan te geven dat de tekst daartussen niet altijd van toepassing is, en alleen in bepaalde omstandigheden moet worden gebruikt. In zulke gevallen worden de voorwaarden voor gebruik van de tekst in kolom 5 uiteengezet.
▼M12
Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5).
▼M4
Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5.
▼M12
Wanneer in de tekst in kolom 5 is aangegeven dat een veiligheidsaanbeveling kan worden weggelaten indien er een andere veiligheidsaanbeveling is vermeld op het etiket, kan deze informatie worden gebruikt voor de selectie van veiligheidsaanbeveling overeenkomstig de artikelen 22 en 28.
▼B
1. Deel 1: criteria voor de keuze van voorzorgsmaatregelen
Tabel 6.1
Algemene voorzorgsmaatregelen
Code | Algemene voorzorgsmaatregelen | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-408b56968f0120fe50c6f5b2 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
P302 + P334 | BIJ CONTACT MET DE HUID: In koud water onderdompelen of nat verband aanbrengen. | Pyrofore vloeistoffen (afdeling 2.9) | 1
▼M4 —————
▼M4
P302 + P352 | BIJ CONTACT MET DE HUID: Met veel water/… wassen | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12 —————
▼M4
P304 + P340 | NA INADEMING: de persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M12 —————
▼B
P306 + P360 | NA MORSEN OP KLEDING: verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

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

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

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

### eu-cyber-resilience-act-2024-2847 p-3127a5830a523b22f2b56ef4 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 10
Verbetering van vaardigheden in een cyberveerkrachtige digitale omgeving
Voor de toepassing van deze verordening en om tegemoet te komen aan de behoeften van professionals ter ondersteuning van de uitvoering van deze verordening, bevorderen de lidstaten, waar passend met steun van de Commissie, het Europees kenniscentrum voor cyberbeveiliging en Enisa, en met volledige inachtneming van de verantwoordelijkheid van de lidstaten op onderwijsgebied, maatregelen en strategieën die beogen:
a)
vaardigheden op het gebied van cyberbeveiliging te ontwikkelen en organisatorische en technologische instrumenten te creëren om ervoor te zorgen dat er voldoende gekwalificeerde professionals beschikbaar zijn om de activiteiten van de markttoezichtautoriteiten en conformiteitsbeoordelingsinstanties te ondersteunen;
b)
te zorgen voor meer samenwerking tussen de particuliere sector, marktdeelnemers — onder meer door om- of bijscholing voor werknemers van fabrikanten —, consumenten, aanbieders van opleidingen en overheidsdiensten, zodat jongeren meer mogelijkheden krijgen om een baan in de cyberbeveiligingssector te vinden.
```

### eu-cyber-resilience-act-2024-2847 p-c8c6a2a7b7f4ca0d2a5813e5 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 11
Algemene productveiligheid
In afwijking van artikel 2, lid 1, derde alinea, punt b), van Verordening (EU) 2023/988 zijn hoofdstuk III, punt 1, de hoofdstukken V en VII, en de hoofdstukken IX, X en XI van die verordening van toepassing op producten met digitale elementen met betrekking tot aspecten en risico’s of risicocategorieën die niet onder deze verordening vallen indien voor die producten geen specifieke veiligheidsvereisten gelden die zijn vastgesteld in andere “harmonisatiewetgeving van de Unie” zoals gedefinieerd in artikel 3, punt 27, van Verordening (EU) 2023/988.
```

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 12
AI-systemen met een hoog risico
1.
Onverminderd de in artikel 15 van Verordening (EU) 2024/1689 vastgestelde vereisten inzake nauwkeurigheid en robuustheid worden producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die op grond van artikel 6 van die verordening als AI-systemen met een hoog risico worden aangemerkt, geacht in overeenstemming te zijn met de in artikel 15 van die verordening vastgestelde cyberbeveiligingsvereisten indien:
a)
die producten voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I;
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, en
c)
in de krachtens deze verordening afgegeven EU-conformiteitsverklaring wordt aangetoond dat het krachtens artikel 15 van Verordening (EU) 2024/1689 vereiste niveau van bescherming van de cyberbeveiliging wordt bereikt.
2.
Op de in lid 1 van dit artikel bedoelde producten met digitale elementen en cyberbeveiligingsvereisten is de relevante conformiteitsbeoordelingsprocedure als voorgeschreven in artikel 43 van Verordening (EU) 2024/1689 van toepassing. Ten behoeve van die beoordeling zijn aangemelde instanties die uit hoofde van Verordening (EU) 2024/1689 bevoegd zijn om de conformiteit van de AI-systemen met een hoog risico te controleren, ook bevoegd om de conformiteit van AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen met de vereisten van bijlage I bij deze verordening te controleren, mits de naleving door die aangemelde instanties van de vereisten van artikel 39 van deze verordening in het kader van de aanmeldingsprocedure uit hoofde van Verordening (EU) 2024/1689 is beoordeeld.
3.
In afwijking van lid 2 van dit artikel zijn belangrijke producten met digitale elementen die zijn opgenomen in bijlage III bij deze verordening, die worden onderworpen aan de in artikel 32, lid 2, punten a) en b), en lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures en kritieke producten met digitale elementen die zijn opgenomen in bijlage IV bij deze verordening waarvoor een Europees cyberbeveiligingscertificaat op grond van artikel 8, lid 1, van deze verordening moet worden verkregen, of, bij gebreke daarvan, die worden onderworpen aan de in artikel 32, lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures, en die ook worden aangemerkt als AI-systemen met een hoog risico op grond van artikel 6 van Verordening (EU) 2024/1689, en waarop de in bijlage VI bij Verordening (EU) 2024/1689 bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle van toepassing is, onderworpen aan de conformiteitsbeoordelingsprocedures waarin deze verordening voorziet voor zover het de essentiële cyberbeveiligingsvereisten van deze verordening betreft.
4.
Fabrikanten van in lid 1 van dit artikel bedoelde producten met digitale elementen kunnen deelnemen aan de in artikel 57 van Verordening (EU) 2024/1689 bedoelde AI-testomgeving voor regelgeving.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS EN BEPALINGEN IN VERBAND MET VRIJE EN OPENSOURCESOFTware
```

### eu-gpsr-regulation-2023-988 p-8484324b82178b515dbd3d5f (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 1
Doelstelling en onderwerp
1. Deze verordening heeft tot doel de werking van de interne markt te verbeteren en tegelijkertijd een hoog niveau van consumentenbescherming te bieden.
2. Deze verordening voorziet in essentiële regels over de veiligheid van consumentenproducten die in de handel worden gebracht of op de markt worden aangeboden.
```

### eu-gpsr-regulation-2023-988 p-a441e697c0c565a64799de71 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld.
Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen.
Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:
a)
hoofdstuk II is niet van toepassing wat risico’s of risicocategorieën betreft die vallen onder de harmonisatiewetgeving van de Unie;
b)
hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing.
2. Deze verordening is niet van toepassing op:
a)
geneesmiddelen voor menselijk of diergeneeskundig gebruik;
b)
levensmiddelen;
c)
diervoeder;
d)
levende planten en dieren, genetisch gemodificeerde organismen en genetisch gemodificeerde micro-organismen voor ingeperkt gebruik, alsook producten van plantaardige en dierlijke oorsprong rechtstreeks verband houdend met de toekomstige vermeerdering ervan;
e)
dierlijke bijproducten en afgeleide producten;
```

### eu-gpsr-regulation-2023-988 p-2d077e3cb43427a1da88fd13 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
f)
gewasbeschermingsmiddelen;
g)
uitrusting waarmee consumenten zich voortbewegen of reizen indien die uitrusting rechtstreeks door een dienstverlener wordt bediend in de context van de verlening van een vervoersdienst aan consumenten en die niet door de consumenten zelf wordt bediend;
h)
de in artikel 2, lid 3, punt d), van Verordening (EU) 2018/1139 bedoelde luchtvaartuigen;
i)
antiquiteiten.
3. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden, ongeacht of zij nieuw, tweedehands, gerepareerd of gereviseerd zijn. De verordening is niet van toepassing op producten die vóór gebruik gerepareerd moeten worden of gereviseerd moeten worden, indien deze producten duidelijk als zodanig gemarkeerd in de handel worden gebracht of op de markt worden aangeboden.
4. Deze verordening doet geen afbreuk aan de Unierechtelijke voorschriften inzake consumentenbescherming.
5. Deze verordening wordt uitgevoerd met inachtneming van het voorzorgsbeginsel.
```

### eu-gpsr-regulation-2023-988 p-3f5232460b4b6502c519b6e4 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 8
Aanvullende elementen die in aanmerking genomen dienen te worden voor de beoordeling van de productveiligheid
1. Voor de toepassing van artikel 6 en wanneer het vermoeden van veiligheid van artikel 7 niet van toepassing is, worden bij de beoordeling van de veiligheid van een product met name de volgende elementen in overweging genomen, indien deze beschikbaar zijn:
a)
andere Europese normen dan die waarvoor referenties werden bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig artikel 10, lid 7, van Verordening (EU) nr. 1025/2012;
b)
internationale normen;
c)
internationale overeenkomsten;
d)
vrijwillige certificeringsschema’s of vergelijkbare conformiteitsbeoordelingskaders van derden, met name die welke zijn ontworpen ter ondersteuning van het Unierecht;
e)
aanbevelingen van de Commissie of richtsnoeren voor de beoordeling van de productveiligheid;
f)
nationale normen die zijn opgesteld in de lidstaat waarin het product wordt verhandeld;
g)
de huidige stand van techniek en technologie, met inbegrip van het advies van erkende wetenschappelijke instanties en comités van experts;
h)
gedragscodes inzake productveiligheid die gelden in de betrokken sector;
i)
```

### eu-gpsr-regulation-2023-988 p-6e4ee6ae619c3255f475cb79 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
de veiligheid die de consument redelijkerwijs mag verwachten;
j)
overeenkomstig artikel 7, lid 2, vastgestelde veiligheidsvoorschriften.
HOOFDSTUK III
VERPLICHTINGEN VAN MARKTDEELNEMERS
AFDELING 1
```

### eu-gpsr-regulation-2023-988 p-7669e636baf40268e7dd5617 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 9
Verplichtingen van fabrikanten
1. Wanneer fabrikanten hun producten in de handel brengen, waarborgen zij dat deze zijn ontworpen en vervaardigd overeenkomstig het in artikel 5 vastgestelde algemene veiligheidsvereiste.
2. Alvorens fabrikanten hun producten in de handel brengen, voeren zij een interne risicoanalyse uit en stellen zij een technische documentatie op met ten minste een algemene beschrijving van het product en de essentiële kenmerken ervan die relevant zijn voor de beoordeling van de veiligheid ervan.
Indien dit aangewezen is met betrekking tot mogelijke risico’s in verband met het product, bevat de in de eerste alinea bedoelde technische documentatie waar van toepassing tevens:
a)
een analyse van de mogelijke met het product verband houdende risico’s en de maatregelen die zijn genomen om dergelijke risico’s weg te nemen of te verminderen, met inbegrip van de resultaten van verslagen over tests die de fabrikant of een ander in zijn naam heeft uitgevoerd, en
b)
een lijst van alle relevante Europese normen als bedoeld in artikel 7, lid 1, punt a), of de andere elementen als genoemd in artikel 7, lid 1, punt b), of artikel 8, bedoeld om het in artikel 5 vastgestelde algemene veiligheidsvereiste na te leven.
Indien de in artikel 7, lid 1, of artikel 8 genoemde Europese normen, gezondheids- en veiligheidsvereisten of andere elementen slechts gedeeltelijk zijn toegepast, geven de fabrikanten aan welke onderdelen ervan werden toegepast.
3. De fabrikanten zorgen ervoor dat de technische documentatie als bedoeld in lid 2, actueel is. Zij houden deze documentatie ter beschikking van de markttoezichtautoriteiten gedurende een periode van tien jaar nadat het product in de handel is gebracht, en zij stellen de documentatie op verzoek ter beschikking van die autoriteiten.
4. De fabrikanten zorgen ervoor dat er procedures zijn ingesteld om in serie gefabriceerde producten in overeenstemming te houden met het in artikel 5 vastgestelde algemene veiligheidsvereiste.
5. De fabrikanten zorgen ervoor dat op hun producten een type-, partij- of serienummer dan wel een ander identificatiemiddel is aangebracht dat gemakkelijk zichtbaar en leesbaar is voor consumenten of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het product gevoegd document wordt vermeld.
6. De fabrikanten vermelden hun naam, hun geregistreerde handelsnaam of geregistreerde handelsmerk, hun post- en elektronische adres en, indienverschillend, het post- of elektronische adres van het centrale contactpunt waarop zij bereikbaar zijn. Die informatie wordt aangebracht op het product, of, wanneer dit niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
7. De fabrikanten zien erop toe dat hun product vergezeld gaat van duidelijke instructies en veiligheidsinformatie die zijn opgesteld in een taal die de consumenten gemakkelijk kunnen begrijpen, zoals is vastgesteld door de lidstaat waarin het product op de markt wordt aangeboden. Dat voorschrift is niet van toepassing wanneer het product zonder dergelijke instructies en veiligheidsinformatie veilig kan worden gebruikt zoals door de fabrikant is bedoeld.
8. Indien een fabrikant op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product een gevaarlijk product is, zal hij onmiddellijk:
a)
de nodige corrigerende maatregelen nemen om het product daadwerkelijk conform te maken, onder meer door dit zo nodig uit de handel te nemen of terug te roepen;
b)
consumenten daarvan in kennis stellen overeenkomstig artikel 35 of 36, of beide, en
```

### eu-gpsr-regulation-2023-988 p-005c1a1c3ca9acc66a49ff2b (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
alle waarschuwingen of veiligheidsinformatie die op het product moeten worden aangebracht of die dit moeten begeleiden overeenkomstig deze verordening of de toepasselijke harmonisatiewetgeving van de Unie in een taal die door consumenten gemakkelijk kan worden begrepen, zoals vastgesteld door de lidstaat waarin het product op de markt wordt aangeboden.
10. De in lid 3 bedoelde interne procedures omvatten mechanismen die handelaren in staat stellen te voorzien in:
a)
informatie overeenkomstig lid 9 van dit artikel, met inbegrip van informatie over de in de Unie gevestigde fabrikant of, indien van toepassing, de verantwoordelijke in de zin van artikel 16, lid 1, van de onderhavige verordening of artikel 4, lid 1, van Verordening (EU) 2019/1020, en
b)
hun zelfcertificering waarin zij zich ertoe verbinden uitsluitend producten aan te bieden die aan deze verordening voldoen en aanvullende identificatiegegevens, indien van toepassing, overeenkomstig artikel 30, lid 1, van Verordening (EU) 2022/2065.
11. Met het oog op de naleving van artikel 23 van Verordening (EU) 2022/2065 inzake productveiligheid schorsen aanbieders van onlinemarktplaatsen, voor een redelijke periode en na een voorafgaande waarschuwing, de verlening van hun diensten aan handelaren die veelvuldig producten aanbieden die niet in overeenstemming zijn met deze verordening.
12. Aanbieders van onlinemarktplaatsen werken samen met de markttoezichtautoriteiten, met handelaren en met de relevante marktdeelnemers ter bevordering van alle maatregelen om de risico’s die verbonden zijn aan een product dat via hun diensten online wordt of werd aangeboden, weg te nemen of, als dat niet mogelijk is, te beperken.
Aanbieders van onlinemarktplaatsen zullen met name:
a)
ervoor zorgen dat zij de consumenten passende en tijdige informatie verstrekken, onder meer door:
i)
het rechtstreeks informeren van alle getroffen consumenten die via hun interfaces het betrokken product hebben gekocht in geval van terugroeping in verband met de productveiligheid waarvan zij daadwerkelijk kennis hebben of wanneer bepaalde informatie onder de aandacht van consumenten moet worden gebracht om het veilige gebruik van een product te waarborgen (de “veiligheidswaarschuwing”) overeenkomstig artikel 35 of 36, of beide;
ii)
het publiceren van informatie over terugroepingen in verband met de productveiligheid op hun online-interfaces;
b)
de betrokken marktdeelnemer in kennis stellen van het besluit om de inhoud die verwijst naar een aanbod van een gevaarlijk product te verwijderen of de toegang daartoe uit te schakelen;
c)
samenwerken met markttoezichtautoriteiten en relevante marktdeelnemers om doeltreffende terugroepingen van producten te waarborgen, onder meer door terugroepingen van producten niet te belemmeren;
d)
```

### eu-gpsr-regulation-2023-988 p-810fdaa040c5f111c8b93982 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
de markttoezichtautoriteiten van de lidstaten waar het betrokken product op de markt wordt aangeboden onmiddellijk via de Safety Business Gateway in kennis stellen van gevaarlijke producten die op hun online-interfaces zijn aangeboden en waarvan zij daadwerkelijk op de hoogte zijn, door het verstrekken van de hen ter beschikking staande passende details over het risico voor de gezondheid en veiligheid van de consumenten, over de hoeveelheid producten per lidstaat die nog steeds in de handel is — indien deze informatie beschikbaar is — en over alle corrigerende maatregelen die, voor zover hun bekend, reeds zijn genomen;
e)
samenwerken met betrekking tot aan hen gemelde ongevallen, onder meer door:
i)
de betrokken handelaren en marktdeelnemers onverwijld in kennis te stellen van de informatie die zij over ongevallen of veiligheidskwesties hebben ontvangen, wanneer zij weten dat het betrokken product door deze handelaren via hun interfaces is aangeboden;
ii)
onverwijld en via de Safety Business Gateway ongevallen te melden waarvan zij in kennis zijn gesteld, die resulteren in een ernstig risico voor of daadwerkelijke schade aan de gezondheid of de veiligheid van een consument en die veroorzaakt zijn door een op hun onlinemarktplaats aangeboden product, en de fabrikant daarvan in kennis te stellen.
f)
samenwerken met rechtshandhavingsinstanties op Unie- en nationaal niveau, waaronder het Europees Bureau voor fraudebestrijding (OLAF), door de regelmatige en gestructureerde uitwisseling van informatie over aanbiedingen die aanbieders van onlinemarktplaatsen op basis van dit artikel hebben verwijderd;
g)
toegang verlenen tot hun interfaces aan de onlinehulpmiddelen die markttoezichtautoriteiten gebruiken om gevaarlijke producten te identificeren;
h)
samenwerken om, voor zover mogelijk, de toeleveringsketen van gevaarlijke producten in kaart te brengen door het beantwoorden van verzoeken om gegevens indien de relevante informatie niet openbaar is;
i)
wanneer aanbieders van onlinemarktplaatsen of onlineverkopers technische belemmeringen hebben opgeworpen voor de extractie van gegevens van hun online-interfaces (datascraping), op een met redenen omkleed verzoek van markttoezichtautoriteiten, het scrapen van dergelijke gegevens uitsluitend voor productveiligheidsdoeleinden toestaan op basis van de identificatieparameters die de verzoekende markttoezichtautoriteiten hebben verstrekt.
HOOFDSTUK V
MARKTTOEZICHT EN UITVOERING
```

### eu-gpsr-regulation-2023-988 p-c2e9f8fe119fe684b2f99420 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 23
Markttoezicht
1. Artikel 10, artikel 11, leden 1 tot en met 7, de artikelen 12 tot en met 15, artikel 16, leden 1 tot en met 5, de artikelen 18 en 19, en de artikelen 21 tot en met 24 van Verordening (EU) 2019/1020 zijn van toepassing op onder deze verordening vallende producten.
2. Voor de toepassing van deze verordening wordt Verordening (EU) 2019/1020 als volgt toegepast:
a)
verwijzingen naar “harmonisatiewetgeving van de Unie”, “toepasselijke harmonisatiewetgeving van de Unie”, “deze verordening en voor de toepassing van de harmonisatiewetgeving van de Unie”, “de desbetreffende harmonisatiewetgeving van de Unie” en “harmonisatiewetgeving van de Unie of deze verordening” in de artikelen 11, 13, 14, 16, 18 en 23 van die verordening worden gelezen als verwijzingen naar “deze verordening”;
b)
de verwijzing naar “die wetgeving en deze verordening” in artikel 11, lid 1, punt b), van die Verordening wordt gelezen als een verwijzing naar “deze verordening”;
c)
verwijzingen naar “netwerk” in de artikelen 11 tot en met 13 en artikel 21 van die verordening worden gelezen als verwijzingen naar “netwerk en Consumer Safety Network als bedoeld in artikel 30 van deze verordening”;
d)
verwijzingen naar “non-conformiteit”, “gevallen van non-conformiteit”, “non-conform” en “niet-conform” in artikel 11, de artikelen 13 tot en met 16, en de artikelen 22 en 23 van die verordening worden gelezen als verwijzingen naar “het niet voldoen aan deze verordening”;
e)
de verwijzing naar “artikel 41” in artikel 14, lid 4, punt i), van die verordening wordt gelezen als een verwijzing naar “artikel 44 van deze verordening”;
f)
de verwijzing naar “artikel 20” in artikel 19, lid 1, van die verordening wordt gelezen als een verwijzing naar “artikel 26 van deze verordening”.
3. Indien een gevaarlijk product is geïdentificeerd, kunnen de markttoezichtautoriteiten de fabrikant verzoeken om informatie over andere met gebruikmaking van dezelfde procedure vervaardigde producten, die dezelfde onderdelen bevatten of deel uitmaken van dezelfde productiepartij, en die te maken hebben met hetzelfde risico.
```

### eu-gpsr-regulation-2023-988 p-b9cfbf89a61001fe9ccd490d (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
artikel 20 van Verordening (EU) 2019/1020.
2. De lidstaten kunnen via het systeem voor snelle waarschuwingen Safety Gate ook melding maken van voorgenomen corrigerende maatregelen met betrekking tot producten die een ernstig risico vormen, indien zij dit nodig achten gezien de urgentie van het risico voor de gezondheid of veiligheid van consumenten.
3. Onverminderd lid 1 van dit artikel stellen de lidstaten de Commissie in kennis van corrigerende maatregelen die hun autoriteiten of marktdeelnemers op grond van deze verordening hebben genomen en de Commissie stuurt die informatie door naar de andere lidstaten. Daartoe kunnen de lidstaten in het systeem voor snelle waarschuwingen Safety Gate melding maken van corrigerende maatregelen die door hun autoriteiten of door marktdeelnemers zijn genomen op basis van deze verordening, harmonisatiewetgeving van de Unie en Verordening (EU) 2019/1020 in verband met producten die een minder dan ernstig risico inhouden.
4. De nationale autoriteiten dienen de in lid 1 bedoelde kennisgevingen onverwijld en in elk geval binnen vier werkdagen nadat de corrigerende maatregel is genomen, in via het systeem voor snelle waarschuwingen Safety Gate.
5. Uiterlijk vier werkdagen na ontvangst van een volledige kennisgeving controleert de Commissie of deze voldoet aan dit artikel en aan de voorschriften die verband houden met de werking van het systeem voor snelle waarschuwingen Safety Gate, zoals de Commissie op basis van lid 10 heeft bepaald. Indien de kennisgeving voldoet aan dit artikel en aan die voorschriften, geeft de Commissie die door aan de andere lidstaten.
6. De lidstaten melden via het systeem voor snelle waarschuwingen Safety Gate en onverwijld de bijwerking, wijziging of intrekking van de in de leden 1, 2 en 3 bedoelde corrigerende maatregelen.
7. Wanneer een lidstaat corrigerende maatregelen meldt die zijn genomen in verband met producten die een ernstig risico vormen, melden de andere lidstaten via het systeem voor snelle waarschuwingen Safety Gate de corrigerende maatregelen of andere acties die vervolgens zijn genomen in verband met dezelfde producten en eventuele andere relevante informatie, met inbegrip van de resultaten van eventueel uitgevoerde tests of analyses, onverwijld en in elk geval binnen vier werkdagen nadat de maatregelen of acties zijn genomen.
8. Indien de Commissie, onder meer op basis van door consumenten of consumentenorganisaties ontvangen informatie, producten identificeert die waarschijnlijk een ernstig risico vormen en waarvoor lidstaten geen melding hebben ingediend via het systeem voor snelle waarschuwingen Safety Gate, stelt zij de lidstaten daarvan in kennis. De lidstaten voeren de gepaste controles uit en, indien zij maatregelen nemen, melden zij die overeenkomstig lid 1 via het systeem voor snelle waarschuwingen Safety Gate.
9. De Commissie geeft uitvoering aan de in artikel 20, lid 5, van Verordening (EU) 2019/1020 bedoelde interface tussen het informatie- en communicatiesysteem als bedoeld in artikel 34 van die verordening en het systeem voor snelle waarschuwingen Safety Gate, om de mogelijkheid te bieden dat er uit dat informatie- en communicatiesysteem een ontwerpmelding in het systeem voor snelle waarschuwingen Safety Gate wordt geïnitieerd om dubbele invoer van gegevens te voorkomen.
10. De Commissie stelt overeenkomstig artikel 45 gedelegeerde handelingen vast teneinde deze verordening aan te vullen, en specificeert daarin met name het volgende:
a)
de toegang tot het systeem voor snelle waarschuwingen Safety Gate;
b)
de werking van het systeem voor snelle waarschuwingen Safety Gate;
c)
de informatie die moet worden ingevoerd in het systeem voor snelle waarschuwingen Safety Gate;
d)
de voorschriften waaraan meldingen moeten voldoen, en
e)
de criteria om het risiconiveau te beoordelen.
```

### eu-gpsr-regulation-2023-988 p-9797ebe4ab52c529f4c0f0bc (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 27
Safety Business Gateway
1. De Commissie onderhoudt een webportal om marktdeelnemers en aanbieders van onlinemarktplaatsen in staat te stellen op eenvoudige wijze aan de markttoezichtautoriteiten en consumenten de informatie te verstrekken als bedoeld in artikel 9, leden 8 en 9, artikel 10, lid 2, punt c), artikel 11, leden 2 en 8, artikel 12, lid 4, de artikelen 20 en 22 (de “Safety Business Gateway”).
2. De Commissie stelt richtsnoeren op voor de praktische uitvoering van de Safety Business Gateway.
HOOFDSTUK VII
ROL VAN DE COMMISSIE EN COÖRDINATIE VAN DE HANDHAVING
```

### eu-gpsr-regulation-2023-988 p-c23b3cb256a017316d951f13 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 28
Uniemaatregelen tegen producten die een ernstig risico vormen
1. Indien de Commissie kennisneemt van het feit dat een product, of een specifieke categorie of groep producten een ernstig risico vormt voor de gezondheid en veiligheid van consumenten, kan zij op eigen initiatief of op verzoek van lidstaten bij uitvoeringshandelingen passende maatregelen nemen, naargelang van de ernst en de urgentie van de situatie, indien:
a)
gelet op de aard van het door het product, de categorie of groep producten veroorzaakte veiligheidsprobleem, niet op een aan de ernst en spoedeisendheid van de situatie aangepaste wijze tegen het risico kan worden opgetreden in het kader van andere procedures die zijn vastgesteld bij op de betrokken producten toepasselijk specifiek Unierecht, en
b)
tegen het risico alleen op doeltreffende wijze kan worden opgetreden door op Unieniveau adequate maatregelen te nemen, teneinde een eenvormig, hoog beschermingsniveau voor de gezondheid en de veiligheid van de consument en een goede werking van de interne markt te waarborgen.
Die maatregelen kunnen maatregelen omvatten die het in de handel brengen of op de markt aanbieden van dergelijke producten verbieden, opschorten of beperken of bijzondere voorwaarden verbinden aan hun conformiteitsbeoordeling in verband met het veiligheidsvereiste, indien van toepassing, of aan het verhandelen daarvan, zoals het uitvoeren van representatieve steekproeven van die producten, teneinde een hoog niveau van bescherming van de veiligheid van consumenten te waarborgen.
De lidstaten nemen binnen hun rechtsgebied alle passende handhavingsmaatregelen die nodig zijn om de doeltreffende uitvoering van die uitvoeringshandelingen te waarborgen. De bevoegde autoriteiten van de betrokken lidstaten stellen de Commissie in kennis van de vastgestelde handhavingsmaatregelen.
De Commissie evalueert regelmatig de doeltreffendheid van de door de lidstaten vastgestelde handhavingsmaatregelen en stelt het Consumer Safety Network in kennis van het resultaat van die beoordeling.
2. De in lid 1 bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 46, lid 3, bedoelde onderzoeksprocedure. In die uitvoeringshandelingen wordt de datum vermeld waarop ze ophouden van toepassing te zijn.
3. Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de gezondheid en veiligheid van consumenten, stelt de Commissie volgens de in artikel 46, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4. Als het op grond van een overeenkomstig lid 1 of lid 3 vastgestelde maatregel verboden is een product in de handel te brengen of op de markt van de Unie aan te bieden, is de uitvoer daarvan uit de Unie verboden, tenzij de maatregel zulks uitdrukkelijk toestaat om naar behoren gemotiveerde redenen.
5. Elke lidstaat kan bij de Commissie een met redenen omkleed verzoek indienen om na te gaan of het nodig is de in lid 1 of lid 3 bedoelde maatregel te nemen.
```

### eu-gpsr-regulation-2023-988 p-ed6b30a10d4e51cd434de69a (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 38
Memoranda van overeenstemming
1. Nationale bevoegde autoriteiten en de Commissie kunnen vrijwillige memoranda van overeenstemming bevorderen met marktdeelnemers of aanbieders van onlinemarktplaatsen, alsook met organisaties die consumenten of marktdeelnemers vertegenwoordigen, bedoeld om vrijwillige verbintenissen aan te gaan om de productveiligheid te verbeteren.
2. Vrijwillige verbintenissen uit hoofde van dergelijke memoranda van overeenstemming laten de verplichtingen van marktdeelnemers en aanbieders van onlinemarktplaatsen uit hoofde van deze verordening en ander relevant Unierecht onverlet.
```

### eu-gpsr-regulation-2023-988 p-0a2750c0987d3ded74abc714 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 39
Representatieve vorderingen
Richtlijn (EU) 2020/1828 is van toepassing op representatieve vorderingen die worden ingesteld tegen door marktdeelnemers of aanbieders van onlinemarktplaatsen gepleegde inbreuken op bepalingen van deze verordening die de collectieve belangen van consumenten schaden of kunnen schaden.
HOOFDSTUK IX
INTERNATIONALE SAMENWERKING
```

### eu-gpsr-regulation-2023-988 p-5d7bc542a02856808fe2e175 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 40
Internationale samenwerking
1. Om het algemene veiligheidsniveau van op de markt aangeboden producten te verbeteren en een gelijk speelveld op internationaal niveau te waarborgen, kan de Commissie binnen het toepassingsgebied van deze verordening onder meer via de informatie-uitwisseling samenwerken met autoriteiten van derde landen of internationale organisaties. Dergelijke samenwerking is gebaseerd op wederkerigheid, waarbij bepalingen worden vastgesteld inzake vertrouwelijkheid die gelijkwaardig zijn aan die welke in de Unie van toepassing zijn en waarbij wordt gewaarborgd dat elke informatie-uitwisseling in overeenstemming is met het toepasselijke Unierecht. De samenwerking of informatie-uitwisseling kan onder meer betrekking hebben op:
a)
veiligheidsgerelateerde handhavingsactiviteiten en -maatregelen, ook ter voorkoming van het verkeer van gevaarlijke producten, waaronder markttoezicht;
b)
risicobeoordelingsmethoden en producttesten;
c)
gecoördineerde terugroepingen voor producten en andere vergelijkbare acties;
d)
wetenschappelijke, technische en regelgevingsaangelegenheden, om de productveiligheid te verbeteren en om gemeenschappelijke prioriteiten en benaderingen op internationaal niveau te ontwikkelen;
e)
opkomende kwesties die van aanzienlijk belang zijn op het gebied van gezondheid en veiligheid;
f)
het gebruik van nieuwe technologieën om de productveiligheid te verbeteren en de traceerbaarheid in de toeleveringsketen te vergroten;
g)
met normalisatie verband houdende activiteiten;
h)
uitwisseling van ambtenaren en opleidingsprogramma’s.
2. De Commissie kan derde landen of internationale organisaties geselecteerde informatie uit haar systeem voor snelle waarschuwingen Safety Gate verschaffen en relevante informatie over de veiligheid van producten en over preventieve, beperkende en corrigerende maatregelen die zijn genomen door die derde landen of internationale organisaties ontvangen. Waar relevant deelt de Commissie dergelijke informatie met nationale autoriteiten.
```

### eu-gpsr-regulation-2023-988 p-07edfd88e344f10e7d5daf5c (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
3. De in lid 2 bedoelde informatie-uitwisseling kan gebeuren in de vorm van:
a)
een niet-systematische uitwisseling in naar behoren gerechtvaardigde en specifieke gevallen, of
b)
een systematische uitwisseling op basis van een administratieve regeling waarin het type uit te wisselen informatie en de uitwisselingsvoorwaarden zijn vastgesteld.
4. Kandidaat-lidstaten en derde landen kunnen volledig deelnemen aan het systeem voor snelle waarschuwingen Safety Gate, op voorwaarde dat hun wetgeving is afgestemd op het relevante Unierecht en dat zij deelnemen aan het Europese normalisatiesysteem. Een dergelijke deelname brengt dezelfde verplichtingen met zich mee als die voor lidstaten uit hoofde van deze verordening, met inbegrip van verplichtingen inzake kennisgeving en follow-up. De volledige deelname aan het systeem voor snelle waarschuwingen Safety Gate wordt ook gebaseerd op overeenkomsten tussen de Unie en die landen, overeenkomstig de in die overeenkomsten vastgestelde regelingen.
5. Elke informatie-uitwisseling op grond van dit artikel vindt, voor zover die betrekking heeft op persoonsgegevens, plaats in overeenstemming met de Unieregels inzake gegevensbescherming. Persoonsgegevens worden uitsluitend doorgegeven voor zover een dergelijke uitwisseling noodzakelijk is voor de bescherming van de gezondheid of veiligheid van consumenten.
6. De informatie die op grond van dit artikel wordt uitgewisseld, wordt uitsluitend gebruikt voor de bescherming van de gezondheid of veiligheid van consumenten.
HOOFDSTUK X
FINANCIËLE BEPALINGEN
```

### eu-gpsr-regulation-2023-988 p-899e4908bb1c9ee7f98cb5ea (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 41
Financiering van activiteiten
1. De Unie financiert de volgende activiteiten in verband met de toepassing van deze verordening:
a)
de uitvoering van de taken van het Consumer Safety Network;
b)
de ontwikkeling en werking van het systeem voor snelle waarschuwingen Safety Gate, waaronder de ontwikkeling van elektronische interoperabiliteitsoplossingen voor de uitwisseling van gegevens:
i)
tussen het systeem voor snelle waarschuwingen Safety Gate en de nationale systemen voor markttoezicht;
ii)
tussen het systeem voor snelle waarschuwingen Safety Gate en douanesystemen;
iii)
met andere relevante beperkte systemen die door markttoezichtautoriteiten worden gebruikt met het oog op handhaving;
c)
de ontwikkeling en het onderhoud van de Safety Gate Portal en de Safety Business Gateway, met inbegrip van een openbare, niet-beperkte software interface voor de uitwisseling van gegevens met platformen en derden.
2. De Unie kan de volgende activiteiten in verband met de toepassing van deze verordening financieren:
a)
de ontwikkeling van de in artikel 40 bedoelde instrumenten voor internationale samenwerking;
b)
het opstellen en het bijwerken van bijdragen aan richtsnoeren op het gebied van markttoezicht en productveiligheid;
```

### eu-gpsr-regulation-2023-988 p-58b8ae4b1d37f759172aff1f (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
c)
de beschikbaarstelling van technische of wetenschappelijke expertise aan de Commissie om haar bij te staan bij de implementatie van de administratieve samenwerking inzake markttoezicht;
d)
de uitvoering van voorbereidende of aanvullende werkzaamheden in verband met de uitvoering van markttoezichtactiviteiten in verband met de toepassing van deze verordening, zoals studies, programma’s, beoordelingen, richtsnoeren, vergelijkende analysen, gezamenlijke bezoeken en bezoekprogramma’s, uitwisseling van personeel, onderzoek, de ontwikkeling en het onderhoud van gegevensbanken, opleidingsactiviteiten, laboratoriumwerkzaamheden, bekwaamheidstests, interlaboratoriumtests en conformiteitsbeoordelingswerkzaamheden;
e)
markttoezichtcampagnes van de Unie en daarmee samenhangende activiteiten, inclusief middelen en uitrusting, IT-instrumenten en opleiding;
f)
activiteiten die worden uitgevoerd in het kader van programma’s voor technische bijstand, samenwerking met derde landen en bevordering en opwaardering van het beleid en de systemen van de Unie voor markttoezicht bij belanghebbenden op Unie- en internationaal niveau, waaronder activiteiten die worden uitgevoerd door consumentenorganisaties ter verbetering van consumenteninformatie.
3. De financiële bijstand van de Unie voor de activiteiten uit hoofde van deze verordening wordt uitgevoerd overeenkomstig Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad (31), waarbij de bijstand direct dan wel indirect wordt verleend door taken tot uitvoering van de begroting toe te vertrouwen aan de in artikel 62, lid 1, punt c), van die verordening vermelde entiteiten.
4. De kredieten voor de in deze verordening bedoelde activiteiten worden jaarlijks door het Europees Parlement en de Raad binnen de grenzen van het geldende financiële kader vastgesteld.
5. De door het Europees Parlement en de Raad voor de financiering van markttoezichtactiviteiten vastgestelde kredieten kunnen ook uitgaven dekken die betrekking hebben op voorbereidende, toezichts-, controle-, audit- en beoordelingsactiviteiten die nodig zijn voor het beheer van de activiteiten op grond van deze verordening en de verwezenlijking van de doelstellingen ervan; met name onderzoeken, bijeenkomsten van experts, voorlichtings- en communicatiecampagnes, waaronder bedrijfscommunicatie over de politieke prioriteiten van de Unie voor zover die verband houden met de algemene doelstellingen van markttoezichtactiviteiten, kosten van IT-netwerken voor de verwerking en de uitwisseling van informatie, en alle andere kosten van technische en administratieve bijstand die de Commissie maakt voor het beheer van de activiteiten op grond van deze verordening.
```

### eu-gpsr-regulation-2023-988 p-5bad7717db48338aaf5c2266 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 42
Bescherming van de financiële belangen van de Unie
1. De Commissie neemt passende maatregelen om ervoor te zorgen dat bij de uitvoering van uit hoofde van deze verordening gefinancierde acties de financiële belangen van de Unie worden beschermd door de toepassing van preventieve maatregelen tegen fraude, corruptie en andere onrechtmatige activiteiten, door doeltreffende controles en, indien onregelmatigheden worden ontdekt, door de terugvordering van de ten onrechte betaalde bedragen en, waar van toepassing, door doeltreffende, evenredige en afschrikkende administratieve en financiële sancties.
2. De Commissie of haar vertegenwoordigers en de Rekenkamer zijn bevoegd om op basis van documenten en ter plaatse audits uit te voeren bij alle begunstigden van subsidies, contractanten en subcontractanten die uit hoofde van het programma voor de eengemaakte markt en zijn opvolger middelen van de Unie hebben ontvangen overeenkomstig de bepalingen en de procedures die zijn vastgesteld in Verordening (Euratom, EG) nr. 2185/96 van de Raad (32).
3. OLAF kan, overeenkomstig de bepalingen en procedures die zijn vastgesteld in Verordening (EU, Euratom) nr. 883/2013 van het Europees Parlement en de Raad (33) en Verordening (Euratom, EG) nr. 2185/96, onderzoeken instellen, met inbegrip van controles en verificaties ter plaatse, om vast te stellen of er sprake is geweest van fraude, corruptie of andere onwettige activiteiten in verband met een subsidieovereenkomst of -besluit of een uit hoofde van dit programma gefinancierd contract, waardoor de financiële belangen van de Unie zijn geschaad.
4. Onverminderd de leden 1, 2 en 3, bevatten de samenwerkingsovereenkomsten met derde landen en met internationale organisaties, contracten en subsidieovereenkomsten en subsidiebesluiten die voortvloeien uit de toepassing van deze verordening, bepalingen die de Commissie, de Rekenkamer en OLAF uitdrukkelijk de bevoegdheid geven dergelijke audits en onderzoeken overeenkomstig hun respectieve bevoegdheden te verrichten.
HOOFDSTUK XI
SLOTBEPALINGEN
```

### eu-gpsr-regulation-2023-988 p-87d193059049c0031564b071 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 43
Aansprakelijkheid
1. Krachtens deze verordening genomen besluiten die beperkingen opleggen aan het in de handel brengen of op de markt aanbieden van een product of het uit de handel nemen of het terugroepen ervan vereisen, zijn niet van invloed op de beoordeling van de aansprakelijkheid van de betrokkene volgens het toepasselijke nationale recht dat in de betrokken zaak van toepassing is.
2. Deze verordening doet geen afbreuk aan Richtlijn 85/374/EEG van de Raad (34).
```

### eu-gpsr-regulation-2023-988 p-c816bb0317cddeb29dab9c1a (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
10)
“importeur”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product uit een derde land in de Unie in de handel brengt;
11)
“distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt;
12)
“fulfilmentdienstverlener”: een natuurlijke persoon of rechtspersoon die in het kader van een handelsactiviteit ten minste twee van de volgende diensten aanbiedt: opslag, verpakking, adressering en verzending zonder eigenaar te zijn van de betrokken producten, met uitzondering van postdiensten zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 97/67/EG van het Europees Parlement en de Raad (27), pakketbezorgdiensten zoals gedefinieerd in artikel 2, punt 2, van Verordening (EU) 2018/644 van het Europees Parlement en de Raad (28) en andere postdiensten of vrachtvervoersdiensten;
13)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke persoon of rechtspersoon voor wie verplichtingen gelden ten aanzien van de vervaardiging van producten of het op de markt aanbieden ervan overeenkomstig deze verordening;
14)
“aanbieder van een onlinemarktplaats”: een aanbieder van een intermediaire dienst die gebruikmaakt van een online-interface die consumenten de mogelijkheid biedt om overeenkomsten op afstand te sluiten met handelaren voor de verkoop van producten;
15)
“online-interface”: software, waaronder een website, een deel van een website of een applicatie, met inbegrip van mobiele applicaties;
16)
“overeenkomst op afstand”: een overeenkomst zoals gedefinieerd in artikel 2, punt 7), van Richtlijn 2011/83/EU;
17)
“consument”: een natuurlijke persoon die handelt voor doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
18)
“handelaar”: iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt voor doeleinden die verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die natuurlijke persoon of rechtspersoon, ook via een persoon die namens die natuurlijke persoon of rechtspersoon of voor rekening van die natuurlijke persoon of rechtspersoon optreedt;
19)
```

### eu-gpsr-regulation-2023-988 p-fe3f9ceedadfcfb69e47f634 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
“Europese norm”: een Europese norm zoals gedefinieerd in artikel 2, punt 1), b), van Verordening (EU) nr. 1025/2012;
20)
“internationale norm”: een internationale norm zoals gedefinieerd in artikel 2, punt 1), a), van Verordening (EU) nr. 1025/2012;
21)
“nationale norm”: een nationale norm zoals gedefinieerd in artikel 2, punt 1), d), van Verordening (EU) nr. 1025/2012;
22)
“Europese normalisatieorganisatie”: een Europese normalisatieorganisatie zoals opgenomen in bijlage I bij Verordening (EU) nr. 1025/2012;
23)
“markttoezicht”: de activiteiten die worden verricht en maatregelen die worden genomen door markttoezichtautoriteiten om ervoor te zorgen dat producten voldoen aan de voorschriften die zijn opgenomen in deze verordening;
24)
“markttoezichtautoriteit”: een autoriteit die krachtens artikel 10 van Verordening (EU) 2019/1020 door een lidstaat is aangewezen als verantwoordelijk voor het organiseren en uitvoeren van markttoezicht op het grondgebied van die lidstaat;
25)
“terugroepen”: alle maatregelen om een product dat al aan de consument beschikbaar is gesteld, terug te nemen;
26)
“uit de handel nemen”: maatregel waarmee wordt beoogd te voorkomen dat een product dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
27)
“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;
28)
“antiquiteiten”: producten, zoals voorwerpen voor verzamelingen of kunstwerken, waarvan de consument redelijkerwijs niet kan verwachten dat zij aan de modernste veiligheidsnormen voldoen.
```

### eu-gpsr-regulation-2023-988 p-9b5dff9efecf781b8be3cc64 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 4
Verkoop op afstand
Online of via andere vormen van verkoop op afstand aangeboden producten worden als op de markt aangeboden beschouwd indien het aanbod is gericht op consumenten in de Unie. Een verkoopaanbod wordt geacht te zijn gericht op consumenten in de Unie indien de betrokken marktdeelnemer zijn activiteiten op enigerlei wijze op één of meer lidstaten richt.
HOOFDSTUK II
VEILIGHEIDSVOORSCHRIFTEN
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-932661a36c657c87d0cd444c (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
de beveiliging van het product met digitale elementen op doeltreffende en regelmatige wijze testen en evalueren;
4)
zodra een beveiligingsupdate beschikbaar is gesteld, informatie delen en openbaar maken over verholpen kwetsbaarheden, met inbegrip van een beschrijving van de kwetsbaarheden, informatie aan de hand waarvan gebruikers het betreffende product met digitale elementen kunnen identificeren, de gevolgen van de kwetsbaarheden, de ernst ervan en duidelijke en toegankelijke informatie die gebruikers helpt de kwetsbaarheden te verhelpen; in naar behoren gemotiveerde gevallen kunnen fabrikanten, wanneer zij van mening zijn dat de beveiligingsrisico’s van openbaarmaking zwaarder wegen dan de beveiligingsvoordelen, het openbaar maken van informatie over een verholpen kwetsbaarheid uitstellen totdat de gebruikers de mogelijkheid hebben gekregen de desbetreffende patch uit te voeren;
5)
een beleid inzake gecoördineerde openbaarmaking van kwetsbaarheden invoeren en handhaven;
6)
maatregelen nemen om het delen van informatie over potentiële kwetsbaarheden in hun product met digitale elementen en in componenten van derden in dat product te vergemakkelijken, onder meer door een contactadres te verstrekken voor de melding van de kwetsbaarheden die in het product met digitale elementen zijn ontdekt;
7)
voorzien in mechanismen om updates voor producten met digitale elementen veilig te verspreiden om ervoor te zorgen dat kwetsbaarheden tijdig en, waar van toepassing voor beveiligingsupdates, automatisch worden verholpen of beperkt;
8)
ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen.
BIJLAGE II
INFORMATIE EN INSTRUCTIES VOOR DE GEBRUIKER
Het product met digitale elementen gaat ten minste vergezeld van:
1.
de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant, en het postadres, het e-mailadres of een ander digitaal communicatiemiddel alsook, indien beschikbaar, de website waarop contact met de fabrikant kan worden opgenomen;
2.
het centraal contactpunt waar informatie over kwetsbaarheden van het product met digitale elementen kan worden gemeld en ontvangen, en waar het beleid van de fabrikant inzake gecoördineerde openbaarmaking van kwetsbaarheden kan worden gevonden;
3.
naam en type en eventuele aanvullende informatie die de unieke identificatie van het product met digitale elementen mogelijk maakt;
```

### eu-cyber-resilience-act-2024-2847 p-53a46caedf7d5db92c1c4d9f (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
4.
het beoogde doel van het product met digitale elementen, met inbegrip van de door de fabrikant geboden beveiligingsomgeving, alsook de essentiële functies en informatie over de beveiligingseigenschappen van het product;
5.
elke bekende of voorzienbare omstandigheid die verband houdt met het gebruik van het product met digitale elementen overeenkomstig het beoogde doel ervan of in een situatie van redelijkerwijs voorzienbaar verkeerd gebruik, die tot significante cyberbeveiligingsrisico’s kan leiden;
6.
indien van toepassing, het internetadres waarop de EU-conformiteitsverklaring kan worden geraadpleegd;
7.
het soort technische beveiligingsondersteuning dat door de fabrikant wordt aangeboden en de einddatum van de ondersteuningsperiode tijdens welke gebruikers kunnen verwachten dat kwetsbaarheden worden aangepakt en zij beveiligingsupdates ontvangen;
8.
gedetailleerde instructies of een internetadres met betrekking tot dergelijke gedetailleerde instructies en informatie over:
a)
de nodige maatregelen tijdens de eerste inbedrijfstelling en gedurende de hele levensduur van het product met digitale elementen om een veilig gebruik ervan te waarborgen;
b)
hoe veranderingen in het product met digitale elementen van invloed kunnen zijn op de beveiliging van gegevens;
c)
hoe veiligheidsrelevante updates kunnen worden geïnstalleerd;
d)
de veilige buitenbedrijfstelling van het product met digitale elementen, met inbegrip van informatie over de wijze waarop gebruikersgegevens veilig kunnen worden verwijderd;
e)
hoe de standaardinstelling die de automatische installatie van beveiligingsupdates mogelijk maakt, zoals voorgeschreven in deel I, punt 2, c), van bijlage I, kan worden uitgeschakeld;
```

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product met digitale elementen”: een software- of hardwareproduct en zijn oplossingen voor gegevensverwerking op afstand, met inbegrip van software- of hardwarecomponenten die afzonderlijk in de handel worden gebracht;
2)
“gegevensverwerking op afstand”: gegevensverwerking vanop een afstand waarvoor de software is ontworpen en ontwikkeld door de fabrikant of onder de verantwoordelijkheid van de fabrikant, en bij gebreke waarvan het product met digitale elementen een van zijn functies niet zou kunnen vervullen;
3)
“cyberbeveiliging”: cyberbeveiliging zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/881;
4)
“software”: het deel van een elektronisch informatiesysteem dat uit computercode bestaat;
5)
“hardware”: een fysiek elektronisch informatiesysteem, of delen daarvan, dat digitale gegevens kan verwerken, opslaan of verzenden;
6)
“component”: software of hardware die bedoeld is om in een elektronisch informatiesysteem te worden geïntegreerd;
7)
“elektronisch informatiesysteem”: een systeem, met inbegrip van elektrische of elektronische apparatuur, dat digitale gegevens kan verwerken, opslaan of verzenden;
8)
“logische verbinding”: een virtuele weergave van een gegevensverbinding die wordt geïmplementeerd via een software-interface;
9)
```

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
“fysieke verbinding”: een verbinding tussen elektronische informatiesystemen of componenten die met behulp van fysieke middelen tot stand wordt gebracht, onder meer via elektrische, optische of mechanische interfaces, draden of radiogolven;
10)
“indirecte verbinding”: een verbinding met een apparaat of netwerk die niet direct plaatsvindt, maar eerder als onderdeel van een groter systeem dat een directe verbinding kan maken met dat apparaat of netwerk;
11)
“endpoint”: een apparaat dat op een netwerk is aangesloten en als toegangspunt tot dat netwerk fungeert;
12)
“marktdeelnemer”: de fabrikant, de gemachtigde vertegenwoordiger, de importeur, de distributeur of een andere natuurlijke of rechtspersoon op wie overeenkomstig deze verordening verplichtingen van toepassing zijn ten aanzien van de vervaardiging van producten met digitale elementen of het op de markt aanbieden van producten met digitale elementen;
13)
“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;
14)
“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;
15)
“gemachtigde vertegenwoordiger”: een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem specifieke taken te vervullen;
16)
“importeur”: een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;
17)
“distributeur”: een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;
18)
“consument”: een natuurlijke persoon die handelt met doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
19)
```

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
“micro-ondernemingen”, “kleine ondernemingen” en “middelgrote ondernemingen”: respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;
20)
“ondersteuningsperiode”: de periode gedurende welke een fabrikant ervoor moet zorgen dat kwetsbaarheden van een product met digitale elementen doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt;
21)
“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;
22)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;
23)
“beoogde doel”: het gebruik waarvoor een product met digitale elementen door de fabrikant is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
24)
“redelijkerwijs voorzienbaar gebruik”: gebruik dat niet noodzakelijk het beoogde doel is dat door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt, maar dat waarschijnlijk voortvloeit uit redelijkerwijs voorzienbaar menselijk gedrag of redelijkerwijs voorzienbare technische handelingen of interacties;
25)
“redelijkerwijs voorzienbaar verkeerd gebruik”: het gebruik van een product met digitale elementen op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of de redelijkerwijs voorzienbare interactie met andere systemen;
26)
“aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en aanmelding van de conformiteitsbeoordelingsinstanties en de monitoring daarvan;
27)
“conformiteitsbeoordeling”: het proces waarbij wordt nagegaan of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan;
28)
“conformiteitsbeoordelingsinstantie”: een conformiteitsbeoordelingsinstantie zoals gedefinieerd in artikel 2, punt 13, van Verordening (EG) nr. 765/2008;
29)
```

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005; excerpt; retrieve the complete passage with source.passages)

```text
[... 2826 characters before]
tie van van derden afkomstige componenten in producten met digitale elementen, zodat die componenten de cyberbeveiliging van het product met digitale elementen niet in gevaar brengen, ook bij integratie van componenten van vrije en opensourcesoftware die niet in het kader van een handelsactiviteit op de markt worden aangeboden.
6.
Bij de vaststelling van een kwetsbaarheid in een component, met inbegrip van een opensourcecomponent, die in het product met digitale elementen is geïntegreerd, melden fabrikanten de kwetsbaarheid aan de persoon of entiteit die de component vervaardigt of onderhoudt, en pakken onverwijld de kwetsbaarheid aan en verhelpen die in overeenstemming met de vereisten inzake de respons op kwetsbaarheden van deel II van bijlage I. Wanneer fabrikanten een wijziging van software of hardware hebben ontwikkeld om de kwetsbaarheid van die component aan te pakken, delen zij de desbetreffende code of documentatie met de persoon of entiteit die de component vervaardigt of onderhoudt, indien passend in een machineleesbaar formaat.
7.
De fabrikanten documenteren systematisch, op een wijze die in verhouding staat tot de aard en de cyberbeveiligingsrisico’s, relevante cyberbeveiligingsaspecten met betrekking tot de producten met digitale elementen, met inbegrip van kwetsbaarheden waarvan zij kennisnemen en alle relevante informatie die door derden wordt verstrekt, en werken, indien van toepassing, de beoordeling van de cyberbeveiligingsrisico’s van de producten bij.
8.
Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt.
Fabrikanten bepalen de ondersteuningsperiode op zodanige wijze dat die de verwachte gebruiksduur van het product weerspiegelt, waarbij met name rekening wordt gehouden met redelijke verwachtingen van de gebruikers, de aard van het product, met inbegrip van het beoogde doel van het product, en het relevante Unierecht dat de levensduur van producten met digitale elementen bepaalt. Bij het bepalen van de ondersteuningsperiode kunnen fabrikanten ook rekening houden met de ondersteuningsperioden voor producten met digitale elementen met een soortgelijke functionaliteit die door andere fabrikanten in de handel worden gebracht, de beschikbaarheid van de operationele omgeving, de ondersteuningsperioden voor geïntegreerde componenten die kernfuncties leveren en afkomstig zijn van derden, alsook relevante richtsnoeren van de op grond van artikel 52, lid 15, opgerichte speciale administratievesamenwerkingsgroep (ADCO) en de Commissie. De aangelegenheden waarmee rekening moet worden gehouden om de ondersteuningsperiode te bepalen, worden op zodanige wijze in aanmerking genomen dat de evenredigheid wordt gewaarborgd.
Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsperiode overeen met de verwachte gebruiksduur.
```

### eu-cyber-resilience-act-2024-2847 p-5fa4fd6b0aa9b82ac95b1ef5 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Rekening houdend met de ADCO-aanbevelingen als bedoeld in artikel 52, lid 16, kan de Commissie overeenkomstig artikel 61 gedelegeerde handelingen vaststellen ter aanvulling van deze verordening door de minimale ondersteuningsperiode voor specifieke productcategorieën te specificeren wanneer uit de markttoezichtgegevens blijkt dat de ondersteuningsperioden ontoereikend zijn.
Fabrikanten nemen de informatie die in aanmerking is genomen om de ondersteuningsperiode van een product met digitale elementen te bepalen, op in de in bijlage VII beschreven technische documentatie.
Fabrikanten beschikken over passende beleidslijnen en procedures, met inbegrip van een gecoördineerd beleid inzake openbaarmaking van kwetsbaarheden, als bedoeld in deel II, punt 5, van bijlage I om potentiële kwetsbaarheden in het product met digitale elementen die door interne of externe bronnen zijn gemeld, te behandelen en te verhelpen.
9.
Fabrikanten zorgen ervoor dat elke beveiligingsupdate, als bedoeld in deel II, punt 8, van bijlage I, die tijdens de ondersteuningsperiode ter beschikking van de gebruikers is gesteld, na afgifte ten minste gedurende tien jaar beschikbaar blijft, of gedurende de rest van de ondersteuningsperiode, indien die langer is.
10.
Wanneer een fabrikant opeenvolgende ingrijpend gewijzigde versies van een softwareproduct in de handel heeft gebracht, mag die fabrikant ervoor zorgen dat alleen voor de laatst in de handel gebrachte versie aan het essentiële cyberbeveiligingsvereiste van deel II, punt 2, van bijlage I wordt voldaan, mits de gebruikers van de eerder in de handel gebrachte versies kosteloos toegang hebben tot de laatst in de handel gebrachte versie en geen extra kosten hoeven te maken voor de aanpassing van de hardware- en softwareomgeving waarin zij de oorspronkelijke versie van dat product gebruiken.
11.
Fabrikanten kunnen openbare softwarearchieven bijhouden om de toegang van gebruikers tot historische versies te verbeteren. In die gevallen worden gebruikers duidelijk en op gemakkelijk toegankelijke wijze geïnformeerd over de risico’s in verband met het gebruik van niet-ondersteunde software.
12.
Alvorens een product met digitale elementen in de handel te brengen, stellen fabrikanten de in artikel 31 bedoelde technische documentatie op.
Zij voeren de in artikel 32 bedoelde gekozen conformiteitsbeoordelingsprocedures uit of laten die uitvoeren.
Wanneer met die conformiteitsbeoordelingsprocedure is aangetoond dat het product met digitale elementen voldoet aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, stellen de fabrikanten de EU-conformiteitsverklaring op overeenkomstig artikel 28 en brengen zij de CE-markering aan overeenkomstig artikel 30.
13.
Fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de markttoezichtautoriteiten.
14.
Fabrikanten voeren procedures in om de conformiteit met deze verordening te waarborgen van producten met digitale elementen die deel uitmaken van een productiereeks. Fabrikanten houden naar behoren rekening met veranderingen in het ontwikkelings- en productieproces of in het ontwerp of de kenmerken van het product met digitale elementen en met wijzigingen in de in artikel 27 bedoelde geharmoniseerde normen, Europese cyberbeveiligingscertificeringsregelingen of gemeenschappelijke specificaties waarnaar wordt verwezen in de conformiteitsverklaring van het product met digitale elementen of op grond waarvan de conformiteit van het product wordt geverifieerd.
15.
Fabrikanten zorgen ervoor dat op hun producten met digitale elementen een type-, partij- of serienummer, dan wel een ander identificatiemiddel is aangebracht, of wanneer dat niet mogelijk is, dat die informatie op de verpakking ervan of in een bij het product met digitale elementen gevoegd document is vermeld.
16.
```

### eu-cyber-resilience-act-2024-2847 p-033a198a79f41609190697cb (cited by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 14
Rapportageverplichtingen van fabrikanten
1.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elke actief uitgebuite kwetsbaarheid in het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van die actief uitgebuite kwetsbaarheid melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
2.
Ten behoeve van de in lid 1 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een actief uitgebuite kwetsbaarheid, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, met vermelding, in voorkomend geval, van de lidstaten op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een kwetsbaarheidsmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van de actief uitgebuite kwetsbaarheid, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over het desbetreffende product met digitale elementen, de algemene aard van de uitbuiting en van de betroffen kwetsbaarheid, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, een eindverslag, uiterlijk 14 dagen nadat een corrigerende of risicobeperkende maatregel beschikbaar is, waarin ten minste het volgende is opgenomen:
i)
een beschrijving van de kwetsbaarheid, inclusief de ernst en de gevolgen ervan;
ii)
indien beschikbaar, informatie over elke kwaadwillige actor die de kwetsbaarheid heeft uitgebuit of die de kwetsbaarheid aan het uitbuiten is;
iii)
details over de beveiligingsupdate of andere corrigerende maatregelen die beschikbaar zijn gesteld om de kwetsbaarheid te verhelpen.
3.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elk ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van dat incident melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
```

### eu-cyber-resilience-act-2024-2847 p-b399a48edea1fba954bcc93e (cited by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
4.
Ten behoeve van de in lid 3 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, waarin ten minste wordt vermeld of het incident vermoedelijk door onwettige of kwaadwillige handelingen is veroorzaakt, en waarin, in voorkomend geval, ook de lidstaten worden vermeld op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een incidentmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van het incident, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over de aard van het incident, een eerste beoordeling van het incident, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, binnen één maand na de indiening van de incidentmelding uit hoofde van punt b), een eindverslag waarin ten minste het volgende is opgenomen:
i)
een gedetailleerde beschrijving van het incident, inclusief de ernst en de gevolgen ervan;
ii)
het soort bedreiging of de grondoorzaak die waarschijnlijk tot het incident heeft geleid;
iii)
toegepaste en lopende beperkende maatregelen.
5.
Voor de toepassing van lid 3 wordt een incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen als ernstig beschouwd wanneer:
a)
het negatieve gevolgen heeft of negatieve gevolgen kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gevoelige of belangrijke gegevens of functies te beschermen, of
b)
het heeft geleid of kan leiden tot de invoering of uitvoering van kwaadwillige code in een product met digitale elementen of in de netwerk- en informatiesystemen van een gebruiker van het product met digitale elementen.
```

### eu-cyber-resilience-act-2024-2847 p-d9a2c1519d91f97512bc7eb3 (cited by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
6.
Indien nodig kan het als coördinator aangewezen CSIRT dat als eerste de melding ontvangt, fabrikanten verzoeken een tussentijds verslag te verstrekken over relevante updates van de status van de actief uitgebuite kwetsbaarheid of het ernstige incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen.
7.
De in de leden 1 en 3 van dit artikel bedoelde meldingen worden ingediend via het in artikel 16 bedoelde centrale meldingsplatform met gebruikmaking van een van de in artikel 16, lid 1, bedoelde elektronische endpoints voor melding. De melding wordt ingediend met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT van de lidstaat waar de fabrikanten hun hoofdvestiging in de Unie hebben, en is tegelijkertijd toegankelijk voor Enisa.
Voor de toepassing van deze verordening wordt een fabrikant geacht zijn hoofdvestiging in de Unie te hebben in de lidstaat waar de besluiten met betrekking tot de cyberbeveiliging van zijn product met digitale elementen hoofdzakelijk worden genomen. Indien niet kan worden bepaald welke lidstaat dat is, wordt de hoofdvestiging geacht zich te bevinden in de lidstaat waar de betrokken fabrikant de vestiging met het grootste aantal werknemers in de Unie heeft.
Indien een fabrikant geen hoofdvestiging in de Unie heeft, dient hij de in de leden 1 en 3 bedoelde meldingen in met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT in de lidstaat die bepaald is op grond van onderstaande volgorde en op basis van de informatie waarover de fabrikant beschikt:
a)
de lidstaat waar de gemachtigde vertegenwoordiger die namens de fabrikant optreedt voor het grootste aantal producten met digitale elementen van die fabrikant, is gevestigd;
b)
de lidstaat waar de importeur is gevestigd die het grootste aantal producten met digitale elementen van die fabrikant in de handel brengt;
c)
de lidstaat waar de distributeur is gevestigd die het grootste aantal producten met digitale elementen van die fabrikant op de markt aanbiedt;
d)
de lidstaat waar het grootste aantal gebruikers van producten met digitale elementen van die fabrikant is gevestigd.
Met betrekking tot de derde alinea, punt d), kan een fabrikant bij hetzelfde als coördinator aangewezen CSIRT waaraan hij de eerste melding heeft gedaan, meldingen indienen in verband met elke volgende actief uitgebuite kwetsbaarheid of ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen.
8.
Nadat de fabrikant kennis heeft gekregen van een actief uitgebuite kwetsbaarheid of een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, stelt hij de getroffen gebruikers van het product met digitale elementen en indien passend alle gebruikers, op de hoogte van die kwetsbaarheid of van dat incident en, indien nodig, van risicobeperking en corrigerende maatregelen die de gebruikers kunnen nemen om de gevolgen van die kwetsbaarheid of dat incident te beperken, indien passend in een gestructureerd, machineleesbaar formaat dat gemakkelijk automatisch verwerkbaar is. Indien de fabrikant de gebruikers van het product met digitale elementen niet tijdig op de hoogte brengt, kunnen de als coördinatoren aangewezen CSIRT’s dergelijke informatie verstrekken aan de gebruikers wanneer dat evenredig en noodzakelijk wordt geacht om de gevolgen van die kwetsbaarheid of dat incident te voorkomen of te beperken.
9.
Uiterlijk op 11 december 2025 stelt de Commissie overeenkomstig artikel 61 van deze verordening gedelegeerde handelingen vast teneinde deze verordening aan te vullen door de voorwaarden te specificeren voor de toepassing van de cyberbeveiligingsgerelateerde redenen voor het uitstellen van de verspreiding van meldingen als bedoeld in artikel 16, lid 2 van deze verordening. De Commissie werkt samen met het op grond van artikel 15 van Richtlijn (EU) 2022/2555 opgerichte CSIRT-netwerk en Enisa bij het opstellen van de ontwerpen van gedelegeerde handelingen.
10.
```

### eu-cyber-resilience-act-2024-2847 p-025f9c0332917d7a8d92208c (context by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
25.
Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen. Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken. Op basis van die informatie kunnen de markttoezichtautoriteiten aan de ADCO geanonimiseerde en geaggregeerde informatie over softwareafhankelijkheden verstrekken. De ADCO dient een verslag over de resultaten van de afhankelijkheidsbeoordeling in bij de op grond van artikel 14 van Richtlijn (EU) 2022/2555 opgerichte samenwerkingsgroep.
```

### eu-cyber-resilience-act-2024-2847 p-50de55d9825793d0320e6190 (context by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
De Commissie kan door middel van uitvoeringshandelingen het formaat en de procedures van de in dit artikel en in de artikelen 15 en 16 bedoelde meldingen nader specificeren. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld. De Commissie werkt samen met het CSIRT-netwerk en Enisa bij het opstellen van die ontwerpuitvoeringshandelingen.
```

### eu-clp-regulation-1272-2008 p-8a7fa4be1a6abfaca509ad56 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Organische peroxiden (sectie 2.15) | Typen A, B, C, D, E, F
▼M12
P411 | Bij maximaal …°C/…°F bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — indien temperatuurregeling vereist is (overeenkomstig bijlage I, punt 2.8.2.4 of punt 2.15.2.3) of anderszins nodig wordt geacht. …Temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste temperatuurschaal.
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
P412 | Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | …De fabrikant/leverancier moet de juiste temperatuurschaal gebruiken.
P413 | Bulkmateriaal, indien meer dan … kg, bij temperaturen van maximaal …°C/…°F bewaren. | Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2 | … Gewicht en temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste schaal.
P420 | Gescheiden bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A,B,C,D,E,F
▼M12 —————
▼B
P402 + P404 | Op een droge plaats bewaren. In gesloten verpakking bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M12
P403 + P233 | Op een goed geventileerde plaats bewaren. In goed gesloten verpakking bewaren. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien door de vluchtigheid van de stof of het mengsel een gevaarlijke atmosfeer kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
P403 + P235 | Op een goed geventileerde plaats bewaren. Koel bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
P410 + P403 | Tegen zonlicht beschermen. Op een goed geventileerde plaats bewaren. | Gassen onder druk (afdeling 2.5) | Samengeperst gas | — P410 mag weggelaten worden bij gassen in verplaatsbare gasflessen overeenkomstig verpakkingsinstructie P200 van de UN RTDG, tenzij deze gassen de neiging hebben (langzaam) te ontleden of polymeriseren.
```

### eu-clp-regulation-1272-2008 p-12d41c9d7b0c551719a8df73 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Vloeibaar gemaakt gas
Opgelost gas
P410 + P412 | Tegen zonlicht beschermen. Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | De fabrikant/leverancier moet de juiste temperatuur-schaal gebruiken.
▼M12 —————
▼M2
Tabel 6.5
Voorzorgsmaatregelen i.v.m. verwijdering
Code | Voorzorgsmaatregelen i.v.m. verwijdering | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P501 | Inhoud/verpakking afvoeren naar … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | … overeenkomstig de plaatselijke/regionale/nationale/internationale voorschriften (specificeren). De fabrikant/leverancier moet specificeren of verwijderingsverplichtingen van toepassing zijn op inhoud, container of beide.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-fdde5280676a246e50af76aa (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
Aspiratiegevaar (afdeling 3.10) | 1
Gevaar voor het aquatisch milieu, acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu, chronisch aquatisch gevaar (afdeling 4.1) | 1, 2, 3, 4
▼M12
P502 | Raadpleeg fabrikant of leverancier voor informatie over terugwinning of recycling | Gevaar voor de ozonlaag (afdeling 5.1) | 1
▼M19
P503 | Raadpleeg fabrikant/leverancier voor informatie over verwijdering/terugwinning/recycling. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de passende informatiebron specificeren, in overeenstemming met de toepasselijke plaatselijke/nationale/internationale voorschriften.
▼B
2. Deel 2: voorzorgsmaatregelen
De hierna vermelde voorzorgsmaatregelen worden overeenkomstig deel 1 gekozen.
```

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Tabel 1.1
Voorzorgsmaatregelen — Algemeen
P101 | Taal
| BG | При необходимост от медицинска помощ, носете опаковката или етикета на продукта.
| ES | Si se necesita consejo médico, tener a mano el envase o la etiqueta.
| CS | Je-li nutná lékařská pomoc, mějte po ruce obal nebo štítek výrobku.
| DA | Hvis der er brug for lægehjælp, medbring da beholderen eller etiketten.
| DE | Ist ärztlicher Rat erforderlich, Verpackung oder Kennzeichnungsetikett bereithalten.
| ET | Arsti poole pöördudes võtta kaasa toote pakend või etikett.
| EL | Εάν ζητήσετε ιατρική συμβουλή, να έχετε μαζί σας τον περιέκτη του προϊόντος ή την ετικέτα.
| EN | If medical advice is needed, have product container or label at hand.
| FR | En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette.
| GA | Más gá comhairle liachta, bíodh coimeádán nó lipéad an táirge ina aice láimhe.
▼M5
| HR | Ako je potrebna liječnička pomoć pokazati spremnik ili naljepnicu.
▼B
| IT | In caso di consultazione di un medico, tenere a disposizione il contenitore o l'etichetta del prodotto.
| LV | Medicīniska padoma nepieciešamības gadījumā attiecīgā informācija ir norādīta uz iepakojuma vai etiķetes.
| LT | Jei reikalinga gydytojo konsultacija, su savimi turėkite produkto talpyklą ar jo etiketę.
| HU | Orvosi tanácsadás esetén tartsa kéznél a termék edényét vagy címkéjét.
```

