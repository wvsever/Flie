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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000

- inputSha256: `c85bec26e71542d18b3154d57a6eafdc39d6ac1f1b414e3d7be05fccae205939`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-1f6585d7606fee7edb887523 (context), eu-cyber-resilience-act-2024-2847/p-894343d0dc40025a9fbd70dc (cited), eu-cyber-resilience-act-2024-2847/p-28aae49905f03ac97925a8b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000","kind":"exception","title":"CRA simplified technical documentation for micro and small enterprises","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-894343d0dc40025a9fbd70dc","quote":"Micro-ondernemingen en kleine ondernemingen kunnen alle elementen van de in bijlage VII gespecificeerde technische documentatie in vereenvoudigde vorm verstrekken."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-894343d0dc40025a9fbd70dc","quote":"Wanneer een micro-onderneming of kleine onderneming ervoor kiest de in bijlage VII vermelde informatie op vereenvoudigde wijze te verstrekken, gebruikt zij het in dit lid bedoelde formulier."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-894343d0dc40025a9fbd70dc","quote":"Aangemelde instanties aanvaarden dat formulier ten behoeve van de conformiteitsbeoordeling."}],"actor":{"text":"Micro or small enterprise","evidenceIds":["e1","e2","e3"]},"action":{"text":"May provide all Annex VII technical documentation elements in simplified form using Commission-prescribed form if this option is chosen; notified bodies accept the form for conformity assessment.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check actual implementing act and enterprise classification; does not waive substantive requirements.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002

- inputSha256: `a660e089cafa7bcfa3483771bab59fb4196466763252e59c94d322436f50456d`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002","kind":"obligation","title":"Manufacturer cyber risk assessment","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Met het oog op de naleving van de in lid 1 vastgestelde verplichting beoordelen fabrikanten de cyberbeveiligingsrisico’s die verbonden zijn aan een product met digitale elementen, en houden zij rekening met het resultaat van die beoordeling tijdens de plannings-, ontwerp-, ontwikkelings-, productie-, leverings- en onderhoudsfase van het product met digitale elementen"}],"actor":{"text":"Manufacturer of product with digital elements","evidenceIds":["e1"]},"action":{"text":"Assess cybersecurity risks and account for results throughout the product lifecycle.","evidenceIds":["e1"]},"limitations":["Check Article 2 scope, commercial activity/open-source exclusions and Article 71 application dates; no determination of Flie applicability. https://eur-lex.europa.eu/eli/reg/2024/2847/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004

- inputSha256: `3666eb78f68a70c812c922702ebb1a54b4b9d974c79b538b3df57d4a6b7b740a`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (context), eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (cited), eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004","kind":"definition","title":"CRA software dependency assessment SBOM request","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-025f9c0332917d7a8d92208c","quote":"Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken."}],"actor":{"text":"Market surveillance authority","evidenceIds":["e1"]},"action":{"text":"May request relevant software bills of materials from manufacturers of specified digital product categories for ADCO EU-wide dependency assessment.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable delegated acts and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000

- inputSha256: `965f4cede71ecd5c1e62e1cf9afe6304684549cd7c8ff867ff52abcc1956cc0b`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (context), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (cited), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000","kind":"obligation","title":"CRA technical documentation contents","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"De technische documentatie bevat alle relevante gegevens of bijzonderheden over de middelen die de fabrikant gebruikt om ervoor te zorgen dat het product met digitale elementen en de door de fabrikant ingestelde processen aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"De technische documentatie bevat ten minste de in bijlage VII vermelde elementen."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Include relevant information on the means used to ensure product and processes meet Annex I essential requirements, with at least Annex VII elements.","evidenceIds":["e1","e2"]},"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003

- inputSha256: `b63d1d4fbb32c7376148fa67fd850c7be68c162f02e990a1d48adb06d99125d1`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003","kind":"obligation","title":"CRA unauthorised access protection","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;"}],"actor":{"text":"Manufacturer of covered digital product","evidenceIds":["e1","e2"]},"action":{"text":"Protect against unauthorised access using appropriate controls, including authentication, identity or access management systems, and report any unauthorised access.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Based on Article 13(2) risk assessment and where applicable.","evidenceIds":["e1","e2"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions. Annex I Part I point 2 requirements depend on Article 13(2) risk assessment and applicability.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001

