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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002

- inputSha256: `11c6eacbcfe6444ce3aa09c46a6c0eba87566aa7a158e2657da13183057443a3`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3127a5830a523b22f2b56ef4 (context), eu-cyber-resilience-act-2024-2847/p-c8c6a2a7b7f4ca0d2a5813e5 (cited), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3f5232460b4b6502c519b6e4 (context), eu-gpsr-regulation-2023-988/p-6e4ee6ae619c3255f475cb79 (cited), eu-gpsr-regulation-2023-988/p-7669e636baf40268e7dd5617 (context), eu-gpsr-regulation-2023-988/p-005c1a1c3ca9acc66a49ff2b (context), eu-gpsr-regulation-2023-988/p-810fdaa040c5f111c8b93982 (cited), eu-gpsr-regulation-2023-988/p-c2e9f8fe119fe684b2f99420 (context), eu-gpsr-regulation-2023-988/p-b9cfbf89a61001fe9ccd490d (context), eu-gpsr-regulation-2023-988/p-9797ebe4ab52c529f4c0f0bc (cited), eu-gpsr-regulation-2023-988/p-c23b3cb256a017316d951f13 (context), eu-gpsr-regulation-2023-988/p-ed6b30a10d4e51cd434de69a (context), eu-gpsr-regulation-2023-988/p-0a2750c0987d3ded74abc714 (cited), eu-gpsr-regulation-2023-988/p-5d7bc542a02856808fe2e175 (context), eu-gpsr-regulation-2023-988/p-07edfd88e344f10e7d5daf5c (cited), eu-gpsr-regulation-2023-988/p-899e4908bb1c9ee7f98cb5ea (context), eu-gpsr-regulation-2023-988/p-58b8ae4b1d37f759172aff1f (context), eu-gpsr-regulation-2023-988/p-5bad7717db48338aaf5c2266 (cited), eu-gpsr-regulation-2023-988/p-87d193059049c0031564b071 (context), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002","kind":"reference","title":"Cyber Resilience Act Article 11: parts of the General Product Safety Regulation (EU) 2023/988 apply to products with digital elements for risks the Act does not cover, if no specific safety requirements of other Union harmonisation legislation apply; from 11 December 2027","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c8c6a2a7b7f4ca0d2a5813e5","quote":"In afwijking van artikel 2, lid 1, derde alinea, punt b), van Verordening (EU) 2023/988 zijn hoofdstuk III, punt 1, de hoofdstukken V en VII, en de hoofdstukken IX, X en XI van die verordening van toepassing op producten met digitale elementen met betrekking tot aspecten en risico’s of risicocategorieën die niet onder deze verordening vallen indien voor die producten geen specifieke veiligheidsvereisten gelden die zijn vastgesteld in andere “harmonisatiewetgeving van de Unie” zoals gedefinieerd in artikel 3, punt 27, van Verordening (EU) 2023/988."},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-6e4ee6ae619c3255f475cb79","quote":"VERPLICHTINGEN VAN MARKTDEELNEMERS"},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-810fdaa040c5f111c8b93982","quote":"MARKTTOEZICHT EN UITVOERING"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-9797ebe4ab52c529f4c0f0bc","quote":"ROL VAN DE COMMISSIE EN COÖRDINATIE VAN DE HANDHAVING"},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-0a2750c0987d3ded74abc714","quote":"INTERNATIONALE SAMENWERKING"},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-07edfd88e344f10e7d5daf5c","quote":"FINANCIËLE BEPALINGEN"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-5bad7717db48338aaf5c2266","quote":"SLOTBEPALINGEN"},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;"},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Products with digital elements, for the aspects and risks or risk categories that the Cyber Resilience Act does not cover. Article 11 names no person with a duty; the duty holders follow from Regulation (EU) 2023/988.","evidenceIds":["e1"]},"action":{"text":"By derogation from Article 2(1), third subparagraph, point (b), of Regulation (EU) 2023/988, these parts of that Regulation apply: Chapter III, section 1 (obligations of economic operators), Chapter V (market surveillance and implementation), Chapter VII (role of the Commission and coordination of enforcement), Chapter IX (international cooperation), Chapter X (financial provisions) and Chapter XI (final provisions).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The aspect, risk or risk category is not covered by the Cyber Resilience Act.","evidenceIds":["e1"]},{"text":"No specific safety requirements laid down in other Union harmonisation legislation apply to the product. The term is defined in Article 3(27) of Regulation (EU) 2023/988: the legislation listed in Annex I to Regulation (EU) 2019/1020 and any other Union legislation harmonising the conditions for marketing products to which that Regulation applies.","evidenceIds":["e1","e10"]}],"timing":[{"text":"Article 11 applies from 11 December 2027, the general application date; it is not among the provisions that apply earlier (Article 71(2)).","evidenceIds":["e11","e12"]},{"text":"For products placed on the market before 11 December 2027, the requirements of the Act apply only if the product is substantially modified from that date (Article 69(2)).","evidenceIds":["e13"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read. Regulation (EU) 2023/988 was read in the archived Dutch text as published (source eu-gpsr-regulation-2023-988); later changes were not examined.","The Dutch text of Article 11 says \"hoofdstuk III, punt 1\"; this is read as Chapter III, section 1 (afdeling 1), the wording of the provision it derogates from.","UNKNOWN: whether Article 11 extends these chapters to products that are not consumer products. Article 3(1) of Regulation (EU) 2023/988 defines a product as an item intended for consumers or that consumers can reasonably be expected to use; Article 11 does not mention this. UNKNOWN: how Article 69(2) affects Article 11 for earlier products, because Article 11 is a rule on the scope of another Regulation.","Article 11 does not name Chapter II (general safety requirement) or the other chapters of Regulation (EU) 2023/988. Their application follows from that Regulation itself and is not decided here. The duties inside the listed chapters are not restated.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the subject was changed from an operator to the products, the chapters were named with the archived Regulation (EU) 2023/988, the conditions, application date and transition were added, and the kind was changed from obligation to reference. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e11","e12"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 11 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). The parts of Regulation (EU) 2023/988 to which it refers apply from 13 December 2024, which is earlier. Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000

- inputSha256: `f64e651452686410761d9979a228384ef426375a83a374a686cdba8872689ecd`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-1f6585d7606fee7edb887523 (context), eu-cyber-resilience-act-2024-2847/p-894343d0dc40025a9fbd70dc (cited), eu-cyber-resilience-act-2024-2847/p-28aae49905f03ac97925a8b2 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000","kind":"exception","title":"CRA simplified technical documentation for micro and small enterprises","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-894343d0dc40025a9fbd70dc","quote":"Micro-ondernemingen en kleine ondernemingen kunnen alle elementen van de in bijlage VII gespecificeerde technische documentatie in vereenvoudigde vorm verstrekken."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-894343d0dc40025a9fbd70dc","quote":"Wanneer een micro-onderneming of kleine onderneming ervoor kiest de in bijlage VII vermelde informatie op vereenvoudigde wijze te verstrekken, gebruikt zij het in dit lid bedoelde formulier."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-894343d0dc40025a9fbd70dc","quote":"Aangemelde instanties aanvaarden dat formulier ten behoeve van de conformiteitsbeoordeling."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Micro or small enterprise","evidenceIds":["e1","e2","e3"]},"action":{"text":"May provide all Annex VII technical documentation elements in simplified form using Commission-prescribed form if this option is chosen; notified bodies accept the form for conformity assessment.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check actual implementing act and enterprise classification; does not waive substantive requirements.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e4","e5"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 33 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002

- inputSha256: `6f0da080ce94930d1a8adb079c6a8c84f097dedaceb4eb7d40fdb80523cfa675`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (context), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (cited), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002","kind":"obligation","title":"CRA combined technical documentation","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen die in technische documentatie voorzien, wordt één set van technische documentatie opgesteld die de in bijlage VII bedoelde informatie en de bij die rechtshandelingen van de Unie vereiste informatie bevat."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturer of product covered by Article 12 and other EU acts requiring technical documentation","evidenceIds":["e1"]},"action":{"text":"Prepare a single set including Annex VII information and information required by those other EU acts.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 31 on the technical documentation is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002

- inputSha256: `622ff010764b8b1f279c6ce7852545e85c2f4563564bd988eed1fd9d5fdc038d`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002","kind":"obligation","title":"Manufacturer cyber risk assessment","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Met het oog op de naleving van de in lid 1 vastgestelde verplichting beoordelen fabrikanten de cyberbeveiligingsrisico’s die verbonden zijn aan een product met digitale elementen, en houden zij rekening met het resultaat van die beoordeling tijdens de plannings-, ontwerp-, ontwikkelings-, productie-, leverings- en onderhoudsfase van het product met digitale elementen"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturer of product with digital elements","evidenceIds":["e1"]},"action":{"text":"Assess cybersecurity risks and account for results throughout the product lifecycle.","evidenceIds":["e1"]},"limitations":["Check Article 2 scope, commercial activity/open-source exclusions and Article 71 application dates; no determination of Flie applicability. https://eur-lex.europa.eu/eli/reg/2024/2847/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000

- inputSha256: `49f5cc6d3b5b112daba707b3cc28f6f0a5f6a60e40fe8eefe7710941b521cd79`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000","kind":"obligation","title":"CRA no known exploitable vulnerabilities at market availability","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturer of covered digital product","evidenceIds":["e1","e2"]},"action":{"text":"Make product available on market without known exploitable vulnerabilities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Based on Article 13(2) risk assessment and where applicable.","evidenceIds":["e1","e2"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions. Annex I Part I point 2 requirements depend on Article 13(2) risk assessment and applicability.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e3","e4"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004

- inputSha256: `1676f88846d7a5285ab551899dd0c8fa183a085d66b212f33d73033b318a0685`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (context), eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (cited), eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (cited), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004","kind":"reference","title":"CRA Article 13(25): for a Union-wide dependency assessment decided by the ADCO, market surveillance authorities may ask manufacturers of the product categories concerned for their software bills of materials","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-025f9c0332917d7a8d92208c","quote":"Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-025f9c0332917d7a8d92208c","quote":"Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ce4a6f566c1dcc4e210af04e","quote":"kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Market surveillance authority","evidenceIds":["e1"]},"action":{"text":"May ask manufacturers of the categories of products with digital elements for which the ADCO has decided to carry out a Union-wide dependency assessment to provide the relevant software bills of materials referred to in Annex I, Part II, point 1.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The administrative cooperation group (ADCO) has decided to carry out a Union-wide dependency assessment for the specific category of products with digital elements concerned. The purpose is to assess how far the Member States and the Union as a whole depend on software components, in particular free and open-source components.","evidenceIds":["e2"]},{"text":"The request serves that assessment and goes to manufacturers of products in that category.","evidenceIds":["e2","e1"]}],"timing":[{"text":"The Regulation applies from 11 December 2027 (Article 71(2)). Article 13(25) is not among the provisions that apply earlier (Article 14 from 11 September 2026; Chapter IV from 11 June 2026).","evidenceIds":["e4","e5"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)). The derogation in Article 69(3) concerns only the Article 14 obligations.","evidenceIds":["e6","e7"]}],"limitations":["The provision is a discretionary power of the authority; the record type \"reference\" is used because there is no type for a power. Article 13(25) does not itself say that the manufacturer must comply with the request, nor when. The general duty to provide information on a reasoned request is in Article 13(22) and is not covered here.","No ADCO decision to carry out such an assessment was found in the archive; whether one exists is UNKNOWN.","The scope and exclusions of Article 2 are not modelled here. Whether a given product is covered, or who is its manufacturer, is not decided; that includes Flie.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e4","e5"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13(25) is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006

- inputSha256: `4059d1267f6d2389a3efe436b96d1b3c6c4f70128e911d36dfbb8e4b580537bc`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006","kind":"obligation","title":"CRA risk-based product cybersecurity","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Products with digital elements","evidenceIds":["e1"]},"action":{"text":"Design, develop and produce for an appropriate risk-based level of cybersecurity.","evidenceIds":["e1"]},"limitations":["Check Article 2 scope, commercial activity/open-source exclusions and Article 71 application dates; no determination of Flie applicability. https://eur-lex.europa.eu/eli/reg/2024/2847/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000

- inputSha256: `04ca4a6b77e9e754911e196faf1615292e3c5314d2813dba63f63d2f0aebe932`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-6a6c54b62d07b449f266d09c (context), eu-cyber-resilience-act-2024-2847/p-53564e55618acf4aa73ab60f (cited), eu-cyber-resilience-act-2024-2847/p-2dc03ba5e5ffec6f81844187 (context), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (context), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (cited), eu-cyber-resilience-act-2024-2847/p-1f6585d7606fee7edb887523 (cited), eu-cyber-resilience-act-2024-2847/p-894343d0dc40025a9fbd70dc (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000","kind":"obligation","title":"CRA: products with the core functionality of an Annex III category are important products under the Article 32(2) or 32(3) conformity procedures","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-53564e55618acf4aa73ab60f","quote":"Producten met digitale elementen met de belangrijkste functionaliteit van een categorie als vermeld in bijlage III worden geacht belangrijke producten met digitale elementen te zijn en worden onderworpen aan de in artikel 32, leden 2 en 3, bedoelde conformiteitsbeoordelingsprocedures."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"Wanneer de fabrikant bij de beoordeling van de conformiteit van een belangrijk product met digitale elementen dat valt onder klasse I zoals vastgesteld in bijlage III en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I, geen geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen op ten minste zekerheidsniveau “substantieel” als bedoeld in artikel 27 heeft toegepast of slechts gedeeltelijk heeft toegepast, of indien dergelijke geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen niet bestaan, worden het betrokken product met digitale elementen en de door de fabrikant ingestelde processen met betrekking tot die essentiële cyberbeveiligingsvereisten aan een van de volgende procedures onderworpen:"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII, of"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"Indien het product een belangrijk product met digitale elementen is dat valt onder klasse II zoals beschreven in bijlage III, toont de fabrikant de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aan door middel van een van de volgende procedures:"},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f6585d7606fee7edb887523","quote":"de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII;"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f6585d7606fee7edb887523","quote":"een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of"},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f6585d7606fee7edb887523","quote":"indien beschikbaar en van toepassing, een Europese cyberbeveiligingscertificeringsregeling op grond van artikel 27, lid 9, van deze verordening op ten minste zekerheidsniveau “substantieel” op grond van Verordening (EU) 2019/881."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f6585d7606fee7edb887523","quote":"Fabrikanten van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt en die onder de categorieën van bijlage III vallen, kunnen aantonen dat zij aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen door middel van een van de in lid 1 van dit artikel bedoelde procedures, op voorwaarde dat de in artikel 31 bedoelde technische documentatie ter beschikking van het publiek wordt gesteld op het moment dat die producten in de handel worden gebracht."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"de procedure voor interne controle (op basis van module A) zoals beschreven in bijlage VIII;"},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturer of a product with digital elements that has the core functionality of an Annex III category.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Such a product is an important product with digital elements, and the manufacturer must have its conformity with the Annex I essential cybersecurity requirements assessed under Article 32(2) if it falls under class I of Annex III, or under Article 32(3) if it falls under class II.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Class I (Article 32(2)): where the manufacturer has not applied, or has only partly applied, harmonised standards, common specifications or European cybersecurity certification schemes at assurance level at least \"substantial\" referred to in Article 27, or where these do not exist, the product and processes undergo, for the essential requirements concerned, either EU-type examination (module B) followed by conformity to type (module C), or full quality assurance (module H).","evidenceIds":["e2","e3","e4"]},{"text":"Class II (Article 32(3)): the manufacturer uses EU-type examination (module B) followed by module C, or full quality assurance (module H), or, where available and applicable, a European cybersecurity certification scheme under Article 27(9) at assurance level at least \"substantial\".","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Free and open-source software in an Annex III category: the manufacturer may use any Article 32(1) procedure, including internal control (module A), provided the Article 31 technical documentation is made available to the public when the product is placed on the market (Article 32(5)).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Applies from 11 December 2027 (Article 71(2)); not yet applicable on 23 December 2026.","evidenceIds":["e11"]},{"text":"For products placed on the market before 11 December 2027 the requirement applies only if they are substantially modified from that date (Article 69(2)).","evidenceIds":["e13"]}],"limitations":["The Annex III list can be amended by delegated act, where necessary with a transitional period of at least 12 months (Article 7(3)), and the Article 7(4) implementing act with the technical descriptions of the categories is not archived; whether a given product falls under class I or II is therefore not decided here. Integrating a component with an Annex III core functionality does not by itself bring the integrating product under these procedures (lk-e8c1a9f3-e31c-46a9-8db7-d31a6f2c0001). Critical products of Annex IV follow Article 32(4).","Source: archived Dutch consolidated text of Regulation (EU) 2024/2847 with corrigenda markers C1 and C2; later amendments, corrigenda, delegated acts and implementing acts are not archived and stay unknown. Research proposition, not an executable compliance rule; no conclusion on Flie itself.","LR5 improvement 2026-12-23: Article 32(2) assigned to class I with its trigger and Article 32(3) to class II, the Article 32(5) open-source derogation and the application and transition dates added. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e11","e14"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 7 with Art. 32 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005

- inputSha256: `62af9c1ec4ed4010c644ea3637b98bf8ce385143049e2ebacfefae18cbff4b8a`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (cited), eu-cyber-resilience-act-2024-2847/p-53a46caedf7d5db92c1c4d9f (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005","kind":"obligation","title":"Cyber Resilience Act Annex I, part II, point 8: available security updates must be distributed without delay, free of charge (unless otherwise agreed with a business user for a tailor-made product) and with advice to users; from 11 December 2027","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: the person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, for payment, through monetisation or free of charge.","evidenceIds":["e4"]},"action":{"text":"Must ensure that available security updates that address identified security issues are distributed without delay and free of charge, accompanied by advisory messages with the relevant information for users, including on any action to be taken.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Security updates are available to address identified security issues.","evidenceIds":["e1","e5"]},{"text":"The manufacturer must meet the vulnerability-handling requirements of Annex I, part II, when placing the product on the market and during the support period (Article 13(8)).","evidenceIds":["e6"]}],"exceptions":[{"text":"Only to \"free of charge\": a manufacturer and a business user may agree otherwise for a tailor-made product with digital elements. The clause stands between \"without delay\" and \"free of charge\"; the duties to distribute without delay and to add advice are not affected.","evidenceIds":["e3","e5"]}],"timing":[{"text":"Without delay (onverwijld) once the updates are available; the text gives no number of days.","evidenceIds":["e1","e5"]},{"text":"Applies from 11 December 2027, the general application date; this requirement is not among the provisions that apply earlier (Article 71(2)).","evidenceIds":["e7","e8"]},{"text":"For products placed on the market before 11 December 2027, the requirements apply only if the product is substantially modified from that date (Article 69(2)).","evidenceIds":["e9"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read.","The length of the support period and the period during which issued updates must remain available (Article 13(8) and (9)) are not restated.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): point 8 was quoted as one continuous passage, the agreement with a business user was limited to \"free of charge\", and the application date and transition were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e7","e8"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003

- inputSha256: `59defe724983870d5ea44a2b3f8eb6eefa4d521fc3036ce3ca52327ecd229e8c`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-70201ad3917d77b3225f5446 (context), eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (cited), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (cited), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (context), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (cited), eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (context), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (cited), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003","kind":"obligation","title":"CRA Article 30: from 11 December 2027 the manufacturer must affix the CE marking for software on the EU declaration of conformity or on the website accompanying the software before placing it on the market","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"Voor producten met digitale elementen in de vorm van software wordt de CE-markering aangebracht hetzij op de in artikel 28 bedoelde EU-conformiteitsverklaring, hetzij op de website die bij het softwareproduct hoort."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"In het laatste geval is het relevante gedeelte van de website eenvoudig en rechtstreeks toegankelijk voor consumenten."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"De CE-markering wordt aangebracht voordat het product met digitale elementen in de handel wordt gebracht."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5fa4fd6b0aa9b82ac95b1ef5","quote":"Wanneer met die conformiteitsbeoordelingsprocedure is aangetoond dat het product met digitale elementen voldoet aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, stellen de fabrikanten de EU-conformiteitsverklaring op overeenkomstig artikel 28 en brengen zij de CE-markering aan overeenkomstig artikel 30."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is van toepassing op op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;"},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;"},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"De CE-markering wordt gevolgd door het identificatienummer van de aangemelde instantie, indien die instantie betrokken is bij de in artikel 32 bedoelde conformiteitsbeoordelingsprocedure op basis van volledige kwaliteitsborging (op basis van module H)."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de fabrikant of de gemachtigde vertegenwoordiger van de fabrikant."},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op producten met digitale elementen waarop de volgende rechtshandelingen van de Unie van toepassing zijn:\na)\nVerordening (EU) 2017/745;\nb)\nVerordening (EU) 2017/746;\nc)\nVerordening (EU) 2019/2144."},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op producten met digitale elementen die zijn gecertificeerd overeenkomstig Verordening (EU) 2018/1139."},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op uitrusting die binnen het toepassingsgebied van Richtlijn 2014/90/EU van het Europees Parlement en de Raad ( 1 ) valt."},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen."},{"id":"e15","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op producten met digitale elementen die uitsluitend voor doeleinden van nationale veiligheid of voor defensiedoeleinden zijn ontwikkeld of gewijzigd, noch op producten die specifiek zijn ontworpen voor de verwerking van gerubriceerde informatie."},{"id":"e16","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door nader te bepalen of een dergelijke beperking of uitsluiting noodzakelijk is, welke producten en regels daarbij betrokken zijn en, voor zover relevant, wat het toepassingsgebied van de beperking is."},{"id":"e17","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e18","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e19","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e20","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer: whoever develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, whether for payment, with monetisation or free of charge (Article 3(13)).","evidenceIds":["e4","e5"]},"action":{"text":"Must affix the CE marking for a product with digital elements in the form of software either on the EU declaration of conformity referred to in Article 28 or on the website accompanying the software product. If the website is used, the relevant section must be easily and directly accessible to consumers.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The software is a product with digital elements that is made available on the market and whose intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network (Article 2(1)).","evidenceIds":["e6"]},{"text":"The software is placed on the market: first made available on the Union market, that is supplied for distribution or use in the course of a commercial activity, whether or not in return for payment.","evidenceIds":["e7","e8"]},{"text":"The conformity assessment procedure has demonstrated that the product and the processes of the manufacturer meet the essential cybersecurity requirements of Annex I, Parts I and II (Article 13(12)).","evidenceIds":["e5"]},{"text":"If a notified body is involved in the conformity assessment procedure based on full quality assurance (module H), its identification number must follow the CE marking. That number is affixed by the body itself or, under its instructions, by the manufacturer or its authorised representative (Article 30(4)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The Regulation does not apply to products with digital elements to which Regulation (EU) 2017/745, 2017/746 or 2019/2144 applies, products certified under Regulation (EU) 2018/1139, equipment within the scope of Directive 2014/90/EU, certain identical spare parts, products developed or modified exclusively for national security or defence purposes, and products specifically designed to process classified information (Article 2(2), (3), (4), (6) and (7)).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"For products covered by other Union rules on the same risks, the Commission may specify by delegated act that application of the Regulation is limited or excluded (Article 2(5)).","evidenceIds":["e16"]}],"timing":[{"text":"Before the product is placed on the market.","evidenceIds":["e3"]},{"text":"The Regulation applies from 11 December 2027 (Article 71(2)). Article 30 is not among the provisions that apply earlier (Article 14 from 11 September 2026; Chapter IV from 11 June 2026).","evidenceIds":["e17","e18"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)). The derogation in Article 69(3) concerns only the Article 14 obligations.","evidenceIds":["e19","e20"]}],"limitations":["Whether a given software product is covered, or who is its manufacturer, is not decided here; that includes Flie.","Article 29 makes the CE marking subject to the general principles in Article 30 of Regulation (EC) No 765/2008. That Regulation is not archived and was not read.","No delegated act under Article 2(5) and no implementing act under Article 30(6) was found in the archive; whether one exists is UNKNOWN.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e17","e18"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 30 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000

- inputSha256: `2251c1a03b3d218152a33d266fd58e739fd0ffedb3e4d34d5a72c73d08c9bba5`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (context), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (cited), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000","kind":"obligation","title":"CRA technical documentation contents","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"De technische documentatie bevat alle relevante gegevens of bijzonderheden over de middelen die de fabrikant gebruikt om ervoor te zorgen dat het product met digitale elementen en de door de fabrikant ingestelde processen aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"De technische documentatie bevat ten minste de in bijlage VII vermelde elementen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Include relevant information on the means used to ensure product and processes meet Annex I essential requirements, with at least Annex VII elements.","evidenceIds":["e1","e2"]},"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e3","e4"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 31 on the technical documentation is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001

- inputSha256: `b40fc824a3420c76a7e56bd44191df0059dee7356fb999da4881941bb5c85139`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-18ce444508f3fcf450a9c098 (context), eu-cyber-resilience-act-2024-2847/p-c2ca313764f4aa2fcbf35864 (cited), eu-cyber-resilience-act-2024-2847/p-25173600543e4876112cfcfc (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001","kind":"threshold","title":"CRA misleading information administrative fine ceiling","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c2ca313764f4aa2fcbf35864","quote":"Voor het verstrekken van onjuiste, onvolledige of misleidende informatie aan aangemelde instanties en markttoezichtautoriteiten in antwoord op een verzoek, worden administratieve geldboeten opgelegd tot 5 000 000 EUR of, als de overtreder een onderneming is, tot 1 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Member State enforcement authority","evidenceIds":["e1"]},"action":{"text":"Incorrect, incomplete or misleading information supplied in response to a request from notified bodies or market surveillance authorities carries a maximum of EUR 5 million or, for undertakings, 1 percent of preceding financial year's worldwide annual turnover, whichever is higher.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, Article 64 exceptions and national enforcement; not a prediction of fines.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 64 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002

- inputSha256: `1c5e347678093d659a60b5ccf9d7c016acded3de35badcd12f120071b3c258f8`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-c2ca313764f4aa2fcbf35864 (context), eu-cyber-resilience-act-2024-2847/p-25173600543e4876112cfcfc (cited), eu-cyber-resilience-act-2024-2847/p-9f6b8f2c9684b025505a16cb (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002","kind":"exception","title":"CRA micro and small manufacturer early warning fine exception","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"fabrikanten die kunnen worden aangemerkt als micro-ondernemingen of kleine ondernemingen met betrekking tot het niet naleven van de in artikel 14, lid 2, punt a), of artikel 14, lid 4, punt a), bedoelde termijn;"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Micro or small manufacturer","evidenceIds":["e1"]},"action":{"text":"Article 64(2)–(9) administrative fines do not apply to noncompliance with the deadlines in Article 14(2)(a) or 14(4)(a); the underlying reporting duties are not removed.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, Article 64 exceptions and national enforcement; not a prediction of fines.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 64(10) is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). The reporting deadlines of Art. 14 themselves start earlier. Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003

- inputSha256: `63eef5447dc9c33e98c561953a8516aa823736db8a901196905395267bde15ef`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (cited), eu-cyber-resilience-act-2024-2847/p-b399a48edea1fba954bcc93e (cited), eu-cyber-resilience-act-2024-2847/p-d9a2c1519d91f97512bc7eb3 (cited), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (context), eu-cyber-resilience-act-2024-2847/p-50de55d9825793d0320e6190 (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003","kind":"deadline","title":"Cyber Resilience Act Article 14(3) to (5): a manufacturer must report a severe incident affecting product security with an early warning within 24 hours, an incident notification within 72 hours and a final report within one month after that notification; applies since 11 September 2026","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"een vroegtijdige waarschuwing over een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"tenzij de relevante informatie reeds is verstrekt, een incidentmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van het incident"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"tenzij de relevante informatie reeds is verstrekt, binnen één maand na de indiening van de incidentmelding uit hoofde van punt b), een eindverslag"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elk ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van dat incident melding via het op grond van artikel 16 opgerichte centrale meldingsplatform."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d9a2c1519d91f97512bc7eb3","quote":"De melding wordt ingediend met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT van de lidstaat waar de fabrikanten hun hoofdvestiging in de Unie hebben, en is tegelijkertijd toegankelijk voor Enisa."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"Voor de toepassing van lid 3 wordt een incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen als ernstig beschouwd wanneer:"},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"het negatieve gevolgen heeft of negatieve gevolgen kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gevoelige of belangrijke gegevens of functies te beschermen, of"},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"het heeft geleid of kan leiden tot de invoering of uitvoering van kwaadwillige code in een product met digitale elementen of in de netwerk- en informatiesystemen van een gebruiker van het product met digitale elementen."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"waarin ten minste wordt vermeld of het incident vermoedelijk door onwettige of kwaadwillige handelingen is veroorzaakt, en waarin, in voorkomend geval, ook de lidstaten worden vermeld op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;"},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over de aard van het incident, een eerste beoordeling van het incident, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;"},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"een gedetailleerde beschrijving van het incident, inclusief de ernst en de gevolgen ervan;"},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"het soort bedreiging of de grondoorzaak die waarschijnlijk tot het incident heeft geleid;"},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"toegepaste en lopende beperkende maatregelen."},{"id":"e15","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e16","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e17","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer: the person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, for payment, through monetisation or free of charge.","evidenceIds":["e4"]},"action":{"text":"Must report every severe incident that affects the security of the product with digital elements and of which it becomes aware, at the same time to the CSIRT designated as coordinator and to ENISA, through the single reporting platform: an early warning, an incident notification and a final report.","evidenceIds":["e5","e1","e2","e3","e6"]},"conditions":[{"text":"The incident is severe (Article 14(5)): (a) it negatively affects, or can negatively affect, the ability of the product to protect the availability, authenticity, integrity or confidentiality of sensitive or important data or functions; or (b) it has led, or can lead, to the introduction or execution of malicious code in the product or in the network and information systems of a user of the product.","evidenceIds":["e7","e8","e9"]},{"text":"The manufacturer has become aware of the incident.","evidenceIds":["e5","e1","e2"]},{"text":"The report is made through the electronic endpoint of the coordinating CSIRT of the Member State where the manufacturer has its main establishment in the Union, and is at the same time accessible to ENISA.","evidenceIds":["e6"]}],"exceptions":[{"text":"The incident notification and the final report are not required where the relevant information has already been provided. This exception is not worded for the early warning.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Early warning: without undue delay and in any event within 24 hours after the manufacturer becomes aware. It states at least whether the incident is suspected of being caused by unlawful or malicious acts and, where applicable, the Member States where the manufacturer knows the product has been made available.","evidenceIds":["e1","e10"]},{"text":"Incident notification: without undue delay and in any event within 72 hours after the manufacturer becomes aware (not after the early warning). It gives available general information on the nature of the incident, an initial assessment, measures taken and measures users can take and, where applicable, how sensitive the manufacturer considers the information.","evidenceIds":["e2","e11"]},{"text":"Final report: within one month after the incident notification was submitted. It contains at least a detailed description of the incident with its severity and impact, the type of threat or root cause that is likely to have triggered it, and applied and ongoing mitigation measures.","evidenceIds":["e3","e12","e13","e14"]},{"text":"Article 14 applies from 11 September 2026, earlier than the general date of 11 December 2027 (Article 71(2)).","evidenceIds":["e15","e16"]},{"text":"The Article 14 duties also apply to all products within the scope of the Regulation that were placed on the market before 11 December 2027 (Article 69(3)).","evidenceIds":["e17"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read.","Separate rules that are not restated: actively exploited vulnerabilities (Article 14(1) and (2)), intermediate reports on request (14(6)), the order for manufacturers without a main establishment in the Union (14(7)), information to users (14(8)), and the limited application to open-source software stewards (Article 24(3)). Whether the reporting platform is in operation was not checked.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the application date, the extension to earlier products, the recipients and channel, the definition of a severe incident, \"without undue delay\" and the required contents were added with quotations. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-11","evidenceIds":["e15"],"note":"Art. 71(2), second subparagraph, of Regulation (EU) 2024/2847 lets Art. 14 apply from 11 September 2026, earlier than the general date of 11 December 2027. The definitions of Art. 3 are read together with Art. 14 from the same day; Art. 71(2) does not name them. Under Art. 69(3) the duty also covers products placed on the market before 11 December 2027. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003

- inputSha256: `120622a93926ddcd9931357137b6b0506bf059e2afdd34cb7536451f2e749603`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003","kind":"obligation","title":"CRA Annex I, Part I, point 2(d): the manufacturer must ensure that the product protects against unauthorised access by appropriate control mechanisms and reports possible unauthorised access","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Wanneer fabrikanten een product met digitale elementen in de handel brengen, zorgen zij ervoor dat dat product is ontworpen, ontwikkeld en geproduceerd overeenkomstig de essentiële cyberbeveiligingsvereisten van deel I van bijlage I."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Met het oog op de naleving van de in lid 1 vastgestelde verplichting beoordelen fabrikanten de cyberbeveiligingsrisico’s die verbonden zijn aan een product met digitale elementen, en houden zij rekening met het resultaat van die beoordeling tijdens de plannings-, ontwerp-, ontwikkelings-, productie-, leverings- en onderhoudsfase van het product met digitale elementen, teneinde de cyberbeveiligingsrisico’s tot een minimum te beperken, incidenten te voorkomen en de gevolgen daarvan tot een minimum te beperken, onder meer met betrekking tot de gezondheid en veiligheid van gebruikers."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer that places a product with digital elements on the market (Article 13(1))","evidenceIds":["e3"]},"action":{"text":"Must ensure that the product was designed, developed and produced so that the product itself (a) protects against unauthorised access by appropriate control mechanisms, including but not limited to authentication, identity or access management systems, and (b) reports possible unauthorised access.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The requirement applies on the basis of the cybersecurity risk assessment under Article 13(2) and where applicable to the product.","evidenceIds":["e1","e4"]}],"timing":[{"text":"When the product is placed on the market (Article 13(1)).","evidenceIds":["e3"]},{"text":"The Regulation applies from 11 December 2027 (Article 71(2)). Article 13 with Annex I is not among the provisions that apply earlier (Article 14 from 11 September 2026; Chapter IV from 11 June 2026).","evidenceIds":["e5","e6"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)). The derogation in Article 69(3) concerns only the Article 14 obligations.","evidenceIds":["e7","e8"]}],"limitations":["The reporting in point 2(d) is a property of the product. It is not the duty of the manufacturer to notify actively exploited vulnerabilities and severe incidents, which Article 14 governs separately with its own triggers and dates.","The text does not say to whom the product must report possible unauthorised access.","The scope and exclusions of Article 2 are not modelled here. Whether a given product is covered, or who is its manufacturer, is not decided; that includes Flie.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e5","e6"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000, lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000, lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000, lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000, lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002, lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-cyber-resilience-act-2024-2847 p-1f6585d7606fee7edb887523 (cited by lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000)

```text
a)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII;
b)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of
c)
indien beschikbaar en van toepassing, een Europese cyberbeveiligingscertificeringsregeling op grond van artikel 27, lid 9, van deze verordening op ten minste zekerheidsniveau “substantieel” op grond van Verordening (EU) 2019/881.
4.
Voor kritieke producten met digitale elementen die zijn opgenomen in bijlage IV, wordt de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aangetoond door middel van een van de volgende procedures:
a)
een Europese cyberbeveiligingscertificeringsregeling overeenkomstig artikel 8, lid 1, of
b)
indien niet aan de voorwaarden van artikel 8, lid 1, is voldaan, een van de in lid 3 van dit artikel bedoelde procedures.
5.
Fabrikanten van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt en die onder de categorieën van bijlage III vallen, kunnen aantonen dat zij aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen door middel van een van de in lid 1 van dit artikel bedoelde procedures, op voorwaarde dat de in artikel 31 bedoelde technische documentatie ter beschikking van het publiek wordt gesteld op het moment dat die producten in de handel worden gebracht.
6.
Bij het vaststellen van de vergoedingen voor conformiteitsbeoordelingsprocedures wordt rekening gehouden met de specifieke belangen en behoeften van micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups, en die vergoedingen worden verlaagd in verhouding tot hun specifieke belangen en behoeften.
```

### eu-cyber-resilience-act-2024-2847 p-894343d0dc40025a9fbd70dc (cited by lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000)

```text
Artikel 33
Steunmaatregelen voor micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups
1.
De lidstaten ondernemen, waar passend, de volgende acties die zijn afgestemd op de behoeften van micro-ondernemingen en kleine ondernemingen:
a)
specifieke bewustmakings- en opleidingsactiviteiten over de toepassing van deze verordening organiseren;
b)
een specifiek kanaal opzetten voor communicatie met micro-ondernemingen en kleine ondernemingen en, voor zover passend, lokale overheden om advies te verstrekken en vragen over de uitvoering van deze verordening te beantwoorden;
c)
ondersteunen van test- en conformiteitsbeoordelingsactiviteiten, voor zover relevant onder meer met de steun van het Europees kenniscentrum voor cyberbeveiliging.
2.
De lidstaten kunnen, indien passend, testomgevingen voor regelgeving inzake cyberweerbaarheid opzetten. Dergelijke testomgevingen voor regelgeving voorzien in gecontroleerde testomgevingen voor innovatieve producten met digitale elementen om de ontwikkeling, het ontwerp, de validering en het testen ervan te vergemakkelijken met het oog op de naleving van deze verordening gedurende een beperkte periode voordat zij in de handel worden gebracht. De Commissie en, voor zover passend, Enisa kunnen technische ondersteuning, advies en instrumenten verlenen voor de oprichting en werking van testomgevingen voor regelgeving. De testomgevingen voor regelgeving worden opgezet onder direct toezicht en met directe begeleiding en ondersteuning van de markttoezichtautoriteiten. De lidstaten stellen de Commissie en de andere markttoezichtautoriteiten via de ADCO in kennis van de oprichting van een testomgeving voor regelgeving. De testomgevingen voor regelgeving laten de toezichthoudende en corrigerende bevoegdheden van de bevoegde autoriteiten onverlet. De lidstaten zorgen voor open, eerlijke en transparante toegang tot testomgevingen voor regelgeving, en vergemakkelijken met name de toegang voor micro-ondernemingen en kleine ondernemingen, met inbegrip van start-ups.
3.
Overeenkomstig artikel 26 verstrekt de Commissie richtsnoeren voor micro-ondernemingen en kleine en middelgrote ondernemingen met betrekking tot de uitvoering van deze verordening.
4.
De Commissie maakt de beschikbare financiële steun in het regelgevingskader van bestaande programma’s van de Unie bekend, met name om de financiële lasten voor micro-ondernemingen en kleine ondernemingen te verlichten.
5.
Micro-ondernemingen en kleine ondernemingen kunnen alle elementen van de in bijlage VII gespecificeerde technische documentatie in vereenvoudigde vorm verstrekken. Daartoe specificeert de Commissie door middel van uitvoeringshandelingen het vereenvoudigde formulier voor technische documentatie dat gericht is op de behoeften van micro-ondernemingen en kleine ondernemingen, met inbegrip van de wijze waarop de in bijlage VII vermelde elementen moeten worden verstrekt. Wanneer een micro-onderneming of kleine onderneming ervoor kiest de in bijlage VII vermelde informatie op vereenvoudigde wijze te verstrekken, gebruikt zij het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden dat formulier ten behoeve van de conformiteitsbeoordeling.
Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-28aae49905f03ac97925a8b2 (context by lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000)

```text
Artikel 34
Overeenkomsten inzake wederzijdse erkenning
Rekening houdend met het niveau van technische ontwikkeling en de aanpak van de conformiteitsbeoordeling van een derde land, kan de Unie overeenkomstig artikel 218 VWEU overeenkomsten inzake wederzijdse erkenning met derde landen sluiten om de internationale handel te bevorderen en te vergemakkelijken.
HOOFDSTUK IV
AANMELDING VAN CONFORMITEITSBEOORDELINGSINSTANTIES
```

### eu-cyber-resilience-act-2024-2847 p-f35a479a4a1a4154b9473965 (cited by lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000)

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

### eu-cyber-resilience-act-2024-2847 p-18602c49d135914bb55807d3 (cited by lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000)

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

### eu-cyber-resilience-act-2024-2847 p-d58d4c99c8b96a7c326aac81 (cited by lk-a9e3b71c-e16a-4db8-9ac3-d0a3b7c10002, lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000, lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000)

```text
Artikel 32
Conformiteitsbeoordelingsprocedures voor producten met digitale elementen
1.
De fabrikant voert een conformiteitsbeoordeling uit van het product met digitale elementen en van de processen die de fabrikant heeft ingesteld, om te bepalen of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan. De fabrikant toont de conformiteit met de essentiële cyberbeveiligingsvereisten aan de hand van een van de volgende procedures aan:
a)
de procedure voor interne controle (op basis van module A) zoals beschreven in bijlage VIII;
b)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII;
c)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of
d)
indien beschikbaar en van toepassing, een Europese cyberbeveiligingscertificeringsregeling op grond van artikel 27, lid 9.
2.
Wanneer de fabrikant bij de beoordeling van de conformiteit van een belangrijk product met digitale elementen dat valt onder klasse I zoals vastgesteld in bijlage III en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I, geen geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen op ten minste zekerheidsniveau “substantieel” als bedoeld in artikel 27 heeft toegepast of slechts gedeeltelijk heeft toegepast, of indien dergelijke geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen niet bestaan, worden het betrokken product met digitale elementen en de door de fabrikant ingestelde processen met betrekking tot die essentiële cyberbeveiligingsvereisten aan een van de volgende procedures onderworpen:
a)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII, of
b)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII.
3.
Indien het product een belangrijk product met digitale elementen is dat valt onder klasse II zoals beschreven in bijlage III, toont de fabrikant de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aan door middel van een van de volgende procedures:
```

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (cited by lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 13
Verplichtingen van fabrikanten
1.
Wanneer fabrikanten een product met digitale elementen in de handel brengen, zorgen zij ervoor dat dat product is ontworpen, ontwikkeld en geproduceerd overeenkomstig de essentiële cyberbeveiligingsvereisten van deel I van bijlage I.
2.
Met het oog op de naleving van de in lid 1 vastgestelde verplichting beoordelen fabrikanten de cyberbeveiligingsrisico’s die verbonden zijn aan een product met digitale elementen, en houden zij rekening met het resultaat van die beoordeling tijdens de plannings-, ontwerp-, ontwikkelings-, productie-, leverings- en onderhoudsfase van het product met digitale elementen, teneinde de cyberbeveiligingsrisico’s tot een minimum te beperken, incidenten te voorkomen en de gevolgen daarvan tot een minimum te beperken, onder meer met betrekking tot de gezondheid en veiligheid van gebruikers.
3.
De beoordeling van de cyberbeveiligingsrisico’s wordt gedocumenteerd en zo nodig bijgewerkt tijdens een overeenkomstig lid 8 van dit artikel vast te stellen ondersteuningsperiode. Die beoordeling van de cyberbeveiligingsrisico’s omvat ten minste een analyse van cyberbeveiligingsrisico’s op basis van het beoogde doel en het redelijkerwijs voorzienbaar gebruik, alsook de voorwaarden van het gebruik, van het product met digitale elementen, zoals de operationele omgeving of de te beschermen activa, waarbij rekening wordt gehouden met de verwachte gebruiksduur van het product. In de beoordeling van de cyberbeveiligingsrisico’s wordt vermeld of, en zo ja op welke wijze, de beveiligingsvereisten van deel I, punt 2, van bijlage I, van toepassing zijn op het desbetreffende product met digitale elementen en op welke wijze die vereisten worden uitgevoerd op basis van de beoordeling van de cyberbeveiligingsrisico’s. Daarin wordt ook aangegeven hoe de fabrikant deel I, punt 1, van bijlage I, en de in deel II van bijlage I, vastgestelde vereisten inzake de respons op kwetsbaarheden toepast.
4.
Wanneer de fabrikant een product met digitale elementen in de handel brengt, neemt hij een beoordeling van de in lid 3 van dit artikel bedoelde cyberbeveiligingsrisico’s op in de technische documentatie als vereist op grond van artikel 31 en bijlage VII. Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen, kan de beoordeling v
[... 457 characters]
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

### eu-cyber-resilience-act-2024-2847 p-5fa4fd6b0aa9b82ac95b1ef5 (cited by lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-cyber-resilience-act-2024-2847 p-cae60e611a5cfc2f0bb48843 (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Fabrikanten vermelden de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant en het postadres, het e-mailadres of andere digitale contactgegevens, alsook, in voorkomend geval, de website waarop contact met de fabrikant kan worden opgenomen, op het product met digitale elementen, op de verpakking ervan of in een bij het product met digitale elementen gevoegd document. Die informatie wordt ook opgenomen in de in bijlage II vermelde informatie en instructies voor de gebruiker. De contactgegevens worden gesteld in een taal die de gebruikers en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
17.
Voor de toepassing van deze verordening wijzen fabrikanten een centraal contactpunt aan om gebruikers in staat te stellen rechtstreeks en snel met hen te communiceren, onder meer om de melding van kwetsbaarheden van het product met digitale elementen te vergemakkelijken.
Fabrikanten zorgen ervoor dat het centraal contactpunt gemakkelijk te identificeren is voor de gebruikers. Zij nemen het centrale contactpunt ook op in de in bijlage II vermelde informatie en instructies voor de gebruiker.
Het centrale contactpunt biedt gebruikers de mogelijkheid om de communicatiemiddelen van hun voorkeur te kiezen en beperkt die middelen niet tot geautomatiseerde hulpmiddelen.
18.
Fabrikanten zorgen ervoor dat producten met digitale elementen vergezeld gaan van de in bijlage II vermelde informatie en instructies voor de gebruiker, op papier of in elektronische vorm. Die informatie en instructies worden verstrekt in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen. Zij zijn duidelijk, begrijpelijk en leesbaar. Zij maken de veilige installatie, de veilige werking en het veilig gebruik van producten met digitale elementen mogelijk. Fabrikanten houden de in bijlage II vermelde informatie en instructies voor de gebruiker gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de gebruikers en de markttoezichtautoriteiten. Wanneer die informatie en instructies online worden verstrekt, zorgen de fabrikanten ervoor dat ze toegankelijk, gebruiksvriendelijk en online beschikbaar zijn gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is.
19.
Fabrikanten zorgen ervoor dat de einddatum van de in lid 8 bedoelde ondersteuningsperiode, met inbegrip van ten minste de maand en het jaar, op het moment van aankoop op gemakkelijk toegankelijke wijze duidelijk en begrijpelijk wordt gespecificeerd en, in voorkomend geval, op het product met digitale elementen, op de verpakking ervan of met digitale middelen.
Indien dat in verband met de aard van het product met digitale elementen technisch haalbaar is, stellen fabrikanten gebruikers door de weergave van een notificatie ervan op de hoogte dat hun product met digitale elementen het einde van de ondersteuningsperiode heeft bereikt.
20.
Fabrikanten verstrekken een kopie van de EU-conformiteitsverklaring of een vereenvoudigde EU-conformiteitsverklaring bij het product met digitale elementen. Wanneer een vereenvoudigde EU-conformiteitsverklaring wordt verstrekt, bevat die het juiste internetadres waarop de volledige EU-conformiteitsverklaring kan worden geraadpleegd.
21.
Vanaf het in de handel brengen en gedurende de ondersteuningsperiode nemen fabrikanten die weten of die redenen hebben om aan te nemen dat het product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I, onmiddellijk de nodige corrigerende maatregelen om dat product met digitale elementen of de processen van de fabrikant in overeenstemming te brengen, of om het product zo nodig uit de handel te nemen of terug te roepen.
22.
Fabrikanten verstrekken op een met redenen omkleed verzoek van een markttoezichtautoriteit aan die autoriteit, in een taal die die autoriteit gemakkelijk kan begrijpen, alle informatie en documentatie, schriftelijk of in elektronische vorm, die nodig is om de conformiteit van het product met digitale elementen en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I aan te tonen. Fabrikanten verlenen op verzoek van die autoriteit medewerking aan alle maatregelen die zijn genomen om de cyberbeveiligingsrisico’s van het product met digitale elementen dat zij in de handel hebben gebracht, weg te nemen.
23.
Een fabrikant die zijn activiteiten stopzet en daardoor niet in staat is aan deze verordening te voldoen, stelt de betrokken markttoezichtautoriteiten, voordat de stopzetting van de activiteiten van kracht wordt, alsook, met alle beschikbare middelen en voor zover mogelijk, de gebruikers van de betrokken producten met digitale elementen die in de handel zijn gebracht, in kennis van de aanstaande stopzetting van de activiteiten.
24.
De Commissie kan door middel van uitvoeringshandelingen, rekening houdend met Europese of internationale normen en beste praktijken, het formaat en de elementen van de in deel II, punt 1, van bijlage I bedoelde softwarestuklijst specificeren. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-025f9c0332917d7a8d92208c (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
25.
Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen. Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken. Op basis van die informatie kunnen de markttoezichtautoriteiten aan de ADCO geanonimiseerde en geaggregeerde informatie over softwareafhankelijkheden verstrekken. De ADCO dient een verslag over de resultaten van de afhankelijkheidsbeoordeling in bij de op grond van artikel 14 van Richtlijn (EU) 2022/2555 opgerichte samenwerkingsgroep.
```