- inputSha256: `c98b82d44262d85d44c99a43d9bd5e0788f8e4f310c6b0db74b125b0fc5b7376`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (context), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (cited), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001","kind":"obligation","title":"CRA technical documentation preparation and updating","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"De technische documentatie wordt opgesteld voordat het product met digitale elementen in de handel wordt gebracht en wordt indien passend voortdurend bijgewerkt, in ieder geval tijdens de ondersteuningsperiode."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Prepare technical documentation before placing product on market and update where appropriate, in any event during support period.","evidenceIds":["e1"]},"timing":[{"text":"Before placing on market and during support period.","evidenceIds":["e1"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003

- inputSha256: `94a29c2e5dea38d762801951d0991301d75c4b2dda4b0eed6f7f5a4b1a08c958`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (cited), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003","kind":"exception","title":"AETR scope for EU or AETR-party registered company vehicles on international journeys","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-f9c0a2e986dd59ee5e9ad13e","quote":"voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit."}],"actor":{"text":"Transport undertaking or driver operating a vehicle registered in the EU or an AETR contracting party","evidenceIds":["e4"]},"action":{"text":"Article 2(3)(a) of Regulation (EC) No 561/2006 sets out the general AETR whole-journey scope rule for international road transport partly outside the Article 2(2) area when the vehicle is registered in the EU or an AETR contracting party. This is not a complete determination of the applicable regime.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The route is an international road transport operation partly outside the EU, Switzerland and the EEA countries identified in Article 2(2).","evidenceIds":["e1","e2","e3"]},{"text":"The vehicle is registered in the EU or an AETR contracting party.","evidenceIds":["e4"]}],"limitations":["Read Articles 2 and 3 together and verify the current AETR contracting parties, relevant route, vehicle registration, operation and exemptions before assessing applicability. This record identifies the governing regime, not the substantive AETR driving or rest requirements.","Do not apply the general rule automatically to EU–UK goods journeys. Check the EU–UK Trade and Cooperation Agreement, Articles 462 and 465 and Annex 31 Part B, including its scope and derogations, and the UK Drivers’ Hours and Tachographs (Amendment and Modification) Regulations 2025, regulation 2, effective 21 April 2025. EU/UK-registered goods vehicles on journeys exclusively within the EU and UK may fall under that distinct regime. Passenger transport and third-country-registered goods vehicles require separate assessment. External context for review, not archived evidence for this proposition: https://eur-lex.europa.eu/eli/agree_internation/2021/689(1)/2025-01-04/eng ; https://www.legislation.gov.uk/uksi/2025/402/regulation/2/made","The distinct Article 2(3)(b) rule for vehicles registered in a non-AETR third country is outside the scope of this proposition; do not infer whole-journey application for those vehicles.","Version dates are absent in the archived EUR-Lex HTML extraction; they are not legal effective dates. Check the authentic act, later amendments and current treaty applicability. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Proposed research only. No formal independent review or executable compliance rule. Empty arrays do not assert absence of conditions or exceptions."],"priority":{"level":"P3","rationale":"Conditional international transport scope for construction or field-service companies operating vehicles outside the ordinary EU/EEA/Swiss area; not a routine domestic workforce obligation."},"authorityType":"LEGISLATION"}
```

## lk-e9f2d5a3-a39d-4c72-9b56-8e21d4f9a003

- inputSha256: `f40e252c76bb7ce44652720148074dd80260da717d4ed505aeee1c04772c6389`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9f2d5a3-a39d-4c72-9b56-8e21d4f9a003","kind":"obligation","title":"Cybersecurity support period","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Fabrikanten bepalen de ondersteuningsperiode op zodanige wijze dat die de verwachte gebruiksduur van het product weerspiegelt"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsperiode overeen met de verwachte gebruiksduur."}],"actor":{"text":"Manufacturer of product with digital elements","evidenceIds":["e1","e2"]},"action":{"text":"Set the support period reflecting expected use.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"If expected use is shorter than five years, support corresponds to expected use.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At least five years, subject to shorter-use exception.","evidenceIds":["e1","e2"]}],"limitations":["Check Article 2 scope, commercial activity/open-source exclusions and Article 71 application dates; no determination of Flie applicability. https://eur-lex.europa.eu/eli/reg/2024/2847/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f3b2a716-73d2-48b6-9fa1-fc7ab2e10001

- inputSha256: `52c8d474c2bc18ec13e0bc619c20bd607bf6b3f40414434d6df660a151070d65`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3b2a716-73d2-48b6-9fa1-fc7ab2e10001","kind":"obligation","title":"CRA third-party component due diligence","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Met het oog op de naleving van lid 1 betrachten fabrikanten de passende zorgvuldigheid bij de integratie van van derden afkomstige componenten in producten met digitale elementen, zodat die componenten de cyberbeveiliging van het product met digitale elementen niet in gevaar brengen, ook bij integratie van componenten van vrije en opensourcesoftware die niet in het kader van een handelsactiviteit op de markt worden aangeboden."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Exercise due diligence integrating third-party components so they do not jeopardise product cybersecurity, including free and open-source components not commercially marketed.","evidenceIds":["e1"]},"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005

- inputSha256: `33e3a6f5bb107610875becc29c167bdf7e5e2482d4c1a77e866e7a9fd8db02df`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005","kind":"exception","title":"CRA transition for earlier marketed products","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Products with digital elements marketed before 11 December 2027","evidenceIds":["e1","e2"]},"action":{"text":"General requirements apply only if substantially modified from that date, but Article 14 reporting applies to all in-scope earlier marketed products.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Article 14 reporting expressly excepted from transition.","evidenceIds":["e1","e2"]}],"limitations":["Check Article 2 scope, commercial activity/open-source exclusions and Article 71 application dates; no determination of Flie applicability. https://eur-lex.europa.eu/eli/reg/2024/2847/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-cyber-resilience-act-2024-2847 p-1f6585d7606fee7edb887523 (context by lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000)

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

### eu-cyber-resilience-act-2024-2847 p-894343d0dc40025a9fbd70dc (cited by lk-a8d7e2c1-e8d2-4c71-9a3b-f1e7a9c20000)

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

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (context by lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-e9f2d5a3-a39d-4c72-9b56-8e21d4f9a003, lk-f3b2a716-73d2-48b6-9fa1-fc7ab2e10001)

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

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (cited by lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-e9f2d5a3-a39d-4c72-9b56-8e21d4f9a003, lk-f3b2a716-73d2-48b6-9fa1-fc7ab2e10001)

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
Wanneer de fabrikant een product met digitale elementen in de handel brengt, neemt hij een beoordeling van de in lid 3 van dit artikel bedoelde cyberbeveiligingsrisico’s op in de technische documentatie als vereist op grond van artikel 31 en bijlage VII. Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen, kan de beoordeling van de cyberbeveiligingsrisico’s deel uitmaken van de risicobeoordeling die op grond van die respectieve rechtshandelingen van de Unie vereist is. Indien bepaalde essentiële cyberbeveiligingsvereisten niet van toepassing zijn op het product met digitale elementen, neemt de fabrikant in die technische documentatie daarvoor een duidelijke motivering op.
5.
Met het oog op de naleving van lid 1 betrachten fabrikanten de passende zorgvuldigheid bij de integratie van van derden afkomstige componenten in producten met digitale elementen, zodat die componenten de cyberbeveiliging van het product met digitale elementen niet in gevaar brengen, ook bij integratie van componenten van vrije en opensourcesoftware die niet in het kader van een handelsactiviteit op de markt worden aangeboden.
6.
Bij de vaststelling van een kwetsbaarheid in een component, met inbegrip van een opensourcecomponent, die in het product met digitale elementen is geïntegreerd, melden fabrikanten de kwetsbaarheid aan de persoon of entiteit die de component vervaardigt of onderhoudt, en pakken onverwijld de kwetsbaarheid aan en verhelpen die in overeenstemming met de vereisten inzake de respons op kwetsbaarheden van deel II van bijlage I. Wanneer fabrikanten een wijziging van software of hardware hebben ontwikkeld om de kwetsbaarheid van die component aan te pakken, delen zij de desbetreffende code of documentatie met de persoon of entiteit die de component vervaardigt of onderhoudt, indien passend in een machineleesbaar formaat.
7.
De fabrikanten documenteren systematisch, op een wijze die in verhouding staat tot de aard en de cyberbeveiligingsrisico’s, relevante cyberbeveiligingsaspecten met betrekking tot de producten met digitale elementen, met inbegrip van kwetsbaarheden waarvan zij kennisnemen en alle relevante informatie die door derden wordt verstrekt, en werken, indien van toepassing, de beoordeling van de cyberbeveiligingsrisico’s van de producten bij.
8.
Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt.
Fabrikanten bepalen de ondersteuningsperiode op zodanige wijze dat die de verwachte gebruiksduur van het product weerspiegelt, waarbij met name rekening wordt gehouden met redelijke verwachtingen van de gebruikers, de aard van het product, met inbegrip van het beoogde doel van het product, en het relevante Unierecht dat de levensduur van producten met digitale elementen bepaalt. Bij het bepalen van de ondersteuningsperiode kunnen fabrikanten ook rekening houden met de ondersteuningsperioden voor producten met digitale elementen met een soortgelijke functionaliteit die door andere fabrikanten in de handel worden gebracht, de beschikbaarheid van de operationele omgeving, de ondersteuningsperioden voor geïntegreerde componenten die kernfuncties leveren en afkomstig zijn van derden, alsook relevante richtsnoeren van de op grond van artikel 52, lid 15, opgerichte speciale administratievesamenwerkingsgroep (ADCO) en de Commissie. De aangelegenheden waarmee rekening moet worden gehouden om de ondersteuningsperiode te bepalen, worden op zodanige wijze in aanmerking genomen dat de evenredigheid wordt gewaarborgd.
Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsperiode overeen met de verwachte gebruiksduur.
```