### eu-cyber-resilience-act-2024-2847 p-033a198a79f41609190697cb (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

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

### eu-cyber-resilience-act-2024-2847 p-932661a36c657c87d0cd444c (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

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

### eu-cyber-resilience-act-2024-2847 p-6a6c54b62d07b449f266d09c (context by lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000)

```text
Artikel 6
Vereisten voor producten met digitale elementen
Producten met digitale elementen worden alleen op de markt aangeboden indien:
a)
zij voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I, mits zij op passende wijze worden geïnstalleerd, onderhouden, gebruikt voor hun beoogde doel of in redelijkerwijs voorzienbare omstandigheden en, indien van toepassing, mits de nodige beveiligingsupdates zijn geïnstalleerd, en
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I.
```

### eu-cyber-resilience-act-2024-2847 p-53564e55618acf4aa73ab60f (cited by lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000)

```text
Artikel 7
Belangrijke producten met digitale elementen
1.
Producten met digitale elementen met de belangrijkste functionaliteit van een categorie als vermeld in bijlage III worden geacht belangrijke producten met digitale elementen te zijn en worden onderworpen aan de in artikel 32, leden 2 en 3, bedoelde conformiteitsbeoordelingsprocedures. De integratie van een product met digitale elementen met de belangrijkste functionaliteit van een categorie als vermeld in bijlage III betekent op zich niet dat het product waarin het wordt geïntegreerd, wordt onderworpen aan de in artikel 32, leden 2 en 3, bedoelde conformiteitsbeoordelingsprocedures.
2.
De in lid 1 van dit artikel bedoelde categorieën producten met digitale elementen, onderverdeeld in de klassen I en II als vermeld in bijlage III, voldoen aan ten minste een van de volgende criteria:
a)
het product met digitale elementen vervult voornamelijk functies die van kritiek belang zijn voor de cyberbeveiliging van andere producten, netwerken of diensten, waaronder het beveiligen van authenticatie en toegang, het voorkomen en opsporen van binnendringing, endpointbeveiliging of netwerkbeveiliging;
b)
het product met digitale elementen vervult een functie die een aanzienlijk risico op nadelige effecten inhoudt wat betreft de intensiteit ervan en het vermogen ervan om een groot aantal andere producten of de gezondheid, beveiliging of veiligheid van gebruikers ervan te verstoren, te controleren of te beschadigen door directe manipulatie, zoals een centrale systeemfunctie, waaronder netwerkbeheer, configuratiecontrole, virtualisering of verwerking van persoonsgegevens.
3.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om bijlage III te wijzigen door in de lijst een nieuwe categorie op te nemen binnen elke klasse van de categorieën producten met digitale elementen en de definitie daarvan te specificeren, een categorie producten van de ene naar de andere klasse over te hevelen of een bestaande categorie van die lijst te schrappen. Bij de beoordeling van de noodzaak om de lijst in bijlage III te wijzigen, houdt de Commissie rekening met de cyberbeveiligingsgerelateerde functionaliteiten of de functie en het niveau van het cyberbeveiligingsrisico dat de producten met digitale elementen inhouden overeenkomstig de in lid 2 van dit artikel bedoelde criteria.
De in de eerste alinea van dit lid bedoelde gedelegeerde handelingen voorzien zo nodig in een minimale overgangsperiode van twaalf maanden, met name wanneer een nieuwe categorie belangrijke producten met digitale elementen wordt toegevoegd aan klasse I of II of wordt overgeheveld van klasse I naar klasse II als vermeld in bijlage III, voordat de desbetreffende conformiteitsbeoordelingsprocedures als bedoeld in artikel 32, leden 2 en 3, van toepassing worden, tenzij een kortere overgangsperiode om dwingende redenen van urgentie gerechtvaardigd is.
4.
Uiterlijk op 11 december 2025 stelt de Commissie een uitvoeringshandeling vast met de technische beschrijving van de categorieën producten met digitale elementen van de klassen I en II als vermeld in bijlage III en de technische beschrijving van de categorieën producten met digitale elementen als vermeld in bijlage IV. Die uitvoeringshandeling wordt volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-2dc03ba5e5ffec6f81844187 (context by lk-b7d3e2a1-e31c-46a9-8db7-d31a6f2c0000)

```text
Artikel 8
Kritieke producten met digitale elementen
1.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen ter aanvulling van deze verordening vast te stellen om te bepalen voor welke producten met digitale elementen met de belangrijkste functionaliteit van een productcategorie die is vermeld in bijlage IV bij deze verordening een Europees cyberbeveiligingscertificaat op ten minste het zekerheidsniveau “substantieel” in het kader van een op grond van Verordening (EU) 2019/881 vastgestelde Europese cyberbeveiligingscertificeringsregeling moet worden verkregen om de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I bij deze verordening of delen daarvan aan te tonen, mits er op grond van Verordening (EU) 2019/881 een Europese cyberbeveiligingscertificeringsregeling voor die categorieën producten met digitale elementen is vastgesteld en beschikbaar is voor de fabrikanten. In die gedelegeerde handelingen wordt het vereiste zekerheidsniveau gespecificeerd, dat in verhouding staat tot het niveau van het cyberbeveiligingsrisico dat aan de producten met digitale elementen verbonden is en rekening houdt met het beoogde doel ervan, met inbegrip van de kritieke afhankelijkheid van in artikel 3, lid 1, van Richtlijn (EU) 2022/2555 bedoelde essentiële entiteiten ten aanzien van dergelijke producten.
Alvorens dergelijke gedelegeerde handelingen vast te stellen, verricht de Commissie een beoordeling van het potentiële markteffect van de beoogde maatregelen en raadpleegt zij relevante belanghebbenden, waaronder de uit hoofde van Verordening (EU) 2019/881 opgerichte Europese Groep voor cyberbeveiligingscertificering. Bij de beoordeling wordt rekening gehouden met de mate waarin de lidstaten gereed zijn en over de capaciteit beschikken om de desbetreffende Europese cyberbeveiligingscertificeringsregeling toe te passen. Indien er geen gedelegeerde handelingen als bedoeld in de eerste alinea van dit lid zijn vastgesteld, worden producten met digitale elementen met de belangrijkste functionaliteit van een productcategorie als vermeld in bijlage IV onderworpen aan de in artikel 32, lid 3, bedoelde conformiteitsbeoordelingsprocedures.
De in de eerste alinea bedoelde gedelegeerde handelingen voorzien in een minimale overgangsperiode van zes maanden, tenzij een kortere overgangsperiode om dwingende redenen van urgentie gerechtvaardigd is.
2.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om bijlage IV te wijzigen door categorieën producten met digitale elementen toe te voegen of te schrappen. Bij het bepalen van dergelijke categorieën kritieke producten met digitale elementen en het vereiste zekerheidsniveau, overeenkomstig lid 1 van dit artikel, houdt de Commissie rekening met de in artikel 7, lid 2, bedoelde criteria en zorgt ze ervoor dat de categorieën producten met digitale elementen ten minste aan een van de volgende criteria voldoen:
a)
er is een kritieke afhankelijkheid van in artikel 3, lid 1, van Richtlijn (EU) 2022/2555 bedoelde essentiële entiteiten ten aanzien van de categorie producten met digitale elementen;
b)
incidenten en uitgebuite kwetsbaarheden met betrekking tot de categorie producten met digitale elementen zouden tot ernstige verstoringen van kritieke toeleveringsketens in de hele interne markt kunnen leiden.
Alvorens dergelijke gedelegeerde handelingen vast te stellen, verricht de Commissie een beoordeling van het type als bedoeld in lid 1.
De in de eerste alinea bedoelde gedelegeerde handelingen voorzien in een minimale overgangsperiode van zes maanden, tenzij een kortere overgangsperiode om dwingende redenen van urgentie gerechtvaardigd is.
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

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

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

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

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

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003, lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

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

### eu-cyber-resilience-act-2024-2847 p-70201ad3917d77b3225f5446 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 29
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-cyber-resilience-act-2024-2847 p-aee8b647a6157ac6d41e562c (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 1
Onderwerp
Bij deze verordening worden vastgesteld:
a)
regels voor het op de markt aanbieden van producten met digitale elementen om de cyberbeveiliging van dergelijke producten te waarborgen;
b)
essentiële cyberbeveiligingsvereisten voor het ontwerp, de ontwikkeling en de productie van producten met digitale elementen, en verplichtingen voor marktdeelnemers met betrekking tot die producten, op het gebied van cyberbeveiliging;
c)
essentiële cyberbeveiligingsvereisten voor de procedures inzake de respons op kwetsbaarheden die fabrikanten hebben ingesteld om de cyberbeveiliging van producten met digitale elementen te waarborgen gedurende de tijd dat de producten naar verwachting in gebruik zullen zijn, en verplichtingen voor marktdeelnemers met betrekking tot die procedures;
d)
voorschriften inzake markttoezicht, met inbegrip van monitoring, en handhaving van de in dit artikel bedoelde regels en vereisten.
```

### eu-cyber-resilience-act-2024-2847 p-dcd18c1a05c3cdc7011bbb5b (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat.
2.
Deze verordening is niet van toepassing op producten met digitale elementen waarop de volgende rechtshandelingen van de Unie van toepassing zijn:
a)
Verordening (EU) 2017/745;
b)
Verordening (EU) 2017/746;
c)
Verordening (EU) 2019/2144.
3.
Deze verordening is niet van toepassing op producten met digitale elementen die zijn gecertificeerd overeenkomstig Verordening (EU) 2018/1139.
4.
Deze verordening is niet van toepassing op uitrusting die binnen het toepassingsgebied van Richtlijn 2014/90/EU van het Europees Parlement en de Raad ( 1 ) valt.
5.
De toepassing van deze verordening op producten met digitale elementen die vallen onder andere voorschriften van de Unie tot vaststelling van vereisten die betrekking hebben op alle of een deel van de risico’s die door de essentiële cyberbeveiligingsvereisten van bijlage I worden bestreken, kan worden beperkt of uitgesloten indien:
a)
een dergelijke beperking of uitsluiting strookt met het algemene regelgevingskader dat op die producten van toepassing is, en
```