### eu-cyber-resilience-act-2024-2847 p-5fa4fd6b0aa9b82ac95b1ef5 (context by lk-aa53c8f1-a39d-4c72-9b56-8e21d4f9a002, lk-e9f2d5a3-a39d-4c72-9b56-8e21d4f9a003, lk-f3b2a716-73d2-48b6-9fa1-fc7ab2e10001)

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

### eu-cyber-resilience-act-2024-2847 p-cae60e611a5cfc2f0bb48843 (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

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

### eu-cyber-resilience-act-2024-2847 p-025f9c0332917d7a8d92208c (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

```text
25.
Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen. Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken. Op basis van die informatie kunnen de markttoezichtautoriteiten aan de ADCO geanonimiseerde en geaggregeerde informatie over softwareafhankelijkheden verstrekken. De ADCO dient een verslag over de resultaten van de afhankelijkheidsbeoordeling in bij de op grond van artikel 14 van Richtlijn (EU) 2022/2555 opgerichte samenwerkingsgroep.
```

### eu-cyber-resilience-act-2024-2847 p-033a198a79f41609190697cb (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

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

### eu-cyber-resilience-act-2024-2847 p-f35a479a4a1a4154b9473965 (context by lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001)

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

### eu-cyber-resilience-act-2024-2847 p-18602c49d135914bb55807d3 (cited by lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001)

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

### eu-cyber-resilience-act-2024-2847 p-d58d4c99c8b96a7c326aac81 (context by lk-be2915a4-e16a-4db8-9ac3-d0a3b7c10000, lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001)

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

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (context by lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-c7a6d9e3-c48a-49e1-8d72-b7c1a6e20003)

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

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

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

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