### eu-cyber-resilience-act-2024-2847 p-06e14e157108e240e7387bd8 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
b)
de sectorale voorschriften hetzelfde of een hoger beschermingsniveau bieden als deze verordening.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door nader te bepalen of een dergelijke beperking of uitsluiting noodzakelijk is, welke producten en regels daarbij betrokken zijn en, voor zover relevant, wat het toepassingsgebied van de beperking is.
6.
Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen.
7.
Deze verordening is niet van toepassing op producten met digitale elementen die uitsluitend voor doeleinden van nationale veiligheid of voor defensiedoeleinden zijn ontwikkeld of gewijzigd, noch op producten die specifiek zijn ontworpen voor de verwerking van gerubriceerde informatie.
8.
De in deze verordening vastgelegde verplichtingen omvatten niet de verstrekking van informatie waarvan de bekendmaking strijdig zou zijn met de wezenlijke belangen van de lidstaten inzake nationale veiligheid, openbare veiligheid of defensie.
```

### eu-cyber-resilience-act-2024-2847 p-d5b0479adce21af9418bb085 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
“aangemelde instantie”: een conformiteitsbeoordelingsinstantie die overeenkomstig artikel 43 en andere relevante harmonisatiewetgeving van de Unie is aangewezen;
30)
“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;
31)
“CE-markering”: een markering waarmee een fabrikant aangeeft dat een product met digitale elementen en de door de fabrikant ingestelde processen in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I en andere toepasselijke harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
32)
“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;
33)
“markttoezichtautoriteit”: een markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
34)
“internationale norm”: een internationale norm zoals gedefinieerd in artikel 2, punt 1, a), van Verordening (EU) nr. 1025/2012;
35)
“Europese norm”: een Europese norm zoals gedefinieerd in artikel 2, punt 1, b), van Verordening (EU) nr. 1025/2012;
36)
“geharmoniseerde norm”: een geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
37)
“cyberbeveiligingsrisico”: de mogelijkheid van verlies of verstoring als gevolg van een incident; dat wordt uitgedrukt als een combinatie van de omvang van een dergelijk verlies of een dergelijke verstoring en de waarschijnlijkheid dat het incident zich voordoet;
38)
“significant cyberbeveiligingsrisico”: een cyberbeveiligingsrisico waarvan op basis van de technische kenmerken kan worden aangenomen dat het zeer waarschijnlijk is dat zich een incident voordoet met ernstige negatieve gevolgen, onder meer door aanzienlijke materiële of immateriële verliezen of verstoringen te veroorzaken;
39)
```

### eu-cyber-resilience-act-2024-2847 p-18ce444508f3fcf450a9c098 (context by lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001)

```text
Artikel 63
Vertrouwelijkheid
1.
Alle partijen die betrokken zijn bij de toepassing van deze verordening, eerbiedigen de vertrouwelijke aard van informatie en gegevens die zij hebben verkregen tijdens het uitvoeren van hun taken en activiteiten met het oog op de bescherming van:
a)
intellectuele-eigendomsrechten, en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen van een natuurlijke of rechtspersoon, met inbegrip van broncode, uitgezonderd de in artikel 5 van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad ( 2 ) genoemde gevallen;
b)
de doeltreffende uitvoering van deze verordening, met name ten behoeve van de uitvoering van inspecties, onderzoeken of audits;
c)
openbare en nationale veiligheidsbelangen;
d)
de integriteit van strafrechtelijke of bestuursrechtelijke procedures.
2.
Onverminderd lid 1 wordt informatie die op vertrouwelijke basis tussen de markttoezichtautoriteiten onderling en tussen de markttoezichtautoriteiten en de Commissie wordt uitgewisseld, niet openbaar gemaakt zonder voorafgaande toestemming van de markttoezichtautoriteit van oorsprong.
3.
De leden 1 en 2 doen geen afbreuk aan de rechten en verplichtingen van de Commissie, de lidstaten en de aangemelde instanties met betrekking tot de uitwisseling van informatie en de verspreiding van waarschuwingen, alsook aan de verplichtingen van de betrokken personen om in het kader van het strafrecht van de lidstaten informatie te verstrekken.
4.
De Commissie en de lidstaten kunnen indien nodig gevoelige informatie uitwisselen met relevante autoriteiten van derde landen waarmee zij bilaterale of multilaterale geheimhoudingsovereenkomsten hebben gesloten die een passend beschermingsniveau waarborgen.
```

### eu-cyber-resilience-act-2024-2847 p-c2ca313764f4aa2fcbf35864 (cited by lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002)

```text
Artikel 64
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op inbreuken op deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die sancties worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie onverwijld van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
2.
Niet-naleving van de essentiële cyberbeveiligingsvereisten van bijlage I en de in de artikelen 13 en 14 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 15 000 000 EUR of, als de overtreder een onderneming is, tot 2,5 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
3.
Niet-naleving van de in de artikelen 18 tot en met 23, artikel 28, artikel 30, leden 1 tot en met 4, artikel 31, leden 1 tot en met 4, artikel 32, leden 1, 2 en 3, artikel 33, lid 5, en de artikelen 39, 41, 47, 49 en 53 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 10 000 000 EUR of, als de overtreder een onderneming is, tot 2 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
4.
Voor het verstrekken van onjuiste, onvolledige of misleidende informatie aan aangemelde instanties en markttoezichtautoriteiten in antwoord op een verzoek, worden administratieve geldboeten opgelegd tot 5 000 000 EUR of, als de overtreder een onderneming is, tot 1 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
5.
Bij het bepalen van het bedrag van de administratieve geldboete per geval worden alle relevante omstandigheden van de specifieke situatie in aanmerking genomen en wordt terdege rekening gehouden met het volgende:
a)
de aard, ernst en duur van de inbreuk en de gevolgen ervan;
b)
of administratieve geldboeten reeds door dezelfde of andere markttoezichtautoriteiten voor een soortgelijke inbreuk op dezelfde marktdeelnemer zijn toegepast;
c)
de omvang, met name met betrekking tot micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups, en het marktaandeel van de marktdeelnemer die de inbreuk pleegt.
6.
Markttoezichtautoriteiten die administratieve geldboeten toepassen, delen de toepassing daarvan mee aan de markttoezichtautoriteiten van andere lidstaten via het in artikel 34 van Verordening (EU) 2019/1020 bedoelde informatie- en communicatiesysteem.
```

### eu-cyber-resilience-act-2024-2847 p-25173600543e4876112cfcfc (cited by lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002)

```text
7.
Elke lidstaat stelt regels vast betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen.
8.
Afhankelijk van het rechtsstelsel van de lidstaten kunnen de regels voor administratieve geldboeten zodanig worden toegepast dat de boeten worden opgelegd door bevoegde nationale rechtbanken of andere instanties overeenkomstig de bevoegdheden die op nationaal niveau in die lidstaten zijn vastgesteld. De toepassing van zulke regels in die lidstaten heeft een gelijkwaardig effect.
9.
Naargelang van de omstandigheden van elk afzonderlijk geval kunnen administratieve geldboeten worden opgelegd naast eventuele andere corrigerende of beperkende maatregelen die de markttoezichtautoriteiten voor dezelfde inbreuk toepassen.
10.
►C1 In afwijking van de leden 2 tot en met 9 zijn de in die leden bedoelde administratieve geldboeten niet van toepassing op: ◄
a)
fabrikanten die kunnen worden aangemerkt als micro-ondernemingen of kleine ondernemingen met betrekking tot het niet naleven van de in artikel 14, lid 2, punt a), of artikel 14, lid 4, punt a), bedoelde termijn;
b)
inbreuken op deze verordening door opensourcesoftwarestewards.
```

### eu-cyber-resilience-act-2024-2847 p-9f6b8f2c9684b025505a16cb (context by lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002)

```text
Artikel 65
Representatieve vorderingen
Richtlijn (EU) 2020/1828 is van toepassing op de representatieve vorderingen die worden ingesteld tegen marktdeelnemers wegens inbreuken op bepalingen van deze verordening die de collectieve belangen van consumenten schaden of kunnen schaden.
HOOFDSTUK VIII
OVERGANGS- EN SLOTBEPALINGEN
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

### eu-cyber-resilience-act-2024-2847 p-50de55d9825793d0320e6190 (context by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
De Commissie kan door middel van uitvoeringshandelingen het formaat en de procedures van de in dit artikel en in de artikelen 15 en 16 bedoelde meldingen nader specificeren. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld. De Commissie werkt samen met het CSIRT-netwerk en Enisa bij het opstellen van die ontwerpuitvoeringshandelingen.
```

